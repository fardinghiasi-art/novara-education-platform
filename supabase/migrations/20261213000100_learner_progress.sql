-- NOVARA learner progress schema (DRAFT)
-- Review and test in a separate Supabase project before applying anywhere.
-- No production project has been configured by this migration.
-- Written practice/reflections are intentionally NOT stored in the cloud.

create table public.learner_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  preferred_language text check (preferred_language in ('en', 'fa', 'ps')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.course_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null check (course_id = 'foundation-english-module-01'),
  course_version integer not null default 1 check (course_version > 0),
  last_unit smallint check (last_unit between 0 and 9),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint course_progress_learner_course_unique unique (learner_id, course_id),
  constraint course_progress_id_learner_unique unique (id, learner_id)
);

create table public.unit_progress (
  id uuid primary key default gen_random_uuid(),
  course_progress_id uuid not null,
  learner_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null check (course_id = 'foundation-english-module-01'),
  unit_id smallint not null check (unit_id between 0 and 9),
  score smallint check (score >= 0),
  question_count smallint check (question_count between 1 and 10),
  passed boolean not null default false,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  constraint unit_progress_course_owner_fk
    foreign key (course_progress_id, learner_id)
    references public.course_progress(id, learner_id) on delete cascade,
  constraint unit_progress_score_pair_check
    check (
      (score is null and question_count is null)
      or
      (score is not null and question_count is not null and score <= question_count)
    ),
  constraint unit_progress_unique_per_unit
    unique (course_progress_id, unit_id)
);

create index unit_progress_learner_course_idx
  on public.unit_progress (learner_id, course_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger learner_profiles_set_updated_at
before update on public.learner_profiles
for each row execute function public.set_updated_at();

create trigger course_progress_set_updated_at
before update on public.course_progress
for each row execute function public.set_updated_at();

create trigger unit_progress_set_updated_at
before update on public.unit_progress
for each row execute function public.set_updated_at();

alter table public.learner_profiles enable row level security;
alter table public.course_progress enable row level security;
alter table public.unit_progress enable row level security;

create policy "Learners can read their own profile"
  on public.learner_profiles for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Learners can create their own profile"
  on public.learner_profiles for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "Learners can update their own profile"
  on public.learner_profiles for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create policy "Learners can read their own course progress"
  on public.course_progress for select
  to authenticated
  using ((select auth.uid()) = learner_id);

create policy "Learners can create their own course progress"
  on public.course_progress for insert
  to authenticated
  with check ((select auth.uid()) = learner_id);

create policy "Learners can update their own course progress"
  on public.course_progress for update
  to authenticated
  using ((select auth.uid()) = learner_id)
  with check ((select auth.uid()) = learner_id);

create policy "Learners can delete their own course progress"
  on public.course_progress for delete
  to authenticated
  using ((select auth.uid()) = learner_id);

create policy "Learners can read their own unit progress"
  on public.unit_progress for select
  to authenticated
  using ((select auth.uid()) = learner_id);

create policy "Learners can create their own unit progress"
  on public.unit_progress for insert
  to authenticated
  with check ((select auth.uid()) = learner_id);

create policy "Learners can update their own unit progress"
  on public.unit_progress for update
  to authenticated
  using ((select auth.uid()) = learner_id)
  with check ((select auth.uid()) = learner_id);

create policy "Learners can delete their own unit progress"
  on public.unit_progress for delete
  to authenticated
  using ((select auth.uid()) = learner_id);


-- Explicit table privileges complement RLS; RLS remains the row-level boundary.
grant select, insert, update on public.learner_profiles to authenticated;
grant select, insert, update, delete on public.course_progress to authenticated;
grant select, insert, update, delete on public.unit_progress to authenticated;

-- No anon policies are created. Anonymous visitors continue learning locally.
-- Supabase Auth account deletion cascades to the learner's profile and progress.
-- Validate signup/profile creation, FK behaviour, RLS isolation, and deletion
-- with two separate test accounts before production use.
