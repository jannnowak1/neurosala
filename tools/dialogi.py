"""Wymienia kwestie w grze razem z grą aktorską: python -X utf8 tools/dialogi.py [przypadek...]   (bez nazw: wszystkie z tools/dialogi/)
Plik tools/dialogi/<przypadek>.txt, jedna kwestia w wierszu:   id | tekst polski | tekst angielski
Identyfikatory wypisuje: deno run --allow-read tools/dialogi.js data/przypadki_d.js <przypadek> --krotko
W [nawiasach] znaczniki aktorskie modelu v3; do gry idzie tekst bez nich, a całość do lang/gra.json, skąd bierze ją glosy.py.
"=" zamiast tekstu polskiego: bez zmian. "=[znacznik]": tekst bez zmian, tylko z grą aktorską."""
import json, pathlib, re, subprocess, sys
R = pathlib.Path(__file__).resolve().parent.parent
bez = lambda t: re.sub(r'(\s*\[[^\]]*\]\s*)+', ' ', t).strip()
q = lambda t: json.dumps(t, ensure_ascii=False)
P, G = R / 'data/przypadki_d.js', R / 'lang/gra.json'
ids = [a for a in sys.argv[1:]] or sorted(p.stem for p in (R / 'tools/dialogi').glob('*.txt'))
spis = json.loads(subprocess.run(['deno', 'run', '--allow-read', 'tools/dialogi.js', 'data/przypadki_d.js', *ids], cwd=R, capture_output=True, check=True).stdout)
gra = json.loads(G.read_text(encoding='utf-8')) if G.exists() else {'pl': {}, 'en': {}}
raw = P.read_bytes().decode('utf-8')
for c in ids:
    J = R / f'lang/en/{c}.json'; jr = J.read_bytes().decode('utf-8'); en = json.loads(jr)
    a = raw.index(f'\n "{c}": {{'); b = raw.find('\n },', a); b = len(raw) if b < 0 else b
    blok, zle, stare, byly = raw[a:b], [], {i: t for i, t, _ in spis[c]}, set()
    for w in (R / f'tools/dialogi/{c}.txt').read_text(encoding='utf-8').splitlines():
        if not w.strip(): continue
        x = [y.strip() for y in w.split(' | ')]
        if len(x) != 3 or x[0] not in stare: zle.append(w[:90]); continue
        i, pl, an = x; st = stare[i]; byly.add(i)
        akt = pl != '='
        if pl.startswith('='): pl = (pl[1:] + ' ' + st).strip()
        np_, na = bez(pl), bez(an)
        zam = q(st)[1:-1]
        if i != 'K': zam = '"' + zam + '"'
        if zam not in blok:
            if q(np_)[1:-1] not in blok: zle.append('brak w pliku: ' + w[:90]); continue
        blok = blok.replace(zam, zam.replace(q(st)[1:-1], q(np_)[1:-1]))
        if i == 'K':
            for k in [k for k in en if st in k]:
                v = en.pop(k); en[k.replace(st, np_)] = re.sub(r'(Kruk: )“.*”', lambda m: f'{m[1]}“{na}”', v)
        else:
            if st != np_: en.pop(st, None)
            en[np_] = na
        gra['pl'].pop(st, None)
        if akt: gra['pl'][np_] = pl
        gra['en'][na] = an
    brak = [i for i in stare if i not in byly and not i.endswith('.tekst')]
    if zle or brak: raise SystemExit(c + ' ŹLE:\n' + '\n'.join(zle) + '\nPOMINIĘTE: ' + ' '.join(brak))
    raw = raw[:a] + blok + raw[b:]
    J.write_bytes(json.dumps(en, ensure_ascii=False, indent=0).replace('\n', '\r\n' if '\r\n' in jr else '\n').encode('utf-8'))
    print(c, len(byly), 'kwestii')
P.write_bytes(raw.encode('utf-8'))
G.write_text(json.dumps(gra, ensure_ascii=False, indent=0), encoding='utf-8', newline='\n')
