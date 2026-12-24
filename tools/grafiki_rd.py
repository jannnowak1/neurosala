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

# pozostałe: bez masek. Paznokcie i buty zostały z PixelLab (nowe gubiły dowody ze sprawy).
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

# ---- druga tura: ekran tytułowy, garaż, kręgosłup, dno oka, plecy do punkcji, portrety rozmówców ----
def swap(im, box, a, b):
    a = [hx(x) for x in a.split()]
    for y in range(box[1], box[3]):
        for x in range(box[0], box[2]):
            if im.getpixel((x, y)) in a:
                im.putpixel((x, y), hx(b))


if (P / "rd_garage2_v0.png").exists():
    g = op("rd_garage2_v0")
    swap(g, (262, 118, 277, 146), "c4803e bd6b38 9c5a2a e0a85e", "2a2a2a")   # piecyk jest zimny
    swap(g, (262, 118, 277, 146), "8a5a48 6b4a32 5a3a24", "404850")
    for bx in ((88, 138, 104, 154), (142, 134, 153, 148)):                       # reflektory zgaszone
        swap(g, bx, "e0a85e c4803e f4cc8c bd6b38", "c7d4da")
    ImageDraw.Draw(g).ellipse((184, 94, 191, 101), outline=hx("d9c39a"))         # jasny ślad po rolce taśmy
    one("scene_garage", g, "seed 17202 (wariant 0)", "Piecyk i reflektory zgaszone, ślad po taśmie dorysowany w tools/grafiki_rd.py.")
    mask("scene_garage", [
        ("okno", [[(180, 39), (235, 66)]]),
        ("narzedzia", [[(172, 69), (243, 116)]]),
        ("rura", [[(274, 34), (304, 34), (304, 54), (288, 54), (288, 112), (274, 112)]]),
        ("piecyk", [[(256, 110), (298, 166)]]),
        ("auto", [[(14, 144), (30, 96), (108, 94), (124, 122), (150, 134), (153, 160), (142, 176), (70, 184), (20, 164)]]),
        ("drewno", [[(278, 166), (292, 140), (319, 136), (319, 190)]]),
        ("krzeslo", [[(198, 148), (216, 118), (242, 118), (242, 176), (198, 182)]])])

if (P / "rd_fundus_v0.png").exists():
    VES = [hx(x) for x in ("9a1a1e", "d4141a", "661014", "8a5a48", "5a3a24", "9c5a2a")]

    def disc(rx, ry, cols, soft, cover):
        """tarcza nerwu w (142,74): cols od środka na zewnątrz; soft = rozmyty brzeg, cover = naczynia giną w obrzęku"""
        f = op("rd_fundus_v0")
        for y in range(74 - 26, 74 + 27):
            for x in range(142 - 26, 142 + 27):
                r = (((x - 142) / rx) ** 2 + ((y - 74) / ry) ** 2) ** .5
                if soft:
                    r += .16 if (x + y) % 2 else -.08
                old = f.getpixel((x, y))
                if r <= 1 and not (old in VES and (not cover or r < .35)):
                    f.putpixel((x, y), hx(cols[min(len(cols) - 1, int(r * len(cols)))]))
                elif 1 < r and old in (hx("f4cc8c"), hx("e0a85e")):
                    f.putpixel((x, y), hx("c4803e"))
        return f
    one("fundus_normal", disc(8, 9.5, ("f2d4bc", "f4cc8c", "f4cc8c", "e0a85e"), False, False), "seed 17204 (wariant 0)", "Tarcza w (142,74).")
    one("fundus_papilledema", disc(16, 17, ("f4cc8c", "f4cc8c", "e0a85e", "e0a85e", "c4803e"), True, True), "seed 17204 (wariant 0)", "Tarcza uniesiona, brzegi zatarte, naczynia giną na brzegu.")
    one("fundus_atrophy", disc(8, 9.5, ("ffffff", "f2f2e4", "f2f2e4"), False, False), "seed 17204 (wariant 0)", "Tarcza blada, ostro odgraniczona.")

for name, raw, src, note in (
        ("scene_title", "rd_title_v0", "seed 17201 (wariant 0)", "Ilustracja w menu głównym."),
        ("or_back", "rd_or_back2_v1", "seed 17208 (wariant 1)", "Pole operacji kręgosłupa; cel L4/L5 w (161,112)."),
        ("or_spine", "rd_spine_v1", "seed 17205 (wariant 1)", "Okienko mikroskopu w operacji kręgosłupa, worek w (60,43).")):
    if (P / f"{raw}.png").exists():
        one(name, op(raw), src, note)

