"""Zbliżenia badań (kolano, dwugłowy, skokowy, podeszwa, ręka, oczy, lampa) w wyższej rozdzielczości: art/raw/hd2/ -> assets/.

bad_kolano   256x256, 21 klatek (co 2 stopnie): podudzie wychylone o KAT stopni, za nim nieruchoma druga noga; to noga PRAWA, lewą gra odbija; bad_mlot 256x256, 7 klatek: młoteczek od zamachu do uderzenia
bad_dwugl    256x256: 0 spoczynek, 1 zamach, 2 uderzenie bez odpowiedzi, 3-5 przedramię unosi się
bad_skok     256x256: 0 spoczynek, 1 uderzenie, 2-4 stopa opada; bad_klon 256x256: 0-1
bad_podesz   256x192: 0-6 Babiński, 8-14 zdrowa; bad_reka 256x192: 0 w górze ... 8 na łóżku
bad_oczy     256x128 bez tęczówek; bad_tecz 32x32 29x29 (szpary powiekowe: szpary.json -> SZP w index.html); bad_lampa 256x154
"""
import json, math, pathlib, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from grafiki_bad import arkusz
R = pathlib.Path(__file__).resolve().parent.parent
RAW, A, TMP = R / 'art/raw/hd2', R / 'assets', R / 'art/raw/hd2/out'
KAT = tuple(range(-6, 35, 2))
OUT = {}
def o(n): return Image.open(RAW / f'{n}.png').convert('RGBA')

def s2(im):
    """Podwojenie bez schodków (scale2x)."""
    p = np.pad(np.array(im), ((1, 1), (1, 1), (0, 0)), 'edge'); e = p[1:-1, 1:-1]; b, d, f, k = p[:-2, 1:-1], p[1:-1, :-2], p[1:-1, 2:], p[2:, 1:-1]
    eq = lambda x, y: (x == y).all(2, keepdims=True); ok = ~eq(b, k) & ~eq(d, f); q = np.zeros((e.shape[0] * 2, e.shape[1] * 2, 4), np.uint8)
    q[::2, ::2] = np.where(ok & eq(d, b), d, e); q[::2, 1::2] = np.where(ok & eq(b, f), f, e); q[1::2, ::2] = np.where(ok & eq(d, k), d, e); q[1::2, 1::2] = np.where(ok & eq(k, f), f, e)
    return Image.fromarray(q)

def obrot(im, kat, os_, dx=0, dy=0):
    """Obrót pikselowej warstwy wokół punktu: powiększenie x8, obrót bez rozmycia, zmniejszenie."""
    x = s2(s2(s2(im))).rotate(kat, Image.NEAREST, center=(os_[0] * 8, os_[1] * 8), translate=(dx * 8, dy * 8))
    return x.resize(im.size, Image.NEAREST)

def rozlej(ok, start):
    w = np.zeros_like(ok); st = [start]
    while st:
        x, y = st.pop()
        if not (0 <= x < ok.shape[1] and 0 <= y < ok.shape[0]) or w[y, x] or not ok[y, x]: continue
        w[y, x] = True; st += [(x+1, y), (x-1, y), (x, y+1), (x, y-1)]
    return w
def grub(m):
    q = m.copy(); q[1:] |= m[:-1]; q[:-1] |= m[1:]; q[:, 1:] |= m[:, :-1]; q[:, :-1] |= m[:, 1:]; return q
def warstwa(a, m): b = a.copy(); b[~m] = 0; return Image.fromarray(b)

