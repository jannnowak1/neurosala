#!/usr/bin/env python3
"""Arkusze animacji.

Pocięcie arkusza na klatki:
  python tools/sheet.py split art/raw/pupil_sheet.png --frame 160 96 -o art/raw/pupil/
Sklejenie klatek w atlas + JSON (do ładowania w grze):
  python tools/sheet.py pack art/raw/pupil/*.png -o assets/anim_pupil_right.png --fps 12

JSON obok atlasu: {"frame":[w,h],"count":n,"cols":c,"fps":f}
"""
import argparse
import json
import math
import pathlib

from PIL import Image


def split(src, fw, fh, out):
    im = Image.open(src).convert("RGBA")
    out.mkdir(parents=True, exist_ok=True)
    n = 0
    for y in range(0, im.height - fh + 1, fh):
        for x in range(0, im.width - fw + 1, fw):
            fr = im.crop((x, y, x + fw, y + fh))
            if fr.getbbox() is None:
                continue
            fr.save(out / f"{n:03d}.png")
            n += 1
    print(f"{n} klatek -> {out}")


def pack(files, out, fps, cols):
    frames = [Image.open(f).convert("RGBA") for f in sorted(files)]
    fw, fh = frames[0].size
    if any(f.size != (fw, fh) for f in frames):
        raise SystemExit("Klatki mają różne rozmiary")
    cols = cols or min(len(frames), 8)
    rows = math.ceil(len(frames) / cols)
    atlas = Image.new("RGBA", (fw * cols, fh * rows), (0, 0, 0, 0))
    for i, f in enumerate(frames):
        atlas.paste(f, ((i % cols) * fw, (i // cols) * fh))
    out.parent.mkdir(parents=True, exist_ok=True)
    atlas.save(out)
    meta = {"frame": [fw, fh], "count": len(frames), "cols": cols, "fps": fps}
    out.with_suffix(".json").write_text(json.dumps(meta), encoding="utf-8")
    print(f"atlas {atlas.size} ({len(frames)} klatek) -> {out}")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("split")
    s.add_argument("src")
    s.add_argument("--frame", nargs=2, type=int, required=True)
    s.add_argument("-o", "--out", required=True)
    p = sub.add_parser("pack")
    p.add_argument("files", nargs="+")
    p.add_argument("-o", "--out", required=True)
    p.add_argument("--fps", type=int, default=12)
    p.add_argument("--cols", type=int, default=0)
    a = ap.parse_args()
    if a.cmd == "split":
        split(a.src, *a.frame, pathlib.Path(a.out))
    else:
        pack(a.files, pathlib.Path(a.out), a.fps, a.cols)


if __name__ == "__main__":
    main()
