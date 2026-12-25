"""Medale za oszczędną diagnostykę: złoty z generatora, srebrny i brązowy przekolorowane kodem (art/raw/medal/m1.png)."""
import colorsys, json, pathlib
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent
PAL = [tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) for h in ((x.strip().lstrip('#')) for x in (R / 'art/palette.hex').read_text().split()) if len(h) == 6]
RAMPY = {  # od cienia do światła, wszystko z palety gry
    'zloto': ['#3b2a1f', '#6b4a32', '#9c5a2a', '#c4803e', '#e0a85e', '#ffd800', '#f2f2e4'],
    'srebro': ['#14142a', '#2e2e4e', '#585878', '#9090a8', '#c8c8d4', '#f2f2e4'],
    'braz': ['#3b2a1f', '#6b3a1f', '#8a5a48', '#9c5a2a', '#c4803e', '#e2b496']}
bl = lambda c: min(PAL, key=lambda p: sum((a - b) ** 2 * w for a, b, w in zip(p, c, (3, 4, 2))))
hx = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
im = Image.open(R / 'art/raw/medal/m1.png').convert('RGBA')
px = [p for p in im.get_flattened_data() if p[3] > 127]
metal = lambda p: colorsys.rgb_to_hsv(*[v / 255 for v in p[:3]])[0] < .25
jas = lambda p: (p[0] * 3 + p[1] * 6 + p[2]) / 10
J = sorted(jas(p) for p in px if metal(p))
mf = R / 'assets/manifest.json'; man = json.loads(mf.read_text(encoding='utf-8'))
for n, r in RAMPY.items():
    o = im.copy()
    for y in range(im.height):
        for x in range(im.width):
            p = im.getpixel((x, y))
            if p[3] < 128: q = (0, 0, 0, 0)
            elif metal(p):
                t = max(0, min(1, (jas(p) - J[int(len(J) * .02)]) / (J[int(len(J) * .985)] - J[int(len(J) * .02)])))
                q = bl(hx(r[min(len(r) - 1, int(t * len(r)))])) + (255,)
            else: q = bl(p[:3]) + (255,)
            o.putpixel((x, y), q)
    o.save(R / f'assets/medal_{n}.png')
    man['assets'][f'medal_{n}'] = {'file': f'medal_{n}.png', 'frames': 1, 'size': [96, 96], 'source': 'retrodiffusion rd_pro__default (medal)'}
mf.write_text(json.dumps(man, ensure_ascii=False, indent=1), encoding='utf-8', newline='\r\n')