# plecy: wycinek okolicy lędźwiowej (L4 na linii grzebieni, x=100), powiększony ×2 algorytmem Scale2x (bez nowych kolorów)
if (P / "rd_back_lp2_v0.png").exists():
    s = op("rd_back_lp2_v0").crop((90, 25, 190, 75))
    w, h = s.size
    b = Image.new("RGBA", (w * 2, h * 2))
    for y in range(h):
        for x in range(w):
            e = s.getpixel((x, y))
            u, d_, l, r_ = (s.getpixel((min(w - 1, max(0, x + i)), min(h - 1, max(0, y + j)))) for i, j in ((0, -1), (0, 1), (-1, 0), (1, 0)))
            q = (l if l == u else e, r_ if u == r_ else e, l if l == d_ else e, r_ if d_ == r_ else e) if u != d_ and l != r_ else (e,) * 4
            for k in range(4):
                b.putpixel((x * 2 + k % 2, y * 2 + k // 2), q[k])
    f = op("rd_back_lp2_v0")                                 # obłożenie u góry i u dołu z pełnego kadru
    for x in range(200):
        for ys in (range(0, 22), range(99, 78, -1)):
            ys = list(ys)
            last = max((i for i, y in enumerate(ys) if f.getpixel((x, y))[2] > f.getpixel((x, y))[0] + 8), default=-1)
            for y in ys[:last + 4]:
                b.putpixel((x, y), f.getpixel((x, y)))
    d = ImageDraw.Draw(b)
    for x in (14, 58, 100, 143, 186):                         # wyrostki kolczyste L2-S1 pod skórą
        d.arc((x - 9, 42, x + 9, 57), 20, 160, fill=hx("c08a70"))
        d.ellipse((x - 7, 45, x + 7, 54), fill=hx("e2b496"))
        d.ellipse((x - 5, 45, x + 3, 49), fill=hx("f4cc8c"))
    one("back_lp", b, "seed 17207 (wariant 0)", "Tło punkcji lędźwiowej, wycinek ×2.")

PORT = """ces_pacjent ces_brat ces_zona tn_pacjentka tn_corka tn_dentysta co_maz co_corka co_sasiad mg_pacjent mg_zona mg_kierownik
nph_corka nph_zona nph_siostra pit_pacjent pit_zona pit_kierowniczka tc_pacjentka tc_corka tc_weterynarz tc_neurolog""".split()
for i, n in enumerate(PORT):
    if (P / f"rd_port_{n}_v0.png").exists():
        one("port_" + n, op(f"rd_port_{n}_v0"), f"seed {17301 + i} (wariant 0)", "Portret w oknie rozmowy.")

# metoda Kruka: ikony CO i JAK PILNE (rd_craft__item) oraz tułów na mapę układu nerwowego
ICO = "naczyniowe guz zapalenie toksyna autoimmun ucisk plyn natychmiast dzis planowo".split()
for i, n in enumerate(ICO):
    v = 1 if n == "guz" else 0
    if (P / f"rd_ico_{n}_v{v}.png").exists():
        one("ico_" + n, op(f"rd_ico_{n}_v{v}"), f"seed {17401 + i} (wariant {v})", "Ikona w panelu METODA KRUKA.")
        MAN["ico_" + n]["source"] = MAN["ico_" + n]["source"].replace("rd_pro__default", "rd_craft__item")
if (P / "rd_map_v0.png").exists():
    s = op("rd_map_v0")
    bg = s.getpixel((2, 100))
    b = Image.new("RGBA", (120, 160))
    warm = [hx(x) for x in "ffd800 e0a85e c4803e f4cc8c d9c39a c8b890 bd6b38 9c5a2a c08a70 8e7a58 b0786a d6a38c".split()]
    for y in range(26, 140):                                  # od szyi w dół, 20 px niżej: nad tym duża głowa z kodu
        for x in range(120):
            q = s.getpixel((x, y))
            if q != bg:
                b.putpixel((x, y + 20), hx("2a7a92") if q in warm else q)
    one("map_body", b, "seed 17209 (wariant 0)", "Tułów mapy układu nerwowego; nerwy przyciemnione, żółty to zaznaczenie.")

mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding="utf-8")
