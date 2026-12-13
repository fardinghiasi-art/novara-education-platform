# NOVARA learner accounts and progress sync — implementation plan

**Status:** Architecture proposal; not deployed.  
**Current delivery:** GitHub Pages static site. Learner progress is stored in the browser on the current device.  
**Goal:** Add optional learner accounts and private server-side progress synchronization without breaking anonymous, low-bandwidth study.

## 1. Product decisions

- Keep the current Learning Hub and course usable without registration.
- Make account creation optional until the account service is tested and ready.
- Never describe browser-local progress as cloud-synced.
- Preserve local progress when a learner signs in; offer a clear merge/replace decision before any server data is overwritten.
- Do not require a phone number, legal name, gender, exact location, school name, or identity document.
- Collect only an email address (or a supported passwordless identity) and the minimum account identifier needed to authenticate.
- Provide a sign-out path and an account/data deletion process before public account launch.
- Keep learning content readable and usable when a connection is weak or temporarily unavailable.

## 2. Proposed architecture

The current GitHub Pages site remains the public content host. A managed authentication and database service (Supabase is the proposed option, subject to security review) provides:

1. Authentication: email magic link or another supported secure method; no custom password storage.
2. Database: private learner profile and per-course progress records.
3. Row Level Security (RLS): learners can read and change only their own records.
4. Server-side validation: lesson identifiers, completion state, quiz score bounds, and course version are checked before accepting sync.
5. Public client configuration only: a publishable/anonymous key may be present in browser code only when RLS is correctly enabled. Service-role keys and other secrets must never be placed in HTML, JavaScript, GitHub Pages, or public repository history.

No service should be connected until the schema, RLS policies, account recovery, deletion, and deployment configuration have been reviewed.

## 3. Minimal data model

### learner_profiles
- id: UUID; primary key and foreign key to the authentication user.
- preferred_language: one of en, fa, ps; optional.
- created_at, updated_at: timestamps.
- No public display name or sensitive demographic fields by default.

### course_progress
- id: UUID primary key.
- learner_id: UUID; references the authentication user.
- course_id: stable course identifier, initially foundation-english-module-01.
- course_version: explicit content version used when progress was earned.
- completed_units: array of validated unit identifiers, or normalized child rows if reporting needs grow.
- unit_scores: bounded numeric scores keyed to validated unit identifiers; do not store free-text answers by default.
- last_unit: validated unit identifier.
- updated_at: server timestamp.
- Unique constraint on (learner_id, course_id).

Do not store learners' written reflections or free-text answers in the cloud in the first release. If a later learning feature needs this, obtain informed consent and define retention/deletion rules first.

## 4. Required access controls

Enable RLS on every learner-owned table. Policies must enforce auth.uid() = learner_id for both reads and writes. Profile policies must enforce auth.uid() = id. Do not rely on hiding UI controls as a security boundary.

Use database constraints for allowed language codes, course identifiers, unit identifiers, score ranges, and uniqueness. Prefer a server-side function or carefully constrained upsert for progress writes. Test with two separate learner accounts to prove that one account cannot read, modify, or delete the other's data.

## 5. Local-first synchronization

1. Anonymous learners continue using the existing browser-local progress.
2. When a learner chooses to create an account, explain what will be synced and what will not.
3. After successful authentication, fetch the account's server progress.
4. If only local progress exists, offer to upload it.
5. If only server progress exists, offer to download it to this device.
6. If both differ, show a clear merge preview; never silently discard either copy.
7. Save server progress only after an explicit merge choice and successful validation.
8. Keep a local copy/cache for weak connections; show whether progress is saved locally, synced, or waiting to sync.

## 6. Privacy and security launch checklist

- [ ] Choose and document the data processor, hosting region, and applicable terms.
- [ ] Publish a plain-language privacy notice before collecting account data.
- [ ] Document data collected, purpose, retention, deletion, and contact route.
- [ ] Configure RLS and database constraints; verify policies with separate test accounts.
- [ ] Confirm account recovery and email delivery.
- [ ] Add sign-out and account deletion flows.
- [ ] Ensure secrets are not committed; rotate any credential ever exposed.
- [ ] Test network failure, duplicate sync, stale course versions, and conflicting local/server progress.
- [ ] Check keyboard navigation, screen-reader labels, and mobile layout for all account screens.
- [ ] Complete a human review before inviting real learners.

## 7. Phased delivery

**Phase A — now:** Document the architecture and data boundaries. Keep the live course unchanged.  
**Phase B:** Inspect the actual application source and existing Supabase project configuration; confirm whether a backend already exists and identify the correct integration point. Never print or commit secret values.  
**Phase C:** Build schema and RLS in a non-production/test project, then run isolation tests.  
**Phase D:** Implement optional sign-in and explicit local/server merge.  
**Phase E:** Complete privacy, accessibility, recovery, deletion, and regression checks before public release.

## 8. Current truth for learners

Until Phases B–E are complete, the accurate learner-facing statement is:

> Your learning progress is saved in this browser on this device. It is not yet synchronized to an online learner account. If you clear browser data or change devices, your progress may not be available.

**Release rule:** Do not publish an account registration button or claim cross-device synchronization until the full security and recovery checklist is passed.
