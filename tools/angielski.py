"""Angielska wersja gry: buduje en/ z polskich źródeł i słowników lang/en/*.json. Polska gra zostaje bez zmian.
  python tools/angielski.py          buduje en/index.html i en/data/*.js, kończy błędem, gdy brakuje tłumaczenia
Po zmianie tekstów: python tools/ang_lista.py <nazwa> (lista braków), potem ang_lista.py wpisz <nazwa> plik.txt, potem ten skrypt.
Nowy tekst w index.html dopisz na KOŃCU lang/en/index_lista.json. Nagrania: python tools/glosy.py --en."""
import hashlib, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import ang_lista as A

R = A.R
EN = R / 'en'
PL = re.compile('[' + A.PL + ']')
D = {f.stem: json.loads(f.read_text(encoding='utf-8')) for f in (R / 'lang/en').glob('*.json') if f.stem != 'index_lista'}
CALE = {}
for n in sorted(D, key=lambda n: (n == 'index', n == 'wiedza', n == 'choroby')):  # przypadki przed bazą i interfejsem
    for k, v in D[n].items(): CALE.setdefault(k, v)

# imiona, nazwiska i miejsca: lang/en_imiona.txt, nakładane na gotowy tekst (całe słowa)
IMIONA = dict(l.split('=') for l in (R / 'lang/en_imiona.txt').read_text(encoding='utf-8').splitlines() if l and l[0] != '#')
IM_RE = re.compile(r'\b(' + '|'.join(sorted(IMIONA, key=len, reverse=True)) + r')\b')
imiona = lambda t: IM_RE.sub(lambda m: IMIONA[m[1]], t)
ZDROB = {'Reenie': 'Irene', 'Lyddie': 'Lydia'}


def zwroty(p):
    """„pani Ireno” to po angielsku „Mrs Orchard”, nie „Mrs Irene”: nazwisko z listy osób przypadku"""
    t = imiona(json.dumps(p, ensure_ascii=False)); q = json.loads(t)
    N = {n.split()[0]: n.split()[-1] for n in [q['pacjent']['n']] + [o['n'] for o in q['osoby'].values()] if len(n.split()) == 2}
    return json.loads(re.sub(r'\b(Mr\.|Mrs\.|Ms\.|Miss) ([A-Z]\w+)', lambda m: f'{m[1]} {N[ZDROB.get(m[2], m[2])]}' if ZDROB.get(m[2], m[2]) in N else m[0], t))



# podciągi wyników badań w bedmap (silnik sprawdza, czy wynik je zawiera)
BEDMAP = {'': '', 'siodłowe': 'saddle', 'prawidłowe': 'normal', 'prawidłowy': 'normal', 'nie odwodzi': 'does not abduct', 'męczliwość': 'fatigability',
          'dodatnia': 'positive', 'dodatni': 'positive', 'ujemna': 'negative', 'kaszel': 'cough', 'magnetyczny': 'magnetic', 'Po upuście': 'After the tap',
          'ataktyczny': 'ataxic', 'bez sztywn': 'absent', 'pierścień': 'ring', 'Hornera': 'Horner', 'oczopląs poziomy': 'nystagmus: horizontal',
          'szerokiej podstawie': 'broad-based', 'Obie połowy': 'Both halves', 'obecna': 'present', 'zastoinowa': 'papilledema', 'zaburzone': 'impaired',
          'przekrwiona': 'hyperemic', 'blada': 'pale', 'równe': 'equal', 'Argyll': 'Argyll', 'peleryna': 'cape', 'oczopląs pionowy': 'nystagmus: vertical', 'skurcz': 'jerk', 'opóźnione': 'delayed', 'bez męczliwości': 'no fatigability', 'po podłodze': 'along the floor'}
BEZ = re.compile(r'\.bed\.(?!.*(\.op|lp\.cisnienie|lp\.plyn)$)|\.d\.\d+\.0$|\.osoby\.[^.]+\.(v|glos)$|\.(kategoria|grupa|czestosc|od|kiedy)$|(?<!wsk)\.(co|gdzie|pilne)$')

