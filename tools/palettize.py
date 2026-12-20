#!/usr/bin/env python3
"""Wymusza paletę gry (art/palette.hex) na grafikach.

Użycie:
  python tools/palettize.py art/raw/scene_er_v1.png -o assets/scene_er.png --size 320 200
  python tools/palettize.py art/raw/*.png -o assets/ --dither none

--size W H     przeskaluj do rozmiaru gry (najbliższy sąsiad, jeśli to pixel art,
               albo --resample box, gdy generator dał większy obraz)
--dither       none | floyd   (domyślnie: none dla <=64 px, floyd dla scen)
Przezroczystość jest zachowywana (piksele z alfą < 128 stają się w pełni przezroczyste).
"""
import argparse
import pathlib
import sys

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PALETTE_FILE = ROOT / "art" / "palette.hex"


def load_palette():
    cols = [l.strip() for l in PALETTE_FILE.read_text(encoding="utf-8-sig").splitlines() if l.strip()]
    rgb = [tuple(int(c[i:i + 2], 16) for i in (0, 2, 4)) for c in cols]
    flat = [v for c in rgb for v in c]
    flat += flat[:3] * (256 - len(rgb))
    pal = Image.new("P", (1, 1))
    pal.putpalette(flat)
    return pal, len(rgb)


def process(src, dst, size, dither, resample):
    pal, _ = load_palette()
    im = Image.open(src).convert("RGBA")
    if size:
        rs = Image.Resampling.NEAREST if resample == "nearest" else Image.Resampling.BOX
        im = im.resize(tuple(size), rs)
    alpha = im.getchannel("A")
    if dither == "auto":
        dither = "none" if max(im.size) <= 64 else "floyd"
    d = Image.Dither.FLOYDSTEINBERG if dither == "floyd" else Image.Dither.NONE
    q = im.convert("RGB").quantize(palette=pal, dither=d).convert("RGBA")
    mask = alpha.point(lambda a: 255 if a >= 128 else 0)
    q.putalpha(mask)
    dst.parent.mkdir(parents=True, exist_ok=True)
    q.save(dst)
    return q


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inputs", nargs="+")
    ap.add_argument("-o", "--out", required=True, help="plik albo katalog")
    ap.add_argument("--size", nargs=2, type=int)
    ap.add_argument("--dither", default="auto", choices=["auto", "none", "floyd"])
    ap.add_argument("--resample", default="box", choices=["box", "nearest"])
    a = ap.parse_args()
    out = pathlib.Path(a.out)
    many = len(a.inputs) > 1 or out.suffix == ""
    for src in a.inputs:
        src = pathlib.Path(src)
        dst = out / (src.stem + ".png") if many else out
        im = process(src, dst, a.size, a.dither, a.resample)
        print(f"{src} -> {dst} {im.size}")


if __name__ == "__main__":
    sys.exit(main())
