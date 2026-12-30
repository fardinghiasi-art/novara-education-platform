#!/usr/bin/env python3
"""Read-only smoke checks for the public NOVARA GitHub Pages site."""
from __future__ import annotations

import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from urllib.parse import urlparse

BASE = "https://fardinghiasi-art.github.io/novara-education-platform/"
ROBOTS = BASE + "robots.txt"
SITEMAP = BASE + "sitemap.xml"
TIMEOUT_SECONDS = 25
RETRIES = 3
NAMESPACE = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}


def fetch(url: str) -> tuple[bytes, str]:
    last_error: Exception | None = None
    for attempt in range(RETRIES):
        try:
            request = urllib.request.Request(
                url,
                headers={"User-Agent": "NOVARA-Public-Site-Smoke-Check/1.0"},
            )
            with urllib.request.urlopen(request, timeout=TIMEOUT_SECONDS) as response:
                status = response.status
                content_type = response.headers.get("Content-Type", "")
                body = response.read(2_000_000)
            if status != 200:
                raise RuntimeError(f"HTTP {status}")
            return body, content_type
        except (urllib.error.URLError, TimeoutError, RuntimeError) as exc:
            last_error = exc
            if attempt < RETRIES - 1:
                time.sleep(2 ** attempt)
    raise RuntimeError(f"Failed after {RETRIES} attempts: {last_error}")


def main() -> int:
    failures: list[str] = []
    checked = 0

    try:
        robots, _ = fetch(ROBOTS)
        robots_text = robots.decode("utf-8", errors="replace")
        if SITEMAP not in robots_text:
            failures.append("robots.txt does not reference the expected sitemap.xml")
    except Exception as exc:
        failures.append(f"robots.txt: {exc}")

    try:
        sitemap_bytes, sitemap_type = fetch(SITEMAP)
        if "xml" not in sitemap_type.lower() and not sitemap_bytes.lstrip().startswith(b"<?xml"):
            failures.append(f"sitemap.xml has unexpected content type: {sitemap_type}")
        root = ET.fromstring(sitemap_bytes)
        urls = [node.text.strip() for node in root.findall("sm:url/sm:loc", NAMESPACE) if node.text]
        if not urls:
            failures.append("sitemap.xml contains no page URLs")
        if len(urls) != len(set(urls)):
            failures.append("sitemap.xml contains duplicate URLs")
    except Exception as exc:
        failures.append(f"sitemap.xml: {exc}")
        urls = []

    expected_host = urlparse(BASE).netloc
    expected_path_prefix = urlparse(BASE).path
    for url in urls:
        parsed = urlparse(url)
        if parsed.scheme != "https" or parsed.netloc != expected_host or not parsed.path.startswith(expected_path_prefix):
            failures.append(f"Unexpected URL outside the NOVARA Pages site: {url}")
            continue
        try:
            body, content_type = fetch(url)
            if "text/html" not in content_type.lower():
                failures.append(f"{url}: expected HTML, received {content_type}")
                continue
            html = body.decode("utf-8", errors="replace").lower()
            if "<title" not in html or "</title>" not in html:
                failures.append(f"{url}: page title is missing")
                continue
            if "<html" not in html:
                failures.append(f"{url}: HTML document root is missing")
                continue
            checked += 1
            print(f"PASS {url}")
        except Exception as exc:
            failures.append(f"{url}: {exc}")

    print(f"\nChecked {checked} of {len(urls)} sitemap pages.")
    if failures:
        print("\nSMOKE CHECK FAILED:")
        for failure in failures:
            print(f"- {failure}")
        return 1
    print("NOVARA public-site smoke checks passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