# miejsca, w których słownik nie wystarcza: (polski kod, angielski kod); każdy musi wystąpić
LATY = [
    ("""'Odpowiada logicznie, jest zorientowan'+(p.sex==='k'?'a':'y')""", """'Odpowiada logicznie, jest zorientowan'"""),
    ("""jest splątan${p.sex==='k'?'a':'y'}${w?': „'+w+'”':''}""", """jest splątan${w?': “'+w+'”':''}"""),
    ("""słowa${w?': „'+w+'”':''}""", """słowa${w?': “'+w+'”':''}"""),
    ("""return `„${p.call}, słyszy mnie ${p.sex==='k'?'pani':'pan'}?” """, """return `“${p.call}, can you hear me?” """),
    ("""const lat=n=>n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?'lata':'lat';""", """const lat=n=>'years old',LR=x=>x==='P'?'R':'L';"""),
    ("""'zespół Hornera '+(o.horner==='L'?'L':'P')""", """'Horner syndrome '+LR(o.horner)"""),
    ("""'Palec–nos '+sd""", """'Palec–nos '+LR(sd)"""),
    ("""'Klonus '+sd""", """'Klonus '+LR(sd)"""),
    ("""Nm+' '+sd,W""", """Nm+' '+LR(sd),W"""),
    ("""fillText('P',4,n/2+4""", """fillText('R',4,n/2+4"""), ("""fillText('P',5,14""", """fillText('R',5,14"""),
    ("""ptxt(c,'P',4,12""", """ptxt(c,'R',4,12"""), ("""ptxt(c,'P',4,96""", """ptxt(c,'R',4,96"""), ("""plk(c,'P',40,34""", """plk(c,'R',40,34"""),
    ("""oczopląs ${o.oczoplas}.`""", """oczopląs ${o.oczoplas==='poziomy'?'horizontal':'vertical'}.`"""),
    ("""`Oko ${eye==='P'?'prawe':'lewe'}: ${""", """`${eye==='P'?'Right':'Left'} eye: ${"""),
    ("""?'dodatnia':'ujemna')}""", """?'positive':'negative')}"""), ("""?'dodatni':'ujemny')}}""", """?'positive':'negative')}}"""),
    ("""{kark:o.kark?'obecna':'brak',kernig:o.kernig?'dodatni':'ujemny',brudz:o.brudz?'dodatni':'ujemny'}""", """{kark:o.kark?'present':'absent',kernig:o.kernig?'positive':'negative',brudz:o.brudz?'positive':'negative'}"""),
    ("""'utrzymujący się':'brak')""", """'utrzymujący się':'absent')"""),
    ("""CZ={zawsze:'zawsze',czesto:'często',czasem:'czasem',rzadko:'rzadko'}""", """CZ={zawsze:'always',czesto:'often',czasem:'sometimes',rzadko:'rarely'}"""),
    ("""fq={czesto:'często',czasem:'czasem',rzadko:'rzadko'}""", """fq={czesto:'often',czasem:'sometimes',rzadko:'rarely'}"""),
    ("""?'leczenie':`śledztwo""", """?'treatment':`śledztwo"""),
    ("""['dni','zatoka żylna']""", """['days','zatoka żylna']"""),
    ("""ptxt(c,'brak',154""", """ptxt(c,'none',154"""),
    ("""||'zabieg').toUpperCase""", """||'operation').toUpperCase"""),
    ("""const bdn=n=>n+' '+(n===1?'badanie':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'badania':'badań');""", """const bdn=n=>n+(n===1?' test':' tests');"""),
    ("""<span>Dzień ${K.day}: zostało <b>${K.h<1?Math.round(K.h*60)+' min':kH()}</b> dyżuru</span>""", """<span>Day ${K.day}: <b>${K.h<1?Math.round(K.h*60)+' min':kH()}</b> of the shift left</span>"""),
    ("""<span>zlecenie leczenia nie zabiera czasu</span>""", """<span>ordering treatment takes no time</span>"""),
    ("""<b>PO TERMINIE</b>""", """<b>TOO LATE</b>"""), ("""`na decyzję: <b>""", """`to decide: <b>"""),
    ("""${za.length} pasuje, ${""", """${za.length} for, ${"""),
    ("""$('anT').textContent=(w?`To opis""", """$('anT').textContent=(w?`To opis"""), ("""Karta ${i+1} z 6.`""", """Karta ${i+1} of 6.`"""), (""".length} z 8.`""", """.length} of 8.`"""),
    ("""`Łyk ${n} z 5: bez kaszlu.`""", """`Sip ${n} of 5: no cough.`"""),
    ("""${wiek""", """${wiek""") if False else None,
    ("""?`title="Cofnij: ${""", """?`title="Undo: ${"""), ("""↶ Cofnij (${""", """↶ Undo (${"""),
    ("""{n:'srebrny',p:20""", """{n:'silver',p:20"""), ("""?'zgon':STN""", """?'death':STN"""),
    ("""/ksanto|żółt/i.test(x)""", """/xantho|yellow/i.test(x)"""), ("""/krw/i.test(x)&&!/bez krwi/i.test(x)""", """/blood/i.test(x)&&!/no blood|without blood/i.test(x)"""), ("""/mętn/i.test(x)""", """/cloudy|turbid/i.test(x)"""),
    ("""function kAnim(k,txt){const tt=String(txt||'')""", """function kAnim(k,txt){const tt=String((window.PLX||{})[txt]||txt||'')"""),
    ("""function popupKnee(sd,brisk,txt=''){let t=-1""", """function popupKnee(sd,brisk,txt=''){const tpl=(window.PLX||{})[txt]||txt;let t=-1"""),
    ("""/kolanow\\S* zniesion/i.test(txt)""", """/kolanow\\S* zniesion/i.test(tpl)"""), ("""/kolanow\\S* osłabion/i.test(txt)""", """/kolanow\\S* osłabion/i.test(tpl)"""), ("""/kolanow\\S* żyw[ye]/i.test(txt)""", """/kolanow\\S* żyw[ye]/i.test(tpl)"""),
    ("""popupSole(sd,/dodatni/.test(""", """popupSole(sd,/positive/.test("""),
    ("""/^(Anestezjolog|Pielęgniarka): „([^”]+)”/""", """/^(Anesthesiologist|Nurse): “([^”]+)”/"""),
    ("""/Kruk: „([^”]+)”/""", """/Kruk: “([^”]+)”/"""),
    ("""'neurosalaGry'""", """'neurosalaGryEn'"""), ("""'assets/glosy/'+id""", """'en/glosy/'+id"""),
    ("""if(location.hash==='#wymowa')wymowa()""", """"""),
    ("""s_='„'+(bad""", """s_='“'+(bad"""),
]
NIZ = "(t=>/^[A-Z]([A-Z]|[a-z]?\\b(?!'))|^(Kruk|Mr|Mrs|Horner|Babinski|Kernig)/.test(t)?t:t[0].toLowerCase()+t.slice(1))"
ZR = (R / 'index.html').read_text(encoding='utf-8')
LATY = [x for x in LATY if x] + [
    ("map(e=>K.ev[e].t.toLowerCase()).join(' i ')", f"map(e=>{NIZ}(K.ev[e].t)).join(' and ')"),
    ("nowy objaw: ${nx.t.toLowerCase()}", "nowy objaw: ${" + NIZ + "(nx.t)}"),
    ("${K.P.zblizenie.n.toLowerCase()}", "${" + NIZ + "(K.P.zblizenie.n)}"),
    ("czynność: ${G.t.toLowerCase()}", "czynność: ${" + NIZ + "(G.t)}"),
    ("czynność: '+G.t.toLowerCase()", "czynność: '+" + NIZ + "(G.t)"),
    ("dopiero ${K.day}. dnia (−30 pkt).${", "dopiero ${K.day} (−30 pts).${"),
    ("' i '", "' and '"), (">Dalej: ", ">Next: "), (", aktualizacja", ", updated"), ("<span>LECZENIE<", "<span>TREATMENT<"), (">rozpoznanie: ", ">diagnosis: "),
    ('aria-label="Pacjent na sali nadzoru', 'aria-label="Patient in the monitoring unit'), ('aria-label="Szukaj w encyklopedii', 'aria-label="Search the encyclopedia'),
    ('placeholder="Szukaj: choroba, objaw, lek…', 'placeholder="Search: disease, sign, drug…'), ("ptxt(c,'saturacja'", "ptxt(c,'saturation'"), ("plk(c,'manometr'", "plk(c,'manometer'"),
    ("plk(c,'P',20,60", "plk(c,'R',20,60"), ("plk(c,'P',N===", "plk(c,'R',N==="), ("zimno:'zimno'", "zimno:'cold'"), ("startsWith('Patrz')", "startsWith('Watch')"), ("""?'dodatni, noga '+(lew?'lewa':'prawa'):'ujemny')}""", """?'positive, leg: '+(lew?'left':'right'):'negative')}"""),
    ("'kliknij'", "'click'"), ('<span class="dzl">ZA<', '<span class="dzl">FOR<'), ("larTxt(c,'otrzewna'", "larTxt(c,'peritoneum'"), ("larTxt(c,'brzuch'", "larTxt(c,'belly'"), ("larTxt(c,'plecy'", "larTxt(c,'back'"),
    ("['wziernik','Oftalmoskop'", "['wziernik','Fundoscope'") if "['wziernik','Oftalmoskop'" in ZR else None,
    ("oczy:'oczy'", "oczy:'eyes'"),     ("['oczy','oczy']", "['oczy','eyes']"), ("['twarz','twarz']", "['twarz','face']"), ("['szyja','szyja']", "['szyja','neck']"), ("'podbrzusze']", "'lower abdomen']"), ("'plecy']", "'back']"),
    ("${e.i+1} z ${K1.length}", "${e.i+1} of ${K1.length}"), ("${kr+1} z ${n}", "${kr+1} of ${n}"), ("tytul}”</span>", "tytul}”</span>"),
    ("Rozmowa: ", "Talk: "), ("Wizyta: ", "Visit: "), (" w przypadkach: ", " in cases: "), ("', akt. '", "', updated '"), ("'0 pkt'", "'0 pts'"), ("'0,9% NaCl'", "'0.9% NaCl'"),
]
# krótkie słowa, które są też identyfikatorami, więc nie ma ich w słowniku: tłumaczone w całym index.html poza porównaniami
SLOWA = {'lewej': 'left', 'prawej': 'right', 'lewe': 'left', 'prawe': 'right', 'lewo': 'left', 'prawo': 'right', 'lewy': 'left', 'prawy': 'right', 'lewa': 'left',
         'prawa': 'right', 'drgania.': 'the vibration.', 'drganie.': 'vibration.', 'klisze': 'films', 'znieczulenia': 'anesthesia', 'antybiotyku': 'an antibiotic', 'time-outu': 'the time-out',
         'nowy': 'new', 'posiewy': 'cultures', 'neurologia': 'neurology', 'neurochirurgia': 'neurosurgery', ' pkt': ' pts', ' pkt)': ' pts)', 'uniesienie': 'lift', 'zniesiony': 'absent',
         'stabilny': 'stable', 'lokalizuje': 'localizes', 'rysowania': 'drawing', 'rezonans': 'MRI', 'sekundy': 'seconds', 'minuty': 'minutes', 'udar': 'stroke', 'neuralgia': 'neuralgia',
         'klasterowy': 'cluster', 'migrena': 'migraine', 'codziennie': 'daily', 'charakter': 'character', 'omamy': 'visions', 'aksony': 'axons', 'soczewka': 'lens', 'sierp': 'crescent',
         'krwotok': 'bleed', 'dezynfekcja': 'disinfection', 'znieczulenie': 'anesthesia', 'antybiotyk': 'antibiotic', 'dysmetria': 'dysmetria', 'klucz': 'key', 'zegarek': 'watch',
         'parasol': 'umbrella', 'kaktus': 'cactus', 'kotwica': 'anchor', 'okulary': 'glasses', 'banan': 'banana', 'gitara': 'guitar', 'drabina': 'ladder', 'but': 'shoe', 'czajnik': 'kettle',
         'rower': 'bicycle', 'mmmh…': 'mmmh…', 'pani': "ma'am", 'pan': 'sir'}
