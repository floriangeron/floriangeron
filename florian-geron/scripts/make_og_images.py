#!/usr/bin/env python3
"""Create the 1200x630 JPEG link-preview images used by pageMeta().

Finds every ogImage("...") call in app/ and writes public/og/<name>.jpg from
that photo: the 1800px WebP in public/img/ for a photo key, or the file itself
for a path such as "/_DSC2733.jpg". Existing up-to-date images are skipped.
JPEG is used because not every app shows WebP previews.

Usage (from the florian-geron folder):
    python3 scripts/make_og_images.py
"""

import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

WIDTH, HEIGHT = 1200, 630


def slug(source: str) -> str:  # keep in sync with ogImage() in app/lib/meta.ts
    source = re.sub(r"\.[a-z]+$", "", source.lstrip("/"), flags=re.I)
    return re.sub(r"[^A-Za-z0-9]+", "-", source).strip("-")


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    manifest = json.loads((root / "app/data/images.json").read_text())
    sources = set()
    for path in (root / "app").rglob("*.ts*"):
        sources.update(re.findall(r'ogImage\(\s*"([^"]+)"\s*\)', path.read_text()))
    out_dir = root / "public/og"
    out_dir.mkdir(parents=True, exist_ok=True)
    made = 0
    for source in sorted(sources):
        if source.startswith("/"):
            src = root / "public" / source.lstrip("/")
        elif source in manifest:
            biggest = max(manifest[source]["v"], key=int)
            src = root / f"public/img/{source}-{biggest}.webp"
        else:
            print(f"Unknown photo {source!r}: run optimize_images.py first", file=sys.stderr)
            return 1
        dest = out_dir / f"{slug(source)}.jpg"
        if dest.exists() and dest.stat().st_mtime >= src.stat().st_mtime:
            continue
        with Image.open(src) as img:
            img = ImageOps.exif_transpose(img).convert("RGB")
            # Fill 1200x630; for portrait photos keep the upper part, where faces usually are.
            img = ImageOps.fit(img, (WIDTH, HEIGHT), Image.LANCZOS, centering=(0.5, 0.35))
            img.save(dest, "JPEG", quality=82, optimize=True, progressive=True)  # no EXIF/GPS
        made += 1
        print(f"{source} -> {dest.relative_to(root)}")
    print(f"{made} preview image(s) written, {len(sources) - made} already up to date.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
