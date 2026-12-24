#!/usr/bin/env python3
"""Obrazy diagnostyczne (TK, MR): jasność piksela -> chłodna skala szarości z palety gry.
Zwykłe palettize.py daje na nich zielone i fioletowe plamy, bo paleta ma mało szarości.
  python tools/szarosc.py wejscie.png wyjscie.png [ramka]   (ramka: ile pikseli brzegu zamalować na czarno)
"""
import sys

from PIL import Image

RAMPA = ["000000", "14142a", "2e2e4e", "585878", "9090a8", "c8c8d4", "f2f2e4"]
PROGI = [18, 44, 78, 118, 165, 218]


def main():
    im = Image.open(sys.argv[1]).convert("L")
    b = int(sys.argv[3]) if len(sys.argv) > 3 else 0
    rgb = [tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) for h in RAMPA]
    out = Image.new("RGB", im.size)
    w, h = im.size
    for y in range(h):
        for x in range(w):
            v = im.getpixel((x, y))
            k = 0 if min(x, y, w - 1 - x, h - 1 - y) < b else sum(v >= p for p in PROGI)
            out.putpixel((x, y), rgb[k])
    out.save(sys.argv[2])


if __name__ == "__main__":
    main()
