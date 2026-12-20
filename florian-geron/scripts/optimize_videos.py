#!/usr/bin/env python3
"""Turn camera videos (timelapses, short loops) into small, web-ready MP4 files.

For every video under SRC (default: originals/) this writes, under OUT
(default: public/video/), keeping the folder structure:

    originals/travel/indonesia/rinjani/sunrise.MP4
      -> public/video/travel/indonesia/rinjani/sunrise-1280.mp4
      -> public/video/travel/indonesia/rinjani/sunrise-1920.mp4
      -> public/video/travel/indonesia/rinjani/sunrise-1280.webp   (poster)
      -> public/video/travel/indonesia/rinjani/sunrise-1920.webp   (poster)

The number is the longest edge in pixels; a video is never enlarged. Every
MP4 is H.264 (plays in every browser, unlike the H.265 many cameras record),
has no sound, at most 30 frames per second, starts playing before it has fully
downloaded (faststart), and has all metadata removed, including GPS location.
The poster is the first frame, shown until the video plays.

Each video is listed in app/data/videos.json, which the <AnimatedPhoto>
component reads. Videos already converted are skipped, and videos whose
original is no longer in SRC stay listed as long as their files exist, just
like scripts/optimize_images.py.

Needs ffmpeg (on a Mac: brew install ffmpeg) and Pillow
(python3 -m pip install -r scripts/requirements.txt).

Usage (from the florian-geron folder):
    python3 scripts/optimize_videos.py
    python3 scripts/optimize_videos.py --crf 30   # smaller files, lower quality
"""

from __future__ import annotations

import argparse
import io
import json
import shutil
import subprocess
import sys
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is missing: python3 -m pip install -r scripts/requirements.txt")

SIZES = (1280, 1920)  # longest edge, in pixels
CRF = 26  # H.264 quality: lower is better and bigger; 18-30 is sensible
MAX_FPS = 30
EXTENSIONS = {".mp4", ".mov", ".m4v", ".mkv", ".avi"}


def variant_path(out_dir: Path, key: str, size: int, ext: str = "mp4") -> Path:
    return out_dir / f"{key}-{size}.{ext}"


def probe(src: Path) -> tuple[int, int, float]:
    """Width and height as displayed (rotation applied), and duration in seconds."""
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
         "stream=width,height:stream_side_data=rotation:stream_tags=rotate:format=duration",
         "-of", "json", str(src)],
        check=True, capture_output=True, text=True,
    ).stdout
    info = json.loads(out)
    stream = info["streams"][0]
    width, height = stream["width"], stream["height"]
    rotation = stream.get("tags", {}).get("rotate")
    for side in stream.get("side_data_list", []):
        rotation = side.get("rotation", rotation)
    if rotation is not None and abs(int(float(rotation))) % 180 == 90:
        width, height = height, width  # filmed upright: shown portrait
    return width, height, float(info["format"].get("duration", 0))


def encode(src: Path, dest: Path, target: int, crf: int) -> None:
    # Fit the longest edge into target; -2 keeps the other edge even, as H.264 needs.
    scale = (f"scale='if(gte(iw,ih),min({target},iw),-2)':"
             f"'if(gte(iw,ih),-2,min({target},ih))'")
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", str(src),
         "-vf", scale, "-fpsmax", str(MAX_FPS),
         "-c:v", "libx264", "-preset", "slow", "-crf", str(crf),
         "-pix_fmt", "yuv420p", "-profile:v", "high",
         "-an", "-map_metadata", "-1", "-map_chapters", "-1",
         "-movflags", "+faststart", str(dest)],
        check=True,
    )


def poster(video: Path, dest: Path) -> None:
    # ffmpeg hands over the first frame as PNG, which every ffmpeg build can
    # write; Pillow makes the WebP (Homebrew's ffmpeg has no WebP encoder).
    png = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(video), "-frames:v", "1",
         "-c:v", "png", "-f", "image2pipe", "-"],
        check=True, capture_output=True,
    ).stdout
    with Image.open(io.BytesIO(png)) as frame:
        frame.convert("RGB").save(dest, "WEBP", quality=78, method=6)


