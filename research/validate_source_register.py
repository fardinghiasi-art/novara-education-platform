#!/usr/bin/env python3
"""Structural validator for NOVARA's public-source education evidence register.

Run from the repository root:
    python research/validate_source_register.py

This checks CSV structure and required metadata only. It does not verify source
truth, methodology, statistical validity, or comparability.
"""
from __future__ import annotations

import csv
import re
import sys
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

REGISTER = Path(__file__).with_name("source-register.csv")
REQUIRED = [
    "record_id", "source_owner", "source_title", "publication_date",
    "indicator_or_claim", "reported_value", "population_or_scope",
    "reference_period", "measurement_type", "verification_status",
    "comparability_note", "source_url",
]
DATE_RE = re.compile(r"^\\d{4}-\\d{2}-\\d{2}$")


def main() -> int:
    errors: list[str] = []
    if not REGISTER.exists():
        print(f"ERROR: register not found: {REGISTER}")
        return 2

    with REGISTER.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.reader(handle, strict=True)
        try:
            headers = next(reader)
        except StopIteration:
            print("ERROR: register is empty")
            return 2

        missing = [field for field in REQUIRED if field not in headers]
        if missing:
            errors.append("Missing required columns: " + ", ".join(missing))
        if len(headers) != len(set(headers)):
            errors.append("Duplicate column names found")

        id_index = headers.index("record_id") if "record_id" in headers else None
        date_index = headers.index("publication_date") if "publication_date" in headers else None
        url_index = headers.index("source_url") if "source_url" in headers else None
        seen: set[str] = set()
        row_count = 0

        for line_number, row in enumerate(reader, start=2):
            row_count += 1
            if len(row) != len(headers):
                errors.append(
                    f"Line {line_number}: expected {len(headers)} columns, found {len(row)}"
                )
                continue

            for field in REQUIRED:
                if field in headers and not row[headers.index(field)].strip():
                    errors.append(f"Line {line_number}: required field '{field}' is empty")

            if id_index is not None:
                record_id = row[id_index].strip()
                if record_id in seen:
                    errors.append(f"Line {line_number}: duplicate record_id '{record_id}'")
                seen.add(record_id)

            if date_index is not None:
                published = row[date_index].strip()
                if DATE_RE.fullmatch(published):
                    try:
                        date.fromisoformat(published)
                    except ValueError:
                        errors.append(f"Line {line_number}: invalid calendar date '{published}'")
                elif published.lower() != "date to be confirmed":
                    errors.append(
                        f"Line {line_number}: publication_date must be YYYY-MM-DD "
                        "or 'date to be confirmed'"
                    )

            if url_index is not None:
                source_url = row[url_index].strip()
                parsed = urlparse(source_url)
                if parsed.scheme not in {"http", "https"} or not parsed.netloc:
                    errors.append(f"Line {line_number}: invalid source_url '{source_url}'")

    if errors:
        print("FAIL — structural issues found:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"PASS — {row_count} records; {len(headers)} columns; IDs unique.")
    print("NOTE — structural validation only; no source or statistical verification.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
