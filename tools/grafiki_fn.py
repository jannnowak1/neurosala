"""Próba palec-nos: art/raw/fn/ -> assets/ + manifest.

scene_fn      gabinet 192x144
fn_body       tułów bez bliższej ręki, 2 klatki 80x136 (pacjent, pacjentka)
fn_arm        ruchoma ręka w skali x4 (obrót w grze bez poszarpanych krawędzi): ramię, przedramię z dłonią, rękaw
fn_examiner   ręka badającego, koniec palca w (3, 1)
"""
import json, pathlib, subprocess, sys
from PIL import Image

R = pathlib.Path(__file__).resolve().parent.parent
RAW, A = R / 'art/raw/fn', R / 'assets'
SRC = ['tlo_0', 'm_0', 'bez', 'k_0', 'r_2']
CELL = (72, 32)          # komórka przed powiększeniem
PIV = {'ramie': (72, 47), 'przedramie': (104, 49), 'rekaw': (72, 47)}  # punkt obrotu na m_0
OFF = (14, 14)           # gdzie punkt obrotu leży w komórce


def epx(im):
    """Powiększenie x2 z wygładzeniem ukosów (Scale2x)."""
    w, h = im.size
    p, o = im.load(), Image.new('RGBA', (w * 2, h * 2))
    q = o.load()
    g = lambda x, y: p[min(max(x, 0), w - 1), min(max(y, 0), h - 1)]
    for y in range(h):
        for x in range(w):
            c, a, b, l, d = p[x, y], g(x, y - 1), g(x + 1, y), g(x - 1, y), g(x, y + 1)
            q[2*x, 2*y] = a if l == a and l != d and a != b else c
            q[2*x+1, 2*y] = b if a == b and a != l and b != d else c
            q[2*x, 2*y+1] = l if d == l and d != b and l != a else c
            q[2*x+1, 2*y+1] = d if b == d and b != a and d != l else c
    return o


def bez_konturu(im):
    """Zdejmuje zewnętrzny ciemny kontur: gra rysuje go sama wokół złożonej ręki."""
    p, o = im.load(), im.copy()
    q, (w, h) = o.load(), im.size
    for y in range(h):
        for x in range(w):
            r = p[x, y]
            if r[3] and sum(r[:3]) < 270 and any(not (0 <= x+i < w and 0 <= y+j < h) or not p[x+i, y+j][3] for i, j in ((1,0),(-1,0),(0,1),(0,-1),(1,1),(-1,-1),(1,-1),(-1,1))):
                q[x, y] = (0, 0, 0, 0)
    return o


def main():
    subprocess.run([sys.executable, str(R / 'tools/palettize.py'), *[str(RAW / f'{n}.png') for n in SRC], '-o', str(RAW / 'pal'), '--dither', 'none'], check=True, stdout=subprocess.DEVNULL)
    I = {n: Image.open(RAW / f'pal/{n}.png').convert('RGBA') for n in SRC}
    out = {'scene_fn': I['tlo_0'].crop((48, 0, 240, 144)).convert('RGB')}
    # tułów; pacjentka: głowa i szyja z jej obrazu, reszta wspólna
    body = Image.new('RGBA', (160, 136))
    body.paste(I['bez'].crop((44, 0, 124, 136)), (0, 0))
    k, b = I['k_0'], I['bez'].copy()
    for y in range(43):
        for x in range(168):
            r = k.getpixel((x, y))
            szata = r[3] and r[2] > r[0] or r[3] and r[1] > r[0] + 10
            if y < 37 or (r[3] and not szata and sum(r[:3]) > 90 and 68 <= x <= 84):
                b.putpixel((x, y), r)
    body.paste(b.crop((44, 0, 124, 136)), (80, 0))
    out['fn_body'] = body
    # ręka
    m = I['m_0']
    skora = m.crop((88, 38, 144, 58)); skora = bez_konturu(skora)
    for y in range(skora.height):          # plamki konturu w środku skóry i okruch pod łokciem
        for x in range(32):
            q = skora.getpixel((x, y))
            if q[3] and (y > 14 or q[1] > q[0]): skora.putpixel((x, y), (0, 0, 0, 0))
            elif q[3] and sum(q[:3]) < 390: skora.putpixel((x, y), (0xc0, 0x8a, 0x70, 255))
    arm = Image.new('RGBA', (CELL[0] * 4, CELL[1] * 4 * 3))
    def kom(im, xy, piv):
        c = Image.new('RGBA', CELL); c.paste(im, (OFF[0] + xy[0] - piv[0], OFF[1] + xy[1] - piv[1])); return c
    kolo = lambda c, cx, cy, r, x0: [c.putpixel((x, y), (0, 0, 0, 0)) for y in range(CELL[1]) for x in range(CELL[0]) if (x - cx) * x0 > 0 and (x - cx) ** 2 + (y - cy) ** 2 > r * r]
    # ramię: kolumny 90-104, przedłużone w lewo pod rękaw, zaokrąglony łokieć
    u = kom(skora.crop((2, 0, 21, 20)), (90, 38), PIV['ramie'])
    kol = u.crop((OFF[0] + 18, 0, OFF[0] + 19, CELL[1]))
    for x in range(OFF[0] + 4, OFF[0] + 18): u.paste(kol, (x, 0))
    ex, ey = OFF[0] + 32, OFF[1] + 2
    kolo(u, ex, ey, 4.3, 1)
    f = kom(skora.crop((11, 0, 56, 20)), (99, 38), PIV['przedramie'])
    kolo(f, OFF[0], OFF[1], 4.3, -1)
    # rękaw z własnym konturem, lewy koniec zaokrąglony i bez konturu (wtapia się w szatę)
    s = Image.new('RGBA', CELL)
    for y in range(39, 59):
        for x in range(65, 90):
            r = m.getpixel((x, y))
            if not r[3] or r[0] > r[2] + 15: continue
            if x < 76 and (x - 74) ** 2 + (y - 48.5) ** 2 > 81: continue
            if x < 83 and sum(r[:3]) < 260: continue
            if y > 57 and x < 80: continue
            s.putpixel((x - 72 + OFF[0], y - 47 + OFF[1]), r)
    for i, c in enumerate((u, f, s)):
        arm.paste(epx(epx(c)), (0, i * CELL[1] * 4))
    out['fn_arm'] = arm
    # badający: dłuższy rękaw (powtórzona prosta kolumna)
    r = I['r_2'].crop((23, 7, 90, 38)); ins = 40; x0 = 36
    e = Image.new('RGBA', (r.width + ins, r.height))
    e.paste(r.crop((0, 0, x0, r.height)), (0, 0)); e.paste(r.crop((x0, 0, r.width, r.height)), (x0 + ins, 0))
    for i in range(ins): e.paste(r.crop((x0, 0, x0 + 1, r.height)), (x0 + i, 0))
    out['fn_examiner'] = e
    mf = A / 'manifest.json'; t = mf.read_text(encoding='utf-8'); man = json.loads(t)
    zr = {'scene_fn': 'retrodiffusion rd_pro__default 240x144', 'fn_body': 'pixellab create_image_pro seed 14001 + edit_image 14011, 14012', 'fn_arm': 'wycięta z tego samego obrazu, Scale2x', 'fn_examiner': 'pixellab create_image_pro seed 14021 (wariant 2)'}
    for n, im in out.items():
        im.save(A / f'{n}.png'); man['assets'][n] = {'file': f'{n}.png', 'frames': 1, 'size': list(im.size), 'source': zr[n] + ': tools/grafiki_fn.py'}
        print(n, im.size)
    mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')


if __name__ == '__main__':
    main()