T_ = {'ucho': 'ear', 'krwiak': 'hematoma', 'opona': 'dura', 'wzmocnienie': 'enhancement', 'opony': 'meninges', 'oponiak': 'meningioma', 'glejak': 'glioma', 'przerzuty': 'metastases', 'godziny': 'hours'}
LEWA_ID = re.compile(r"uklad===?$|uklad:$")
POMIN = re.compile(r'<script')


def braki_index(src):
    """fragmenty, w których polski ma zostać: słownik wymowy syntezatora i jego strona testowa"""
    a = src.index(" const L_='a-ząć"); b = src.index(' const choose=(who,k)')
    c = src.index('/* ======================= TEST WYMOWY'); d = src.index('/* =======================', c + 40)
    return [(a, b), (c, d)]


def cyt(t, q):
    t = t.replace('\\', '\\\\').replace('\n', '\\n').replace(q, '\\' + q)
    return q + t + q


def zbuduj_index():
    src = (R / 'index.html').read_text(encoding='utf-8')
    for a, b in filter(None, LATY):
        if a not in src: raise SystemExit('Łatka bez miejsca w index.html: ' + a[:120])
        src = src.replace(a, b)
    src = re.sub(r"(\+'| \}| ?\$\{[^{}]*\}) z ([3468])(?=\)?[.'])", r'\1 of \2', src)
    poza = braki_index(src)
    f = EN / '_zrodlo.html'; f.write_text(src, encoding='utf-8', newline='')
    try: P = A.js('ang_wyciag.js', f)
    finally: f.unlink()
    zm, brak = [], []
    for x in P:
        s, e, k, t, c = (x[i] for i in 'sektc')
        if k in ('tpl', 're') or any(a <= s < b for a, b in poza): continue
        n = D['index'].get(t) or (CALE.get(t) if PL.search(t) or ' ' in t else None)
        if n is None and k == 'str':
            przed = src[max(0, s - 12):s]
            if t in T_ and c == 'arg:T': n = T_[t]
            elif t in SLOWA and not (t == 'prawa' and LEWA_ID.search(przed)) and c not in ('klucz',): n = SLOWA[t]
        elif n is None and k == 'q' and t in SLOWA: n = SLOWA[t]
        elif n is None and k == 'q' and t.startswith(' pkt'): n = ' pts' + t[4:]
        if n is None:
            if PL.search(re.sub(r'data-\w+="[^"]*"', '', t)) and not (k == 'str' and c in ('arg:replace',)): brak.append((src.count('\n', 0, s) + 1, k, t[:120]))
            continue
        # zdanie składane: po wstawce polski miał znak przestankowy, angielski ma słowo
        if re.match(r'[.:,;]', t) and re.match(r'\w', n): n = ' ' + n
        if n == t: continue
        zm.append((s, e, cyt(n, src[s]) if k == 'str' else n.replace('`', '\\`') if '\\`' not in n else n))
    zm.sort(); out, p = [], 0
    for s, e, n in zm:
        if s < p: raise SystemExit(f'Nakładające się podmiany: {src[s:e][:80]}')
        out += [src[p:s], n]; p = e
    out.append(src[p:]); h = ''.join(out)
    # część statyczna: przed pierwszym blokiem skryptu
    for a, b in json.loads((R / 'lang/en_html.json').read_text(encoding='utf-8')).items():
        if a not in h: raise SystemExit('Brak w HTML: ' + a[:100])
        h = h.replace(a, b)
    h = re.sub(r'<meta name="claude:search" content="[^"]*">', '<meta name="description" content="Neurosala: a retro neurology and neurosurgery game in VGA-style pixel art. Examine patients, solve cases at Dr. Kruk\'s board and operate.">', h, count=1)
    h = h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<base href="../">', 1).replace('„', '“').replace("'pl-PL'", "'en-US'")
    glowa = h[:h.index('<script src="data/')]
    glowa = re.sub(r'/\*.*?\*/|<!--.*?-->', '', glowa, flags=re.S)
    brak += [('html', 0, m) for m in re.findall(r'.{0,50}[' + A.PL + r'].{0,50}', glowa) if 'Zaręba' not in m and 'LANGUAGE' not in m]
    return h, brak


