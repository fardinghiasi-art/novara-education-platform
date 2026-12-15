# NOVARA — Master Project Control

**Founder:** Fardin Ghiasi  
**Project:** NOVARA  
**Tagline:** Learn Beyond Limits  
**Last reviewed:** 15 December 2026  
**Status:** Working control document — not a claim that every planned feature is complete.

> This document consolidates the current known project context. It does not replace source files, course materials, GitHub history, or earlier conversations. Update it whenever a material decision or verified change is made.

## 1. Identity and principles

NOVARA is an independent, emerging educational initiative. Do not describe it as an established international organization, accredited institution, or formal partner unless independently verified.

- Public identity: **NOVARA — Learn Beyond Limits**
- Founder: **Fardin Ghiasi | Founder of NOVARA**
- Initial audience: learners in Afghanistan and internationally.
- Interface languages: English, Dari and Pashto.
- Principles: mobile-first, low-bandwidth, accessible, privacy-conscious, practical learning and honest status labels.
- Initial focus: practical English and communication development.
- Website strategy: one stable main website address; learners enter through the Learning Hub.
- Social channels: use the founder's existing profiles for now; no new NOVARA Facebook page unless later approved.

## 2. Main links

- Website: https://fardinghiasi-art.github.io/novara-education-platform/
- Learning Hub: https://fardinghiasi-art.github.io/novara-education-platform/learning-hub.html
- GitHub repository: https://github.com/fardinghiasi-art/novara-education-platform
- Privacy notice: https://fardinghiasi-art.github.io/novara-education-platform/privacy.html

## 3. Current public product

The repository contains a static public website published through GitHub Pages. It includes public information about NOVARA, its learning pathway, founder, publications/links and contact information.

**QA note:** repository inspection is not a complete visual browser test. Mobile, desktop, accessibility and live-page QA must be recorded separately before describing the site as fully verified.

### Foundation English Module 01

The Learning Hub presents ten guided digital units:

1. Alphabet
2. Letter Sounds
3. Greetings
4. My Name
5. Numbers
6. Classroom Language
7. Everyday Words
8. My First Sentences
9. My First Conversations
10. Review & Progress

The course code includes lesson content, vocabulary, model language, practice questions, checks and independent tasks. Completion marks, scores and written practice are stored in the learner's local browser on that device. They are not currently synchronized to a NOVARA learner account or cloud dashboard.

The suggested delivery plan is twelve weeks, with two 45-minute sessions per unit. This is a suggested teaching schedule, not a required pace.

### Current limitations

- The public Learning Hub does not currently require learner accounts or sign-in.
- Browser-local progress does not automatically move between devices or browsers.
- Production learner accounts, cloud progress synchronization and a production admin console must not be represented as live until implemented and tested.
- Dari/Pashto coverage and the complete learner journey require continued content and interface QA.
- Student Book and Workbook are intended as one integrated package with clearly differentiated page designs; final production-ready materials still require content and layout verification.

## 4. Technical architecture

Existing project materials describe a planned direction using Next.js, TypeScript, RTL support and Supabase SSR/auth/database patterns. These documents are groundwork, not proof that production services are connected.

Known status from prior reviews:
- GitHub repository and GitHub Pages are active.
- The public site is static HTML/CSS/JavaScript.
- Supabase has been explored and a welcome email/account setup was received.
- Production authentication, email delivery, cloud learner records, storage policies and production security are not verified as deployed.
- SQL/RLS and account architecture drafts must be tested in a separate development environment before production use.
- Never place secrets, service-role keys, passwords or private learner data in this repository.

## 5. Privacy and learner protection

The public pilot uses browser storage for interface language, course progress and written practice. Written practice is stored locally on the learner's device and is not submitted to NOVARA.

The third-party Tally learner-feedback embed was present on the published main branch when reviewed on 15 December 2026. A privacy-pause change has since been prepared in a separate draft pull request; it has not been merged or published.

Before reintroducing any third-party form or cloud collection, review its exact fields and purpose, provider and access, storage and retention, deletion process, learner safeguards, and clear learner-facing disclosure.

