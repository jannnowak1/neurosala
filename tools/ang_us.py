"""Amerykańska pisownia i słownictwo w słownikach angielskiej gry (wartości lang/en/*.json, lang/en_html.json).
  python -X utf8 tools/ang_us.py      poprawia słowniki na miejscu; można uruchamiać wiele razy
Uruchom po dopisaniu nowych tłumaczeń, przed tools/angielski.py."""
import json, pathlib, re

R = pathlib.Path(__file__).resolve().parent.parent
RDZEN = [('haem', 'hem'), ('aemia', 'emia'), ('aemic', 'emic'), ('naesth', 'nesth'), ('oedema', 'edema'), ('paed', 'ped'), ('gynaec', 'gynec'), ('oesoph', 'esoph'), ('diarrhoea', 'diarrhea'),
         ('tumour', 'tumor'), ('colour', 'color'), ('behaviour', 'behavior'), ('neighbour', 'neighbor'), ('humour', 'humor'), ('odour', 'odor'), ('favour', 'favor'), ('honour', 'honor'),
         ('labour', 'labor'), ('rumour', 'rumor'), ('flavour', 'flavor'), ('harbour', 'harbor'), ('vapour', 'vapor'), ('mould', 'mold'), ('defence', 'defense'), ('licence', 'license'), ('sceptic', 'skeptic'),
         ('encyclopaed', 'encycloped'), ('foetus', 'fetus'), ('foetal', 'fetal'), ('caesar', 'cesar'), ('sulph', 'sulf'), ('grey', 'gray'), ('plough', 'plow'), ('jewell', 'jewel'), ('catalogue', 'catalog')]
KON = [(r'(?<=[a-z])aly(s)(ed|es|e|ing)\b', r'aly\1\2'),]
# końcówki: tylko słowa z listy, bo "exercise", "raise", "surprise" zostają
ISE = ('general local recogn random steril catheter embol mobil metabol apolog philosoph pasteur unpasteur unrecogn stabil hospital organ real emphas critic memor minim neutral normal optim '
       'priorit special summar symbol util visual immun ion character ser').split()
SLOWA = {'paralyse': 'paralyze', 'analyse': 'analyze', 'breathalyse': 'breathalyze', 'counselling': 'counseling', 'labelled': 'labeled', 'labelling': 'labeling', 'cancelled': 'canceled',
         'cancelling': 'canceling', 'travelling': 'traveling', 'travelled': 'traveled', 'traveller': 'traveler', 'pencilled': 'penciled', 'signalled': 'signaled', 'modelling': 'modeling', 'programme': 'program', 'programmes': 'programs',
         'centre': 'center', 'centres': 'centers', 'centred': 'centered', 'metre': 'meter', 'metres': 'meters', 'centimetre': 'centimeter', 'centimetres': 'centimeters', 'millimetre': 'millimeter', 'millimetres': 'millimeters',
         'kilometre': 'kilometer', 'kilometres': 'kilometers', 'litre': 'liter', 'litres': 'liters', 'millilitre': 'milliliter', 'millilitres': 'milliliters', 'microlitre': 'microliter', 'titre': 'titer', 'titres': 'titers',
         'practise': 'practice', 'practises': 'practices', 'practised': 'practiced', 'practising': 'practicing', 'towards': 'toward', 'burnt': 'burned', 'learnt': 'learned', 'smelt': 'smelled', 'whilst': 'while',
         'mum': 'mom', 'autumn': 'fall', 'paracetamol': 'acetaminophen', 'petrol': 'gasoline', 'trousers': 'pants', 'wellingtons': 'rubber boots', 'queue': 'line', 'biscuit': 'cookie', 'biscuits': 'cookies',
         'tram': 'streetcar', 'trams': 'streetcars', 'torch': 'flashlight', 'postwoman': 'letter carrier', 'postman': 'mailman', 'postmen': 'mailmen', 'cooker': 'stove', 'bin': 'trash can', 'kilos': 'kilograms', 'arse': 'butt',
         'anaesthetist': 'anesthesiologist', 'headmaster': 'principal', 'storey': 'story', 'tyre': 'tire', 'tyres': 'tires', 'cosy': 'cozy', 'cheque': 'check', 'aluminium': 'aluminum', 'postcode': 'zip code', 'orientated': 'oriented', 'flat-mate': 'roommate', 'flatmate': 'roommate'}