def convert(src: Path, key: str, out_dir: Path, crf: int) -> dict:
    width, height, duration = probe(src)
    longest = max(width, height)
    targets = [s for s in SIZES if s < longest]
    if longest <= SIZES[-1] and longest not in targets:
        targets.append(longest)

    labels = {}
    for target in targets:
        label = min((s for s in SIZES if s >= target), default=SIZES[-1])
        if label in labels:
            continue
        dest = variant_path(out_dir, key, label)
        dest.parent.mkdir(parents=True, exist_ok=True)
        encode(src, dest, target, crf)
        poster(dest, variant_path(out_dir, key, label, "webp"))
        w, _, _ = probe(dest)
        labels[label] = w

    biggest = max(labels)
    return {
        "w": labels[biggest],
        "h": round(height * labels[biggest] / width),
        "d": round(duration, 1),
        # size label -> real pixel width, so the page can pick the right file
        "v": {str(k): labels[k] for k in sorted(labels)},
    }


def outputs(out_dir: Path, key: str, entry: dict) -> list[Path]:
    return [variant_path(out_dir, key, int(label), ext)
            for label in entry["v"] for ext in ("mp4", "webp")]


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--src", default="originals", help="folder with original videos")
    parser.add_argument("--out", default="public/video", help="folder for MP4 output")
    parser.add_argument("--manifest", default="app/data/videos.json")
    parser.add_argument("--crf", type=int, default=CRF, help=f"quality, default {CRF}")
    parser.add_argument("--force", action="store_true", help="redo every video")
    args = parser.parse_args()

    if not (shutil.which("ffmpeg") and shutil.which("ffprobe")):
        print("ffmpeg is not installed (on a Mac: brew install ffmpeg)", file=sys.stderr)
        return 1
    src_dir, out_dir = root / args.src, root / args.out
    manifest_path = root / args.manifest
    if not src_dir.is_dir():
        print(f"Source folder not found: {src_dir}", file=sys.stderr)
        return 1

    manifest: dict = {}
    if manifest_path.exists() and not args.force:
        manifest = json.loads(manifest_path.read_text())

    seen: dict[str, Path] = {}
    converted = skipped = 0
    before = after = 0
    for path in sorted(src_dir.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in EXTENSIONS:
            continue
        key = path.relative_to(src_dir).with_suffix("").as_posix()
        if key in seen:
            print(f"Name clash: {seen[key]} and {path} both become {key}", file=sys.stderr)
            return 1
        seen[key] = path

        entry = manifest.get(key)
        if entry and not args.force:
            src_time = path.stat().st_mtime
            if all(o.exists() and o.stat().st_mtime >= src_time
                   for o in outputs(out_dir, key, entry)):
                skipped += 1
                continue
        print(f"Converting {key} ...", flush=True)
        manifest[key] = convert(path, key, out_dir, args.crf)
        converted += 1
        before += path.stat().st_size
        after += sum(variant_path(out_dir, key, int(l)).stat().st_size for l in manifest[key]["v"])
        print(f"  {', '.join(f'{l}: {variant_path(out_dir, key, int(l)).stat().st_size / 1e6:.1f} MB' for l in manifest[key]['v'])}")

    manifest = {
        k: manifest[k]
        for k in sorted(manifest)
        if k in seen or all(o.exists() for o in outputs(out_dir, k, manifest[k]))
    }
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.write_text(json.dumps(manifest, indent=1) + "\n")

    print(f"\nConverted {converted} videos ({before / 1e6:.0f} MB -> {after / 1e6:.1f} MB "
          f"across all sizes), skipped {skipped} already up to date.")
    print(f"Manifest: {args.manifest} ({len(manifest)} videos)")
    big = [k for k in manifest
           if variant_path(out_dir, k, int(max(manifest[k]["v"], key=int))).exists()
           and variant_path(out_dir, k, int(max(manifest[k]["v"], key=int))).stat().st_size > 15e6]
    if big:
        print("Over 15 MB, consider trimming or a higher --crf: " + ", ".join(big))
    return 0


if __name__ == "__main__":
    sys.exit(main())
