# NOVARA learner account — RLS and sync verification plan

**Status:** Test plan only. No Supabase project has been created or configured, and the draft migration has not been applied.

## Preconditions

- Use a dedicated non-production Supabase project. Do not use production learner data.
- Review the migration at `supabase/migrations/20261213000100_learner_progress.sql` before applying it.
- Create two independent test users, Account A and Account B, through Supabase Auth.
- Exercise access through the authenticated client/API using each user's own session and the public/publishable key. Do not use the service-role key for client tests: it bypasses RLS.
- Do not treat SQL Editor queries run with an elevated database role as proof that RLS works. The test must execute as authenticated users.
- Keep credentials in local environment configuration; never commit or paste secrets into GitHub issues, source files, or chat.

## Expected isolation results

| Test | Account A | Account B |
|---|---|---|
| Read own profile/progress | Allowed | Allowed |
| Read the other account's profile/progress by known row ID | Denied or returns no rows | Denied or returns no rows |
| Insert a row claiming the other learner's UUID | Rejected by RLS | Rejected by RLS |
| Change another learner's row | No row may be changed | No row may be changed |
| Delete another learner's row | No row may be deleted | No row may be deleted |
| Attach a unit row to the other learner's course_progress ID | Rejected | Rejected |

A zero-row update/delete can be the expected RLS result; record both the API response and the final database state. A request that returns success but affects zero rows is not evidence that another user's data was changed.

## Data-integrity tests

- Reject unsupported preferred-language codes; accept only `en`, `fa`, and `ps`.
- Reject unsupported course IDs and course versions less than 1.
- Reject unit IDs outside 0–9.
- Reject negative scores, question counts outside 1–10, and scores greater than question count.
- Reject a score without its question count, or a question count without its score.
- Reject duplicate course progress for the same learner/course.
- Reject duplicate unit progress for the same course-progress/unit pair.
- Confirm the composite foreign key prevents a unit record from being associated with a different learner's course-progress row.
- Confirm updated_at changes on update.
- Verify whether the application must additionally validate passed/completed state and course-specific pass thresholds on a trusted server boundary. Do not trust client-supplied completion flags as proof of achievement.

## Account lifecycle and sync tests

- Create Account A and verify profile creation is explicitly handled by the application (the migration does not create an auth trigger).
- Sign out, sign in again, and confirm only Account A's progress appears.
- Repeat with Account B and confirm no cross-account data appears.
- Delete a test Auth user and verify the intended cascade removes that user's profile and progress.
- Test expired sessions, failed email delivery/recovery, weak/offline network, retry after failure, duplicate sync, stale course versions, and conflicting local/server progress.
- Confirm the local browser copy is retained until the learner explicitly chooses a merge/replace action.
- Confirm written practice and reflections are not uploaded.

## Evidence to record

For each test, record: date, migration version, test account label (A/B only; no email address), operation, expected result, actual result, and pass/fail. Never include passwords, access tokens, service-role keys, or personal learner data.

## Release gate

Do not enable public account registration or claim cloud/cross-device sync until:
1. the migration has been reviewed and applied in a non-production project;
2. all isolation and integrity tests pass through authenticated sessions;
3. account recovery, sign-out, deletion, and local/server merge are implemented and tested;
4. privacy notice, accessibility, weak-network, and mobile regression checks pass;
5. a human security review has been completed.