def kolano():
    a, t = np.array(o('k_kol0')), np.array(o('a_kol_7')); i = a.astype(int); r, g, b, s = i[..., 0], i[..., 1], i[..., 2], i[..., :3].sum(2)
    Y, X = np.mgrid[:256, :256]
    # noga
    m = rozlej((r - b > 34) & (r > 105) & (X > 66) & ~((X > 171) & (Y < 190)), (110, 100)); 
    for _ in range(2): m = grub(m) & (m | (s < 260) & (r >= b))
    # młoteczek z dłonią i rękawem
    sc = np.median(a[20:50, 100:200].reshape(-1, 4), 0); ciem = np.median(a[30:60, 216:236].reshape(-1, 4), 0)
    pol = Image.new('1', (256, 256)); ImageDraw.Draw(pol).polygon([(222, 84), (256, 63), (256, 107), (238, 118), (227, 107)], fill=1)
    d = np.abs(i - sc).max(2) > 26; ml = (d & (X > 143) & (X < 213) & (Y > 50) & (Y < 126) & (Y > 126 - (X - 143) * 1.0 - 60) & ~((X < 166) & (Y > 90))) | np.array(pol) | ((X >= 213) & (X < 232) & (Y > 80) & (Y < 126) & ((r > 130) | (np.abs(i - ciem).max(2) > 40)))
    ml = rozlej(ml, (208, 95)) & ~m
    # tło: ściana i leżanka z klatki, w której noga jest uniesiona
    tlo = a.copy()
    czy = (Y > 46) & (Y < 132) & ~grub(m); tlo[czy & (X > 143) & (X < 211)] = sc; tlo[czy & (X > 215) & (X < 239) & (Y > 56)] = ciem; tlo[grub(grub(ml)) & (X < 213)] = sc; tlo[grub(ml) & (X >= 213) & (X < 239)] = ciem
    z = (X >= 238) & (Y >= 60) & (Y < 122); yy = np.where(Y < 90, Y - 38, Y + 50); tlo[z] = a[np.clip(yy, 0, 255), X][z]
    n = grub(grub(m)); g1 = n & (((X < 140) & (Y > 119)) | (Y > 176)); tlo[g1] = t[g1]; tlo[n & ~g1] = sc
    # kadr przesunięty o KD px w prawo, żeby uniesiona stopa się zmieściła; brakujące tło to odbity brzeg
    KD = 18; szer = lambda im: (lambda q: (q.paste(im, (0, 0)), q)[1])(Image.new('RGBA', (256 + KD, 256)))
    P = (139, 108); lin = lambda dy: Y > 118 - (X - 122) * .25 + dy
    gora, dol = warstwa(a, m & (~lin(8) | (X < 121))), warstwa(a, m & lin(-7) & (X >= 121)); kl = []
    # druga noga: ta sama, w cieniu, lekko z przodu i wyżej; nie rusza się
    dal = np.array(warstwa(a, m & (X > 74))); dal[..., :3] = (dal[..., :3] * np.array([.84, .76, .76])).astype(np.uint8); druga = Image.new('RGBA', (256, 256))
    for x in range(249):  # udo wychodzi spod koszuli: przy jej brzegu schowane za bliższą nogą, dalej coraz wyżej
        u = min(1, max(0, (x - 76) / 44)); druga.paste(Image.fromarray(dal[:, x:x + 1]), (x + 7, round(3 - 6 * u * u * (3 - 2 * u))))
    Y, X = np.mgrid[:256, :256 + KD]
    for k in KAT:
        L = szer(obrot(szer(dol), k, P)); L.alpha_composite(szer(gora)); x = np.array(L); al = x[..., 3] > 0
        wn = al.copy(); wn[1:] &= al[:-1]; wn[:-1] &= al[1:]; wn[:, 1:] &= al[:, :-1]; wn[:, :-1] &= al[:, 1:]
        br = al & ~wn & (x[..., :3].astype(int).sum(2) > 240) & (Y > 84) & (X > 84); x[br] = (0x4a, 0x24, 0x20, 255)
        # ciemne resztki konturu wewnątrz kolana -> skóra
        for _ in range(3):
            c = x[..., :3].astype(int).sum(2); w2 = ~grub(grub(~al)); zl = w2 & (c < 330) & (X > 140) & (X < 185) & (Y > 92) & (Y < 140)
            for yy, xx in zip(*np.nonzero(zl)):
                v = x[yy-3:yy+4, xx-3:xx+4].reshape(-1, 4); v = v[(v[:, 3] > 0) & (v[:, :3].astype(int).sum(1) > 400)]
                if len(v): x[yy, xx] = np.median(v, 0)
        q = szer(Image.fromarray(np.uint8(tlo))); q.paste(Image.fromarray(tlo[:, :256 - 1 - KD:-1]), (256, 0)); q.alpha_composite(szer(druga)); q.alpha_composite(Image.fromarray(x)); kl.append(q.crop((KD, 0, KD + 256, 256)))
    OUT['bad_kolano'] = arkusz(kl)
    H = Image.new('RGBA', (300, 256)); h0 = warstwa(a, ml); H.paste(h0.crop((250, 0, 251, 256)).resize((50, 256), 0), (250, 0)); H.paste(h0.crop((0, 0, 251, 256)), (0, 0))
    OUT['bad_mlot'] = arkusz([obrot(H, k, (205, 100), dx, dy).crop((KD, 0, KD + 256, 256)) for k, dx, dy in ((i * 4.5, i * 2, round(i * 4.5)) for i in range(7))])

