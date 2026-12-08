"""Build Hugo with date-dependent URLs without modifying the post bundles."""

import argparse
import csv
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
POST = re.compile(r"content/posts/([a-z0-9-]+)/index\.(cs|en)\.md")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--clock", type=datetime.fromisoformat, help="Override the build time (ISO 8601).")
    parser.add_argument("--destination", default="public", help="Hugo output directory.")
    args = parser.parse_args()
    clock = args.clock or datetime.now(timezone.utc)
    if clock.tzinfo is None:
        parser.error("--clock requires a timezone")
    destination = ROOT / args.destination
    hugo = ["hugo", "--clock", clock.isoformat()]
    listing = subprocess.check_output([*hugo, "list", "all"], cwd=ROOT, text=True)
    cascade = []
    for page in csv.DictReader(listing.splitlines(keepends=True)):
        match = POST.fullmatch(page["path"])
        if not match or page["draft"] == "true":
            continue
        slug, lang = match.groups()
        preview = f"/preview/{slug}/"
        rule = {"target": {
            "kind": "page",
            "path": f"/posts/{slug}",
            "sites": {"matrix": {"languages": lang}},
        }}
        if datetime.fromisoformat(page["date"]) > clock:
            # URLs are site-relative, whereas Hugo prefixes aliases with the language.
            rule["url"] = f"/en{preview}" if lang == "en" else preview
            rule["build"] = {"list": "never"}
        else:
            rule["aliases"] = [preview]
        cascade.append(rule)

    with TemporaryDirectory() as tmp:
        config = Path(tmp) / "preview.json"
        config.write_text(json.dumps({"cascade": cascade}), encoding="utf-8")
        subprocess.run(
            [*hugo, "--config", f"hugo.toml,{config}", "--destination", str(destination),
             "--minify", "--gc", "--cleanDestinationDir"],
            cwd=ROOT,
            check=True,
        )

    # Hugo writes an empty file even when the term layout emits nothing.
    for tags in (destination / "tags", destination / "en" / "tags"):
        for index in tags.glob("*/index.html"):
            if index.stat().st_size == 0:
                index.unlink()


if __name__ == "__main__":
    main()
