"""Weryfikacja danych medycznych trybu detektywa.

Sprawdza spójność data/choroby.js i data/przypadki_d.js:
- każda choroba ma źródła z adresem, datą aktualizacji i datą dostępu;
- źródła nie są starsze niż MAX_LAT lat (ostrzeżenie: czas sprawdzić aktualność);
- objawy, choroby w polach za/pr/zle_pr i lokalizacje (GDZIE) istnieją;
- każdy przypadek ma rozpoznanie z bazy, źródła, metodę Kruka i przebłyski z istniejącymi dowodami;
- leczenie zawiera co najmniej jedną dobrą opcję, dowody z `wymaga` da się zdobyć;
- hasła i wykłady z data/wiedza.js mają źródła, istniejące odsyłacze i żadnych dawek;
- w opcjach leczenia nie ma dawek leków (zasada projektu: dawek nie podajemy;
  wartości laboratoryjne ze źródeł są dozwolone).

Uruchom: python tools/check_data.py   (kod wyjścia 1, gdy są błędy)
Opcja --tabela wypisuje arkusz kontrolny: choroba -> liczba źródeł -> data dostępu.
"""
import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAX_LAT = 3
REG = {'mozg', 'komory', 'przysadka', 'pien', 'nerwy', 'rdzen', 'ogon', 'obwod', 'zlacze', 'uklad'}
CO = {'naczyniowe', 'guz', 'zapalenie', 'toksyna', 'autoimmun', 'ucisk', 'plyn', 'geny', 'dzialanie'}
PIL = {'natychmiast', 'dzis', 'planowo'}
DAWKA = re.compile(r'\b\d+([.,]\d+)?\s?(mg|mcg|µg|j\.m\.|IU)(?!\s?/\s?(dl|l|ml)\b)(/kg|/h|/d(ob)?ę)?\b', re.I)


def js_var(text, name):
    i = text.index(f'window.{name} = ') + len(f'window.{name} = ')
    return json.JSONDecoder().raw_decode(text[i:])[0]


