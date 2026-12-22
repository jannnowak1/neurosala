#!/usr/bin/env python3
"""Maski stref do klikania.

Maska to PNG w rozmiarze grafiki, w której każda strefa jest zamalowana jednolitym
kolorem, a tło jest czarne (#000000) albo przezroczyste. Legenda mapuje kolor na nazwę:

  art/masks/scene_er.png
  art/masks/scene_er.legend.json   {"#ff0000": "glowa", "#00ff00": "oczy", ...}

  python tools/hitmask.py art/masks/scene_er.png

Skrypt sprawdza, że maska ma tylko kolory z legendy (bez antyaliasingu), liczy
powierzchnię i prostokąt każdej strefy i zapisuje assets/<id>.hit.png (kopia maski
z indeksami) oraz assets/<id>.hit.json: {"zones":{"glowa":{"color":"#ff0000","bbox":[x0,y0,x1,y1],"px":1234}}}.
W grze: narysuj maskę na ukrytym canvasie i odczytaj kolor piksela pod kursorem.
"""
import json
import pathlib
import sys

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent


def main(path):
    path = pathlib.Path(path)
    legend = json.loads(path.with_suffix(".legend.json").read_text(encoding="utf-8"))
    legend = {k.lower(): v for k, v in legend.items()}
    im = Image.open(path).convert("RGBA")
    w, h = im.size
    px = im.load()
    zones, bad = {}, {}
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a < 128 or (r, g, b) == (0, 0, 0):
                continue
            hx = f"#{r:02x}{g:02x}{b:02x}"
            name = legend.get(hx)
            if not name:
                bad[hx] = bad.get(hx, 0) + 1
                continue
            z = zones.setdefault(name, {"color": hx, "bbox": [x, y, x, y], "px": 0})
            bb = z["bbox"]
            bb[0], bb[1], bb[2], bb[3] = min(bb[0], x), min(bb[1], y), max(bb[2], x), max(bb[3], y)
            z["px"] += 1
    if bad:
        top = sorted(bad.items(), key=lambda kv: -kv[1])[:8]
        print("UWAGA: kolory spoza legendy (antyaliasing?):", top)
    missing = set(legend.values()) - set(zones)
    if missing:
        print("UWAGA: strefy bez pikseli:", sorted(missing))
    (ROOT / "assets").mkdir(exist_ok=True)
    im.save(ROOT / "assets" / f"{path.stem}.hit.png")
    (ROOT / "assets" / f"{path.stem}.hit.json").write_text(json.dumps({"size": [w, h], "zones": zones}, indent=1), encoding="utf-8")
    # Wersja dla gry bez serwera: przeglądarka nie pozwala odczytać pikseli obrazka z file://,
    # więc maska idzie też jako JS z wierszami zakodowanymi długościami serii (indeks strefy, długość).
    names = sorted(zones)
    idx = {zones[n]["color"]: i + 1 for i, n in enumerate(names)}
    rows = []
    for y in range(h):
        runs, cur, n = [], None, 0
        for x in range(w):
            r, g, b, a = px[x, y]
            k = 0 if a < 128 or (r, g, b) == (0, 0, 0) else idx.get(f"#{r:02x}{g:02x}{b:02x}", 0)
            if k == cur:
                n += 1
            else:
                if cur is not None:
                    runs.append(f"{cur}.{n}")
                cur, n = k, 1
        runs.append(f"{cur}.{n}")
        rows.append(" ".join(runs))
    js = {"w": w, "h": h, "z": [""] + names, "r": rows}
    (ROOT / "assets" / f"{path.stem}.hit.js").write_text(
        "/* wygenerowane przez tools/hitmask.py z art/masks/" + path.name + " */\n"
        f"window.HIT=window.HIT||{{}};window.HIT[{json.dumps(path.stem)}]=" + json.dumps(js, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8")
    for n, z in zones.items():
        print(f"{n:12s} {z['px']:6d} px  bbox {z['bbox']}")
    return 1 if bad or missing else 0


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] in ("-h", "--help"):
        print(__doc__)
        sys.exit(0 if len(sys.argv) == 2 else 2)
    sys.exit(main(sys.argv[1]))
