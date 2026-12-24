#!/usr/bin/env python3
"""Grafiki etapu 18 (Retro Diffusion rd_pro__default): epilogi, nagłe objawy, wizyty, portrety, USG.
Bierze palettizowane pliki z art/raw/pal/ (nie ma ich w repo), zapisuje assets/, maski stref i manifest.
Skrypt zostaje jako zapis wyboru ziaren i poprawek."""
import json
import pathlib
import subprocess
import sys

from PIL import Image, ImageDraw

R = pathlib.Path(__file__).resolve().parent.parent
P, A, M = R / "art/raw/pal", R / "assets", R / "art/masks"
mf = A / "manifest.json"
man = json.loads(mf.read_text(encoding="utf-8"))
KOL = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#00ffff", "#ff00ff", "#ff8000", "#8000ff", "#0080ff", "#ff0080"]

# nazwa: (plik źródłowy, ziarno, opis)
G = {
    "epi_ces": ("epi_ces", 18001, "Epilog: magazynier znowu na wózku; jasna ramka zamalowana"),
    "epi_tn": ("epi_tn", 18002, "Epilog: babcia i wnuczka"), "epi_co": ("epi_co", 18003, "Epilog: rodzina przy stole, czujnik na ścianie"),
    "epi_mg": ("epi_mg", 18004, "Epilog: grafiki w zajezdni"), "epi_nph": ("epi_nph", 18005, "Epilog: stolarnia i półka"),
    "epi_pit": ("epi_pit", 18006, "Epilog: strojenie w sali koncertowej"), "epi_tc": ("epi_tc", 18007, "Epilog: ogród domu opieki i Burek"),
    "epi_bot": ("epi_bot", 18008, "Epilog: powrót do radia"), "epi_nmdar": ("epi_nmdar", 18009, "Epilog: pracownia konserwacji"),
    "epi_noc": ("epi_noc", 18021, "Kruk nocą nad szachownicą"), "epi_korytarz": ("epi_korytarz", 18022, "Rodzina na szpitalnym korytarzu"),
    "epi_puste": ("epi_puste", 18023, "Puste łóżko o świcie"), "epi_okno": ("epi_okno", 18053, "Kruk przy oknie, deszcz"),
    "epi_oiom": ("epi_oiom", 18054, "Kruk czuwa na OIOM-ie"), "epi_schody": ("epi_schody", 18055, "Rezydenci po dyżurze"),
    "kryzys_oddech": ("kryzys_oddech", 18051, "Wentylacja workiem"), "kryzys_telefon": ("kryzys_telefon", 18052, "Telefon w gabinecie"),
    "scene_cellar": ("scene_cellar", 18024, "Piwnica z przetworami"), "scene_dorm": ("scene_dorm", 18025, "Pokój w akademiku"),
    "scene_kitchen_co": ("scene_kitchen_co", 18026, "Kuchnia Malinowskich"), "close_jar": ("close_jar", 18027, "Szuflada w dyżurce"),
    "port_bot_pacjent": ("port_bot_pac", 18031, "Paweł Gawron"), "port_bot_zona": ("port_bot_zona", 18032, "Żona"),
    "port_bot_tesciowa": ("port_bot_tesciowa", 18033, "Teściowa"), "port_bot_realizator": ("port_bot_realizator", 18034, "Realizator dźwięku"),
    "port_nmdar_pacjentka": ("port_nmdar_pac", 18035, "Maja Rybak"), "port_nmdar_matka": ("port_nmdar_matka", 18036, "Matka"),
    "port_nmdar_kinga": ("port_nmdar_kinga", 18037, "Współlokatorka"), "port_nmdar_psychiatra": ("port_nmdar_psychiatra", 18038, "Psychiatra"),
    "port_co_pac": ("port_co_pac", 18039, "Teresa Malinowska"), "port_nph_pac": ("port_nph_pac", 18040, "Stanisław Wierzbicki"),
}
MASKI = {
    "scene_cellar": [("polki", [[(38, 18), (102, 150)], [(100, 48), (156, 132)]]), ("pudla", [[(62, 150), (100, 176)]]),
                     ("kosz", [[(256, 138), (312, 198)]]), ("piec", [[(224, 112), (278, 162)]]), ("garnek", [[(228, 82), (272, 111)]]),
                     ("kalendarz", [[(193, 48), (223, 92)]]), ("odpadki", [[(12, 162), (66, 199)]]),
                     ("wieczko", [[(126, 128), (153, 145)]]), ("widelec", [[(182, 128), (204, 148)]]), ("sloik", [[(154, 102), (181, 145)]])],
    "scene_dorm": [("lozko_mai", [[(8, 100), (90, 100), (148, 160), (148, 199), (50, 199), (14, 160)]]), ("lozko_kingi", [[(246, 120), (319, 199)]]),
                   ("okno", [[(274, 10), (319, 108)]]), ("lustro", [[(22, 28), (70, 96)]]), ("kalendarz", [[(94, 30), (142, 76)]]),
                   ("sztaluga", [[(208, 34), (252, 140)]]), ("szuflada", [[(174, 112), (200, 166)]]), ("notes", [[(124, 92), (174, 114)]]),
                   ("krzeslo", [[(180, 142), (244, 195)]])],
    "scene_kitchen_co": [("okno", [[(112, 28), (220, 126)]]), ("pranie", [[(12, 12), (110, 72)]]), ("rura", [[(0, 58), (38, 108)]]),
                         ("palniki", [[(0, 140), (90, 142), (88, 172), (74, 199), (0, 199)]]), ("czajnik", [[(18, 106), (62, 142)]]),
                         ("stol", [[(150, 120), (242, 160)]]), ("kaloryfer", [[(126, 131), (149, 168)]]), ("kratka", [[(238, 8), (256, 36)]]),
                         ("kalendarz", [[(238, 62), (260, 102)]]), ("drzwi", [[(264, 14), (319, 190)]])],
}

