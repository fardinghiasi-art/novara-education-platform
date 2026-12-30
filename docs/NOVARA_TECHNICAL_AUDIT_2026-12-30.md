# NOVARA technical audit — 30 December 2026

**Repository:** `fardinghiasi-art/novara-education-platform`  
**Default branch reviewed:** `main`  
**Source baseline reviewed:** `6a0405c37090cca156add3412e1132cfb76bdf79`  
**Audit branch:** `audit/novara-technical-hardening-2026-12-30`  
**Scope:** Read-only repository, documentation, migration, CI workflow and public-site architecture review. No production files, database, learner data, or public deployment were changed.

## Executive summary

NOVARA is a published static HTML/CSS/JavaScript learning pilot hosted on GitHub Pages. The current public release provides a ten-unit Foundation English pilot and EN/Dari/Pashto interface options. It does not currently implement learner registration, authentication sessions, cloud progress synchronization, or a backend client.

The existing learner experience is local-first: language preference, course completion and scores, and written practice are stored in browser storage on the learner's device. The privacy notice and README state that written practice is not sent to NOVARA and that progress does not sync across devices.

The repository already has four active GitHub Actions workflows covering public-site checks, Foundation course checks, static learner-migration safeguards, and cross-browser/responsive QA. Existing documentation records earlier successful public-site/browser checks and Pages deployment, but those historic successes do not establish that the latest 30 December commit has passed a new run. Current run status for that exact commit was not independently confirmed in this audit.

## Findings

### P0 — Do not enable accounts or sync yet

1. **No authentication implementation:** no Supabase client, auth API integration, sign-in UI, session lifecycle, token refresh handling, or account deletion flow was found in the reviewed application. The architecture document is a proposal, not deployed functionality.
2. **No verified non-production backend:** repository documentation says no Supabase project has been created/configured for this workflow and the draft migration has not been applied. A prior readiness note mentions dashboard-reported service health, but actual table inventory, policies, backup and recovery state remain unverified.
3. **No authenticated RLS execution evidence:** the existing CI workflow performs static text checks on SQL. It does not apply migrations to a disposable database or test real authenticated sessions for Account A and Account B.
4. **Trust boundary for learning results:** clients must not be trusted to self-assert `passed`, `completed_at`, or achievement state. Course-specific pass thresholds and accepted progress transitions need trusted server-side validation or database-enforced rules before synchronization is enabled.
5. **Account deletion policy gap:** the migration grants profile select/insert/update but has no direct profile DELETE policy. The intended Auth-user cascade should be tested, and a learner-facing account deletion path must be designed before launch.

### P1 — Migration and lifecycle hardening

- Add explicit integrity rules tying unit progress to the same course identifier as its parent course-progress row.
- Define whether `passed` and `completed_at` must be consistent with score/question_count and the course pass threshold; enforce this at a trusted boundary.
- Confirm profile creation strategy. The migration itself does not create an Auth trigger; application code must explicitly create the profile or the design should be revised.
- Test signup, email delivery/recovery, expired sessions, sign-out, account deletion cascade, duplicate sync, offline retries, stale course versions and local/server conflicts.
- Verify backup and restore in the isolated test project before any real learner data is stored.
- Keep written practice/reflections local-only unless a separately reviewed, consent-based design changes that promise.

### P2 — Existing QA and maintainability

- Four active workflows exist: public-site validation, course assessment/translation structure, learner migration static safeguards, and Playwright browser/responsive QA.
- Automated browser coverage is configured for Chromium, Firefox and WebKit at 360×800, 768×1024 and 1440×900 across 16 public pages. It is a useful automated regression check, not a substitute for real-device iPhone Safari, accessibility, native-speaker or educator review.
- The repository is a static site with standalone scripts; no root `package.json` or dedicated `tests/` directory was present in the root inventory. The workflows install their test tooling during CI.
- The current sitemap and robots file point to the GitHub Pages canonical path. The repository includes a Google Search Console verification HTML file. Search indexing itself is not established by the presence of that file.

## Existing strengths to preserve

- Anonymous access to the current public course.
- Local progress fallback and clear learner-facing privacy disclosure.
- No default collection of legal name, phone number, exact location, school or identity documents.
- No cloud storage of written practice/reflections.
- Per-learner RLS policies in the draft migration and a two-account test plan.
- Existing homepage, Learning Hub, course, brand assets, and published URL.
- Honest positioning as an independent, emerging educational initiative; no unsupported accreditation or partnership claims.

## Required next sequence

1. **Audit:** record this baseline and retain the existing public pilot unchanged.
2. **Test environment:** create a separate Supabase Free/non-production project only after the project owner confirms the intended Supabase account/organization and region; verify existing tables before applying anything. No production credentials or learner data.
3. **Migration hardening:** revise the draft SQL on this branch, then apply it only to the isolated test project.
4. **RLS and lifecycle tests:** use two synthetic Auth accounts through authenticated client/API sessions, not elevated SQL Editor queries.
5. **Implementation:** add optional authentication and local/server merge only after the test environment and RLS tests pass; keep the feature off by default and preserve anonymous learning.
6. **Regression and review:** run CI, verify the diff, inspect mobile/RTL/accessibility and privacy behavior, and document all test results.
7. **Release gate:** no merge to `main`, production database change, public registration, or public deployment until the owner reviews the report and gives explicit approval.

## Evidence and references

- [README / current public release facts](../README.md)
- [Learner account architecture proposal](LEARNER_ACCOUNT_ARCHITECTURE.md)
- [Progress sync readiness](LEARNER_PROGRESS_SYNC_READINESS.md)
- [RLS test plan](LEARNER_ACCOUNT_RLS_TEST_PLAN.md)
- [Supabase non-production setup guide](SUPABASE_TEST_PROJECT_SETUP.md)
- [Draft learner migration](../supabase/migrations/20261213000100_learner_progress.sql)

**Audit conclusion:** the published anonymous learning pilot is the working product. Optional accounts and cloud sync remain a future capability. The safe next technical action is an isolated non-production backend and real RLS verification—not wiring the current public site to an unverified database.
