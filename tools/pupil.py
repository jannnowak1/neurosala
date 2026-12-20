"""Klatki zwężania źrenicy z jednej grafiki oka (assets/close_eye.png).

Tęczówkę pod źrenicą odtwarza się z pierścienia tęczówki (próbkowanie
promieniowe), potem rysuje się czarne koło źrenicy o zadanej średnicy w mm
i z powrotem nakłada odblaski. Wynik: osobne klatki PNG do sheet.py.

  python tools/pupil.py assets/close_eye.png -o art/raw/pupil_left --start 5 --end 2 --frames 10 --latency 1 --speed fast
"""
import argparse
import math
import os

from PIL import Image

CX, CY = 82, 45          # środek źrenicy w close_eye.png
PUPIL_R = 11.5           # promień źrenicy w oryginale (z zapasem na krawędź)
IRIS_R = 21.0            # promień tęczówki
PX_PER_MM = IRIS_R * 2 / 12.0   # tęczówka ~12 mm
RING = (12.5, 17.0)      # pierścień tęczówki, z którego odtwarzamy teksturę
PUPIL_RGB = (0, 0, 0)


def is_highlight(c):
    return sum(c[:3]) > 600


def base_without_pupil(im):
    out = im.copy()
    px, src = out.load(), im.load()
    for y in range(int(CY - PUPIL_R - 1), int(CY + PUPIL_R + 2)):
        for x in range(int(CX - PUPIL_R - 1), int(CX + PUPIL_R + 2)):
            dx, dy = x - CX, y - CY
            r = math.hypot(dx, dy)
            if r > PUPIL_R:
                continue
            a = math.atan2(dy, dx)
            rr = RING[0] + (r / PUPIL_R) * (RING[1] - RING[0])
            sx, sy = round(CX + rr * math.cos(a)), round(CY + rr * math.sin(a))
            c = src[sx, sy]
            if is_highlight(c) or sum(c[:3]) < 40:   # odblask albo kontur: weź sąsiada dalej
                sx, sy = round(CX + (rr + 2) * math.cos(a)), round(CY + (rr + 2) * math.sin(a))
                c = src[sx, sy]
            px[x, y] = c
    return out


def ease(t, kind):
    if kind == "fast":      # szybki skurcz, wcześnie osiąga minimum
        return 1 - (1 - t) ** 3
    return t * t * (3 - 2 * t) * 0.85 + 0.15 * t   # leniwy: płynny, wolny start


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("eye")
    ap.add_argument("-o", "--out", required=True, help="katalog na klatki")
    ap.add_argument("--start", type=float, required=True, help="średnica początkowa w mm")
    ap.add_argument("--end", type=float, required=True, help="średnica końcowa w mm")
    ap.add_argument("--frames", type=int, default=10)
    ap.add_argument("--latency", type=int, default=1, help="ile klatek bez zmiany na początku")
    ap.add_argument("--speed", choices=["fast", "slow"], default="fast")
    a = ap.parse_args()

    im = Image.open(a.eye).convert("RGBA")
    highlights = [(x, y, im.getpixel((x, y))) for y in range(im.height) for x in range(im.width)
                  if math.hypot(x - CX, y - CY) <= IRIS_R and is_highlight(im.getpixel((x, y)))]
    base = base_without_pupil(im)
    os.makedirs(a.out, exist_ok=True)
    moving = a.frames - a.latency
    for i in range(a.frames):
        t = 0 if i < a.latency else (i - a.latency + 1) / moving
        d = a.start + (a.end - a.start) * ease(min(t, 1), a.speed)
        r = d / 2 * PX_PER_MM
        f = base.copy()
        p = f.load()
        for y in range(int(CY - r - 1), int(CY + r + 2)):
            for x in range(int(CX - r - 1), int(CX + r + 2)):
                if math.hypot(x - CX, y - CY) <= r + 0.25:
                    p[x, y] = PUPIL_RGB + (255,)
        for x, y, c in highlights:
            p[x, y] = c
        f.save(os.path.join(a.out, f"{i:02d}.png"))
        print(f"klatka {i:02d}: {d:.2f} mm (r={r:.1f} px)")


if __name__ == "__main__":
    main()
