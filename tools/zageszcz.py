# -*- coding: utf-8 -*-
"""Zagęszczanie: obraz, w którym jeden "piksel" ma 2x2, dostaje krawędzie szerokie na jeden piksel (odmiana Scale2x).
Kadr i współrzędne się nie zmieniają. gesty(katalog) robi kopię surowych plików w podkatalogu gest/ i zagęszcza tylko te grube."""
import shutil
from PIL import Image


def grubosc(im):
    """ok. 0,5 = pełna gęstość, powyżej 0,65 = gruby piksel 2x2"""
    p, (W, H), c = im.convert('RGB').load(), im.size, [0, 0]
    for y in range(0, H, 3):
        for a in range(W - 1):
            if p[a, y] != p[a + 1, y]: c[(a + 1) % 2] += 1
    return max(c) / max(1, sum(c))


def zag(im):
    im=im.convert('RGB');W,H=im.size;w,h=W//2,H//2
    # przesuniecie siatki
    p=im.load();c=[0,0]
    for y in range(0,H,3):
        for a in range(W-1):
            if p[a,y]!=p[a+1,y]:c[(a+1)%2]+=1
    dx=0 if c[0]>=c[1] else 1
    c=[0,0]
    for x in range(0,W,3):
        for a in range(H-1):
            if p[x,a]!=p[x,a+1]:c[(a+1)%2]+=1
    dy=0 if c[0]>=c[1] else 1
    s=Image.new('RGB',(w,h));q=s.load();P=lambda x,y:p[min(W-1,max(0,x)),min(H-1,max(0,y))]
    for y in range(h):
        for x in range(w):
            b=[P(2*x+dx+i,2*y+dy+j) for i in(0,1) for j in(0,1)];q[x,y]=max(set(b),key=b.count)
    def S(x,y):return q[min(w-1,max(0,x)),min(h-1,max(0,y))]
    eq=lambda a,b:sum((i-j)**2 for i,j in zip(a,b))<900
    mix=lambda a,b:tuple((i+j)//2 for i,j in zip(a,b))
    o=Image.new('RGB',(W,H));r=o.load()
    for y in range(h):
        for x in range(w):
            E=S(x,y);B=S(x,y-1);D=S(x-1,y);F=S(x+1,y);G=S(x,y+1);v=[E]*4
            if not eq(B,G) and not eq(D,F):
                if eq(D,B):v[0]=mix(D,B)
                if eq(B,F):v[1]=mix(B,F)
                if eq(D,G):v[2]=mix(D,G)
                if eq(G,F):v[3]=mix(G,F)
            for i,k in enumerate(v):
                X=2*x+dx+i%2;Y=2*y+dy+i//2
                if X<W and Y<H:r[X,Y]=k
    if dx:
        for y in range(H):r[0,y]=r[1,y]
    if dy:
        for x in range(W):r[x,0]=r[x,1]
    return o


def gesty(kat):
    cel = kat / 'gest'; cel.mkdir(exist_ok=True)
    for f in kat.glob('*.png'):
        im = Image.open(f)
        if im.width == 512 and im.convert('RGBA').getextrema()[3][0] == 255 and grubosc(im) > .65: zag(im).save(cel / f.name)
        else: shutil.copy2(f, cel / f.name)
    return cel