def dane():
    brak, PLX = [], {}
    def w(o, p, ds):
        if isinstance(o, str):
            if (A.ODRZUC.search(A.norm(p)) and not re.search(r'lok\.wsk', p)) or BEZ.search(A.norm(p)): return o
            n = next((d[o] for d in ds if o in d), CALE.get(o))
            if n is None:
                if PL.search(o) or len(re.findall(r'[A-Za-z]{2,}', o)) > 3 and '/' not in o and '_' not in o: brak.append((p, o[:100]))
                return o
            if '.exam.' in p or p.endswith('lp.plyn'): PLX[n] = o
            return n
        if isinstance(o, list): return [w(v, f'{p}.{i}', ds) for i, v in enumerate(o)]
        if isinstance(o, dict): return {k: w(v, f'{p}.{k}', ds) for k, v in o.items()}
        return o
    (EN / 'data').mkdir(parents=True, exist_ok=True)
    for f in ('choroby', 'przypadki_d', 'wiedza', 'operacje'):
        O = A.js('ang_dane.js', R / f'data/{f}.js'); wy = ['/* tworzy tools/angielski.py, nie zmieniaj ręcznie */']
        for g, v in O.items():
            if g == 'PRZYPADKI_D':
                n = {}
                for c, p in v.items():
                    bm = p.get('bedmap'); q = w({k: x for k, x in p.items() if k != 'bedmap'}, '', [D[c]])
                    if bm is not None:
                        q['bedmap'] = {}
                        for k, x in bm.items():
                            m = re.match(r'(.*) ([PL])$', k); ke = D['index'].get(m[1] if m else k) or CALE.get(m[1] if m else k) or {'Romberg': 'Romberg'}.get(k)
                            if not ke: brak.append(('bedmap', k)); ke = k
                            if m: ke += ' ' + {'P': 'R', 'L': 'L'}[m[2]]
                            q['bedmap'][ke] = x if isinstance(x, str) else {BEDMAP[a]: b for a, b in x.items()}
                    n[c] = zwroty(q)
                v = n
            else: v = w(v, '.' + g, [D[f]])
            wy.append(f'window.{g}={json.dumps(v, ensure_ascii=False, separators=(",", ":"))};')
        if f == 'przypadki_d': wy.append(f'window.PLX={json.dumps(PLX, ensure_ascii=False, separators=(",", ":"))};')
        (EN / f'data/{f}.js').write_text(imiona('\n'.join(wy)) + '\n', encoding='utf-8', newline='\n')
    if not (EN / 'data/glosy.js').exists(): (EN / 'data/glosy.js').write_text('window.GLOSY={};\n', encoding='utf-8')
    return brak


def main():
    EN.mkdir(exist_ok=True)
    b1 = dane(); h, b2 = zbuduj_index(); h = re.sub(r'\b(?:Mr|Mrs|Ms)\.? (' + '|'.join(sorted(set(IMIONA.values()))) + r')\b', r'\1', imiona(h))
    b2 += [('nazwisko', w) for w in sorted(set(re.findall(r'\b[A-Z]\w*[' + A.PL + r']\w*', '\n'.join((EN / f'data/{f}.js').read_text(encoding='utf-8').split('window.PLX')[0] for f in ('przypadki_d', 'choroby', 'wiedza', 'operacje')))))]
    h = re.sub(r'<script src="data/(\w+)\.js(?:\?v=\w*)?">', lambda m: f'<script src="en/data/{m[1]}.js?v={hashlib.md5((EN / f"data/{m[1]}.js").read_bytes()).hexdigest()[:8]}">', h)
    (EN / 'index.html').write_text(h, encoding='utf-8', newline='\n')
    for x in b1 + b2: print('BRAK', *x)
    print(f'en/index.html {len(h) // 1024} KB, braków {len(b1) + len(b2)}')
    if b1 or b2: raise SystemExit(1)


if __name__ == '__main__':
    main()
