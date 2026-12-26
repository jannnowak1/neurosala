# -*- coding: utf-8 -*-
"""Etap 29 (partia C): grafiki przypadków chi, lgi, myo, fnd, odbarczenia Chiari i nowych badań. Surowe: art/raw/e31/<nazwa>_<wariant>.png.
Sceny, portrety i zbliżenia: paleta gry. Widoki z sali: palety tkanek z grafiki_e29.py. Okno w oponie (dek_opona), MR Chiari (jama i migdałek) i skan LGI1: kod.
Uruchamiaj po grafiki_e30.py."""
import json, math, pathlib, random, re, subprocess, sys
from PIL import Image, ImageDraw

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/e31', R / 'assets'
WYBOR = {}
_s = (R / 'tools/grafiki_e30.py').read_text(encoding='utf-8')
e30 = {'__file__': str(R / 'tools/grafiki_e30.py')}
exec(_s[:_s.index('SKANY = {')], e30)
zielen, szary, plama, ciem, pal = e30['zielen'], e30['szary'], e30['plama'], e30['ciem'], e30['e29']['pal']
BK, WH, G1, G2, G3, DK = (e30[k] for k in ('BK', 'WH', 'G1', 'G2', 'G3', 'DK'))
INK = (20, 20, 42)


def inter(P, y):
    for (a, xa), (b, xb) in zip(P, P[1:]):
        if a <= y <= b: return xa + (xb - xa) * (y - a) / (b - a)


def chiari():
    """migdałek w kształcie kołka schodzi za rdzeń, a w rdzeniu leży długa jama"""
    im = Image.open(RAW / 'scan_mr_chiari_1.png').convert('RGB'); p = im.load(); g = lambda v: (v, v, v)
    lewa, prawa = [(66, 161), (76, 159), (84, 159), (96, 159), (104, 159), (109, 161)], [(66, 176), (76, 171), (84, 168), (96, 165), (104, 163), (109, 162)]
    for y in range(66, 110):
        a, b = round(inter(lewa, y)), round(inter(prawa, y))
        for x in range(a - 1, b + 2): p[x, y] = g(20) if x in (a - 1, b + 1) else g(177) if x in (a, b) else g(138 if (x + y) % 3 else 162)
    os_ = [(112, 151), (124, 150), (140, 149), (156, 150.5), (164, 151.5), (172, 153), (180, 155), (188, 157), (196, 159)]
    for y in range(112, 197):
        x0 = inter(os_, y); w = 4.2 * min(1, (y - 111) / 9, (197 - y) / 9) + .4 * math.sin(y / 5)
        for x in range(round(x0 - w), round(x0 + w) + 1): p[x, y] = g(1)
    return im


def lgi():
    """przekrój czołowy (surowa baza_czolowy_1): jaśniejsze przyśrodkowe części obu płatów skroniowych, mocniej po lewej stronie chorego"""
    im = Image.open(RAW / 'baza_czolowy_1.png').convert('RGB'); los = random.Random(31)
    for cx, cy, k in ((162, 155, 1.15), (95, 155, .7)):
        plama(im, cx, cy, 14 * k, 9 * k, lambda q, x, y, l: WH if q < .75 and l.random() < .85 else G1 if q < 1.1 and l.random() < .7 else None, los, .1)
    return im


