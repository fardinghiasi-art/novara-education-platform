# NOVARA — Supabase non-production project setup

**Purpose:** Create an isolated test environment for learner-account and progress-sync development.
**Status:** Instructions only. No Supabase project has been created by this document.

## Cost and plan guardrails

- Start on Supabase Free ($0/month); do not select Pro, add-ons, or paid compute for this test.
- Supabase currently lists two active Free projects per account/organization eligibility, 500 MB database per project, and 50,000 monthly active users in the Free allowance. Confirm the dashboard's current terms before creating the project.
- Free projects with too little database activity over a week may be paused. This is acceptable for a development/test environment, but not a production availability promise.
- Do not enter payment details or approve an upgrade just to create the test project.

Official references:
- https://supabase.com/docs/guides/platform
- https://supabase.com/docs/guides/platform/billing-on-supabase
- https://supabase.com/docs/guides/platform/free-project-pausing

## Create the project

1. Open https://supabase.com/dashboard and sign in using the account that will own NOVARA's backend.
2. Choose an organization on the Free plan. If asked to create an organization, confirm its plan is Free before proceeding.
3. Create a project named `novara-dev` (or `novara-test` if that name is unavailable).
4. Select the Free plan / smallest free compute option shown.
5. Choose a region from the regions actually offered in the dashboard. Prefer the closest available region with reliable access for the intended learners; do not guess a region if it is not listed. Record the selected region for later latency and data-location review.
6. Generate a unique, strong database password and store it in a password manager. Do not reuse an email, GitHub, or Apple password. Do not paste it into ChatGPT, GitHub, source code, or an issue.
7. Create the project and wait until its status is healthy/ready.

## After creation — do not connect the public site yet

Record only non-secret project metadata:
- Project name
- Project reference/ID (not an API key)
- Organization name
- Selected region
- Plan shown in dashboard
- Creation date
- Owner/account responsible for billing and recovery

Do NOT post or commit:
- Database password
- Secret API key / service-role key
- Access token
- Connection string containing a password
- .env.local

The browser application, when integration is approved, may use only the project's public/publishable key with correctly tested RLS. Secret/service-role credentials must remain server-side and must never be placed in GitHub Pages HTML/JavaScript.

## Next technical sequence

1. Review the draft migration in this repository before execution.
2. Apply it only to `novara-dev`, never to a production project.
3. Create two test Auth users with non-personal test identities.
4. Run the authenticated RLS and data-integrity tests in `docs/LEARNER_ACCOUNT_RLS_TEST_PLAN.md`.
5. Investigate and fix every failure before any frontend integration.
6. Keep the existing public website anonymous/local-first until account recovery, deletion, trusted completion validation, merge behavior, and privacy notice are implemented and tested.

## Stop conditions

Stop and ask for review if the dashboard shows a paid plan, a billing confirmation, an unexpected charge, or an unfamiliar organization. Do not enable public signups, real email collection, or production learner data in this project.