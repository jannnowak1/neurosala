"""Drobne sprite'y i tekstura kości do pola operacyjnego, rysowane w kodzie.

Za małe (5–12 px), żeby generator narysował je czytelnie, więc piksele stawiamy sami.
Wszystkie kolory z art/palette.hex.

  python tools/or_sprites.py --burr art/raw/pl/burr/15.png -o assets
"""
import argparse
import os
import random

from PIL import Image

H = lambda s: tuple(int(s[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
T = (0, 0, 0, 0)


def grid(rows, pal):
    h, w = len(rows), len(rows[0])
    im = Image.new("RGBA", (w, h), T)
    for y, r in enumerate(rows):
        for x, ch in enumerate(r):
            if ch != ".":
                im.putpixel((x, y), H(pal[ch]))
    return im


def bone_texture(size=32, seed=11):
    """Bezszwowa tekstura kości: kość słoniowa, delikatne plamki i pory."""
    rnd = random.Random(seed)
    ramp = ["c8b890", "d9c39a", "ece2c8", "f2f2e4"]
    vals = [[0.0] * size for _ in range(size)]
    for _ in range(26):                       # miękkie plamy (z zawijaniem krawędzi)
        cx, cy, r, a = rnd.uniform(0, size), rnd.uniform(0, size), rnd.uniform(3, 9), rnd.uniform(-.5, .6)
        for y in range(size):
            for x in range(size):
                dx = min(abs(x - cx), size - abs(x - cx))
                dy = min(abs(y - cy), size - abs(y - cy))
                d = (dx * dx + dy * dy) ** .5
                if d < r:
                    vals[y][x] += a * (1 - d / r)
    im = Image.new("RGBA", (size, size))
    for y in range(size):
        for x in range(size):
            v = vals[y][x] + rnd.uniform(-.15, .15)
            i = 2 if v > -.15 else 1
            if v > .55: i = 3
            if v < -.6: i = 0
            im.putpixel((x, y), H(ramp[i]))
    for _ in range(14):                       # pory
        x, y = rnd.randrange(size), rnd.randrange(size)
        im.putpixel((x, y), H("8e7a58"))
        if rnd.random() < .5:
            im.putpixel(((x + 1) % size, y), H("c8b890"))
    return im


def bloody_burr(clean):
    """Ten sam otwór, ale ciemne dno zamienione na skrzep."""
    im = clean.convert("RGBA").copy()
    px = im.load()
    w, h = im.size
    cx, cy = (w - 1) / 2, (h - 1) / 2
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a and r + g + b < 200 and ((x - cx) ** 2 + (y - cy) ** 2) < 20:
                px[x, y] = H("661014") if (x + y) % 3 else H("3b0709")
            elif a and r + g + b < 260 and ((x - cx) ** 2 + (y - cy) ** 2) < 30:
                px[x, y] = H("3b0709")
    # odblask na skrzepie
    px[int(cx) - 1, int(cy) - 1] = H("9a1a1e")
    return im


PAL = {"o": "14142a", "s": "c8c8d4", "m": "9090a8", "d": "585878", "w": "f2f2e4",
       "b": "2f74d0", "B": "174f62", "l": "7fa9c4", "k": "000000", "g": "2e2e4e"}

PLATE = [          # płytka tytanowa z dwiema śrubami, 12x6
    ".oooooooooo.",
    "osswssmssmmo",
    "osgkgsmsgkgo",
    "omgkgmmmgkgo",
    "ommmmmmmmmdo",
    ".oooooooooo.",
]
RANEY = [          # niebieski klips Raneya, 5x9
    ".ooo.",
    "olbbo",
    "olbbo",
    "obbBo",
    "obbBo",
    "obbBo",
    "obbBo",
    "obBBo",
    ".ooo.",
]
STAPLE = [         # zszywka skórna, 8x3 (poprzecznie do cięcia)
    "omsssswo",
    "m......m",
    "o......o",
]
TACK = [           # węzeł szwu podwieszającego, 5x5
    "k...k",
    ".kgk.",
    "..k..",
    ".kgk.",
    "k...k",
]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--burr", required=True, help="czysty otwór 16x16 (z PixelLab)")
    ap.add_argument("-o", "--out", default="assets")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    clean = Image.open(a.burr).convert("RGBA")
    out = {
        "or_tex_bone": bone_texture(),
        "or_burrhole": clean,
        "or_burrhole_blood": bloody_burr(clean),
        "or_plate": grid(PLATE, PAL),
        "or_raney": grid(RANEY, PAL),
        "or_staple": grid(STAPLE, PAL),
        "or_tack": grid(TACK, PAL),
    }
    for k, im in out.items():
        p = os.path.join(a.out, k + ".png")
        im.save(p)
        print(p, im.size)


if __name__ == "__main__":
    main()
