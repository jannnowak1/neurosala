"""Listy do tłumaczenia. python tools/ang_lista.py index|dane [--co klucze]  -> review/tl/<nazwa>_<nr>.txt (numer<TAB>tekst)
Wpisywanie: python tools/ang_lista.py wpisz <nazwa> plik.txt -> lang/en/<nazwa>.json {polski: angielski}"""
import json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent
TL = R / 'review/tl'; TL.mkdir(parents=True, exist_ok=True)
PL = 'żźćńółęąśŻŹĆĄŚĘŁÓŃ'
TAG = re.compile(r'^[^<>]*"[^<>]*>|<[^<>]*>|<[^<>]*$')
POLA = set('t n rola src intro kruk domysl wyj sub tytul m naj zle dobrze dalej spr t0 op pul smierc dobry zly gdzie co pilne nazwa skrot przebieg ciekawostka rob b plyn cisnienie'.split())
ODRZUC = re.compile(r'\.(zrodla|obraz|id|img|hit|do|daje|za|pr|zle_pr|obj|wym|zanim|h|kto|dz|mylona_z|grupa|fx|sala|start|flag|fig|who|zg|typ|wzor|mod|zrodlo|mon|url|wymaga|choroby|afazja|tarcza|poziom)(\.|$)|\.op\.\d+\.do|lok\.(gdzie|co|pilne)|GDZIE|nagly\.skutek$')


def norm(p):
    """identyfikator w ścieżce (węzeł rozmowy, zlecenie) nie decyduje, czy tekst się tłumaczy"""
    return re.sub(r'\.(w|zlecenia|dowody|strefy|osoby|przedstaw|exam|wizyty|HASLA|CHOROBY|sceny)\.[^.]+(?=\.)', r'.\1.*', p)


def js(skr, *a):
    return json.loads(subprocess.run(['deno', 'run', '-A', '--node-modules-dir=none', str(R / 'tools' / skr), *map(str, a)], capture_output=True, check=True).stdout.decode('utf-8'))


def maska(t):
    L = []
    def z(m):
        if re.search('[' + PL + ']|(aria-label|title|alt)="[^"]*[A-Za-z]{3}', m[0]): return m[0]
        L.append(m[0]); return f'‹{len(L)}›'
    return TAG.sub(z, t).replace('\n', '⏎'), L


def odmaska(t, L):
    return re.sub(r'‹(\d+)›', lambda m: L[int(m[1]) - 1], t).replace('⏎', '\n')


def teksty(naz):
    """uporządkowana lista tekstów bez powtórzeń"""
    if naz == 'index':
        A = json.loads((R / 'lang/en/index_lista.json').read_text(encoding='utf-8')) if (R / 'lang/en/index_lista.json').exists() else []
        return A
    out, poz = {}, {}  # poz: teksty dopisane później, na końcu, żeby nie ruszyć numeracji
    def w(o, p):
        if isinstance(o, str):
            k = p.rsplit('.', 1)[-1]
            odrz = ODRZUC.search(p) and not re.search(r'lok\.wsk', p)
            if ODRZUC.search(norm(p)) and not re.search(r'lok\.wsk', p): return
            if re.search('[A-Za-z' + PL + ']{2}', o) and not o.startswith('http'): (poz if odrz else out).setdefault(o, p)
        elif isinstance(o, dict):
            for k, v in o.items(): w(v, f'{p}.{k}')
        elif isinstance(o, list):
            for i, v in enumerate(o): w(v, f'{p}.{i}')
    f, kl = {'choroby': ('choroby', None), 'wiedza': ('wiedza', None), 'operacje': ('operacje', None)}.get(naz, ('przypadki_d', naz))
    D = js('ang_dane.js', R / f'data/{f}.js')
    w(D['PRZYPADKI_D'][kl] if kl else D, '')
    if kl: # w scenach pierwszy element pary to mówiący
        kto = set(D['PRZYPADKI_D'][kl]['osoby']) | {'kruk', 'tekst', 'nowicka', 'zielinski', 'lis', 'pac'}
        for x in kto: out.pop(x, None); poz.pop(x, None)
    return list({**out, **poz})


def main():
    if sys.argv[1] == 'wpisz':
        naz, plik = sys.argv[2:4]; T = teksty(naz); f = R / f'lang/en/{naz}.json'; D = json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}
        zle = 0
        for ln in pathlib.Path(plik).read_text(encoding='utf-8').splitlines():
            m = re.match(r'(\d+)\t(.*)', ln)
            if not m: 
                if ln.strip(): print('?', ln[:80]); zle += 1
                continue
            t = T[int(m[1])]; ms, L = maska(t); en = m[2]
            if sorted(re.findall(r'‹\d+›', ms)) != sorted(re.findall(r'‹\d+›', en)): print('znaczniki', m[1], ms[:90], '=>', en[:90]); zle += 1; continue
            a, b = re.match(r'^\s*', ms)[0], re.search(r'\s*$', ms)[0]
            D[t] = odmaska(en if not ms.strip() else a + en.strip() + b, L)
        f.write_text(json.dumps(D, ensure_ascii=False, indent=0), encoding='utf-8')
        WSZ = {k for x in (R / 'lang/en').glob('*.json') if x.stem != 'index_lista' for k in json.loads(x.read_text(encoding='utf-8'))}
        br = [i for i, t in enumerate(T) if t not in WSZ]
        print(naz, len(D), 'z', len(T), 'złe', zle, 'brak', br[:40]); return
    naz = sys.argv[1]; T = teksty(naz); f = R / f'lang/en/{naz}.json'; D = json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}
    for x in TL.glob(f'{naz}_*.txt'): x.unlink()
    WSZ = {k for x in (R / 'lang/en').glob('*.json') if x.stem != 'index_lista' for k in json.loads(x.read_text(encoding='utf-8'))}
    buf, n, dl = [], 0, 0
    for i, t in enumerate(T):
        if t in D or t in WSZ: continue
        s = f'{i}\t{maska(t)[0]}'; buf.append(s); dl += len(s)
        if dl > 30000: (TL / f'{naz}_{n}.txt').write_text('\n'.join(buf), encoding='utf-8'); n += 1; buf, dl = [], 0
    if buf: (TL / f'{naz}_{n}.txt').write_text('\n'.join(buf), encoding='utf-8'); n += 1
    print(naz, len(T), 'tekstów,', n, 'plików')


if __name__ == '__main__':
    main()
