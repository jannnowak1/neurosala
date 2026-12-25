"""Badania przy łóżku w podwójnej rozdzielczości: art/raw/bad/ (PixelLab) -> assets/ + manifest + ARTN.

Cztery postacie: m (dorosły), k (dorosła), sm (starszy pan), sk (starsza pani).
bad_twarz_<p>   240x200, 17 klatek: 0 spoczynek, 1-4 brwi, 5-8 oczy, 9-12 zęby, 13-16 język
bad_twarz_por   0-1 sm obustronne obwodowe (spoczynek, oczy), 2-3 sk ośrodkowe po prawej (spoczynek, zęby)
bad_chod_<p>    128x128, 8 klatek; bad_chod_szur (magnetyczny), bad_chod_pol (niedowładny)
bad_romb_<p>    160x160, 9 klatek: stoi -> traci równowagę -> krok
bad_pije_<p>    192x192, 0-8 łyk, 9-13 kaszel; bad_spiro_<p> 192x192
bad_cialo_<p>   240x320; bad_klatka_<m|k> 320x200; bad_tlo 320x240, bad_podl 400x200
"""
import json, pathlib, re, shutil, subprocess, sys
import numpy as np
from PIL import Image, ImageFilter
R = pathlib.Path(__file__).resolve().parent.parent
RAW, A, TMP = R / 'art/raw/bad', R / 'assets', R / 'art/raw/bad/out'
OUT = {}
def o(n): return Image.open(RAW / f'{n}.png').convert('RGBA')
def a_(n): return Image.open(A / f'{n}.png').convert('RGBA')

def bez_tla(im, prog=135):
    """Granatowe tło (szumi po generatorze) na przezroczyste, tylko połączone z brzegiem: ciemne wnętrze ust zostaje."""
    p, (w, h) = im.load(), im.size
    tlo = lambda q: q[3] and q[2] - q[0] > 6 and sum(q[:3]) < prog and q[0] < 50
    st = [(x, y) for x in range(w) for y in (0, h - 1)] + [(x, y) for y in range(h) for x in (0, w - 1)]
    while st:
        x, y = st.pop()
        if not (0 <= x < w and 0 <= y < h) or not tlo(p[x, y]): continue
        p[x, y] = (0, 0, 0, 0); st += [(x+1, y), (x-1, y), (x, y+1), (x, y-1)]
    # okruchy: zostają tylko duże spójne kawałki
    seen = set()
    for y0 in range(h):
        for x0 in range(w):
            if (x0, y0) in seen or not p[x0, y0][3]: continue
            g, st = [], [(x0, y0)]; seen.add((x0, y0))
            while st:
                x, y = st.pop(); g.append((x, y))
                for i, j in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1)):
                    q = (x + i, y + j)
                    if 0 <= q[0] < w and 0 <= q[1] < h and q not in seen and p[q][3]: seen.add(q); st.append(q)
            if len(g) < 60:
                for q in g: p[q] = (0, 0, 0, 0)
    return im

def szare(im, y1):
    """Siwe włosy w chłodną szarość z palety (inaczej paletyzacja daje zieleń i żółć)."""
    p = im.load()
    for y in range(y1):
        for x in range(im.width):
            r, g, b, a = p[x, y]
            if a and max(r, g, b) - min(r, g, b) < 48 and r + g + b > 190 and not (r > b + 38 and r + g + b > 480): j = (r + g + b) / 3; p[x, y] = (int(j * .97), int(j * .97), min(255, int(j * 1.09)), a)
    return im

def koszula(im):
    """Jeden odcień koszuli we wszystkich klatkach."""
    p = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = p[x, y]
            if a and b > r + 8 and r + g + b > 240: j = (r + g + b) / 3; p[x, y] = (int(j * .9), int(j * 1.04), int(j * 1.06), a)
    return im

