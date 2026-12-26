# Dziesięć kolejnych przypadków: plan i budżet (2026-12-25)

Stan: **propozycja**, nic jeszcze nie wygenerowano. Zasada bez zmian: każdy przypadek łamie nawyk wyniesiony z innego. Wszystkie rozpoznania mają już rekord w `data/choroby.js`, ale większość tylko jedno lub dwa źródła: przed pisaniem przypadku trzeba otworzyć i dopisać kolejne. Haczyki poniżej to szkice do sprawdzenia w źródłach.

| # | Rozpoznanie | Haczyk | Jaki nawyk łamie | Nowość w grze | Poziom |
| --- | --- | --- | --- | --- | --- |
| 1 | Zatrucie metanolem | po weselu „kac”, który drugiego dnia zabiera wzrok | „pijany, niech się wyśpi” | drugi chory z tego samego stołu, wyścig z czasem | 2 |
| 2 | Olbrzymiokomórkowe zapalenie tętnic | ból skroni i szczęki przy jedzeniu, jedno oko gaśnie | „najpierw biopsja, potem leczenie”: tu steroid nie czeka | badanie tętnicy skroniowej | 1 |
| 3 | Pierwotny chłoniak mózgu | guz, który „zniknął” po steroidzie | odwrotność nr 2: tu steroid przed biopsją psuje rozpoznanie | biopsja igłowa | 4 |
| 4 | Ropień mózgu | gorączka, ból głowy i zaniedbany ząb | „gorączka i ból głowy = punkcja”: tu grozi wgłobieniem | ta sama igła, inny cel: nakłucie i drenaż | 3 |
| 5 | Malformacja Chiariego z jamistością | kucharka parzy ręce i tego nie czuje | „czucie jest albo go nie ma”: ginie ból i temperatura, dotyk zostaje | próba ciepło–zimno, nowa operacja (odbarczenie) | 3 |
| 6 | Zapalenie limbiczne anty-LGI1 | dziesiątki sekundowych skurczów twarzy i ręki, niski sód | „napady = padaczka” | łapanie krótkiego napadu na oczach gracza | 4 |
| 7 | Niedobór czynnej B12 po podtlenku azotu | 22-latek z balonami, B12 „w normie” | „wynik w normie zamyka temat” | wstydliwa prawda w rozmowie, kamerton | 3 |
| 8 | Dystrofia miotoniczna | uścisk dłoni, który nie puszcza | „leczymy jednego chorego”: choruje rodzina, a narkoza jest groźna | próba uścisku dłoni | 3 |
| 9 | Czynnościowe zaburzenia neurologiczne | niedowład po wypadku, wszystkie skany czyste | „szukaj zebry”: leczy rozmowa i rehabilitacja, nie dalsze badania | objaw Hoovera; chory nie udaje i gra mówi to wprost | 2 |
| 10 | Choroba Creutzfeldta-Jakoba | profesorka gubi słowa z tygodnia na tydzień | „dobry detektyw zawsze ratuje” | dobre zakończenie = pewne rozpoznanie i godne pożegnanie | 4 |

Do nr 10: poważnie i bez drastyczności, jak pozostałe śmiertelne epilogi.

## Koszty

### Retro Diffusion (ceny sprawdzone szacowaniem w MCP 2026-12-25)
512×320 w `rd_pro`: 0,26 USD za wariant. Portret 192×192: 0,18 USD.

| Pozycja | Na przypadek | Razem |
| --- | --- | --- |
| izba przyjęć, wizyta, epilog (po 2 warianty) | 1,56 | 15,60 |
| 3 portrety | 0,54 | 5,40 |
| zbliżenie do obserwacji Kruka | 0,26 | 2,60 |
| skan (część rysuje kod) | 0,18 | 1,80 |
| scena za pominięte zalecenie wspomagające | 0,26 | 2,60 |
| 2 operacje: odbarczenie (6 widoków), igła do nr 3 i 4 (4 widoki), po 2 warianty | | 5,20 |
| zapas 15% na poprawki | | 5,00 |
| **razem** | | **ok. 38** |

Dla porównania siedem ostatnich przypadków kosztowało 9,24 USD, czyli 1,32 USD za sztukę, bez nowych operacji i z mniejszą liczbą wariantów. Wariant oszczędny (po jednym wariancie, bez scen dodatkowych) to ok. 22 USD. Saldo: 2,13 USD.

### PixelLab (animacje pięciu nowych badań)
W tym okresie został 1 obraz z 2000, odnowienie **2027-01-20**; do tego 2,88 USD kredytu. Szacunek: 300–600 obrazów, więc po odnowieniu wystarczy obecny plan. Dopłata: **0 USD**, jeśli animacje zrobimy po 20 stycznia. Wyższy plan (24 USD za miesiąc według serwisów porównawczych, do sprawdzenia na stronie) tylko wtedy, gdy nie chcemy czekać.

### ElevenLabs
Ostatnie przypadki mają po 2700–3450 znaków. Z nowymi scenami ok. 3700 × 10 = 37 tys., plus 3,6 tys. zaległych (54 kwestie z 2026-12-25), plus 10% zapasu: **ok. 45 tys. znaków**.
- Creator: 22 USD, ok. 121 tys. kredytów, wystarczy z zapasem.
- Starter: 6 USD, 30 tys. kredytów, trzeba dwóch miesięcy (12 USD).

Przyjęto 1 kredyt = 1 znak; stawki dla modelu v3 nie udało się potwierdzić. Klucz z `ELEVENLABS_API_KEY` jest odrzucany (401), więc potrzebny jest nowy.

### Razem
| Wariant | RD | PixelLab | ElevenLabs | Suma |
| --- | --- | --- | --- | --- |
| oszczędny | 20 | 0 | 12 | **ok. 32 USD** |
| zalecany | 36 | 0 | 22 | **ok. 58 USD** |
| bez czekania do 20 stycznia | 36 | 24 | 22 | **ok. 82 USD** |

Kwoty RD po odjęciu obecnego salda. Bez podatku.

## Kolejność
1. **Partia A: 1, 2, 7, 10** (bez nowych operacji), RD ok. 12 USD.
2. **Partia B: 3, 4** ze wspólną operacją igłową, RD ok. 9 USD. **Zrobione 2026-12-26: RD 4,04 USD, głosy PL i EN ok. 14,3 tys. znaków.**
3. **Partia C: 5, 6, 8, 9** z animacjami PixelLab i odbarczeniem, RD ok. 17 USD, po 20 stycznia.

Po każdej partii: test w przeglądarce, nagrania, podgląd dla Jana i decyzja, czy iść dalej.

**Zgoda Jana z 2026-12-26: partia C od razu**, bez czekania do 20 stycznia. Limity: RD do 14,45 USD, PixelLab do 10,88 USD kredytu, obecne kredyty ElevenLabs. Powyżej: zapytać.

**Partia C zrobiona 2026-12-26:** RD ok. 7,49 USD (saldo 6,96 USD), PixelLab ok. 10,3 USD kredytu (zostało ok. 0,60 USD), głosy PL i EN 33,5 tys. znaków. Wszystkie dziesięć przypadków gotowe.