def zapisz(OUT, skad, bez=('bad_dwugl', 'bad_tecz')):
    """Paletyzacja, zapis do assets/ i manifest; żółtawe światło na skórze wraca do odcieni skóry (poza grafikami z listy bez)."""
    TMP.mkdir(exist_ok=True)
    for n, im in OUT.items(): im.save(TMP / f'{n}.png')
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(TMP / f'{n}.png') for n in OUT], '-o', str(TMP / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    mf = A / 'manifest.json'; man = json.loads(mf.read_text(encoding='utf-8')); suma = 0
    for n in OUT:
        im = Image.open(TMP / f'pal/{n}.png').convert('RGBA'); a = np.array(im); src = np.array(OUT[n]).astype(int)[..., :3].sum(2)
        for zolty in ((0xd9, 0xc3, 0x9a), (0xc8, 0xb8, 0x90)):  # żółtawe światło na skórze -> odcień skóry
            if n in bez or n == 'bad_oczy' and zolty[0] == 0xc8: continue
            q = (a[..., :3] == zolty).all(2); a[q] = (0xe2, 0xb4, 0x96, 255); a[q & (src > 610)] = (0xf2, 0xd4, 0xbc, 255)
        im = Image.fromarray(a).convert('P', palette=Image.ADAPTIVE, colors=255) if (a[..., 3] == 255).all() else Image.fromarray(a); im.save(A / f'{n}.png', optimize=True); suma += (A / f'{n}.png').stat().st_size
        man['assets'][n] = {**man['assets'].get(n, {}), 'file': f'{n}.png', 'size': list(im.size), 'source': 'pixellab edit_image/animate_image: ' + skad}
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
    print(len(OUT), 'grafik,', suma // 1024, 'KB')

def oczy():
    """Twarz bez tęczówek, sama tęczówka i szpary powiekowe (kolumny: x, góra, dół, ile czarnych rzęs nad szparą) do narysowania powieki."""
    a = np.array(o('k_oczy')); i = a.astype(int); r, g, b = i[..., 0], i[..., 1], i[..., 2]; Y, X = np.mgrid[:128, :256]; dane = {}
    kr = (r > 195) & (g > 180) & (b > 140) & (r - b < 62) & (r - g < 24); bez = a.copy()
    for sd, cx, cy, x0, x1 in (('P', 64, 66, 37, 88), ('L', 190, 66, 168, 218)):
        k = kr & (X >= x0) & (X <= x1) & (Y > 54) & (Y < 80); w = np.zeros_like(k)
        for y in range(55, 80):
            q = np.nonzero(k[y])[0]
            if len(q) > 3: w[y, q.min():q.max() + 1] = True
        kol = []
        for x in range(x0, x1 + 1):
            q = np.nonzero(w[:, x])[0]
            if len(q) < 2: continue
            t, d = int(q.min()), int(q.max()); n = 0; e = abs(x - cx)
            if e < 14: t = min(t, 58 if e < 9 else 59)
            cz = [y for y in range(t - 1, t - 6, -1) if i[y, x, :3].sum() < 230]  # nad kącikiem między białkiem a rzęsami bywa cień
            if cz:
                n = t - cz[0]
                while n < 12 and i[t - 1 - n, x, :3].sum() < 230: n += 1
            kol.append([x, t, d, n])
        for x, t, d, n in kol:
            for y in range(t, d + 1):
                if math.hypot(x - cx, y - cy) < 15 or not kr[y, x]: bez[y, x] = (0xc8, 0xb8, 0x90, 255) if y < t + 2 else (0xec, 0xe2, 0xc8, 255)
        dane[sd] = kol
    te = np.zeros((29, 29, 4), np.uint8)
    for y in range(29):
        for x in range(29):
            dx, dy = x - 14, y - 14; q = math.hypot(dx, dy)
            if q > 13.3: continue
            if q > 11.6: c = (0, 0, 0)
            elif q < 5.5: c = (0x3b, 0x2a, 0x1f)
            else:
                c = tuple(int(v) for v in a[66 + min(10, abs(dy)), 64 + dx][:3])
                if sum(c) < 110 or sum(c) > 460: c = (0x6b, 0x4a, 0x32)
                if dy < -5: c = (0x3b, 0x2a, 0x1f)
            te[y, x] = (*c, 255)
    OUT['bad_oczy'], OUT['bad_tecz'] = Image.fromarray(bez), Image.fromarray(te)
    (RAW / 'szpary.json').write_text(json.dumps(dane, separators=(',', ':')))

def posciel(im):
    """Prześcieradło pod uniesioną ręką w tych samych odcieniach co pod leżącą."""
    a = np.array(im); i = a.astype(int); r, g, b = i[..., 0], i[..., 1], i[..., 2]; s = r + g + b; Y, X = np.mgrid[:192, :256]
    m = (Y > 142) & (X > 14) & (np.abs(r - g) < 34) & (r - b < 24) & (b - r < 60) & (s > 270)
    a[m & (s > 660)] = 255; a[m & (s <= 660) & (s > 480)] = (0xc7, 0xd4, 0xda, 255); a[m & (s <= 480)] = (0xac, 0xc8, 0xce, 255)
    return Image.fromarray(a)

def lampa():
    st = Image.open(A / 'eye_slitlamp.png').convert('RGBA'); q = s2(s2(st)).resize((256, 154), Image.BOX); n = np.array(q); h = np.array(o('k_oko'))
    n[13:141] = h; n[141:] = (0x14, 0x14, 0x2a, 255)
    for y, m in ((140, 34), (139, 24), (138, 16), (137, 8)):
        q = np.nonzero(n[y, :, 0] > 60)[0]
        if len(q): n[y, :q.min() + m] = n[y, q.max() - m + 1:] = (0x14, 0x14, 0x2a, 255)
    n[(n[..., 2] > n[..., 0]) & (n[..., 0] < 45)] = (0x14, 0x14, 0x2a, 255); OUT['bad_lampa'] = Image.fromarray(n)

def main():
    oczy(); lampa()
    kolano()
    u, w = o('a_bic_1'), o('a_bic_2'); ma = Image.new('1', (256, 256)); ImageDraw.Draw(ma).polygon([(97, 56), (99, 28), (104, 0), (256, 0), (256, 150), (200, 143), (150, 131), (100, 111)], fill=1); u.paste(w, (0, 0), ma)
    OUT['bad_dwugl'] = arkusz([o('k_bic0'), o('a_bic_1'), u, o('a_bic_2'), o('a_bic_3'), o('a_bic_4')])
    OUT['bad_skok'] = arkusz([o(f'a_sko_{i}') for i in range(5)]); OUT['bad_klon'] = arkusz([o('k_klo0'), o('k_klo1')])
    kl = [o(f'a_bab_{i}') for i in range(7)] + [o('a_bab_0')] + [o(f'a_pla_{i}') for i in range(7)]
    for x in kl:  # trzonek bez brązowej końcówki
        p = x.load()
        for yy in range(165, 192):
            for xx in range(256):
                r, g, b, _ = p[xx, yy]
                if r > b + 22 and r < 190: j = (r + g + b) // 3 + 40; p[xx, yy] = (j, j, j + 8, 255)
    OUT['bad_podesz'] = arkusz(kl)
    OUT['bad_reka'] = arkusz([posciel(o(f'a_r1_{i}')) for i in range(5)] + [posciel(o(f'a_r2_{i}')) for i in range(1, 5)])
    zapisz(OUT, 'tools/grafiki_bad2.py')
if __name__ == '__main__': main()
