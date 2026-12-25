"""Leżanka, źrenice, dno oka, punkcja, probówki, USG, palec-nos i narzędzia w wyższej rozdzielczości: art/raw/hd2/ -> assets/.

bad_lez_<m|k|sm|sk> 256x154, 8 w rzędzie: 0-6 przyginanie głowy, 8-14 Brudziński, 16-21 Kernig
bad_oko      256x154, oko z tęczówką bez źrenicy (rysuje ją gra), środek (130, 74)
bad_dno      400x300: 0 prawidłowe, 1 tarcza zastoinowa, 2 zanik; bad_plecy 400x200
bad_prob     320x200: 0 przejrzysty, 1 krwisty, 2 ksantochromia, 3 mętny, 4 nakłucie krwawe; bad_gabusg 400x240
bad_fnscena  384x288; bad_fncialo 160x272: m, k, sm, sk (bez bliższej ręki); bad_fnreka 288x384 jak fn_arm; bad_fnbad 214x62
close_* 256x160 (zbliżenia Kruka); bad_karty 128x128, 16 kart; bad_kartka 320x280, bad_spirom 128x200, bad_karta2 148x148, bad_usg2 128x128, bad_dlon2 128x80
bad_olowek, bad_zaslonka, bad_igla, bad_mano, bad_termo, bad_lupa: przedmioty rysowane 1:1
bad_palec 96x96, bad_palec2 48x48, bad_lod 64x64, bad_latarka 112x112: 0 zgaszona, 1 świeci
"""
import math
import numpy as np
from PIL import Image
from grafiki_bad import arkusz, siwe
from grafiki_bad2 import RAW, grub, o, zapisz
OUT = {}

def bez_szarego(im, prog=11, okruch=30):
    """Płaskie szare tło na przezroczyste, także w prześwitach; kontur zostaje."""
    a = np.array(im); i = a[..., :3].astype(int); tlo = np.abs(i - (106, 116, 124)).max(2) <= prog; H, W = tlo.shape; seen = np.zeros_like(tlo)
    def plamy(m):
        seen[:] = False
        for y0, x0 in zip(*np.nonzero(m)):
            if seen[y0, x0]: continue
            g, st = [], [(y0, x0)]; seen[y0, x0] = True
            while st:
                y, x = st.pop(); g.append((y, x))
                for u, v in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
                    if 0 <= u < H and 0 <= v < W and m[u, v] and not seen[u, v]: seen[u, v] = True; st.append((u, v))
            yield g
    for g in list(plamy(tlo)):
        if len(g) >= okruch:
            for q in g: a[q] = 0
    for g in list(plamy(a[..., 3] > 0)):
        if len(g) < 40:
            for q in g: a[q] = 0
    return Image.fromarray(a)

def oko():
    a = np.array(Image.open(RAW / 'out/bad_lampa.png').convert('RGBA')); cx, cy, R, P = 130.5, 74, 32.5, 14; b = a.copy()
    for y in range(154):
        for x in range(256):
            r = math.hypot(x - cx, y - cy)
            if r > R: continue
            # źrenica znika: tęczówka rozciągnięta promieniście do środka, odblask zastąpiony lustrzaną stroną
            q = P + 3 + r / R * (R - P - 3) if r > 1 else P + 3; k = q / max(r, 1); sx, sy = cx + (x - cx) * k, cy + (y - cy) * k
            c = a[int(round(sy)), int(round(sx))]
            if int(c[:3].astype(int).sum()) > 430: c = a[int(round(sy)), int(round(2 * cx - sx))]
            b[y, x] = c
    OUT['bad_oko'] = Image.fromarray(b)

def dno():
    s = o('o_dno'); n = s.crop((0, 0, 400, 300)); kl = [n]
    for y0 in (4, 154):
        q = np.array(n); w = np.array(s.crop((400, y0, 512, y0 + 112))); x0 = 232
        for y in range(112):
            for x in range(112):
                r = math.hypot(x - 52, y - 54)
                if r < 44 or r < 52 and (x + y) % 2: q[96 + y, x0 + x] = w[y, x]
        kl.append(Image.fromarray(q))
    OUT['bad_dno'] = arkusz(kl)

