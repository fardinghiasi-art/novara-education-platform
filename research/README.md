# NOVARA Education Evidence Observatory
## Afghanistan — Public-source research foundation

**Status:** Research foundation in development  
**Prepared:** 22 December 2026  
**Lead:** Fardin Ghiasi, Founder of NOVARA  
**Scope:** Independent desk research using publicly accessible sources

> NOVARA is an emerging independent educational initiative. This work is not commissioned, approved, endorsed, or validated by the Ministry of Education, UNESCO, UNICEF, or another institution. It is not an official national observatory or an audit of government data.

## Purpose

Create a transparent, reproducible evidence base for understanding what published education statistics in Afghanistan measure, where they can be compared, and where important metadata are missing.

The project does **not** attempt to choose a winning institutional narrative. It separates:
1. access and out-of-school estimates;
2. registration/enrolment;
3. attendance and active participation;
4. completion and retention;
5. learning outcomes.

These are different constructs and must not be substituted for one another.

## Research question

**Under what definitions, reference periods, population coverage and data-quality conditions can Afghanistan's published education indicators be compared responsibly?**

## Verified starting points

| Source | Publicly stated evidence | What it does / does not establish |
|---|---|---|
| UNESCO–UNICEF, 4 Nov 2026 | 53% of primary-school-age children outside formal general education; approximately 6.6 million enrolled in public primary schools in 2025; learning assessment involving more than 55,000 pupils in 34 provinces. | These are different indicators and populations. The headline summary is not a substitute for the technical tables, denominator definitions or assessment documentation. |
| Afghanistan Ministry of Education, 2026 publications/statements | Ministry publications report distinct totals for registered learners, learners described as actively learning, and religious-school learners. | These categories must remain separate until age range, reference period, institution coverage, duplicate handling and operational definitions are documented. |
| UNESCO–UNICEF, 2025 situation report | Discusses the use of enrolment records rather than daily attendance and notes registry-retention and demographic-data limitations. | This is a methodological warning from the 2025 report. It must not be assumed to describe the 2026 calculation unless the 2026 technical documentation confirms it. |
| Ministry EMIS / Annual School Census guidance | Describes administrative education-data collection and validation processes. | A published historical procedure does not prove that every current dataset follows the same process or that all resulting indicators are independently validated. |

## Evidence rules

1. **Source before number.** No statistic enters the evidence register without a retrievable source, publication date and exact wording.
2. **Preserve attribution.** Institutional figures are reported as that institution's published figures unless independently reproduced.
3. **No false arithmetic.** Do not add categories that may overlap or subtract figures with different populations or reference periods.
4. **No silent harmonisation.** If definitions differ, record the difference; do not quietly force a common definition.
5. **Separate fact and interpretation.** Label direct source statements, NOVARA calculations, analytical interpretation and policy proposals distinctly.
6. **Record uncertainty.** Missing metadata, coverage gaps and unresolved contradictions remain visible.
7. **Version every change.** Preserve source versions, access dates, calculation steps and correction history.
8. **Protect learners.** Public outputs use aggregated data only; never publish identifiable child-level information.

## Minimum indicator dictionary

| Indicator | Operational definition required before reporting | Must not be confused with |
|---|---|---|
| Out-of-school rate | Numerator and denominator for a defined official-school-age population, reference year, and specified education scope. | All children not enrolled in one particular provider type. |
| Registered/enrolled | Learners appearing in an administrative register under the source's stated rules and reference date. | Daily attendance or active participation. |
| Active participation | Explicit source-defined activity criterion and observation period. | Registration alone. |
| Attendance rate | Attending learners divided by the eligible enrolled population for a specified day/period and attendance rule. | A one-time registration count. |
| Retention/completion | Cohort, start/end points, transfer treatment and time window specified. | Enrolment stock at one date. |
| Learning proficiency | Assessment instrument, subject, grade, language, sample/coverage, threshold and missing-data handling specified. | School access or attendance. |

## Comparability checklist

For every pair of figures, compare:
- reference year and exact date;
- age range and grade range;
- geographic coverage;
- provider/institution types included and excluded;
- numerator and denominator;
- registration, attendance, participation or learning construct;
- duplicate learner treatment;
- population projection and demographic assumptions;
- missing-data and non-response treatment;
- assessment sampling and proficiency threshold, where relevant.

A pair of figures is marked **comparable** only when the material dimensions align or a documented adjustment is possible. Otherwise mark **partially comparable** or **not comparable**, with reasons.

## Current limitations

- NOVARA has not accessed confidential EMIS microdata.
- No independent field survey, school verification, learner interview or statistical audit has been conducted.
- Public summaries may omit technical annexes and detailed disaggregation.
- The Ministry's 1447 AH annual achievement figures and international estimates use different reporting contexts and may cover different populations and reference periods.
- No new national out-of-school estimate is calculated in this project.
- No claim is made that the 2025 EMIS caveats necessarily apply to the 2026 estimate.

## Work programme

1. Catalogue primary sources and preserve publication versions.
2. Extract exact indicator definitions and metadata.
3. Build a source-by-source comparability matrix.
4. Reproduce only calculations supported by accessible inputs.
5. Publish unresolved questions and limitations.
6. Seek technical review from relevant data owners and independent education statisticians.
7. Publish a public-facing explainer only after the evidence register passes source and calculation checks.

## Primary source links

- UNESCO, Afghanistan Education Situation Report 2026 (4 Nov 2026): https://www.unesco.org/en/articles/more-half-primary-school-age-children-afghanistan-outside-formal-education-unesco-and-unicef-warn
- UNICEF Afghanistan, joint 2026 report release: https://www.unicef.org/afghanistan/press-releases/more-half-primary-school-age-children-afghanistan-outside-formal-education-unesco
- Afghanistan Ministry of Education, official website and publications: https://www.moe.gov.af/
- UNESCO–UNICEF, Afghanistan Education Situation Report 2025: https://articles.unesco.org/sites/default/files/medias/fichiers/2025/10/Afghanistan-eduction-situation-report-2025.pdf
- UNESCO Institute for Statistics, education data and methodology: https://uis.unesco.org/
- UNICEF Data, education indicators and methodology: https://data.unicef.org/topic/education/


## Working research files

- [Source register](source-register.csv) — source-attributed claims and verification caveats.
- [Data dictionary](DATA_DICTIONARY.md) — field definitions and comparability rules.
- [Comparability matrix](comparability-matrix.csv) — initial indicator-pair assessments; unresolved pairs remain explicitly undetermined.
- [Structural validator](validate_source_register.py) — checks CSV structure and required metadata; it does not certify the underlying data.
- [Technical review log](technical-review-log.md) — records what was directly checked, what remains inaccessible or unverified, and the current comparability decisions.

The register currently contains nine source records. The three UNESCO–UNICEF public-release claims have been checked against the primary public release. Ministry learner figures have been located in an official Ministry-domain indexed release and attributed to its 1447 AH annual reporting context; however, the page could not be opened directly and no underlying statistical table or operational definitions were inspected. The Ministry's separate report index lists a first-quarter 1405 operational-plan PDF, but that file was not accessible in this review. These figures remain methodologically unverified. The comparison matrix is an initial screening, not a final statistical reconciliation.

## Citation

Ghiasi, F. (2026). *NOVARA Education Evidence Observatory: Afghanistan — Public-source research foundation*. NOVARA, independent educational initiative. Working research documentation; not peer reviewed.
