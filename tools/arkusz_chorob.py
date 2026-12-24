"""Sprawdza data/choroby.js i zapisuje arkusz kontrolny docs/ARKUSZ-CHOROB.md.

Uzycie:  python tools/arkusz_chorob.py
Uruchamiaj przed kazdym commitem z przypadkami albo choroba.
Kod wyjscia 1, gdy jest blad: brak zrodel, nieznany objaw, zly schemat albo gdy
hipoteza, dowod lub odprawa w data/przypadki_d.js wskazuje chorobe spoza bazy
(wpis w CHOROBY_INNE nie wystarcza).
Ostrzezenia (np. puste "zle") nie przerywaja.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "choroby.js"
PRZYPADKI = ROOT / "data" / "przypadki_d.js"
WIEDZA = ROOT / "data" / "wiedza.js"
OUT = ROOT / "docs" / "ARKUSZ-CHOROB.md"

WYMAGANE = ["id", "nazwa", "kategoria", "skrot", "objawy", "badania", "slady",
            "mylona_z", "pulapki", "leczenie", "przebieg", "zrodla", "grupa", "ciekawostka"]
GRUPY = {"naczyniowe": "Naczyniowe", "napady_bole": "Napady i bóle głowy", "zapalne": "Zapalne i demielinizacyjne",
         "infekcje": "Infekcje", "zwyrodnieniowe": "Zwyrodnieniowe", "nerwowo_miesniowe": "Nerwowo-mięśniowe",
         "rdzen": "Rdzeń i kręgosłup", "guzy": "Guzy", "urazy": "Urazy", "metaboliczne": "Metaboliczne i toksyczne",
         "nasladowcy": "Naśladowcy"}
KATEGORIE = {"toksyny", "zakazenia", "autoimmunologiczne", "metaboliczne",
             "naczyniowe", "nerwowo_miesniowe", "plyn", "guzy", "nerwy", "kregoslup"} | set(GRUPY)
CZESTOSC = {"zawsze", "czesto", "czasem", "rzadko"}
OD = {"godziny", "dni", "tygodnie", "miesiace", "lata"}
DAWKA = re.compile(r"\b\d+([.,]\d+)?\s*(mg|g|µg|mcg|j\.|jm|ml/kg|mg/kg|IU)\b(?!/d)", re.I)


def odwolania(P: dict):
    """Wszystkie miejsca w przypadku, ktore wskazuja chorobe: (gdzie, id)."""
    yield "rozpoznanie", P.get("dz")
    for k, e in P.get("dowody", {}).items():
        for pole in ("za", "pr", "zle_pr"):
            for d in e.get(pole, []):
                yield f"dowod {k}.{pole}", d
        if e.get("only"):
            yield f"dowod {k}.only", e["only"]
    for x in P.get("odprawa", []):
        yield f"odprawa ({x.get('kto')})", x.get("h")


def wczytaj(nazwa: str, tekst: str):
    m = re.search(r"window\.%s\s*=\s*" % nazwa, tekst)
    if not m:
        raise SystemExit(f"Brak window.{nazwa} w {SRC}")
    obj, _ = json.JSONDecoder().raw_decode(tekst[m.end():])
    return obj


def main() -> int:
    tekst = SRC.read_text(encoding="utf-8")
    objawy = wczytaj("OBJAWY", tekst)
    inne = wczytaj("CHOROBY_INNE", tekst)
    choroby = wczytaj("CHOROBY", tekst)
    ids = {c.get("id") for c in choroby}
    bledy, ostrz = [], []
    przyp = wczytaj("PRZYPADKI_D", PRZYPADKI.read_text(encoding="utf-8"))
    uzyte = {}
    for pid, P in przyp.items():
        for gdzie, d in odwolania(P):
            uzyte.setdefault(d, set()).add(pid)
            if d not in ids:
                bledy.append(f"przypadek {pid}, {gdzie}: choroba {d} spoza bazy")
    wyklady = {}
    if WIEDZA.exists():
        for w in wczytaj("WYKLADY_GRUP", WIEDZA.read_text(encoding="utf-8")):
            wyklady[w["grupa"]] = w["t"]
            for e in w["choroby"]:
                if e not in ids:
                    bledy.append(f"wyklad {w['id']}: choroba {e} spoza bazy")
        for gr in GRUPY:
            if gr not in wyklady:
                bledy.append(f"grupa {gr}: brak wykladu")
    if len(ids) != len(choroby):
        bledy.append("powtorzone id choroby")

    for c in choroby:
        cid = c.get("id", "?")
        for k in WYMAGANE:
            if k not in c:
                bledy.append(f"{cid}: brak pola {k}")
        if c.get("grupa") not in GRUPY:
            bledy.append(f"{cid}: nieznana grupa {c.get('grupa')}")
        if c.get("kategoria") not in KATEGORIE:
            bledy.append(f"{cid}: nieznana kategoria {c.get('kategoria')}")
        for o in c.get("objawy", []):
            if o.get("id") not in objawy:
                bledy.append(f"{cid}: objaw {o.get('id')} nie ma wpisu w OBJAWY")
            if o.get("czestosc") not in CZESTOSC:
                bledy.append(f"{cid}: zla czestosc {o.get('czestosc')} ({o.get('id')})")
            if o.get("od") not in OD:
                bledy.append(f"{cid}: zle 'od' {o.get('od')} ({o.get('id')})")
        for m in c.get("mylona_z", []):
            if m not in ids and m not in inne:
                bledy.append(f"{cid}: mylona_z {m} nie ma rekordu ani wpisu w CHOROBY_INNE")
        zr = c.get("zrodla", [])
        if not zr:
            bledy.append(f"{cid}: BRAK ZRODEL")
        for z in zr:
            for k in ("tytul", "url", "dostep"):
                if not z.get(k):
                    bledy.append(f"{cid}: zrodlo bez pola {k}")
            if not str(z.get("url", "")).startswith("https://"):
                bledy.append(f"{cid}: url nie https: {z.get('url')}")
        lecz = c.get("leczenie", {})
        if not lecz.get("dobre"):
            bledy.append(f"{cid}: brak leczenia 'dobre'")
        if not lecz.get("zle"):
            ostrz.append(f"{cid}: puste leczenie 'zle'")
        caly = json.dumps(lecz, ensure_ascii=False)
        if DAWKA.search(caly):
            bledy.append(f"{cid}: w leczeniu wyglada na dawke: {DAWKA.search(caly).group(0)}")

    wiersze = [
        "# Arkusz kontrolny bazy chorób",
        "",
        "Generowany przez `python tools/arkusz_chorob.py` z `data/choroby.js`. Nie edytuj ręcznie.",
        "",
        "| Choroba | id | Grupa | Źródła | Hasło | Wykład | Przypadki | Data dostępu | Aktualizacja źródeł | Wydawcy |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for c in choroby:
        zr = c.get("zrodla", [])
        wiersze.append("| {} | `{}` | {} | {} | {} | {} | {} | {} | {} | {} |".format(
            c.get("nazwa"), c.get("id"), GRUPY.get(c.get("grupa"), "?"), len(zr),
            "tak" if all(c.get(k) for k in WYMAGANE) else "NIE", "tak" if c.get("grupa") in wyklady else "jeszcze nie",
            ", ".join(sorted(uzyte.get(c.get("id"), []))) or "—",
            ", ".join(sorted({z.get("dostep", "?") for z in zr})) or "—",
            ", ".join(z.get("aktualizacja", "?") for z in zr) or "—",
            ", ".join(z.get("wydawca", "?") for z in zr) or "—"))
    wiersze += ["", "## Źródła", ""]
    for c in choroby:
        wiersze.append(f"**{c.get('nazwa')}**")
        for z in c.get("zrodla", []):
            wiersze.append(f"- [{z.get('tytul')}]({z.get('url')}), {z.get('wydawca', '')}, akt. {z.get('aktualizacja', '?')}, dostęp {z.get('dostep')}")
        wiersze.append("")
    wiersze += ["## Wynik sprawdzenia", ""]
    wiersze += [f"- BŁĄD: {b}" for b in bledy] or ["- Bez błędów."]
    wiersze += [f"- uwaga: {o}" for o in ostrz]
    OUT.write_text("\n".join(wiersze) + "\n", encoding="utf-8")

    print(f"{len(choroby)} chorob, {len(objawy)} objawow, {len(inne)} innych rozpoznan")
    for b in bledy:
        print("BLAD:", b)
    for o in ostrz:
        print("uwaga:", o)
    if "--tabela" in sys.argv:
        print("| Choroba | Źródła | Hasło | Wykład |\n| --- | --- | --- | --- |")
        for c in choroby:
            print(f"| {c['nazwa']} | {len(c['zrodla'])} | {'tak' if all(c.get(k) for k in WYMAGANE) else 'NIE'} | {'tak' if c.get('grupa') in wyklady else 'jeszcze nie'} |")
    print("Zapisano", OUT.relative_to(ROOT))
    return 1 if bledy else 0


if __name__ == "__main__":
    sys.exit(main())
