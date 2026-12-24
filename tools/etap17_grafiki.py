#!/usr/bin/env python3
"""Etap 17: składa finalne grafiki badań z wybranych wariantów (art/raw/pal/) do assets/ i uzupełnia manifest.
Surowe pliki nie są w repo; skrypt zostaje jako zapis tego, który wariant wybrano i co poprawiono ręcznie."""
import json
import pathlib

from PIL import Image

R = pathlib.Path(__file__).resolve().parent.parent
P, A = R / "art/raw/pal", R / "assets"
hx = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
SRC = "pixellab create_image_pro"


def op(n):
    return Image.open(P / f"{n}.png").convert("RGBA")


def atlas(name, frames, fps):
    w, h = frames[0].size
    cols = min(8, len(frames))
    im = Image.new("RGBA", (w * cols, h * -(-len(frames) // 8)))
    for i, f in enumerate(frames):
        im.paste(f, (i % 8 * w, i // 8 * h))
    im.save(A / f"{name}.png")
    (A / f"{name}.json").write_text(json.dumps({"frame": [w, h], "count": len(frames), "cols": cols, "fps": fps}))
    MAN[name] = {"file": name + ".png", "size": [w, h], "frames": len(frames), "source": SRC + " + edit/animate_image"}


def one(name, im, note=None):
    if isinstance(im, str):
        im = op(im)
    im.save(A / f"{name}.png")
    MAN[name] = {"file": name + ".png", "size": list(im.size), "frames": 1, "source": SRC}
    if note:
        MAN[name]["notes"] = note


def swap(im, m):
    m = {hx(a): hx(b) for a, b in m.items()}
    im = im.copy()
    im.putdata([m.get(p, p) for p in im.getdata()])
    return im


mf = A / "manifest.json"
man = json.loads(mf.read_text(encoding="utf-8"))
MAN = man["assets"]

for n in ("close_eyes_pair", "face_front_exam", "body_sensory_map", "eye_slitlamp", "fundus_normal", "fn_patient"):
    one(n, Image.open(A / f"{n}.png").convert("RGBA"))
one("fundus_papilledema", "fundus_papilledema_v0")
one("fundus_atrophy", "fundus_atrophy_v0")
one("gait_floor_top", "gait_floor_b_v0", "Widok z boku zamiast z góry: chory idzie po linii.")
# wyrostki kolczyste mniej błyszczące
one("back_lp", swap(op("back_lp_b_v0"), {"f2d4bc": "e2b496", "8a5a48": "b0786a"}))

base = Image.open(A / "face_front_exam.png").convert("RGBA")
atlas("anim_face_commands", [base] + [op(f"face_{k}_v0") for k in ("brwi", "oczy", "zeby", "jezyk")], 1)
atlas("anim_gait_normal", [op(f"wn_v{i}") for i in range(1, 9)], 10)
atlas("anim_gait_ataxic", [op(f"wa_v{i}") for i in range(1, 9)], 8)
atlas("anim_gait_shuffle", [op(f"wm_v{i}") for i in range(1, 9)], 6)
one("romberg_stand", "stand_v7")
sup = Image.open(P / "supine.png").convert("RGBA")
atlas("anim_neck_flex", [op(f"aNeck_v{i}") for i in (0, 2, 3, 4, 6)], 6)
atlas("anim_brudzinski", [op(f"aBrud_v{i}") for i in (0, 1, 2, 3, 4, 6)], 6)
atlas("anim_kernig", [op(f"aKern_v{i}") for i in (0, 1, 2, 3, 4, 6)], 6)
atlas("anim_biceps", [op("bicA_v0"), op("bicA_v2"), op("bicflex_v0")], 10)
atlas("anim_ankle", [op("ankA_v0"), op("ankA_v2"), op("plantar_v0")], 10)
atlas("anim_clonus", [op("dorsi_v0"), op("dorsi2_v0")], 6)
atlas("anim_drink", [op(f"aDrink_v{i}") for i in range(7)], 6)
atlas("anim_choke", [op(f"aChoke_v{i}") for i in range(7)], 6)
one("exam_spiro", "spiro_v0")
one("exam_usg", "usg_v0")
one("exam_paper", "paper_v1")
for n in ("kitchen", "garage", "emg", "mri", "eeg", "office"):
    one("scene_" + n, f"scene_{n}_v0")
one("close_hands", "close_nails_v0")
one("close_nails", "nails_v3")
one("close_shoes", "close_shoes_v2")

# lisie tropy: model ich nie narysował; ślad po śladzie od dziury w siatce przez grządkę
g = op("scene_garden_v0")
for i, (x, y) in enumerate([(197, 92), (204, 100), (197, 108), (205, 116), (196, 125), (203, 134), (193, 142), (199, 151)]):
    for dx, dy in ((0, 0), (2, -1), (4, 0), (1, 2), (2, 2), (3, 2), (1, 3), (2, 3), (3, 3)):
        g.putpixel((x + dx, y + dy), hx("000000"))
        if g.getpixel((x + dx, y + dy + 1)) != hx("000000"):
            g.putpixel((x + dx, y + dy + 1), hx("9c5a2a"))
one("scene_garden", g, "Lisie tropy dorysowane w tools/etap17_grafiki.py.")

# probówki: ten sam statyw, inny płyn; kolejność probówek 1-4
t = op("tubes_v0")
LUM = lambda p: .3 * p[0] + .59 * p[1] + .11 * p[2]
RAMP = {"przejrzysty": [("acc8ce", "c7d4da", "e8f0d8")] * 4, "krwisty": [("661014", "9a1a1e", "d4141a")] * 4,
        "ksantochromia": [("9c5a2a", "e0a85e", "f4cc8c")] * 4, "metny": [("8d9685", "a8b8a0", "d9c39a")] * 4,
        "naklucie": [("661014", "9a1a1e", "d4141a"), ("9a1a1e", "b0786a", "d6a38c"), ("c08a70", "e2b496", "f2d4bc"), ("acc8ce", "c7d4da", "e8f0d8")]}
fr = []
for k, rm in RAMP.items():
    im = t.copy()
    for y in range(34, 90):
        for x in range(33, 130):
            p = t.getpixel((x, y))
            if p[2] - p[0] > 25 and LUM(p) > 60:
                r = rm[min(3, max(0, round((x - 42) / 25.7)))]
                im.putpixel((x, y), hx(r[0] if LUM(p) < 118 else r[1] if LUM(p) < 175 else r[2]))
    fr.append(im)
atlas("lab_csf", fr, 1)
MAN["lab_csf"]["notes"] = "Klatki: " + ", ".join(RAMP)

for n, f, note in (("scan_ct_thymoma", "g_ct_thymoma_v0", "Grasiczak w śródpiersiu przednim"), ("scan_mr_pituitary", "g_mr_pit_v0", "Krwotok do guza przysadki"),
                   ("scan_mr_brain", "g_mr_sag_v0", "MR prawidłowy, przekrój strzałkowy"), ("scan_ax_normal", "g_mr_ax_v2", "Przekrój osiowy, prawidłowy"),
                   ("scan_ax_hydro", "g_ax_hydro_v0", "Poszerzone komory"), ("scan_mr_tc", "g_ax_tc_v0", "Komory szersze po prawej (lewa strona obrazu), wzmocnienie opon"),
                   ("scan_mr_tn", "g_mr_tn_v1", "Pętla tętnicy przy prawym nerwie V (lewa strona obrazu)"), ("scan_mr_lumbar", "g_mr_lumbar_v2", "Wypadnięty krążek L4/L5")):
    im = op(f)
    w, h = im.size
    if n == "scan_ct_thymoma":   # jasna ramka z generatora
        for y in range(h):
            for x in range(w):
                if min(x, w - 1 - x, y, h - 1 - y) < 8:
                    im.putpixel((x, y), hx("000000"))
    for y in range(h):
        for x in range(w):
            if min(x, w - 1 - x, y, h - 1 - y) < 3:
                im.putpixel((x, y), hx("000000"))
    if n == "scan_mr_tc":        # prawy róg czołowy i potyliczny szersze: poszerz czerń o 2 piksele w bok
        s = im.copy()
        for y in range(38, 92):
            for x in range(40, 64):
                if any(s.getpixel((min(127, x + d), y))[:3] == (0, 0, 0) for d in (1, 2)) and x > 44:
                    im.putpixel((x, y), hx("000000"))
    one(n, im, note)

KARTY = "klucz grzebien zegarek parasol kaktus kotwica krzeslo nozyczki okulary banan gitara drabina but czajnik rower swieca".split()
import sys
sys.path.insert(0, str(R / "tools"))
from palettize import process
cards = [process(R / f"art/raw/card_{k}.png", R / f"art/raw/pal/card_{k}.png", None, "none", "box") for k in KARTY]
atlas("exam_cards", cards, 1)
MAN["exam_cards"]["notes"] = "Kolejność: " + ", ".join(KARTY)
for k in ("water", "pencil", "spirometer", "usprobe", "cards"):
    one("icon_" + k, process(R / f"art/raw/icon_{k}.png", R / f"art/raw/pal/icon_{k}.png", None, "none", "box"))
mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(MAN), "grafik w manifeście")
