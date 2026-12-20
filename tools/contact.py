#!/usr/bin/env python3
"""Arkusz podglądu: wiele grafik obok siebie, powiększonych (najbliższy sąsiad), z podpisami.

  python tools/contact.py assets/scene_er*.png assets/close_eye*.png -o review/etap1.png --scale 3
"""
import argparse
import pathlib

from PIL import Image, ImageDraw


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("-o", "--out", required=True)
    ap.add_argument("--scale", type=int, default=3)
    ap.add_argument("--cols", type=int, default=3)
    a = ap.parse_args()
    ims = [(pathlib.Path(f).stem, Image.open(f).convert("RGBA")) for f in a.files]
    cw = max(i.width for _, i in ims) * a.scale + 16
    ch = max(i.height for _, i in ims) * a.scale + 36
    rows = (len(ims) + a.cols - 1) // a.cols
    sheet = Image.new("RGB", (cw * min(a.cols, len(ims)), ch * rows), (6, 6, 26))
    d = ImageDraw.Draw(sheet)
    for n, (name, im) in enumerate(ims):
        x, y = (n % a.cols) * cw + 8, (n // a.cols) * ch + 8
        big = im.resize((im.width * a.scale, im.height * a.scale), Image.Resampling.NEAREST)
        sheet.paste(big, (x, y), big)
        d.text((x, y + big.height + 6), f"{name}  {im.width}x{im.height}", fill=(255, 216, 0))
    out = pathlib.Path(a.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out)
    print(f"{len(ims)} grafik -> {out} {sheet.size}")


if __name__ == "__main__":
    main()
