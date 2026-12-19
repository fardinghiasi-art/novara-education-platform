# NOVARA — Execution Status and Release Control
**Audit date:** 20 December 2026  
**Repository:** `fardinghiasi-art/novara-education-platform`  
**Default branch audited:** `main`  
**Purpose:** Preserve a single evidence-based operating record so future contributors continue existing work rather than restarting or duplicating it.

## 1. Current public product

- NOVARA is an independent, emerging educational initiative founded by Fardin Ghiasi. Do not imply accreditation, formal institutional partnership, or established international-organisation status.
- Public website: https://fardinghiasi-art.github.io/novara-education-platform/
- Learning Hub: https://fardinghiasi-art.github.io/novara-education-platform/learning-hub.html
- Foundation English course: https://fardinghiasi-art.github.io/novara-education-platform/foundation-course.html
- Founder profile: https://fardinghiasi-art.github.io/novara-education-platform/fardin-ghiasi.html
- Official links: https://fardinghiasi-art.github.io/novara-education-platform/official-links.html
- The current public pilot contains a 10-unit Foundation English learning path and English/Dari/Pashto interface or guidance content.
- Learner completion and scores are stored in the learner's current browser/device. The current public pilot does not provide learner accounts, server-side progress sync, or cross-device continuity.
- Listening controls rely on browser speech synthesis. They are not recordings by native speakers; voice availability and quality depend on the learner's browser/device.
- Dari and Pashto educational wording still requires qualified native-speaker and educator review before any claim of fully verified localisation.
- The public site should be described as an evolving, open-access pilot—not as a fully accredited or fully quality-assured institution.

## 2. Evidence checked on 20 December 2026

- GitHub Pages is enabled for the repository.
- The latest visible `main` workflow runs were triggered on 19 December 2026:
  - public-site JavaScript validation: **success**;
  - GitHub Pages build/deployment: **success**.
- The repository has automated validation for public-site JavaScript and internal links/sitemap.
- Recent merged work includes social-sharing metadata for key learning pages, accessibility improvements to navigation and assessment groups, multilingual assessment parity, and release-readiness documentation.
- Current `main` includes a CSS-built open-book hero illustration. The older visual proposals must be compared with current `main` before any reuse.
- No `CNAME` file was found on `main` during the audit. The verified canonical public address remains the GitHub Pages URL above; do not claim a custom domain is connected.
- No live Supabase learner-account or synchronisation implementation was verified. Existing Supabase documents are planning/readiness material, not proof of a production database.

## 3. Work deliberately not merged

| Work item | Current evidence | Safe next action |
|---|---|---|
| PR #2 — Foundation listening practice | Closed without merge. Proposed browser speech-synthesis controls and status feedback. QA notes identify iPhone playback, speech cancellation on navigation, keyboard access, RTL and narrow-screen checks. | Rebase/rebuild only the useful changes against current `main`; test on real iPhone Safari before release. |
| PR #7 — Homepage visual refresh | Closed without merge. Adds a separate editorial hero treatment and CSS refinements. Its own review notes require mobile, RTL, link and privacy checks. | Treat as a design reference, not a merge candidate. Compare against the newer open-book hero already on `main`. |
| PR #6 — Restore homepage hero visual and refine section order | Closed without merge. Its branch is substantially behind and diverged from current `main`. | Do not merge or cherry-pick wholesale. Inspect only individual changes if a specific need is identified. |

## 4. Release boundaries and privacy

Do not introduce learner registration, cloud progress sync, analytics collection, feedback collection, or third-party tracking without a documented privacy review and explicit product decision. Keep free-text learner work local unless a future consent-based design is approved. Do not expose personal phone numbers or private contact details on public pages.

Do not add secrets, API keys, database credentials, or learner records to the repository. Do not run paid services or paid advertising without explicit budget approval and confirmed account access.

## 5. Prioritised execution queue

1. **Live-site regression:** inspect every public page on a real mobile browser; verify English, Dari and Pashto switching, RTL direction, navigation, image loading, internal links, keyboard focus and low-bandwidth behaviour.
2. **Course quality:** verify all ten units, answer keys, progression rules, translation quality, pronunciation controls and local progress behaviour. Record actual findings rather than marking untested items complete.
3. **Listening improvement:** recover the useful PR #2 ideas in a fresh branch, fix speech cancellation and accessibility gaps, then test on iPhone Safari and another supported browser.
4. **Visual identity:** preserve the existing NOVARA logo asset and current open-book hero unless a reviewed alternative is demonstrably better. Use only approved founder photographs and assets with clear rights.
5. **Publishing and search:** validate canonical URLs, sitemap, robots directives, social preview images and page titles; then configure and verify Search Console when account access is available.
6. **Domain:** select and purchase a custom domain only after the owner approves the exact name, registrar and price. Configure DNS and a repository `CNAME` only after purchase and verification.
7. **Announcements and marketing:** prepare launch copy and visual assets for the owner's existing social accounts. Do not claim that a post was published unless the platform confirms it.
8. **Advertising:** first verify whether an Ads Manager account exists and is ready. No campaign should spend without an explicit budget and launch approval.

## 6. Operating rules for future contributors

- Continue from the current `main` branch and existing assets. Never restart the project or duplicate a page just because an earlier chat or account lacks its history.
- Treat GitHub commits, merged pull requests, successful workflow runs and live-page checks as evidence. A plan, draft, branch or closed unmerged pull request is not a published feature.
- Make small, reviewable changes in focused branches. Run the relevant automated checks, inspect the diff, and verify the deployed result.
- Keep the public status accurate: distinguish **live**, **in development**, **planned**, and **not verified**.
- Preserve the single main website entry point and route learners through the Learning Hub.

## 7. Explicitly unverified

The following are not certified by this repository audit alone: real-device iPhone testing, full accessibility conformance, educator approval of every lesson and translation, image licensing for every asset, search-engine indexing, custom-domain ownership, external social-media publication, advertising account readiness, production database security, and cross-device learner synchronisation.

---
*This document records the evidence visible in the repository at the audit date. Update it when a change is merged and independently verified; do not silently convert plans into completed claims.*