ZWROTY = [(r'\bthe waste bin\b', 'the trash can'), (r'\bwaste bin\b', 'trash can'), (r'\bcar park\b', 'parking lot'), (r'\bfire brigade\b', 'fire department'), (r'\bpost office\b', 'post office'), (r'\bfetch the post\b', 'get the mail'),
          (r'\bLast Post\b', 'Taps'), (r'\b([Tt]he) ward sister, Sister Lis-Kowalczyk\b', r'\1 head nurse, Lis-Kowalczyk'), (r'\b[Ww]ard sister\b', lambda m: 'Head nurse' if m[0][0] == 'W' else 'head nurse'),
          (r'\boperating theatre\b', 'operating room'), (r'\bOperating theatre\b', 'Operating room'), (r'\bTHEATRE\b', 'OR'), (r'\btheatre ticket\b', 'theater ticket'), (r'\b[Tt]heatre 7\b', 'OR 7'),
          (r'\b(in|to|before|for) theatre\b', r'\1 surgery'), (r'\b(In|To|Before) theatre\b', r'\1 surgery'), (r'\bfrom theatre\b', 'from the operation'), (r'\bcall theatre\b', 'call the OR'),
          (r'\bPreparing theatre\b', 'Preparing the OR'), (r'\bProcedures and theatre\b', 'Procedures and the OR'), (r'\b(a|A) theatre slot\b', r'\1n OR slot'), (r'\b(a|A) (warm )?theatre\b', lambda m: f'{m[1]} warm OR' if m[2] else f'{m[1]}n OR'),
          (r'\bTheatre (?=is|ready)', 'The OR '), (r'\bThe OR ready\b', 'OR ready'), (r'\bHere theatre\b', 'Here the OR'), (r'\bWith theatre\b', 'With an OR'), (r'\bno theatre\b', 'no OR'), (r'\btheatre\b', 'OR'), (r'\bTheatre\b', 'OR'),
          (r'\bThe (?:operating room|OR) calls\b', 'The OR calls'), (r'\bgas cooker\b', 'gas stove'), (r'\b(her|Her|His|his|The|the|A|a) GP\b', r'\1 family doctor'), (r'\bGP\b', 'family doctor'), (r'\bboiled sweets\b', 'hard candy'), (r'\bsweets\b', 'candy'), (r'\bcold bonnet\b', 'cold hood'), (r'\bCold bonnet\b', 'Cold hood'),
          (r'\b(The|the) lift\b(?= (doors|reaches|stops|is))', r'\1 elevator'), (r'\bin the lift\b', 'in the elevator'), (r'\bno lift\b', 'no elevator'), (r'\bthe consultant\b', 'the attending'),
          (r'\b(in|to|from|for) hospital\b(?! \w*(?:bed|ward|staff|gown|corridor|record|food|room|canteen))', r'\1 the hospital'), (r'\bpost-the hospital\b', 'post-hospital'),
          (r'\b([Rr]ings|[Tt]elephones) the\b', lambda m: 'Calls the' if m[1][0] in 'RT' else 'calls the'), (r'\btelephones\b(?=\.)', 'calls'), (r'\brings to ask\b', 'calls to ask'), (r'\brings a second time\b', 'calls a second time'),
          (r'\bat the weekend\b', 'on the weekend'), (r'\bI shall\b', "I'll"), (r'\bwe shall\b', "we'll"), (r'\bAn adhesive plaster\b', 'A Band-Aid'), (r'\bto the plaster\b', 'to the adhesive tape'), (r'\bA plaster tells\b', 'A Band-Aid tells'),
          (r"\b(?<!the )([A-Z]\w+(?:'s?|’s?)|A third-floor|An empty|an empty|a sealed|poisoned|same heated|the|The|A|a|to the) flat\b(?= full|\.|,|$|:| and| before| where| above| until| after| recently| with|\?| have|’|')", r'\1 apartment'),
          (r'\bvisit: flat\b', 'visit: apartment'), (r'\brest of the flat\b', 'rest of the apartment'), (r'\ba apartment\b', 'an apartment'), (r'\ba anesth', 'an anesth'),
          (r'\bcorridor(s?)\b', r'hallway\1'), (r'\bCorridor(s?)\b', r'Hallway\1'), (r'\bduty room\b', 'on-call room'), (r'\bDuty room\b', 'On-call room'), (r'\bstaff room\b', 'break room'),
          (r'\b[Ff]lask\b', lambda m: 'Thermos' if m[0][0] == 'F' else 'thermos'), (r'\bcheck-up', 'checkup'), (r'\b(bedside (?:table|cabinet))\b', 'nightstand'), (r'\bward maid\b', 'nurse\'s aide'), (r'\bward rounds?\b', 'rounds'), (r'\bordinary ward\b', 'regular floor'),
          (r'\blegal highs\b', 'designer drugs'), (r'\bantenatal\b', 'prenatal'), (r'\btummy\b', 'stomach'), (r'\bmedicines\b', 'medications'), (r'\bstudent residence\b', 'dorm'), (r'\bstraight afterwards\b', 'right after'),
          (r'\bkerb\b', 'curb'), (r'\bcupboard\b', 'cabinet'), (r'\brucksack\b', 'backpack'), (r'\bwashing-up\b', 'dish soap'), (r'\b([Tt])elephone call\b', lambda m: 'Phone call' if m[1] == 'T' else 'phone call'), (r'\(telephone\)', '(on the phone)'), (r'\ba tin with\b', 'a can with'),
          (r'\bextradural\b', 'epidural'), (r'\bExtradural\b', 'Epidural'), (r'\bnoradrenaline\b', 'norepinephrine'), (r'\bNoradrenaline\b', 'Norepinephrine'), (r'\baciclovir\b', 'acyclovir'), (r'\bAciclovir\b', 'Acyclovir'), (r'\bstraight away\b', 'right away'), (r'\bstraight after\b', 'right after'), (r'\btunneller\b', 'tunneler'), (r'\bTunneller\b', 'Tunneler'), (r'\bdownwards\b', 'downward'), (r'\bupwards\b', 'upward'), (r'\ball the way round\b', 'all the way around'), (r'\banti-seizure medicine\b', 'antiseizure drug'),
          (r'\bmaths\b', 'math'), (r'\bDr (?=[A-Z])', 'Dr. '), (r'\b(Mrs?) (?=[A-Z])', r'\1. ')]


