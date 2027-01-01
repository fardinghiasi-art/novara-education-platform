# NOVARA Public Learning Pilot — Release Plan

**Purpose:** Prepare the existing NOVARA website as a public, open-access learning pilot before considering learner accounts, cloud progress sync, or paid infrastructure.

## Release principle
Anyone should be able to discover NOVARA, open the Learning Hub, and study the available lessons without creating an account. The current pilot is a public learning resource, not a complete school, accredited institution, or organization-backed program.

## Current public assets
- Main website: https://fardinghiasi-art.github.io/novara-education-platform/
- Learning Hub: https://fardinghiasi-art.github.io/novara-education-platform/learning-hub.html
- Foundation English Module 01: https://fardinghiasi-art.github.io/novara-education-platform/foundation-course.html
- The Foundation English pilot has 10 units.
- Interface options include English, Dari, and Pashto.
- Practice and progress tracking run in the learner's browser; progress is not synchronized across devices or accounts.

## Release workstream

### 1. Public access and reliability
- [x] Keep the Learning Hub and course pages accessible without registration.
- [x] Keep the existing GitHub Pages public entry point.
- [x] Provide a sitemap and robots.txt.
- [x] Run a source-level audit of internal page links, skip links, main landmarks, image alt text and external-link safety attributes.
- [ ] Verify every sitemap URL and page directly against the deployed site; the GitHub Pages build succeeds, but independent live-page inspection is still outstanding.
- [ ] Confirm mobile layout and operation on a slow connection.
- [ ] Check keyboard navigation, visible focus, and screen-reader labels.

### 2. Search discoverability
- [x] Add canonical URLs and basic page descriptions to key pages.
- [x] Publish a sitemap and reference it from robots.txt.
- [ ] Add and verify the site in Google Search Console.
- [ ] Review page titles, descriptions, headings, and social preview metadata.
- [ ] Create distinct indexable URLs for language-specific pages before claiming that each language has independently optimized search pages. The current language switcher changes interface text on the same page; it does not by itself create separate language URLs.

### 3. Learning quality
- [x] Publish the 10-unit Foundation English pilot.
- [x] Align assessment question counts, option structure and answer-key bounds across English, Dari and Pashto through automated CI checks.
- [x] Provide a ten-question Unit 10 review with a 7/10 pass threshold.
- [ ] Obtain native-speaker review of Dari and Pashto interface and instructional translations.
- [ ] Obtain educator review of lesson sequence, explanations, examples, and assessment.
- [ ] Record corrections and version the learning materials.
- [ ] Test browser-based speech synthesis controls and graceful fallback behavior across supported browsers; the current Listen controls use device-provided voices, not recorded native-speaker audio.

### 4. Privacy and responsible presentation
- [x] Do not require accounts for the public pilot.
- [x] Keep learner progress local to the browser.
- [x] Publish a plain-language privacy and data-use notice describing local storage and its limits.
- [x] Pause the third-party feedback form pending privacy review; no external feedback form is active in the current pilot.
- [ ] Review third-party assets, attribution, and image rights.
- [ ] Keep planned features clearly labeled as planned or in development.
- [ ] Do not imply accreditation, institutional partnership, endorsement, or measured learning impact without evidence and written authorization.

### 5. Organization-ready presentation
- [x] Prepare a concise project brief describing purpose, audience, current pilot, limitations, and opportunities for review or collaboration.
- [ ] Prepare an educator feedback route that does not collect sensitive learner information.
- [ ] Gather documented, consent-based pilot feedback before making impact claims.
- [ ] Preserve NOVARA's independent identity and clarify ownership and maintenance responsibilities before any transfer or donation.

## Deferred — not required for this public pilot
- Supabase or another hosted database.
- Learner registration and sign-in.
- Cross-device progress synchronization.
- Personal learner dashboards.
- Paid domain or hosting.

These can be considered later if a demonstrated need, a maintenance plan, and appropriate privacy safeguards justify them.

## Completed public identity and privacy work
- [x] Publish a visitor-facing official links directory for the website, Learning Hub, course, founder biography and confirmed founder social profiles.
- [x] Connect the public links directory and privacy notice from the main website footer.
- [x] Add the new public pages to the sitemap.
- [x] Update the repository README so the public website and learner entry point are clearly distinguished from the technical repository.
- [ ] Visually verify the latest pages on a real browser and mobile device; Pages deployment jobs have succeeded, but independent live-page inspection is still outstanding.

## Verification record — 1 January 2027
- Added the public publication page `foundation-module-01.html` to `sitemap.xml` (16 unique URLs; no duplicate entries).
- Change commit: `d22d17768145dccf312f45327687f5b85f02ecfb`.
- Automated checks associated with that commit completed successfully:
  - Cross-browser and responsive QA, run `53171510300` (browser-compatibility job passed).
  - Public-site JavaScript validation, run `53171510265` (JavaScript, storage fallback, local links, sitemap targets, and multilingual founder rendering checks passed).
- These are automated repository checks. They do not establish that every page is currently reachable on the public deployment, that a physical iPhone has been tested, or that translations and learning content have received independent expert review.
- Direct live-site inspection from this review was unavailable; deployment visibility and Google indexing remain unconfirmed here.

## Release status
This document is a work plan, not a claim that all checks have passed. The public pilot should be described as an evolving independent educational initiative until the outstanding content, accessibility, privacy, and operational reviews are completed.