def probowki():
    a = np.array(o('o_usg').crop((0, 250, 320, 450))); i = a[..., :3].astype(int); Y, X = np.mgrid[:200, :320]
    plyn = np.zeros(X.shape, bool)
    for k, x in enumerate((84, 136, 186, 238)): plyn |= (np.abs(X - x) < 14) & (Y > 70) & (Y < 172 - np.abs(X - x) // 3)
    plyn &= (i.sum(2) > 330) & (i[..., 2] >= i[..., 0] - 14)
    for y0, y1 in ((104, 109), (141, 147)): plyn[y0:y1] = False
    sz = i.mean(2) / 215; kl = [a]
    def barwa(c, m):
        b = a.copy(); b[m, :3] = np.clip(sz[m][:, None] * np.array(c), 0, 255); return b
    kl += [barwa((205, 24, 28), plyn), barwa((226, 160, 74), plyn), barwa((176, 188, 160), plyn)]
    b = a.copy()
    for k, c in enumerate(((205, 24, 28), (184, 124, 112), (228, 184, 156), (206, 206, 210))):
        m = plyn & (np.abs(X - (84, 136, 186, 238)[k]) < 15); b[m, :3] = np.clip(sz[m][:, None] * np.array(c), 0, 255)
    kl.append(b); OUT['bad_prob'] = arkusz([Image.fromarray(x) for x in kl])

def bez_brzegu(im, prog=16):
    """Szare tło tylko od krawędzi (siwe włosy zostają), potem okruchy."""
    a = np.array(im); tlo = np.abs(a[..., :3].astype(int) - (106, 116, 124)).max(2) <= prog; H, W = tlo.shape; st = [(y, x) for y in range(H) for x in range(W) if y in (0, H-1) or x in (0, W-1)]; seen = np.zeros_like(tlo)
    while st:
        y, x = st.pop()
        if 0 <= y < H and 0 <= x < W and tlo[y, x] and not seen[y, x]: seen[y, x] = True; st += [(y+1, x), (y-1, x), (y, x+1), (y, x-1)]
    a[seen] = 0; return Image.fromarray(a)

def przeswity(im, omin=None):
    """Tło widoczne między ręką a tułowiem: zamknięte szare plamy znikają, poza prostokątem omin (np. tablet)."""
    b = np.array(bez_szarego(im, 9, 12)); a = np.array(im)
    if omin: x0, y0, x1, y1 = omin; b[y0:y1, x0:x1] = a[y0:y1, x0:x1]
    return Image.fromarray(b)

def porazenia():
    """bad_twarz_por: 0-3 z grafiki_bad.py, dalej po 6 na postać (m, k, sm, sk): obwodowe L spoczynek, brwi, oczy, zęby; ośrodkowe L spoczynek, zęby."""
    st = Image.open(RAW.parents[1].parent / 'assets/bad_twarz_por.png').convert('RGBA'); kl = [st.crop((i * 240, 0, i * 240 + 240, 200)) for i in range(4)]
    c = lambda n, j: bez_brzegu(o(n).crop((8 + j % 2 * 256, 28 + j // 2 * 256, 248 + j % 2 * 256, 228 + j // 2 * 256)))
    for q, n, j in (('m', 'p_os1', 0), ('k', 'p_os1', 2), ('sm', 'p_os2', 0), ('sk', 'p_os2', 2)): kl += [c(f'p_{q}', i) for i in range(4)] + [c(n, j), c(n, j + 1)]
    OUT['bad_twarz_por'] = arkusz(kl)

def narzedzia():
    s = o('p_narz'); w = lambda *b: bez_szarego(s.crop(b), 11, 12)
    p = np.array(s.crop((8, 8, 68, 64))); i = p[..., :3].astype(int); Y, X = np.mgrid[:56, :60]
    p[(np.abs(i - (106, 116, 124)).max(2) <= 11) | ((Y > 36) & (i[..., 0] - i[..., 2] < 32) & ~((X > 12) & (X < 21) & (Y < 52) & (i.sum(2) < 330)))] = 0
    OUT['bad_olowek'] = bez_szarego(Image.fromarray(p)); OUT['bad_zaslonka'] = w(92, 14, 132, 104); OUT['bad_igla'] = w(150, 4, 172, 112)
    OUT['bad_mano'], OUT['bad_termo'], OUT['bad_lupa'] = w(188, 6, 232, 194), w(8, 72, 44, 250), w(74, 146, 140, 210)

def main():
    for q in ('m', 'k', 'sm', 'sk'):
        kl = [o(f'n_{q}_{i}') for i in range(7)] + [o(f'n_{q}_0')] + [o(f'b_{q}_{i}') for i in range(7)] + [o(f'n_{q}_0')] + [o(f'l_{q}_2')] + [o(f'r_{q}_{i}') for i in range(5)]
        OUT[f'bad_lez_{q}'] = arkusz(kl)
    oko(); dno(); probowki(); p = np.array(o('o_plecy')); i = p[..., :3].astype(int); L = i.sum(2) / 3; sk = i[..., 0] > i[..., 2] + 12
    for lo, hi, c in ((205, 256, (0xf2, 0xd4, 0xbc)), (178, 205, (0xe2, 0xb4, 0x96)), (155, 178, (0xd6, 0xa3, 0x8c)), (125, 155, (0xc0, 0x8a, 0x70))): p[sk & (L >= lo) & (L < hi), :3] = c
    print('plecy', np.percentile(L[sk], (5, 25, 50, 75, 95))); OUT['bad_plecy'] = Image.fromarray(p)
    u = o('o_usg'); OUT['bad_gabusg'] = u.crop((0, 0, 400, 240))
    s = o('o_fns'); OUT['bad_fnscena'] = s.crop((0, 0, 384, 288)); OUT['bad_fnbad'] = bez_szarego(s.crop((20, 305, 234, 367)))
    b = bez_szarego(o('o_fnb')); m, k = b.crop((0, 0, 160, 272)), b.crop((160, 0, 320, 272)); OUT['bad_fncialo'] = arkusz([m, k, siwe(m.copy(), 80, 60), siwe(k.copy(), 80)])
    r = o('o_fna'); r.paste((106, 116, 124, 255), (0, 0, 6, 384)); r.paste((106, 116, 124, 255), (282, 0, 288, 384)); OUT['bad_fnreka'] = bez_szarego(r)
    p = bez_szarego(u.crop((402, 8, 512, 104))); f = Image.new('RGBA', (96, 96)); f.paste(p.crop((6, 0, 102, 96)), (0, 0)); OUT['bad_palec'] = f
    def mniej(im, w):
        x = im.resize((w, w), Image.BOX); x.putalpha(x.getchannel('A').point(lambda v: 255 if v > 110 else 0)); return x
    OUT['bad_palec2'] = mniej(f, 48); OUT['bad_lod'] = mniej(bez_szarego(u.crop((408, 112, 504, 208))), 64)
    OUT['bad_latarka'] = arkusz([bez_szarego(u.crop((324, y, 436, y + 112))) for y in (244, 354)])
    z = o('o_zbl')
    for k, n in enumerate(('hands', 'nails', 'jar', 'shoes')): OUT[f'close_{n}'] = z.crop((k % 2 * 256, k // 2 * 160, k % 2 * 256 + 256, k // 2 * 160 + 160))
    OUT['bad_usg2'] = bez_szarego(z.crop((30, 350, 158, 478))); OUT['bad_dlon2'] = bez_szarego(z.crop((260, 370, 388, 450)))
    k = o('o_kar'); OUT['bad_karty'] = arkusz([k.crop((i % 4 * 128, i // 4 * 128, i % 4 * 128 + 128, i // 4 * 128 + 128)) for i in range(16)])
    k = o('o_prz'); OUT['bad_kartka'] = k.crop((0, 0, 320, 280)); OUT['bad_spirom'] = bez_szarego(k.crop((360, 20, 488, 220))); OUT['bad_karta2'] = k.crop((20, 330, 168, 478))
    porazenia(); narzedzia()
    # przerwa na kawę: korytarz 512x192, Kruk z termosem 112x160 x9, zbliżenie 256x192 x9
    k = o('o_kor'); k.paste(k.crop((2, 0, 4, 192)), (0, 0)); OUT['scene_coffee'] = k; OUT['kruk_kawa'] = arkusz([bez_brzegu(o(f'kk_{i}')) for i in range(9)]); OUT['kruk_zbliz'] = arkusz([o(f'kz_{i}') for i in range(9)])
    zapisz(OUT, 'tools/grafiki_bad3.py', ('scene_coffee', 'kruk_kawa', 'kruk_zbliz', 'bad_olowek', 'bad_mano', 'bad_termo', 'bad_lupa', 'bad_zaslonka', 'bad_igla', 'bad_karty', 'bad_kartka', 'bad_spirom', 'bad_karta2', 'close_jar', 'close_shoes', 'bad_dno', 'bad_gabusg', 'bad_oko', 'bad_fnscena', 'bad_latarka', 'bad_prob'))
if __name__ == '__main__': main()