for n, (src, seed, note) in G.items():
    if not (P / f"{src}.png").exists():
        continue
    im = Image.open(P / f"{src}.png").convert("RGB")
    if n == "epi_ces":
        ImageDraw.Draw(im).rectangle((0, 0, 319, 199), outline="#14142a", width=3)
    im.save(A / f"{n}.png")
    man["assets"][n] = {"file": f"{n}.png", "size": list(im.size), "frames": 1, "source": f"retrodiffusion rd_pro__default seed {seed}", "notes": note}
raw = R / "art/raw/e18/usg_a.png"
if raw.exists():
    subprocess.run([sys.executable, str(R / "tools/szarosc.py"), str(raw), str(A / "scan_usg_jajnik.png"), "7"], check=True)
    im = Image.open(A / "scan_usg_jajnik.png")
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 127, 17), fill="#000000")   # rama monitora i pseudonapisy
    d.rectangle((0, 108, 127, 127), fill="#000000")
    d.rectangle((0, 0, 32, 38), fill="#000000")
    d.rectangle((100, 0, 127, 34), fill="#000000")
    im.save(A / "scan_usg_jajnik.png")
    man["assets"]["scan_usg_jajnik"] = {"file": "scan_usg_jajnik.png", "size": [128, 128], "frames": 1,
                                        "source": "retrodiffusion rd_pro__default seed 18056 (wariant 0)", "notes": "Schemat: torbiel jajnika z jasnym guzkiem i cieniem; ramka i pseudonapisy usunięte"}
mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding="utf-8", newline="\r\n")
for n, zones in MASKI.items():
    kol = {z: KOL[i] for i, (z, _) in enumerate(zones)}
    im = Image.new("RGB", (320, 200))
    d = ImageDraw.Draw(im)
    for z, ps in zones:
        for p in ps:
            d.rectangle(p, fill=kol[z]) if len(p) == 2 else d.polygon(p, fill=kol[z])
    im.save(M / f"{n}.png")
    (M / f"{n}.legend.json").write_text(json.dumps({v: k for k, v in kol.items()}, ensure_ascii=False, indent=1), encoding="utf-8", newline="\n")
    subprocess.run([sys.executable, str(R / "tools/hitmask.py"), str(M / f"{n}.png")], check=True)
