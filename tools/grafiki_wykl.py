"""Sale wykładowe 512x320 i wykładowcy 128x160: art/raw/hd2/ (PixelLab) -> assets/ + manifest.

lek_prof, lek_rad: 0-8 mówi, 9-17 pierwszy gest, 18-26 drugi gest; lek_vas: 0-8 mówi, 9-17 podnosi rękę, 18-26 mówi z uniesioną ręką
"""
import numpy as np
from PIL import Image
from grafiki_bad import arkusz
from grafiki_bad2 import o, zapisz
from grafiki_bad3 import bez_brzegu, przeswity
OUT = {}

def bez_ramki(im):
    """Biała ramka po generatorze: brzegowe kolumny i wiersze zastępuje najbliższa treść."""
    a = np.array(im.convert('RGB')); jasne = lambda w: (w.min(1) > 200).mean() > .5; H, W = a.shape[:2]
    x0, x1, y0, y1 = 0, W - 1, 0, H - 1
    while jasne(a[:, x0]) and x0 < 8: x0 += 1
    while jasne(a[:, x1]) and x1 > W - 9: x1 -= 1
    while jasne(a[y0]) and y0 < 8: y0 += 1
    while jasne(a[y1]) and y1 > H - 9: y1 -= 1
    if (x0, y0, x1, y1) == (0, 0, W - 1, H - 1): return im
    x0, y0, x1, y1 = x0 + 1, y0 + 1, x1 - 1, y1 - 1; print('ramka', x0, y0, W - 1 - x1, H - 1 - y1)
    return Image.fromarray(a[np.clip(np.arange(H), y0, y1)][:, np.clip(np.arange(W), x0, x1)]).convert('RGBA')

def bez_plamki(im):
    """Zielona poświata nad rogiem tabletu: w każdej kolumnie znika wszystko zielone powyżej jasnej krawędzi."""
    a = np.array(im); i = a[..., :3].astype(int); s = i.sum(2); al = a[..., 3] > 0; ziel = al & (i[..., 1] > i[..., 0] + 14) & (s < 440); jas = al & (s > 540)
    kol = [x for x in range(20, 60) if jas[30:90, x].any()]; x0 = kol[0]; y0 = 30 + int(np.argmax(jas[30:90, x0]))
    for x in range(0, x0 + 26):
        g = 30 + int(np.argmax(jas[30:90, x])) if x >= x0 and jas[30:90, x].any() else y0 + 8
        a[:g][ziel[:g, x], x] = 0
    return Image.fromarray(a)

if __name__ == '__main__':
    OUT['scene_lecture'] = bez_ramki(o('w_lecture')); OUT['scene_lec_rad'] = o('w_lec_rad'); OUT['scene_lec_sim'] = o('w_lec_sim')
    for n, S in (('prof', 'tab'), ('rad', 'tab'), ('vas', 'tac')): OUT[f'lek_{n}'] = arkusz([(bez_plamki if n == 'rad' else lambda q: q)(przeswity(bez_brzegu(o(f'{s}_{n}_{i}'), 20), (0, 40, 62, 90) if n == 'rad' else None)) for s in S for i in range(9)])
    zapisz(OUT, 'tools/grafiki_wykl.py', ('scene_lecture', 'scene_lec_rad', 'scene_lec_sim'))
