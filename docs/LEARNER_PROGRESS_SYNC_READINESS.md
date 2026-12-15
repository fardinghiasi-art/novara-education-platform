# NOVARA learner progress sync — readiness and migration plan

**Status:** Product decision approved; implementation remains gated on Supabase discovery, privacy controls and recovery testing.
**Baseline:** `main` at `d8ad6098d316df0beb340d3cd88faddb4fbb2cdb` (15 December 2026).

## Verified current state

- The public Foundation English pilot contains ten guided units.
- Learner completion, assessment scores, language preference and written practice are currently stored in the learner's browser on that device.
- The course code confirms the local keys `novara-foundation01-done` and `novara-foundation01-scores`; the Learning Hub also reads the course completion key to render its progress summary.
- The public site does not currently require learner registration or sign-in.
- Written practice is explicitly described as local-only and not sent to NOVARA.
- The public privacy notice says no learner account or cross-device synchronization is provided.
- Supabase dashboard information supplied by the project owner reports healthy Database, Storage and Realtime services, but no migrations, no backup, no GitHub repository connection, and an unknown compute size. The actual table inventory has not yet been verified.

## Approved product decision

NOVARA will use **optional learner accounts**:

- Everyone can open and study the public lessons without registering or signing in.
- A learner may choose to create an account to synchronize course progress across devices.
- Account creation must never be a condition for accessing the public Foundation English course.
- Existing browser-local progress remains available as a fallback. No existing local learner data will be uploaded automatically.
- Before the learner opts in, the interface must explain in plain language exactly which progress fields are synchronized.
- Written practice and free-text answers will remain on the learner's device in the first release; they will not be synchronized.
- The authentication method must be selected only after checking reliable access for learners, including those with limited connectivity or email access.

This is a product decision, not authorization to connect the live database or collect learner information immediately.

## Proposed minimal data model (for review only)

1. `learner_progress`
   - `id` UUID primary key
   - `user_id` UUID referencing the authenticated account
   - `course_slug` text (initially `foundation-english-01`)
   - `completed_units` JSONB or a normalized child table, constrained to the ten known unit identifiers
   - `scores` JSONB containing only assessment totals/pass state, not free-text answers
   - `created_at` and `updated_at` timestamps

2. No learner profile fields by default. Do not collect a learner's full name, date of birth, phone number, home address, identity number, school, gender, or location merely to save course progress.

3. Do not synchronize written practice or free-text responses in the first release. They may contain personal or sensitive information and are not currently sent to NOVARA.

## Required safeguards before any production connection

- Verify the actual Supabase table inventory; do not assume the database is empty and do not create duplicate tables.
- Confirm the optional-account decision and test the learner journey without an account.
- Prepare version-controlled SQL migrations in this repository before changing the live database.
- Enable and test Row Level Security so each authenticated learner can read and write only their own progress.
- Keep service-role secrets server-side only; never put them in public HTML, client JavaScript, commits, issues, or chat.
- Use the public publishable key only in the intended client configuration; store secrets in protected GitHub/Supabase settings.
- Define consent, account deletion, progress deletion, retention, backup and restore procedures.
- Verify backups and perform a restore test before storing real learner data.
- Test local-to-cloud migration with synthetic test accounts and preserve the local-only mode as a fallback.
- Update the public privacy notice and interface before enabling any synchronization.
- Run automated checks and a separate preview deployment before merging or publishing.

## Recommended implementation sequence

1. Complete a read-only inventory of current tables, policies, migrations, backups and project settings.
2. Select and test an authentication method suitable for the learners' access constraints.
3. Add reviewed SQL migrations and RLS policies on a separate branch.
4. Build optional authentication and progress sync behind an off-by-default feature flag.
5. Test ownership isolation, offline behaviour, duplicate submissions, data export/deletion and recovery.
6. Update learner-facing privacy text and only then enable a small opt-in pilot.

## Explicitly not done

- No Supabase tables or policies were created or modified.
- No database migration was run.
- No keys or secrets were added to GitHub.
- No learner data was uploaded.
- No production site files were changed.
