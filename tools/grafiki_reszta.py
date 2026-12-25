"""Pracownie, sala operacyjna, skóra głowy, podświetlarka, zespół na sali i skany w wyższej rozdzielczości: art/raw/hd2/ (PixelLab) -> assets/ + manifest.

Skany 256x256 (było 128x128), te same zmiany w tych samych miejscach. Angio-TK szyi, wenografię i zanik czołowy rysuje kod,
bo generator osłabiał w nich to, co jest rozpoznaniem. Po podmianie skanu zawsze porównaj go z opisem w przypadku.
"""
import math
import numpy as np
from PIL import Image, ImageDraw
from grafiki_bad import arkusz
from grafiki_bad2 import o, zapisz
from grafiki_bad3 import bez_brzegu
from grafiki_wykl import bez_ramki
BK, WH, G1, G2, G3, DK = (0, 0, 0), (242, 242, 228), (200, 200, 212), (144, 144, 168), (88, 88, 120), (46, 46, 78)
OUT = {}
SKANY = [['mr_brain', 'mr_zanik', 'mr_cys', 'mr_czolo'], ['ax_normal', 'ax_hydro', 'ax_asym', 'mr_wernicke'], ['tk_cys', 'tk_zatoka', 'mrv', 'angio_szyja'],
         ['mr_tc', 'mr_tn', 'mr_pituitary', 'mr_lumbar'], ['ct_thymoma', 'usg_jajnik', 'eus_trzustka']]

def krzywa(P, n=24):
    """Gładka krzywa przez punkty (x, y, grubość)."""
    Q = [P[0], *P, P[-1]]; W = []
    for a, b, c, d in zip(Q, Q[1:], Q[2:], Q[3:]):
        for i in range(n):
            t = i / n; W.append([.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t ** 3) for p, q, r, s in zip(a, b, c, d)])
    return W + [list(P[-1])]

def naczynia(im, L):
    """Naczynia jak walce: ciemniejszy brzeg, jasny środek; L: (punkty, kolory od brzegu do środka)."""
    d = ImageDraw.Draw(im)
    for k in range(3):
        for P, kol in L:
            if k < len(kol):
                for x, y, w in krzywa(P):
                    r = w / 2 * (1, .72, .4)[k]
                    if k == 0 or w > 3.5: d.ellipse([x - r, y - r, x + r, y + r], fill=kol[k])
    return im

def angio(t):
    """Angio-TK szyi: po lewej stronie chorego (na obrazie po prawej) tętnica szyjna wewnętrzna zwężona do nitki, krew w ścianie. Z generatora tło i kręgi."""
    a = np.array(t.convert('RGB')); Y, X = np.mgrid[:256, :256]; i = a.astype(int)
    a[((X < 104) | (X > 152)) & (i.sum(2) > 170)] = DK
    a[(X >= 104) & (X <= 152) & (i.min(2) > 180)] = DK
    im = Image.fromarray(a); d = ImageDraw.Draw(im); J = (G1, WH)
    for z in (-1, 1): d.line([(128 + z * 60, 50), (128 + z * 45, 68), (128 + z * 34, 76)], fill=G3, width=5); d.line([(128 + z * 60, 48), (128 + z * 45, 66), (128 + z * 34, 74)], fill=G2, width=2)
    S = [([(128 + z * 22, 256, 12), (128 + z * 35, 200, 12), (128 + z * 40, 150, 14)], J) for z in (-1, 1)]
    S += [([(128 + z * 39, 152, 9), (128 + z * 30, 122, 6), (128 + z * 27, 64, 5), (128 + z * 35, 30, 3)], J) for z in (-1, 1)]
    S += [([(128 + z * 29, 106, 4), (128 + z * 21, 97, 2)], J) for z in (-1, 1)] + [([(128 + z * 28, 74, 3), (128 + z * 20, 60, 2)], J) for z in (-1, 1)]
    S += [([(88, 152, 11), (82, 122, 10), (81, 70, 10), (88, 8, 8)], J)]
    naczynia(im, [([(169, 150, 10), (175, 126, 19), (176, 72, 18), (170, 44, 9)], (G3,))])
    return naczynia(im, S + [([(168, 152, 11), (171, 134, 7), (172, 118, 3), (171, 66, 2.6), (169, 48, 4), (168, 34, 7), (168, 8, 8)], J)])

def mrv():
    """Wenografia MR z boku: zatoka strzałkowa górna bez przepływu (tylko kropkowany ślad)."""
    im = Image.new('RGB', (256, 256)); d = ImageDraw.Draw(im)
    d.polygon([(x, y) for x, y, _ in krzywa([(30, 150, 0), (22, 104, 0), (44, 48, 0), (100, 18, 0), (166, 20, 0), (218, 58, 0), (236, 116, 0), (214, 168, 0), (178, 198, 0), (120, 206, 0), (70, 192, 0), (30, 150, 0)])], fill=(16, 16, 30), outline=DK)
    for i in range(0, 72, 2):
        a = math.radians(205 + i * 2); x, y = 130 + 97 * math.cos(a), 112 + 86 * math.sin(a); d.rectangle([x, y, x + 1, y + 1], fill=G3)
    C, S = (G2, G1, WH), (G3, G2)
    naczynia(im, [([(100, 40 + 0, 1), (104, 62, 2), (112, 68, 2)], S), ([(66, 128, 1), (84, 120, 2), (112, 118, 3), (126, 120, 3)], S), ([(146, 150, 1), (140, 134, 2), (130, 122, 2)], S), ([(204, 178, 2), (186, 170, 2), (176, 164, 3)], S)])
    return naczynia(im, [([(78, 82, 2), (100, 68, 3), (134, 66, 4), (160, 82, 5), (177, 100, 6)], (G2, G1)), ([(120, 122, 3), (146, 118, 5), (177, 100, 6)], (G2, G1)), ([(104, 148, 2), (130, 158, 4), (164, 164, 5)], (G3, G2)),
        ([(176, 100, 8), (198, 124, 9), (217, 148, 11)], C), ([(217, 148, 11), (194, 160, 11), (164, 164, 11), (148, 184, 12), (140, 216, 11), (136, 246, 11)], C)])

