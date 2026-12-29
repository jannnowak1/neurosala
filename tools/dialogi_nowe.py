"""Przepisuje rozmowy przypadku: python -X utf8 tools/dialogi_nowe.py <plik.txt>...   (nazwa pliku = przypadek)
  id | PL | EN                       kwestia (jak w tools/dialogi/); czego nie ma w pliku, zostaje bez zmian
  >osoba.skąd>dokąd | PL | EN        treść pytania gracza; brakujący węzeł „dokąd” powstaje pod węzłem „skąd”
Sprawdza kompletność, podmienia dane i słownik, uzupełnia tools/dialogi/<przypadek>.txt. Potem: dialogi.py, ang_us.py, angielski.py, glosy.py."""
import json, pathlib, re, sys
R = pathlib.Path(__file__).resolve().parent.parent
bez = lambda t: re.sub(r'(\s*\[[^\]]*\]\s*)+', ' ', t).strip()
P = R / 'data/przypadki_d.js'
for plik in sys.argv[1:]:
    c = pathlib.Path(plik).stem; raw = P.read_bytes().decode('utf-8'); nl = '\r\n' if '\r\n' in raw else '\n'
    a = raw.index(f'\n "{c}": {{'); i = raw.index('{', raw.index('"osoby":', a)); d, e = json.JSONDecoder().raw_decode(raw[i:])
    stare = json.dumps(d, ensure_ascii=False); L, Q, zle = {}, [], []
    for w in pathlib.Path(plik).read_text(encoding='utf-8').splitlines():
        if not w.strip(): continue
        x = [y.strip() for y in w.split(' | ')]
        if len(x) != 3 or not all(x): zle.append('zła linia: ' + w[:80]); continue
        if x[0][0] == '>': o, z, do = re.fullmatch(r'>(\w+)\.(\w+)>(\w+)', x[0]).groups(); Q.append((o, z, do, x[1], x[2])); continue
        if x[0] in L: zle.append('powtórzone id: ' + x[0])
        if x[0] == 'K' and re.search('[„”“]', x[1] + x[2]): zle.append('cudzysłów w K')
        L[x[0]] = ' | '.join(x)
    J = R / f'lang/en/{c}.json'; s = J.read_bytes().decode('utf-8'); en = json.loads(s)
    for o, z, do, pl, an in Q:
        if o not in d or z not in d[o]['w']: zle.append(f'brak węzła {o}.{z}'); continue
        W = d[o]['w']; op = W[z].setdefault('op', []); n = [k for k in op if k['do'] == do]
        if do not in W: W[do] = {'t': '', 'op': [{'t': 'Wróćmy do początku.', 'do': d[o]['start']}]}
        if n: n[0]['t'] = pl
        else: op.insert(0, {'t': pl, 'do': do})
        en[pl] = an
    for k, w in L.items():
        m = re.fullmatch(r'(\w+)([.!~])(\w*)', k)
        if not m or m[1] not in d: continue
        t = bez(w.split(' | ')[1]); o = d[m[1]]
        if m[2] == '.' and m[3] in o['w']: o['w'][m[3]]['t'] = t
        elif m[2] == '!' and m[3] in o.get('przedstaw', {}): o['przedstaw'][m[3]]['t'] = t
        elif m[2] == '~': o['domysl'] = t
        else: zle.append('nie ma w danych: ' + k)
    for o, O in d.items():
        for n, W in O['w'].items():
            if not W['t']: zle.append(f'pusty węzeł {o}.{n}')
            for z in W.get('op', []):
                if z['do'] not in O['w']: zle.append(f'{o}.{n} -> {z["do"]}: nie ma takiego węzła')
    F = R / f'tools/dialogi/{c}.txt'; ST = [w for w in F.read_text(encoding='utf-8').splitlines() if w.strip()]; byly = {w.split(' | ')[0] for w in ST}
    for k in L:
        if k not in byly and not re.match(r'\w+\.\w+$', k): zle.append('nieznane id: ' + k)
    if zle: raise SystemExit('\n'.join([c + ':', *zle]))
    out = [L.get(w.split(' | ')[0], w) for w in ST] + [w for k, w in L.items() if k not in byly]
    F.write_text('\n'.join(out) + '\n', encoding='utf-8', newline='\n')
    P.write_bytes((raw[:i] + json.dumps(d, ensure_ascii=False, indent=1).replace('\n', nl + '  ') + raw[i + e:]).encode('utf-8'))
    T = lambda s: {json.loads('"' + x + '"') for x in re.findall(r'"t": "((?:[^"\\]|\\.)*)"', s)}
    for k in T(stare) - T(P.read_bytes().decode('utf-8')): en.pop(k, None)
    J.write_bytes((json.dumps(en, ensure_ascii=False, indent=0) + '\n').replace('\n', '\r\n' if '\r\n' in s else '\n').encode('utf-8'))
    print(c, 'kwestii', len(L), 'z', len(out), '· pytań', len(Q), '· bez zmian:', ' '.join(w.split(' | ')[0] for w in ST if w.split(' | ')[0] not in L))