def opona():
    """okno w kości potylicznej i miejsce po łuku C1: w środku napięta, sinobiała opona z cienkimi naczyniami"""
    im = pal(Image.open(RAW / 'dek_kosc_1.png')).convert('RGB'); W, H = im.size
    pts = [(204, 118), (214, 96), (236, 84), (256, 81), (276, 84), (298, 96), (308, 118), (304, 142), (292, 160), (286, 176), (284, 206), (276, 220), (256, 225), (236, 220), (228, 206), (226, 176), (220, 160), (208, 142)]
    m = Image.new('L', (W, H)); ImageDraw.Draw(m).polygon(pts, fill=255)
    from PIL import ImageFilter
    m = m.filter(ImageFilter.GaussianBlur(5)).point(lambda v: 255 if v > 127 else 0)
    zew = m.filter(ImageFilter.MaxFilter(9)); q, a, b = im.load(), m.load(), zew.load()
    TON = [(88, 104, 128), (122, 142, 160), (160, 178, 190), (196, 208, 214), (228, 234, 232)]
    los = random.Random(5)
    for y in range(H):
        for x in range(W):
            if a[x, y]:
                sz = 50 if y < 138 else 29 if y > 182 else 50 - 21 * (y - 138) / 44
                u = (x - 250) / sz; v = 1 - u * u * .8 - abs(y - 128) / 260 + .10 * math.sin(x * .23 + y * .11)
                i = v * 4.4 + ((x + y) % 2) * .35 - .3
                gora = a[x, max(0, y - 4)] == 0 or a[max(0, x - 4), y] == 0
                q[x, y] = TON[max(0, min(4, int(i) - (2 if gora else 0)))]
            elif b[x, y]:  # ścięta krawędź kości: gąbczasta, ciemna od góry
                q[x, y] = (59, 42, 31) if (y < 118) ^ (los.random() < .1) else (142, 122, 88) if los.random() < .5 else (200, 184, 144)
    d = ImageDraw.Draw(im)
    def nacz(P, k, w=1):
        for (x0, y0), (x1, y1) in zip(P, P[1:]): d.line([(x0, y0), (x1, y1)], fill=k, width=w)
    for s in (-1, 1):
        nacz([(256 + s * 46, 104), (256 + s * 34, 112), (256 + s * 28, 126), (256 + s * 15, 136), (256 + s * 11, 154)], (196, 74, 70), 2)
        nacz([(256 + s * 28, 126), (256 + s * 36, 138), (256 + s * 33, 150)], (196, 74, 70))
        nacz([(256 + s * 24, 92), (256 + s * 18, 104), (256 + s * 20, 118)], (214, 110, 100))
        nacz([(256 + s * 22, 180), (256 + s * 15, 190), (256 + s * 17, 206)], (196, 74, 70))
    return im


def arkusz(pliki, tlo=None):
    I = [Image.open(RAW / f).convert('RGBA') for f in pliki]; w, h = I[0].size
    im = Image.new('RGBA', (w * len(I), h))
    for i, k in enumerate(I): im.paste(k, (i * w, 0))
    return im


def ikona(n):
    im = Image.new('RGBA', (64, 64), (14, 22, 38, 255)); d = ImageDraw.Draw(im)
    if n == 'ico_geny':  # podwójna helisa
        P = [[], []]
        for y in range(4, 60):
            u = (y - 4) / 55 * math.pi * 2.4
            for k in (0, 1): P[k].append((32 + 17 * math.sin(u + k * math.pi), y, math.cos(u + k * math.pi)))
        for i in range(2, 56, 5):
            a, b = P[0][i], P[1][i]; d.line([a[:2], b[:2]], fill=(144, 144, 168), width=2); m = (a[0] + b[0]) / 2
            d.line([a[:2], (m, a[1])], fill=(255, 216, 0), width=2)
        for tyl in (1, 0):
            for k, kol in ((0, (64, 224, 255)), (1, (255, 138, 32))):
                for x, y, z in P[k]:
                    if (z < 0) == bool(tyl): d.ellipse([x - 4, y - 3, x + 4, y + 3], fill=(0, 0, 0)); d.ellipse([x - 3, y - 2, x + 3, y + 2], fill=kol if z > 0 else tuple(v * 6 // 10 for v in kol))
    else:  # koło zębate działa, ale tryby się rozminęły
        for cx, cy, r, z, kol, ob in ((23, 38, 15, 9, (200, 200, 212), 0), (46, 19, 11, 7, (255, 216, 0), .45)):
            for i in range(z):
                a = i / z * 6.283 + ob; x, y = cx + r * math.cos(a), cy + r * math.sin(a); d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(0, 0, 0)); d.ellipse([x - 3, y - 3, x + 3, y + 3], fill=kol)
            d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(0, 0, 0)); d.ellipse([cx - r + 2, cy - r + 2, cx + r - 2, cy + r - 2], fill=kol); d.ellipse([cx - 5, cy - 5, cx + 5, cy + 5], fill=(14, 22, 38))
    return im