def wielkosc(a, b):
    return b.upper() if a.isupper() and len(a) > 1 else b[0].upper() + b[1:] if a[0].isupper() else b


SL_RE = re.compile(r'\b(' + '|'.join(sorted(SLOWA, key=len, reverse=True)) + r')(d|s)?\b', re.I)
IS_RE = re.compile(r'\b(' + '|'.join(ISE) + r')(is)(e|ed|es|ing|er|ation|ations)\b', re.I)


def us(t):
    if t.startswith('http') or re.fullmatch(r'[a-z0-9_]+', t) and t not in SLOWA and not any(a in t for a, _ in RDZEN): return t
    for a, b in ZWROTY: t = re.sub(a, b, t)
    def sl(m):
        w, k = m[1], m[2] or ''
        if k == 'd' and w[-1].lower() != 'e': return m[0]
        return wielkosc(w, SLOWA[w.lower()]) + k
    t = SL_RE.sub(sl, t)
    t = IS_RE.sub(lambda m: m[1] + ('iz' if m[2].islower() else 'IZ') + m[3], t)
    for a, b in RDZEN:
        t = re.sub(a, lambda m: wielkosc(m[0], b), t, flags=re.I)
    return re.sub(r'\bparalys(?=ed|es|ing|e\b)', 'paralyz', t)


def main():
    n = 0
    for f in [*sorted((R / 'lang/en').glob('*.json')), R / 'lang/en_html.json']:
        s = f.read_bytes().decode('utf-8'); d = json.loads(s)
        if not isinstance(d, dict): continue
        for k, v in d.items():
            if isinstance(v, str) and (u := us(v)) != v:
                a, b = (json.dumps(x, ensure_ascii=False) for x in (v, u))
                i = s.find(json.dumps(k, ensure_ascii=False) ); j = s.find(a, i + len(json.dumps(k, ensure_ascii=False)))
                if i < 0 or j < 0: raise SystemExit(f'{f.name}: nie znajduję {k[:60]}')
                s = s[:j] + b + s[j + len(a):]; n += 1
        assert json.loads(s).keys() == d.keys()
        f.write_bytes(s.encode('utf-8'))
    g = R / 'lang/gra.json'; q = json.loads(g.read_text(encoding='utf-8'))
    q['en'] = {us(k): us(v) for k, v in q['en'].items()}
    g.write_text(json.dumps(q, ensure_ascii=False, indent=0), encoding='utf-8', newline='\n')
    print('poprawionych tekstów:', n)


if __name__ == '__main__':
    main()