def arkusz(ims, kol=8):
    w, h = ims[0].size
    q = Image.new('RGBA', (w * min(kol, len(ims)), h * ((len(ims) - 1) // kol + 1)))
    for i, im in enumerate(ims): q.paste(im, (i % kol * w, i // kol * h))
    return q

def jezyk(im):
    """Język w kolorze skóry -> różowy: wypełnienie od środka, zatrzymane na konturze; gdy ucieka poza język, bez zmian."""
    p = im.load()
    for prog in (330, 400, 460):
        st, w = [(119, 158), (119, 152), (112, 152), (126, 152)], set()
        while st:
            x, y = st.pop()
            if (x, y) in w or not (92 < x < 148 and 136 < y < 186): continue
            if sum(p[x, y][:3]) < prog: continue
            w.add((x, y)); st += [(x+1, y), (x-1, y), (x, y+1), (x, y-1)]
        if 60 < len(w) < 1150 and all(95 < x < 145 for x, y in w): break
    else: return im
    for x, y in w:
        r, g, b, a = p[x, y]; j = (r + g + b) / 3
        if y > 144 or j < 190: p[x, y] = (0xb0, 0x78, 0x6a, 255) if j > 150 else (0x8a, 0x4b, 0x5e, 255)
    return im

def rozlej(im, pasuje, start, y1):
    """Spójny obszar pikseli spełniających warunek (8 sąsiadów), od punktów startowych, do wiersza y1."""
    p, w, st = im.load(), set(), list(start)
    while st:
        x, y = st.pop()
        if (x, y) in w or not (0 <= x < im.width and 0 <= y < y1) or not p[x, y][3] or not pasuje(*p[x, y][:3]): continue
        w.add((x, y)); st += [(x + i, y + j) for i in (-1, 0, 1) for j in (-1, 0, 1)]
    return w

def siwe(im, y1, wys=999, wsp=1.2, plus=46):
    """Rude i brązowe włosy na siwe: spójna plama od czubka głowy, więc brwi, oczy i skóra zostają."""
    p = im.load()
    wl = lambda r, g, b: r > 30 and (g < r * .66 and b < r * .52 or b < r * .5 and r < 150 or r < 142 and b < r * .74 and g < r * .8)
    gora = [(x, y) for y in range(y1) for x in range(im.width) if p[x, y][3] and wl(*p[x, y][:3])]
    if not gora: return im
    y0 = min(y for x, y in gora)
    y1 = min(y1, y0 + wys)  # u mężczyzn tylko do ucha: bez zarostu i cienia na szyi
    for x, y in rozlej(im, wl, [q for q in gora if q[1] < y0 + 12], y1):
        r, g, b, a = p[x, y]; j = min(228, int((r * .5 + g * .4 + b * .1) * wsp + plus)); p[x, y] = (int(j * .97), int(j * .97), min(255, int(j * 1.08)), a)
    return im

BR = {(0xc7,0xd4,0xda): (0x6b,0x4a,0x32), (0xe8,0xf0,0xd8): (0x8a,0x5a,0x48), (0xc8,0xc8,0xd4): (0x6b,0x4a,0x32), (0xa8,0xb8,0xa0): (0x5a,0x3a,0x24), (0xac,0xc8,0xce): (0x5a,0x3a,0x24), (0x90,0x90,0xa8): (0x3b,0x2a,0x1f), (0x8d,0x96,0x85): (0x5a,0x3a,0x24), (0x58,0x58,0x78): (0x3b,0x2a,0x1f)}
def brazowe(im):
    """Siwe włosy leżącego chorego na brązowe."""
    p, best = im.load(), set()
    for x in range(8, 42):
        for y in range(28, 60):
            if p[x, y][3] and p[x, y][:3] in BR and (x, y) not in best:
                w = rozlej(im, lambda *c: c in BR, [(x, y)], 62)
                sr = lambda v: sum(q[0] for q in v) / len(v)
                if len(w) > 24 and max(q[0] for q in w) < 46 and (not best or sr(w) < sr(best)): best = w  # włosy leżą najdalej w lewo
    for q in best: p[q] = (*BR[p[q][:3]], 255)
    return im

def org(n):
    """Dotychczasowa animacja bez granatowego tła, także w zamkniętych prześwitach."""
    im = bez_tla(Image.open(RAW / f'org_{n}.png').convert('RGBA')); p = im.load()
    for y in range(im.height):
        for x in range(im.width):
            if p[x, y][:3] == (0x14, 0x14, 0x2a): p[x, y] = (0, 0, 0, 0)
    return im

def sciana(im):
    """Zielonkawa plama światła na ścianie w kolor ściany; okno po prawej bez zmian."""
    p = im.load()
    for y in range(im.height):
        for x in range(int(im.width * .79)):
            r, g, b, a = p[x, y]
            if g > b + 5 and r + g + b > 300: p[x, y] = (0x6a, 0x74, 0x7c, 255)
    return im

def skora(im):
    """Żółtawe światło po paletyzacji (plama na czole) wraca do odcieni skóry."""
    a = np.array(im.convert('RGBA'))
    for z, na in (((0xd9, 0xc3, 0x9a), (0xf2, 0xd4, 0xbc)), ((0xc8, 0xb8, 0x90), (0xe2, 0xb4, 0x96))): a[(a[..., :3] == z).all(2), :3] = na
    return Image.fromarray(a)

def main():
    por = {'brwi': {q: [f'a_brw_{q}_{i}' for i in (1, 2, 3, 4)] for q in ('m', 'k', 'sm', 'sk')},
           'oczy': {'m': ['a_brwi_m_2', 'a_brwi_m_3', 'a_brwi_m_3', 'a_brwi_m_3'], 'k': [f'a_oczy_k_{i}' for i in (1, 2, 3, 4)], 'sm': [f'a_oczy_sm_{i}' for i in (1, 2, 3, 4)], 'sk': ['a_oczy_sk_1', 'a_oczy_sk_2', 'a_oczy_sk_2', 'a_oczy_sk_2']},
           'zeby': {'m': ['a_zeby_m_1', 'a_zeby_m_4', 'a_zeby_m_4', 'a_zeby_m_4'], 'k': ['a_zeby_k_1', 'a_zeby_k_2', 'a_zeby_k_4', 'a_zeby_k_4'], 'sm': ['a_zeby_sm_1', 'a_zeby_sm_2', 'a_zeby_sm_3', 'a_zeby_sm_3'], 'sk': ['a_zeby_sk_1', 'a_zeby_sk_2', 'a_zeby_sk_4', 'a_zeby_sk_4']},
           'jez': {'m': [f'a_jez_m_{i}' for i in (1, 2, 3, 4)], 'k': ['a_jez_k_1', 'a_jez_k_3', 'a_jez_k_4', 'a_jez_k_4'], 'sm': [f'a_jez_sm_{i}' for i in (1, 2, 3, 4)], 'sk': [f'a_jez_sk_{i}' for i in (1, 2, 3, 4)]}}
    por['brwi']['k'][0] = 'hd_tw_k'
    for q in ('m', 'k', 'sm', 'sk'):
        kl = [o(f'hd_tw_{q}')]
        for g in ('brwi', 'oczy', 'zeby', 'jez'):
            for i, n in enumerate(por[g][q]): kl.append(jezyk(o(n)) if g == 'jez' and i > 1 else o(n))
        if q == 'sm':  # przy pokazywaniu zębów oczy zostają otwarte
            for i in (10, 11, 12): kl[i].paste(o('a_zeby_sm_1').crop((0, 0, 240, 100)), (0, 0))
        OUT[f'bad_twarz_{q}'] = arkusz([szare(bez_tla(x), 128) if q[0] == 's' else bez_tla(x) for x in kl])
    OUT['bad_twarz_por'] = arkusz([szare(bez_tla(o(n)), 128) for n in ('e_obie_sp', 'e_obie_oczy', 'e_osr_sp', 'e_osr_zeby')])
    for q in ('m', 'k', 'sm', 'sk'): OUT[f'bad_chod_{q}'] = arkusz([szare(o(f'a_wn_{q}_{i}'), 26) if q[0] == 's' else o(f'a_wn_{q}_{i}') for i in range(1, 9)])
    OUT['bad_chod_szur'] = arkusz([szare(o(f'a_ws_sm_{i}'), 26) for i in range(1, 9)])
    OUT['bad_chod_pol'] = arkusz([szare(koszula(o(f'hp_{i}')), 26) for i in range(8)])
    for q in ('m', 'k', 'sm', 'sk'): OUT[f'bad_romb_{q}'] = arkusz([o(f'a_ro_{q}_{i}') for i in range(9)])
    for q in ('m', 'k'):
        kl = [o(f'a_dr_{q}_{i}') for i in range(9)] + [o(f'a_ka_{q}_{i}') for i in range(1, 6)]; sp = o(f'hd_sp_{q}'); ci = bez_tla(o(f'hd_cialo_{q}'))
        OUT[f'bad_pije_{q}'] = arkusz(kl); OUT[f'bad_spiro_{q}'] = sp; OUT[f'bad_cialo_{q}'] = ci
        OUT[f'bad_pije_s{q}'] = arkusz([siwe(x.copy(), 105, 40 if q == 'm' else 999) for x in kl]); OUT[f'bad_spiro_s{q}'] = siwe(sp.copy(), 105, 40 if q == 'm' else 999); OUT[f'bad_cialo_s{q}'] = siwe(ci.copy(), 44 if q == 'm' else 78)
        OUT[f'bad_klatka_{q}'] = bez_tla(o(f'hd_klatka_{q}'), 185)
    fb = a_('fn_body'); fs = siwe(fb.copy(), 40); OUT['fn_body_s'] = fs
    t = o('hd_tlo').crop((2, 0, 318, 240)).resize((320, 240), 0); OUT['bad_tlo'] = sciana(t)
    OUT['bad_tlo1'] = sciana(o('tlo_3')); OUT['bad_podl'] = o('hd_podl')
    for n, w in (('anim_neck_flex', 160), ('anim_kernig', 160), ('anim_brudzinski', 160)):
        x = org(n); m = x.copy()
        for i in range(x.width // w): m.paste(brazowe(x.crop((i * w, 0, i * w + w, 96))), (i * w, 0))
        OUT[n], OUT[n + '_m'] = x, m
    for n in ('anim_biceps', 'anim_ankle', 'anim_clonus', 'anim_hammer'): OUT[n] = org(n)
    # podeszwa: palce zginają się w dół; trzonek przesuwa się jak dotąd
    old = Image.open(RAW / 'org_anim_plantar_normal.png').convert('RGBA'); kl = []
    for i, j in enumerate((0, 0, 1, 2, 3, 4, 4)):
        f = o(f'pal_{j}'); f.paste(old.crop((i * 128 + 14, 67, i * 128 + 86, 96)), (14, 67)); kl.append(f)
    OUT['anim_plantar_normal'] = arkusz(kl)
    # przedmioty
    st = o('ste_5'); p = st.load()
    for y in range(44, 64):
        for x in range(36, 64):
            if p[x, y][0] > p[x, y][2] + 20: p[x, y] = (0, 0, 0, 0)
    OUT['bad_steto'], OUT['bad_wacik'], OUT['bad_usg'] = st, o('wac_0'), o('usg_9')
    cz = o('czolo_10'); p = cz.load(); d = Image.new('RGBA', (64, 40)); nieb = lambda r: r[3] and r[2] > r[0] + 25 and r[2] > 110
    for y in range(40):
        for x in range(64):
            if nieb(p[x, y]) or (p[x, y][3] and sum(p[x, y][:3]) < 130 and any(0 <= x+i < 64 and 0 <= y+j < 64 and nieb(p[x+i, y+j]) for i in (-1, 0, 1) for j in (-1, 0, 1))): d.putpixel((x, y), p[x, y])
    OUT['bad_dlon'] = d
    OUT['bad_spirometr'] = o('spi_3')
    k = Image.new('RGBA', (74, 74), (0xf2, 0xf2, 0xe4, 255)); k.paste(o('karta_4'), (0, 0), o('karta_4')); OUT['bad_karta'] = k
    ec = Image.open(RAW / 'org_exam_cards.png').convert('RGBA'); ec.paste((0, 0, 0, 0), (384, 64, 468, 128)); r = o(ROWER); ec.paste(r, (384, 64))
    sw = Image.open(RAW / 'org_exam_cards.png').convert('RGBA').crop((462, 64, 512, 128)); ec.paste(sw, (462, 64)); OUT['exam_cards'] = ec
    shutil.rmtree(TMP, ignore_errors=True); TMP.mkdir()
    for n, im in OUT.items(): im.save(TMP / f'{n}.png')
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(TMP / f'{n}.png') for n in OUT], '-o', str(TMP / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    mf = A / 'manifest.json'; man = json.loads(mf.read_text(encoding='utf-8')); suma = 0
    for n in OUT:
        im = Image.open(TMP / f'pal/{n}.png'); im = skora(im) if n.startswith(('bad_twarz', 'bad_klatka', 'bad_cialo')) else im; im.save(A / f'{n}.png', optimize=True); suma += (A / f'{n}.png').stat().st_size
        man['assets'][n] = {**man['assets'].get(n, {}), 'file': f'{n}.png', 'size': list(im.size), 'source': 'pixellab edit_image/animate_image: tools/grafiki_bad.py'}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    print(len(OUT), 'grafik,', suma // 1024, 'KB (do ARTN w index.html dopisz tylko używane)')
ROWER = 'rower_0'
if __name__ == '__main__': main()