KOD = {'scan_mr_chiari': chiari, 'scan_mr_lgi': lgi}
SALA = ['dek_skora', 'dek_kosc', 'dek_migd']
BADA = {'bad_uscisk': [f'usc{i}.png' for i in range(9)], 'bad_hoover': [f'hoo{i}.png' for i in range(9)], 'bad_napad': [f'nap{i}.png' for i in range(5)],
        'bad_patrz': [f'pat_{k}.png' for k in ('m', 'k', 'sm', 'sk')]}
IKONY = {'icon_grip': 'icon_uscisk_1', 'icon_eye': 'icon_patrz_1', 'icon_heel': 'icon_hoover_1'}


def main():
    nazwy = sorted({f.stem.rsplit('_', 1)[0] for f in RAW.glob('*_[0-9].png')} - set(SALA) - {'dek_opona', 'baza_czolowy', 'icon_uscisk', 'icon_patrz', 'icon_hoover'} - set(KOD))
    tmp = RAW / 'wyb'; tmp.mkdir(exist_ok=True)
    for n in nazwy: Image.open(RAW / f'{n}_{WYBOR.get(n, 1)}.png').convert('RGB').save(tmp / f'{n}.png')
    for n, f in KOD.items(): f().save(tmp / f'{n}.png')
    for n, L in BADA.items(): arkusz(L).convert('RGB').save(tmp / f'{n}.png')
    nowe = nazwy + list(KOD) + list(BADA)
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(tmp / f'{n}.png') for n in nowe], '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    for n in nowe:
        q = Image.open(RAW / 'pal' / f'{n}.png').convert('RGB')
        pal(Image.open(tmp / f'{n}.png')).convert('RGB').save(A / f'{n}.png') if n in BADA else (q if n in KOD else zielen(Image.open(tmp / f'{n}.png').convert('RGB'), q)).save(A / f'{n}.png')
    for n in SALA: pal(Image.open(RAW / f'{n}_{WYBOR.get(n, 1)}.png')).convert('RGB').save(A / f'{n}.png')
    opona().save(A / 'dek_opona.png')
    inne = SALA + ['dek_opona']
    for n in ('ico_geny', 'ico_dzialanie'): ikona(n).save(A / f'{n}.png'); inne.append(n)
    for n, z in IKONY.items():
        if (RAW / f'{z}.png').exists(): Image.open(RAW / f'{z}.png').convert('RGBA').save(A / f'{n}.png')
    mf = A / 'manifest.json'; man = json.loads(mf.read_text(encoding='utf-8'))
    kl = {'bad_uscisk': 9, 'bad_hoover': 9, 'bad_napad': 5, 'bad_patrz': 4}
    for n in nowe + inne + [k for k in IKONY if (A / f'{k}.png').exists()]:
        zr = 'kod: tools/grafiki_e31.py' if n in KOD or n in ('dek_opona', 'ico_geny', 'ico_dzialanie') else 'pixellab (etap 29)' if n in kl else 'retrodiffusion (etap 29)'
        man['assets'][n] = {'file': n + '.png', 'frames': kl.get(n, 1), 'size': list(Image.open(A / (n + '.png')).size), 'source': zr}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    t = (R / 'index.html').read_bytes().decode('utf-8')
    for lista, wyb in ((r'(const ARTN=\[)', nowe + inne), (r'(const HDART=new Set\(\[)', [n for n in nowe if n.startswith(('er_', 'epi_', 'scene_', 'close_'))])):
        i = re.search(lista, t).end(); kon = t.index(']', i)
        t = t[:kon] + ''.join(f",'{n}'" for n in wyb if f"'{n}'" not in t[i:kon]) + t[kon:]
    (R / 'index.html').write_bytes(t.encode('utf-8'))
    print(len(nowe + inne), 'grafik')


main()
