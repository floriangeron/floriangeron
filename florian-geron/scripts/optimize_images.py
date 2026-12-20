#!/usr/bin/env python3
"""Turn original photos into small, web-ready WebP files.

For every image under SRC (default: originals/) this writes up to two
versions under OUT (default: public/img/), keeping the folder structure:

    originals/travel/thailand/pai/hike1.JPG
      -> public/img/travel/thailand/pai/hike1-800.webp
      -> public/img/travel/thailand/pai/hike1-1800.webp

The number is the longest edge in pixels. A photo is never enlarged, so a small
photo gets fewer versions. Every output:
  * is rotated the way the camera meant it (EXIF orientation applied),
  * has all metadata removed, including GPS location (the colour profile is kept),
  * is listed in app/data/images.json with its width and height, which the
    <Photo> component uses for srcset and to reserve space while loading.

Photos that already have up-to-date output are skipped, so rerunning is fast.
SRC only needs new or changed photos: photos converted earlier stay in the
manifest as long as their WebP files exist. To remove a photo, delete its WebP
files and rerun.

Usage (from the florian-geron folder):
    python3 -m pip install -r scripts/requirements.txt
    python3 scripts/optimize_images.py
    python3 scripts/optimize_images.py --src public/images   # one-off migration
"""

from __future__ import annotations

import argparse
import json
import os
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

try:  # HEIC/HEIF photos from iPhones; optional
    import pillow_heif

    pillow_heif.register_heif_opener()
except ImportError:
    pillow_heif = None

SIZES = (800, 1800)  # longest edge, in pixels
QUALITY = 78  # photos
QUALITY_GRAPHIC = 90  # PNGs (maps, logos): text and lines need more quality
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff"}


def variant_path(out_dir: Path, key: str, size: int) -> Path:
    return out_dir / f"{key}-{size}.webp"


def convert(job: tuple[str, str, str, str]) -> tuple[str, dict]:
    src_str, key, out_str, ext = job
    src, out_dir = Path(src_str), Path(out_str)

    with Image.open(src) as opened:
        icc = opened.info.get("icc_profile")
        img = ImageOps.exif_transpose(opened)  # bake rotation into the pixels
        has_alpha = img.mode in ("RGBA", "LA") or (
            img.mode == "P" and "transparency" in img.info
        )
        img = img.convert("RGBA" if has_alpha else "RGB")

    width, height = img.size
    longest = max(width, height)
    quality = QUALITY_GRAPHIC if ext == ".png" else QUALITY

    # Every size below the original, plus the original size if it is smaller
    # than the largest target (so a 1000px image gets 800 and 1000, not 1600).
    targets = [s for s in SIZES if s < longest]
    if longest <= SIZES[-1] and longest not in targets:
        targets.append(longest)
    labels = {}
    for target in targets:
        label = min((s for s in SIZES if s >= target), default=SIZES[-1])
        if label in labels:
            continue
        resized = img.copy()
        resized.thumbnail((target, target), Image.LANCZOS)
        dest = variant_path(out_dir, key, label)
        dest.parent.mkdir(parents=True, exist_ok=True)
        save_args = {"quality": quality, "method": 6}
        if icc:
            save_args["icc_profile"] = icc  # colour profile only; no EXIF/GPS
        resized.save(dest, "WEBP", **save_args)
        labels[label] = resized.size[0]

    # w/h of the largest version: the aspect ratio is what the page needs.
    biggest = max(labels)
    ratio = labels[biggest] / width
    entry = {
        "w": labels[biggest],
        "h": round(height * ratio),
        # size label -> real pixel width, for srcset "w" descriptors
        "v": {str(k): labels[k] for k in sorted(labels)},
    }
    return key, entry


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--src", default="originals", help="folder with original photos")
    parser.add_argument("--out", default="public/img", help="folder for WebP output")
    parser.add_argument("--manifest", default="app/data/images.json")
    parser.add_argument("--force", action="store_true", help="redo every photo")
    args = parser.parse_args()

    src_dir, out_dir = root / args.src, root / args.out
    manifest_path = root / args.manifest
    if not src_dir.is_dir():
        print(f"Source folder not found: {src_dir}", file=sys.stderr)
        return 1

    manifest: dict = {}
    if manifest_path.exists() and not args.force:
        manifest = json.loads(manifest_path.read_text())

    jobs, seen, skipped = [], {}, 0
    for path in sorted(src_dir.rglob("*")):
        ext = path.suffix.lower()
        if not path.is_file() or ext not in EXTENSIONS:
            continue
        if ext in (".heic", ".heif") and pillow_heif is None:
            print(f"Skipping {path} (pip install pillow-heif for HEIC)", file=sys.stderr)
            continue
        key = path.relative_to(src_dir).with_suffix("").as_posix()
        if key in seen:
            print(f"Name clash: {seen[key]} and {path} both become {key}", file=sys.stderr)
            return 1
        seen[key] = path

        entry = manifest.get(key)
        if entry and not args.force:
            outputs = [variant_path(out_dir, key, int(label)) for label in entry["v"]]
            src_time = path.stat().st_mtime
            if all(o.exists() and o.stat().st_mtime >= src_time for o in outputs):
                skipped += 1
                continue
        jobs.append((str(path), key, str(out_dir), ext))

    before = sum(Path(j[0]).stat().st_size for j in jobs)
    with ProcessPoolExecutor() as pool:
        for i, (key, entry) in enumerate(pool.map(convert, jobs, chunksize=2), 1):
            manifest[key] = entry
            print(f"[{i}/{len(jobs)}] {key}")

    # Keep photos converted earlier even when their original is not in SRC
    # (originals live outside git, so SRC may hold only new photos). Drop an
    # entry only once its WebP files are gone too, i.e. the photo was removed.
    manifest = {
        k: manifest[k]
        for k in sorted(manifest)
        if k in seen
        or all(variant_path(out_dir, k, int(label)).exists() for label in manifest[k]["v"])
    }
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(json.dumps(manifest, indent=1) + "\n")

    after = sum(
        variant_path(out_dir, j[1], int(label)).stat().st_size
        for j in jobs
        for label in manifest[j[1]]["v"]
    )
    mb = 1024 * 1024
    print(
        f"\nConverted {len(jobs)} photos ({before / mb:.0f} MB -> {after / mb:.0f} MB "
        f"across all sizes), skipped {skipped} already up to date."
    )
    print(f"Manifest: {manifest_path.relative_to(root)} ({len(manifest)} photos)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