def zanik(b):
    """MR: szerokie bruzdy z przodu i z boków, większe rogi czołowe."""
    im = b.convert('RGB'); d = ImageDraw.Draw(im)
    for k in range(-5, 6):
        a = math.radians(-90 + k * 13 + (k % 2) * 3); D = (28, 21, 25)[k % 3]
        for t in range(D):
            q = 1 - t * .0125; f = a + .05 * math.sin(t / 5 + k); x, y = 128 + 76 * q * math.cos(f), 128 + 102 * q * math.sin(f); r = 2.7 * (1 - t / D) + .5
            d.ellipse([x - r, y - r, x + r, y + r], fill=BK)
    for z in (-1, 1):
        for x, y, r in krzywa([(128 + z * 80, 124, 5), (128 + z * 66, 128, 5), (128 + z * 50, 118, 2)]): d.ellipse([x - r / 2, y - r / 2, x + r / 2, y + r / 2], fill=BK)
        d.polygon([(x, y) for x, y, _ in krzywa([(128 + z * 5, 124, 0), (128 + z * 7, 96, 0), (128 + z * 12, 82, 0), (128 + z * 28, 68, 0), (128 + z * 31, 76, 0), (128 + z * 22, 104, 0), (128 + z * 13, 124, 0), (128 + z * 5, 124, 0)])], fill=BK)
    return im

def bez_bieli(im):
    """Jasne okruchy na krawędzi wycięcia: prawie białe piksele stykające się z tłem."""
    a = np.array(im.convert('RGBA'))
    for _ in range(2):
        p = np.pad(a[..., 3] == 0, 1, constant_values=False); s = p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]
        a[s & (a[..., :3].min(2) > 200)] = 0
    return Image.fromarray(a)

def portret(im):
    """Pięć min dr Zaręby bez ramek między polami."""
    a = np.array(im.convert('RGB')); s = Image.new('RGB', (640, 128)); q = np.clip(np.arange(128), 3, 123)
    for i in range(5): s.paste(Image.fromarray(a[i // 3 * 128:i // 3 * 128 + 128, i % 3 * 128:i % 3 * 128 + 128][q][:, q]), (i * 128, 0))
    return s.convert('RGBA')

IKONY = 'naczyniowe guz zapalenie toksyna autoimmun ucisk plyn natychmiast dzis planowo'.split()
if __name__ == '__main__':
    for n in ('scene_mri', 'scene_eeg', 'scene_emg', 'scene_or', 'scene_lightbox', 'or_skin', 'or_skin_hair'): OUT[n] = bez_ramki(o('n_' + n))
    OUT['or_pas'] = bez_ramki(o('n_pas')).crop((0, 0, 512, 38)); OUT['or_tss'] = o('n_or_tss'); OUT['scene_team'] = bez_ramki(o('n_scene_team'))
    for k, N in enumerate(SKANY):
        for q, n in enumerate(N): OUT['scan_' + n] = o(f'n_sk{k}').crop((q % 2 * 256, q // 2 * 256, q % 2 * 256 + 256, q // 2 * 256 + 256))
    OUT['scan_angio_szyja'] = angio(OUT['scan_angio_szyja']); OUT['scan_mrv'] = mrv(); OUT['scan_mr_zanik'] = zanik(OUT['scan_mr_zanik'])
    for n, k in (('char_anesthetist', 'ane'), ('char_nurse', 'pie')): OUT[n] = arkusz([bez_brzegu(o(f'z_{k}_{i}'), 20) for i in range(8)])
    OUT['scene_office'] = bez_ramki(o('g_gab')); OUT['char_mentor'] = portret(o('g_men')); OUT['map_body'] = o('g_mapa')
    for k, n in enumerate(IKONY): OUT['ico_' + n] = bez_bieli(o('g_ico').crop((k % 4 * 64, k // 4 * 64, k % 4 * 64 + 64, k // 4 * 64 + 64)))
    for n, k in (('char_nowicka', 'now'), ('char_zielinski', 'zie'), ('char_lis', 'lis')): OUT[n] = arkusz([bez_brzegu(o(f'z_{k}_{i}'), 20) for i in range(9)])
    zapisz(OUT, 'tools/grafiki_reszta.py', ('scene_mri', 'scene_eeg', 'scene_emg', 'scene_or', 'scene_lightbox', 'scene_team', 'or_skin', 'or_skin_hair', 'or_tss', 'or_pas', 'scene_office', 'map_body', *['ico_' + n for n in IKONY]))
