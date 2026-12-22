#!/usr/bin/env python3
"""Structural validator for NOVARA's public-source education evidence register.

Run from the repository root:
    python research/validate_source_register.py

This script checks metadata structure only. It does not verify source truth,
methodology, statistical validity, or comparability.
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
    "record_id",
    "source_owner",
    "source_title",
    "publication_date",
    "indicator_or_claim",
    "reported_value",
    "population_or_scope",
    "reference_period",
    "measurement_type",
    "verification_status",
    "comparability_note",
    "source_url",
]
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def main() -> int:
    errors: list[str] = []
    if not REGISTER.exists():
        print(f"ERROR: register not found: {REGISTER}")
        return 2

    with REGISTER.open("r", encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        headers = reader.fieldnames or []
        missing_headers = [field for field in REQUIRED if field not in headers]
        if missing_headers:
            errors.append("Missing required columns: " + ", ".join(missing_headers))

        seen: set[str] = set()
        row_count = 0
        for line_number, row in enumerate(reader, start=2):
            row_count += 1
            for field in REQUIRED:
                if field in row and not (row.get(field) or "").strip():
                    errors.append(f"Line {line_number}: required field '{field}' is empty")

            record_id = (row.get("record_id") or "").strip()
            if record_id:
                if record_id in seen:
                    errors.append(f"Line {line_number}: duplicate record_id '{record_id}'")
                seen.add(record_id)

            published = (row.get("publication_date") or "").strip()
            if DATE_RE.match(published):
                try:
                    date.fromisoformat(published)
                except ValueError:
                    errors.append(f"Line {line_number}: invalid calendar date '{published}'")
            elif published and published.lower() != "date to be confirmed":
                errors.append(
                    f"Line {line_number}: publication_date must be YYYY-MM-DD "
                    "or 'date to be confirmed'"
                )

            source_url = (row.get("source_url") or "").strip()
            parsed = urlparse(source_url)
            if source_url and (parsed.scheme not in {"http", "https"} or not parsed.netloc):
                errors.append(f"Line {line_number}: invalid source_url '{source_url}'")

    if errors:
        print("FAIL — structural issues found:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"PASS — {row_count} records; required columns present; IDs unique.")
    print("NOTE — this is a structural check, not source or statistical verification.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