def main():
    ch_txt = (ROOT / 'data/choroby.js').read_text(encoding='utf-8')
    pd_txt = (ROOT / 'data/przypadki_d.js').read_text(encoding='utf-8')
    CH = {r['id']: r for r in js_var(ch_txt, 'CHOROBY')}
    OBJ = js_var(ch_txt, 'OBJAWY')
    INNE = js_var(ch_txt, 'CHOROBY_INNE')
    GDZ = js_var(ch_txt, 'GDZIE')
    PD = js_var(pd_txt, 'PRZYPADKI_D')
    err, warn = [], []
    wszystkie = set(CH) | set(INNE)
    rok = date.today().year

    for cid, r in CH.items():
        zr = r.get('zrodla') or []
        if not zr:
            err.append(f'{cid}: brak źródeł')
        for z in zr:
            if not str(z.get('url', '')).startswith('https://'):
                err.append(f'{cid}: źródło bez adresu https: {z.get("tytul")}')
            if not z.get('dostep'):
                err.append(f'{cid}: źródło bez daty dostępu: {z.get("tytul")}')
            a = str(z.get('aktualizacja', ''))[:4]
            if a.isdigit() and rok - int(a) > MAX_LAT:
                warn.append(f'{cid}: źródło z {a} r., sprawdź aktualność: {z.get("tytul")}')
        adresy = {z.get('url') for z in zr}
        for b in r.get('przy_lozku', []):
            if b.get('zrodlo') not in adresy:
                err.append(f'{cid}: badanie {b["b"]} bez źródła z listy zrodla')
            im = (b.get('obraz') or {}).get('img')
            if im and not (ROOT / f'assets/{im}.png').exists():
                err.append(f'{cid}: badanie {b["b"]}: brak grafiki {im}')
        if cid in {P.get('dz') for P in PD.values()} and not any(b['b'] == 'rys' for b in r.get('przy_lozku', [])):
            err.append(f'{cid}: brak spirali i zegara')
        for o in r.get('objawy', []):
            if o['id'] not in OBJ:
                err.append(f'{cid}: nieznany objaw {o["id"]}')
        for m in r.get('mylona_z', []):
            if m not in wszystkie:
                err.append(f'{cid}: mylona_z wskazuje nieznaną chorobę {m}')
        lecz = json.dumps(r.get('leczenie', {}), ensure_ascii=False)
        if DAWKA.search(lecz):
            err.append(f'{cid}: dawka leku w leczeniu: {DAWKA.search(lecz).group(0)}')

    for d in wszystkie:
        g = GDZ.get(d)
        if not g:
            err.append(f'GDZIE: brak lokalizacji dla {d}')
        elif set(g) - REG:
            err.append(f'GDZIE: {d} ma nieznaną strefę {set(g) - REG}')

    for cid, P in PD.items():
        if P.get('dz') not in CH:
            err.append(f'przypadek {cid}: rozpoznanie {P.get("dz")} nie ma rekordu w bazie')
        if not P.get('zrodla'):
            err.append(f'przypadek {cid}: brak źródeł')
        if not re.search('Kruk: „[^”]+”', P.get('kruk') or ''):
            err.append(f'przypadek {cid}: powitanie bez „Kruk: „…””, więc byłoby nieme')
        ev = P.get('dowody', {})
        dostepne = {k for k, e in ev.items() if e.get('start')}
        for k, e in ev.items():
            for pole in ('za', 'pr', 'zle_pr'):
                for d in e.get(pole, []):
                    if d not in wszystkie:
                        err.append(f'{cid}.{k}: {pole} wskazuje nieznaną chorobę {d}')
            if e.get('obj') and e['obj'] not in OBJ:
                err.append(f'{cid}.{k}: nieznany objaw {e["obj"]}')
        # skąd można zdobyć dowody
        def daje(x):
            return [x] if isinstance(x, str) else list(x or [])
        for o in P.get('osoby', {}).values():
            for n in o.get('w', {}).values():
                dostepne.update(daje(n.get('daje')))
            for r in o.get('przedstaw', {}).values():
                dostepne.update(daje(r.get('daje')))
        for z in P.get('zlecenia', {}).values():
            dostepne.update(daje(z.get('daje')))
        for x in P.get('exam', {}).values():
            if isinstance(x, dict):
                dostepne.update(daje(x.get('daje')))
        for m in P.get('bedmap', {}).values():
            dostepne.update(m.values() if isinstance(m, dict) else daje(m))
        for w in [P.get('wizyta'), *P.get('wizyty', [])]:
            if not w:
                continue
            leg = ROOT / f'art/masks/{w["hit"]}.legend.json'
            strefy = set(json.loads(leg.read_text(encoding='utf-8')).values()) if leg.exists() else set()
            if strefy != set(w['strefy']):
                err.append(f'{cid}: strefy wizyty „{w["n"]}” nie zgadzają się z maską: {strefy ^ set(w["strefy"])}')
            if not (ROOT / f'assets/{w["img"]}.png').exists():
                err.append(f'{cid}: brak grafiki {w["img"]}')
            for s in w['strefy'].values():
                dostepne.update(daje(s.get('daje')))
        if P.get('zblizenie'):
            dostepne.update(daje(P['zblizenie'].get('daje')))
        for d in dostepne - set(ev):
            err.append(f'{cid}: „daje” wskazuje nieznany dowód {d}')
        for k, z in P.get('zlecenia', {}).items():
            im = (z.get('obraz') or {}).get('img')
            if im and not (ROOT / f'assets/{im}.png').exists():
                err.append(f'{cid}: zlecenie {k}: brak grafiki {im}')
        for dz in P.get('dni', {}).values():
            dostepne.update(daje(dz.get('daje')))
        for n in ([P['nagly']] if P.get('nagly') else []) + [z['ryz']['nagly'] for z in P.get('zlecenia', {}).values() if (z.get('ryz') or {}).get('nagly')]:
            dostepne.update(daje(n.get('daje')))
        for w in P.get('wymaga', []):
            if w not in ev:
                err.append(f'{cid}: wymaga nieistniejącego dowodu {w}')
            elif w not in dostepne:
                err.append(f'{cid}: dowodu {w} z „wymaga” nie da się zdobyć')
        nieosiagalne = sorted(set(ev) - dostepne)
        if nieosiagalne:
            warn.append(f'{cid}: dowody bez źródła w grze (sprawdź ręcznie): {", ".join(nieosiagalne)}')
        if not any(x.get('ok', 0) > 0 for x in P.get('leczenie', [])):
            err.append(f'{cid}: brak dobrej opcji leczenia')
        # zalecenie wspomagające (pom): nie decyduje o epilogu, ale ma własną scenę
        lk = P.get('leczenie', [])
        # (kzm: leczenia przyczynowego nie ma, więc wszystko jest wspomagające)
        if cid != 'kzm' and not any(x.get('ok', 0) > 0 and not x.get('pom') for x in lk):
            err.append(f'{cid}: brak kluczowej opcji leczenia (wszystkie mają pom)')
        for x in lk:
            b = x.get('brak') or x.get('skutek') or {}
            if x.get('maly') and (x.get('ok', 0) >= 0 or x.get('smierc') or not x.get('skutek')):
                err.append(f'{cid}: leczenie {x["id"]}: maly wymaga ok < 0, sceny „skutek” i braku pola smierc')
            if x.get('pom') and (x.get('ok', 0) <= 0 or not b.get('d')):
                err.append(f'{cid}: leczenie {x["id"]}: pom wymaga ok > 0 i sceny „brak”')
            if b and not (ROOT / f'assets/{b.get("img")}.png').exists():
                err.append(f'{cid}: leczenie {x["id"]}: brak grafiki {b.get("img")}')
            for k, _ in b.get('d', []):
                if k not in {'kruk', 'tekst', 'nowicka', 'zielinski', 'lis', 'pac', *P.get('osoby', {})}:
                    err.append(f'{cid}: leczenie {x["id"]}: nieznana osoba {k}')
        L = P.get('lok')
        if not L:
            err.append(f'{cid}: brak metody Kruka (lok)')
        else:
            for k, dozw in (('gdzie', REG), ('co', CO), ('pilne', PIL)):
                if not L.get(k) or set(L[k]) - dozw:
                    err.append(f'{cid}: lok.{k} niepoprawne: {L.get(k)}')
                if not L.get('wsk', {}).get(k):
                    err.append(f'{cid}: brak wskazówki lok.wsk.{k}')
            g = GDZ.get(P.get('dz'), [])
            if g and not set(L.get('gdzie', [])) & set(g):
                err.append(f'{cid}: lok.gdzie {L.get("gdzie")} nie zgadza się z GDZIE[{P.get("dz")}]={g}')
        od = P.get('odprawa', [])
        if not 5 <= len(od) <= 7:
            err.append(f'{cid}: odprawa ma {len(od)} hipotez, powinno być 5-7 (naraz na tablicy mieści się 5)')
        if P.get('dz') not in [x.get('h') for x in od]:
            err.append(f'{cid}: w odprawie brakuje właściwego rozpoznania')
        for et in (1, 2):
            if {x.get('kto') for x in od if x.get('etap') == et} != {'nowicka', 'zielinski', 'lis'}:
                err.append(f'{cid}: w etapie {et} każdy rezydent ma dać nową hipotezę')
        for x in od:
            przeciw = any(x.get('h') in e.get('pr', []) for e in ev.values())
            if przeciw == (x.get('h') == P.get('dz')):
                err.append(f'{cid}: {x.get("h")}: fałszywą hipotezę musi obalać jakiś dowód, a właściwej żaden')
        for x in od:
            if x.get('h') not in CH and x.get('h') not in INNE:
                err.append(f'{cid}: odprawa wskazuje nieznaną chorobę {x.get("h")}')
            if not x.get('t') or not x.get('spr') or not x.get('etap'):
                err.append(f'{cid}: niepełny wpis odprawy {x.get("h")}')
            for e in x.get('wym', []):
                if e not in ev:
                    err.append(f'{cid}: odprawa wymaga nieznanego dowodu {e}')
        for i, pb in enumerate(P.get('przeblyski', [])):
            for e in pb.get('wym', []):
                if e not in ev:
                    err.append(f'{cid}: przebłysk {i + 1} wymaga nieznanego dowodu {e}')
        if not P.get('przeblyski'):
            warn.append(f'{cid}: brak przebłysków')
        # etap 18: ryzyko badań, nagły objaw, sceny epilogu
        for k, z in P.get('zlecenia', {}).items():
            r = z.get('ryz')
            if not r:
                continue
            d = r.get('dz', P.get('dz'))
            baza = {x['id']: x for x in CH.get(d, {}).get('szkodzi', [])}
            if r.get('id') not in baza:
                err.append(f'{cid}: zlecenie {k}: ryz.id {r.get("id")} nie ma wpisu szkodzi w {d}')
            elif baza[r['id']]['zrodlo'] not in {s.get('url') for s in CH[d].get('zrodla', [])}:
                err.append(f'{cid}: zlecenie {k}: szkodzi {r.get("id")} bez źródła w bazie')
            for ev_ in r.get('zanim', []):
                if ev_ not in ev:
                    err.append(f'{cid}: zlecenie {k}: ryz.zanim wskazuje nieznany dowód {ev_}')
            if not r.get('t'):
                err.append(f'{cid}: zlecenie {k}: brak opisu szkody')
        for nn, N_ in [('nagly', P.get('nagly'))] + [(f'zlecenie {k}', (z.get('ryz') or {}).get('nagly')) for k, z in P.get('zlecenia', {}).items()]:
            if not N_:
                continue
            if not any(o.get('ok', 0) > 0 for o in N_.get('op', [])):
                err.append(f'{cid}: {nn}: nagły objaw bez właściwej czynności')
            if N_.get('zrodlo') and N_['zrodlo'] not in {s.get('url') for s in CH.get(P.get('dz'), {}).get('zrodla', [])}:
                err.append(f'{cid}: {nn}: źródło nagłego objawu spoza bazy choroby')
            if N_.get('fx') not in {'drgawki', 'oddech', 'zapasc', 'nogi', 'zrenica', 'telefon', None}:
                err.append(f'{cid}: {nn}: nieznany efekt {N_.get("fx")}')
        if P.get('nagly') and P.get('niesmiertelny') and P['nagly'].get('skutek') != 'trwale' and not P.get('sceny', {}).get('smierc'):
            err.append(f'{cid}: nagły objaw kończy się śmiercią, a przypadek nie ma sceny śmierci (skutek: trwale?)')
        if P.get('nagly') and not CH.get(P.get('dz'), {}).get('nagle'):
            err.append(f'{cid}: nagły objaw bez wpisu nagle w {P.get("dz")}')
        SC = P.get('sceny') or {}
        for k in ('dobry', 'zly'):
            if k not in SC:
                err.append(f'{cid}: brak sceny epilogu „{k}”')
        if not P.get('niesmiertelny') and 'smierc' not in SC:
            err.append(f'{cid}: brak sceny epilogu „smierc” (przypadek śmiertelny)')
        for k, S in SC.items():
            if not (ROOT / f'assets/{S.get("img")}.png').exists():
                err.append(f'{cid}: scena {k}: brak grafiki {S.get("img")}')
            for i, (kto, _) in enumerate(S.get('d', [])):
                if kto not in {'kruk', 'tekst', 'nowicka', 'zielinski', 'lis', 'pac'} and kto not in P.get('osoby', {}):
                    err.append(f'{cid}: scena {k}, kwestia {i + 1}: nieznana postać {kto}')
        lecz = json.dumps(P.get('leczenie', []), ensure_ascii=False)
        if DAWKA.search(lecz):
            err.append(f'{cid}: dawka leku w leczeniu: {DAWKA.search(lecz).group(0)}')

    w_txt = (ROOT / 'data/wiedza.js').read_text(encoding='utf-8')
    HA, WY = js_var(w_txt, 'HASLA'), js_var(w_txt, 'WYKLADY_GRUP')
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    nazwy = {r['nazwa'] for r in CH.values()} | {h['nazwa'] for h in HA}
    nazwy |= set(re.findall(r"^ \['[^']+','([^']+)','", html, re.M))
    for x in HA + WY:
        for z in x.get('zrodla') or [{}]:
            if not str(z.get('url', '')).startswith('https://') or not z.get('dostep'):
                err.append(f'wiedza {x["id"]}: źródło bez adresu albo daty dostępu')
        for n in x.get('zob', []) + x.get('hasla', []):
            if n not in nazwy:
                err.append(f'wiedza {x["id"]}: odsyłacz do nieznanego hasła {n}')
        m = DAWKA.search(json.dumps({k: v for k, v in x.items() if k != 'zrodla'}, ensure_ascii=False))
        if m:
            err.append(f'wiedza {x["id"]}: dawka leku: {m.group(0)}')
    for x in WY:
        if f"k==='{x['fig']}'" not in html:
            err.append(f'wykład {x["id"]}: brak rysunku {x["fig"]}')

    if '--tabela' in sys.argv:
        print('| choroba | źródeł | dostęp | aktualizacja |')
        print('| --- | --- | --- | --- |')
        for cid, r in CH.items():
            zr = r.get('zrodla', [])
            print(f'| {r["nazwa"]} | {len(zr)} | {", ".join(sorted({z.get("dostep", "?") for z in zr}))} | {", ".join(z.get("aktualizacja", "?") for z in zr)} |')
        print()
    for w in warn:
        print('UWAGA ', w)
    for e in err:
        print('BŁĄD  ', e)
    print(f'{len(CH)} chorób, {len(PD)} przypadków, {len(HA)} haseł, {len(WY)} wykładów: {len(err)} błędów, {len(warn)} uwag')
    return 1 if err else 0


if __name__ == '__main__':
    sys.exit(main())
