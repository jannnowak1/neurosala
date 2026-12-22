"""Sprawdza data/choroby.js i zapisuje arkusz kontrolny docs/ARKUSZ-CHOROB.md.

Uzycie:  python tools/arkusz_chorob.py
Kod wyjscia 1, gdy jest blad (brak zrodel, nieznany objaw, zly schemat).
Ostrzezenia (np. puste "zle") nie przerywaja.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "choroby.js"
OUT = ROOT / "docs" / "ARKUSZ-CHOROB.md"

WYMAGANE = ["id", "nazwa", "kategoria", "skrot", "objawy", "badania", "slady",
            "mylona_z", "pulapki", "leczenie", "przebieg", "zrodla"]
KATEGORIE = {"toksyny", "zakazenia", "autoimmunologiczne", "metaboliczne",
             "naczyniowe", "nerwowo_miesniowe", "plyn"}
CZESTOSC = {"zawsze", "czesto", "czasem", "rzadko"}
OD = {"godziny", "dni", "tygodnie", "miesiace", "lata"}
DAWKA = re.compile(r"\b\d+([.,]\d+)?\s*(mg|g|µg|mcg|j\.|jm|ml/kg|mg/kg|IU)\b(?!/d)", re.I)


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

    for c in choroby:
        cid = c.get("id", "?")
        for k in WYMAGANE:
            if k not in c:
                bledy.append(f"{cid}: brak pola {k}")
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
        "| Choroba | id | Źródła | Data dostępu | Aktualizacja źródeł | Wydawcy |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for c in choroby:
        zr = c.get("zrodla", [])
        wiersze.append("| {} | `{}` | {} | {} | {} | {} |".format(
            c.get("nazwa"), c.get("id"), len(zr),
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
    print("Zapisano", OUT.relative_to(ROOT))
    return 1 if bledy else 0


if __name__ == "__main__":
    sys.exit(main())
