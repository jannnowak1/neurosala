#!/usr/bin/env python3
"""Ładniejsze wersje scen z Retro Diffusion (rd_pro): z wariantów art/raw/pal/ do assets/, z maskami stref i manifestem.
Surowe pliki nie są w repo; skrypt zostaje jako zapis wyboru wariantu i ręcznych poprawek."""
import json
import pathlib
import subprocess
import sys

from PIL import Image, ImageDraw

R = pathlib.Path(__file__).resolve().parent.parent
P, A, M = R / "art/raw/pal", R / "assets", R / "art/masks"
hx = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
mf = A / "manifest.json"
man = json.loads(mf.read_text(encoding="utf-8"))
MAN = man["assets"]


def op(n):
    return Image.open(P / f"{n}.png").convert("RGBA")


def one(name, im, src, note=None):
    im.save(A / f"{name}.png")
    MAN[name] = {"file": name + ".png", "size": list(im.size), "frames": 1, "source": "retrodiffusion rd_pro__default " + src}
    if note:
        MAN[name]["notes"] = note


def mask(name, zones):
    """zones: [(strefa, [wielokąt, ...])]; późniejsze przykrywają wcześniejsze. Kolory jak w dotychczasowej legendzie."""
    leg = {v: k for k, v in json.loads((M / f"{name}.legend.json").read_text(encoding="utf-8")).items()}
    im = Image.new("RGB", Image.open(A / f"{name}.png").size, (0, 0, 0))
    d = ImageDraw.Draw(im)
    for z, ps in zones:
        for p in ps:
            d.rectangle(p, fill=leg[z]) if len(p) == 2 else d.polygon(p, fill=leg[z])
    im.save(M / f"{name}.png")


# ogród: lisie tropy dorysowane od dziury w siatce, ścieżką między truskawkami
if (P / "rd_garden_v0.png").exists():
    g = op("rd_garden_v0")
    for x, y in ((112, 97), (119, 104), (128, 113), (139, 120), (151, 125), (162, 133), (158, 143), (149, 151), (138, 159), (127, 167), (114, 176), (102, 185)):
        for dx, dy in ((0, 0), (2, -1), (4, 0), (1, 2), (2, 2), (3, 2), (1, 3), (2, 3), (3, 3)):
            g.putpixel((x + dx, y + dy), hx("000000"))
        for dx in (1, 2, 3):
            g.putpixel((x + dx, y + 4), hx("d6a38c"))
    one("scene_garden", g, "seed 17101 (wariant 0)", "Lisie tropy dorysowane w tools/grafiki_rd.py.")
    mask("scene_garden", [
        ("siatka", [[(98, 34), (319, 34), (319, 88), (150, 90), (140, 98), (98, 96)]]),
        ("buda", [[(10, 62), (24, 36), (76, 30), (102, 50), (94, 62), (94, 102), (104, 110), (60, 114), (60, 80), (14, 80)]]),
        ("warzywa", [[(132, 90), (146, 72), (212, 70), (276, 82), (274, 108), (200, 132), (134, 114)]]),
        ("tropy", [[(112, 88), (142, 92), (176, 124), (172, 146), (150, 166), (108, 199), (66, 199), (136, 150), (146, 132), (112, 102)]]),
        ("truskawki", [[(0, 164), (60, 138), (120, 120), (148, 126), (152, 146), (112, 166), (54, 199), (0, 199)],
                       [(148, 184), (166, 156), (236, 124), (270, 118), (258, 140), (238, 150), (236, 172), (200, 198), (152, 198)]]),
        ("miska", [[(260, 86), (319, 86), (319, 126), (296, 128), (262, 112)]]),
        ("konewka", [[(250, 136), (314, 188)]]),
        ("rekawice", [[(234, 168), (268, 168), (276, 196), (236, 194)]]),
        ("pies", [[(34, 78), (50, 72), (64, 80), (58, 96), (62, 144), (18, 146), (20, 118)]])])

# kuchnia Zawadów
if (P / "rd_kitchen_v0.png").exists():
    one("scene_kitchen", op("rd_kitchen_v0"), "seed 17105 (wariant 0)")
    mask("scene_kitchen", [
        ("okno", [[(160, 12), (258, 118)]]),
        ("lodowka", [[(0, 68), (62, 182)]]),
        ("kuchenka", [[(62, 80), (136, 166)]]),
        ("sloiki", [[(4, 12), (144, 72)], [(248, 8), (319, 64)]]),
        ("kalendarz", [[(270, 57), (305, 106)]]),
        ("kosz", [[(102, 164), (148, 199)]]),
        ("talerz", [[(188, 118), (240, 156)], [(228, 138), (276, 165)]]),
        ("sloik", [[(256, 112), (300, 148)]])])

# przerwa na kawę: zbliżenie twarzy Kruka
if (P / "rd_kruk_v0.png").exists():
    one("close_kruk", op("rd_kruk_v0"), "seed 17104 (wariant 0)", "Doc. Kruk, chwila przebłysku przy automacie z kawą.")

# pozostałe: bez masek. Garaż, paznokcie i buty zostały z PixelLab (nowe gubiły dowody ze sprawy).
for name, raw, src, note in (
        ("scene_coffee", "rd_coffee_v0", "seed 17103 (wariant 0)", "Korytarz z automatem, tło przerwy na kawę."),
        ("scene_emg", "rd_emg_v0", "seed 17107 (wariant 0)", None),
        ("scene_mri", "rd_mri_v1", "seed 17109 (wariant 1)", None),
        ("scene_office", "rd_office_v0", "seed 17102 (wariant 0)", "Pole tablicy: 124,18 do 196,56."),
        ("scene_eeg", "rd_eeg_v0", "seed 17108 (wariant 0)", None),
        ("close_hands", "rd_hands_v1", "seed 17110 (wariant 1)", "Dłonie pana Jerzego, ślad: gruby sweter."),
        ("exam_chest", "rd_chest_v1", "seed 17115 (wariant 1)", "Tło popupSteth."),
        ("or_tss", "rd_tss_v1", "seed 17113 (wariant 1)", "Przysadka 171,100; dno siodła 177,109; nozdrze 288,149."),
        ("or_mvd", "rd_mvd_v1", "seed 17114 (wariant 1)", "Okienko MIKROSKOP; tętnicę i łatkę rysuje gra, żeby tętniła.")):
    if (P / f"{raw}.png").exists():
        one(name, op(raw), src, note)

mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding="utf-8")
