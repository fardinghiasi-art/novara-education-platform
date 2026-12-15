# NOVARA Multilingual Expansion Plan

**Status:** Planning proposal — 15 December 2026  
**Current public interface:** English, Dari, Pashto  
**Proposed additions:** Simplified Chinese (简体中文, zh-CN) and German (Deutsch, de-DE)

## 1. Decision and scope

NOVARA should add Chinese and German as complete interface locales, not as selector-only options. A language must not be labelled available until the home page, Learning Hub, Foundation course interface, lesson guidance, activities, assessment feedback, privacy notice and essential navigation have been reviewed in that language.

Initial Chinese release should use **Simplified Chinese (zh-CN)**. Traditional Chinese (zh-TW / zh-HK) can be considered as a later, separately reviewed locale. German should use standard contemporary German (de-DE), with consistent formal or neutral learner-facing address.

## 2. Language architecture

Use stable locale identifiers consistently across all pages:

| Locale | Display name | HTML lang | Direction |
|---|---|---|---|
| en | English | en | ltr |
| fa | دری | fa-AF | rtl |
| ps | پښتو | ps-AF | rtl |
| zh-CN | 简体中文 | zh-CN | ltr |
| de-DE | Deutsch | de-DE | ltr |

The existing `novara-language` browser preference should remain the single preference key across pages. Existing values `en`, `fa` and `ps` must remain backward-compatible. Locale switching must set the correct `document.documentElement.lang` and `dir`; Chinese and German are left-to-right.

## 3. Implementation phases

### Phase A — Locale foundation
- Add locale metadata and a shared language-selector specification.
- Audit every page that has a language selector, including the home page, Learning Hub and Foundation course.
- Keep the current three languages unchanged.
- Do not expose Chinese or German as fully available until the relevant content has passed review.
- Preserve saved progress and language preference when a learner changes interface language.

### Phase B — Website interface
- Translate navigation, headings, descriptions, buttons, status labels, privacy notice, accessibility labels and footer content.
- Update SEO metadata and structured-data `inLanguage` values only when translations are published.
- Review typography, line wrapping, font fallbacks and mobile layouts for Chinese and German.
- Keep brand names, course titles and English-learning examples consistent.

### Phase C — Foundation English Module 01
- Translate the course introduction, unit titles, learning objectives, explanations, vocabulary meanings, independent tasks, quiz prompts, answer feedback, progress controls and completion messages.
- Keep English target-language examples in English where they are the object of study; translate their explanations and instructions.
- Translate all ten units and all answer choices consistently. Do not translate only headings while leaving quiz content or error messages in English.
- Preserve the instructional level and avoid changing the English learning objectives during translation.

### Phase D — Quality assurance and release
- Review Chinese with a qualified Simplified Chinese educator/editor and German with a qualified German-language educator/editor.
- Check grammar, terminology, punctuation, reading level and educational appropriateness.
- Test every selector, saved preference, progress state, quiz, feedback state, browser storage behaviour and mobile layout.
- Use a staged preview and obtain approval before merging or publishing.

## 4. Translation and editorial rules

- Machine translation may be used as a first draft only; it is not final approval.
- Maintain a shared glossary for recurring educational terms (unit, lesson, learning objective, practice, assessment, progress, independent task).
- Keep English examples and target vocabulary intact when learners are expected to practise English.
- Use natural, age-appropriate, plain language rather than literal word-for-word translation.
- Do not claim a locale is complete while any essential learner flow remains untranslated.
- Do not change existing course content, scoring, learner data or privacy behaviour as a side effect of localization.

## 5. Technical risks to test

- The home page uses a translation dictionary in `script.js`; Learning Hub and Foundation course maintain their own translation dictionaries. All three must be updated coherently.
- The Foundation course has many lesson-specific fields and task choices; a partial dictionary can silently fall back to English.
- Locale changes must not reset or corrupt progress saved in browser storage.
- Chinese fonts need reliable system fallbacks; German text needs layouts that tolerate longer words and compound nouns.
- The current right-to-left rules must apply only to Dari and Pashto, not to Chinese or German.

## 6. Release acceptance checklist

- [ ] Chinese (Simplified) and German are available on all public page selectors.
- [ ] All essential website interface strings are translated.
- [ ] All ten Foundation units have complete learner-facing translations.
- [ ] Quiz questions, answer choices, feedback and pass thresholds behave correctly.
- [ ] HTML language and direction metadata are correct on every page.
- [ ] Language preference persists across pages and does not affect saved progress.
- [ ] Mobile and desktop layouts pass visual checks.
- [ ] Qualified language reviewers have approved the text.
- [ ] Privacy and accessibility notices are available in each released language.
- [ ] A reviewed release is merged only after explicit owner approval.

## 7. Current release status

This document records the requested expansion and the proposed implementation sequence. It does **not** mean Chinese or German is already available on the public website. The existing English, Dari and Pashto experiences remain the current supported interface languages until the new locales pass the acceptance checklist.