Avoid collecting sensitive information from learners, especially minors, through public channels.

## 6. Brand and design direction

- Palette: deep navy, emerald green, white and restrained soft gold.
- Symbol: open-book concept / established NOVARA mark.
- Direction: refined, classic, professional, European-inspired and uncluttered.
- Avoid generic template styling, artificial-looking gold effects and decorative excess.
- Keep founder photography natural and recognizable. Do not fabricate classroom scenes, students or institutional endorsements.
- Keep the logo consistent across the website and existing social profiles.

## 7. Learning and publication workstreams

### Foundation English Module 01
Priority: audit all ten units for educational accuracy, sequence, answer correctness, pronunciation support, practical examples, localization, accessibility and mobile usability.

### Foundation Student Book + Workbook
Target: one integrated package with clearly differentiated student-book and workbook page systems. Deliver final usable materials, not merely previews.

### Beyond Words
Working title: **BEYOND WORDS — The Art of Speaking, Thinking & Communicating**. The developing direction is a structured long-term communication curriculum. Earlier outlines included a 12-week/72-session plan and a later 12-month/12-book direction. Treat the curriculum as in development until its final scope and materials are approved.

## 8. GitHub review queue — 15 December 2026

### Privacy work
Draft PR #30: **Pause learner feedback pending privacy review**  
https://github.com/fardinghiasi-art/novara-education-platform/pull/30

It removes the Tally embed from the homepage and Learning Hub and updates the privacy notice. Its branch was created from current main and is three commits ahead with no commits behind at the time of creation. It remains a draft and has not been merged.

Source-level checks confirmed the Tally embed is absent from the two edited pages and the pause notice is present. GitHub Actions and live mobile/desktop browser QA remain outstanding.

### Other previously identified items
- PR #17: improve text contrast; draft and not merged at last review.
- PR #7: homepage visual refresh; draft and not merged at last review.
- PR #6: restore/refine homepage hero; previously identified as open/draft.
- PR #4: Dari/Pashto learning experience and founder contact; previously identified as open/draft.
- PR #14: earlier privacy-pause proposal. Compare its current state with PR #30 and close/supersede duplicate work only after review.
- Other feature, content, audit and QA branches exist. Inventory and classify them before merging or deleting anything.

**Rule:** Never merge, publish, delete branches, change production services or expose learner data without the founder's explicit approval.

## 9. Priority roadmap

### P0 — Protect the current public pilot
1. Review PR #30, resolve duplicate privacy work and run available checks.
2. Test homepage, Learning Hub and privacy notice on mobile and desktop.
3. Verify the published site reflects the approved main-branch version after any merge.

### P1 — Make learning reliable
1. Audit the ten Foundation English units.
2. Verify answer keys, interactions, progress state and saved writing.
3. Complete English/Dari/Pashto interface and lesson review.
4. Check accessibility, keyboard navigation, text contrast and low-bandwidth performance.

### P2 — Prepare the learner-facing release
1. Finalize the integrated Student Book + Workbook.
2. Publish clear course status, level, schedule and learning expectations.
3. Prepare a safe, minimal learner feedback process only after privacy review.

### P3 — Develop the next platform stage
1. Review existing architecture and Supabase drafts.
2. Build and test in a separate development environment.
3. Validate authentication, database access, RLS, privacy and recovery before production.
4. Introduce accounts and cloud progress only after security and operational readiness.

## 10. Decision and change log

For each significant decision, record its date, decision, reason, files/branches affected, approval status and verification result.

**15 Dec 2026:** A separate draft PR #30 was created from current main to pause third-party learner feedback while privacy handling is reviewed. No merge or production publication was performed.

## 11. How to operate this control record

At the beginning of each substantial NOVARA session:
1. Read this document.
2. Check the live repository, current main commit, open PRs and checks.
3. Update only verified facts.
4. Work on a named branch and keep changes reviewable.
5. Update this document after material decisions or verified changes.
6. Report clearly what is complete, in progress, blocked, unverified and awaiting founder approval.

This document is the project index and control record. Source code, course files, design assets, policy text and historical conversations remain in their original locations and should be linked or indexed here rather than copied blindly.
