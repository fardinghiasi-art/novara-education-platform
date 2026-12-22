# Evidence Register Data Dictionary

**Version:** 1.0  
**Status:** Working research specification  
**Applies to:** `research/source-register.csv`

This dictionary defines the minimum metadata for each source-attributed claim. It does not certify the underlying statistic.

| Field | Required | Meaning | Entry rule |
|---|---:|---|---|
| `record_id` | Yes | Stable unique identifier for one claim. | Use a unique ID such as `AFG-UN-001`; do not reuse IDs after correction. |
| `source_owner` | Yes | Institution or publisher responsible for the source. | Preserve the publisher's identity; distinguish original publisher from media reporting. |
| `source_title` | Yes | Exact or clearly identifiable publication/page title. | Do not use a generic homepage as a substitute for the cited publication. |
| `publication_date` | Yes | Date the source was published. | ISO date `YYYY-MM-DD`; if unknown, use `date to be confirmed` and keep the record provisional. |
| `indicator_or_claim` | Yes | What the source says it measures. | Keep the source's own construct; do not silently relabel enrolment as attendance. |
| `reported_value` | Yes | Value exactly as reported or a concise non-numeric description. | Preserve approximation words and units; no derived values in this field. |
| `population_or_scope` | Yes | People, age/grade range, provider type and geography covered. | State unknown dimensions explicitly as requiring verification. |
| `reference_period` | Yes | Time period the value describes. | Separate publication date from reference period. |
| `measurement_type` | Yes | Construct class, e.g. enrolment, attendance, out-of-school estimate, assessment coverage. | Choose the closest literal measurement type; never infer a different construct. |
| `verification_status` | Yes | What NOVARA has actually checked. | Use one of: `Primary source page checked`, `Primary document checked`, `Secondary report only`, `Source inaccessible`, `Pending review`. Add the remaining caveat in the same field if needed. |
| `comparability_note` | Yes | Main reason the claim can or cannot be compared with another. | Name mismatched population, time, provider, denominator, method or construct. |
| `source_url` | Yes | Direct URL to the exact source. | Prefer the publication/page URL, not an institutional homepage. |

## Comparability status (assigned in a separate analysis table)

- **Comparable:** all material dimensions align, or a documented adjustment is possible.
- **Partially comparable:** some dimensions align, but a material difference remains.
- **Not comparable:** the constructs or populations differ materially.
- **Undetermined:** essential metadata have not yet been obtained.

A missing definition is not evidence that two values are equivalent. Do not calculate a combined total, difference, ratio or trend until the numerator, denominator, coverage and reference period have been checked.

## Quality-control rule

The accompanying validator checks structural completeness only: headers, empty required fields, duplicate record IDs, ISO publication dates when supplied, and URL shape. A passing validation means the CSV is structurally consistent; it does **not** mean the statistics are true, comparable, representative or independently audited.
