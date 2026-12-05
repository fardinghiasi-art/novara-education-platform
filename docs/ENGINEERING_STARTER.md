# NOVARA MVP Engineering Starter

This is the next engineering foundation after the static prototype. It is a Next.js + TypeScript application scaffold with multilingual UI (English, Dari, Pashto), RTL handling, Supabase SSR client setup, learner dashboard shell, and a proposed PostgreSQL schema with row-level security policies.

## Run locally
1. Install Node.js 20 or newer.
2. Create a Supabase project only when ready to configure a real backend.
3. Copy `.env.example` to `.env.local` and enter the Supabase project URL and anon key.
4. Run `npm install`, then `npm run dev`.
5. Open `http://localhost:3000`.

Without Supabase environment values, the public pages still render; authentication actions show a setup notice.

## Current implementation status
- Implemented: public landing page, language switcher, RTL layout, learning-pathway cards, Supabase browser/server client helpers, auth action skeleton, learner dashboard shell, database schema and RLS policies.
- Not yet implemented/verified: production sign-up/sign-in flow, email delivery, course authoring, persistent progress UI, admin console, hosting, domain, backups, security review, and public deployment.
- Do not enter real learner data until the backend is configured and security checks are completed.

## Architecture decisions
- UI language codes: `en`, `fa-AF` (Dari), `ps-AF` (Pashto).
- Learner content language is distinct from UI language.
- Database stores users, courses, course translations, lessons, lesson translations, enrollments, progress and assessment attempts.
- Learner access is constrained by RLS policies; administrative actions must be server-authorized.
- No payment processing, social messaging, certificates, or institutional affiliation claims in MVP.

## Security notes
Never commit `.env.local` or service-role keys. Use only the anon key in browser code. Service-role credentials, if ever needed, belong only in server-side secret storage. Enable MFA for platform administrators and test RLS with separate learner accounts before launch.
