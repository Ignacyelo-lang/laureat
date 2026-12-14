---
id: mat-kombi-stat
title: Kombinatoryka, prawdopodobieństwo, statystyka
stage: szk
order: 35
summary: Reguła mnożenia i dodawania, zliczanie (liczby o danych własnościach, ustawienia, wybory), prawdopodobieństwo klasyczne, średnia arytmetyczna i ważona, mediana, dominanta, rozstęp, odczytywanie diagramów.
---

# Kombinatoryka {mat-kombinatoryka}

- **Reguła mnożenia:** jeśli wybór składa się z etapów o $a$, $b$, $c$ możliwościach, to wszystkich możliwości jest $a \cdot b \cdot c$.
- **Reguła dodawania:** gdy przypadki się wykluczają — dodajemy.
- **Ustawienia $n$ różnych elementów** w rzędzie: $n! = 1 \cdot 2 \cdot \ldots \cdot n$ ($3! = 6$, $4! = 24$, $5! = 120$).
- **Wybór uporządkowanej pary** różnych osób z $n$ (np. przewodniczący i zastępca): $n(n - 1)$.
- **Wybór nieuporządkowanej pary** (np. uściski dłoni, mecze „każdy z każdym”): $\frac{n(n - 1)}{2}$.
- **Liczby:** pierwsza cyfra nie może być zerem! Liczb trzycyfrowych: $9 \cdot 10 \cdot 10 = 900$; o różnych cyfrach: $9 \cdot 9 \cdot 8 = 648$.

::: ex Przykład — liczby parzyste
Ile jest liczb trzycyfrowych parzystych o różnych cyfrach?
:: rozw
Kończące się na 0: $9 \cdot 8 = 72$. Kończące się na 2, 4, 6, 8: pierwsza cyfra — 8 możliwości (bez 0 i bez ostatniej), środkowa — 8: $4 \cdot 8 \cdot 8 = 256$. Razem **328**.
:::

::: tip Metoda „przez dopełnienie”
Czasem łatwiej policzyć przypadki **niespełniające** warunku i odjąć od wszystkich: liczb trzycyfrowych z co najmniej jedną cyfrą 5: $900 - 8 \cdot 9 \cdot 9 = 900 - 648 = 252$.
:::

::: fiszki
Reguła mnożenia :: Liczby możliwości w kolejnych etapach mnożymy.
Ile jest ustawień 5 osób w rzędzie? :: $5! = 120$
Ile meczów rozegra 8 drużyn „każdy z każdym” (jeden mecz)? :: 28
Ile jest liczb trzycyfrowych? :: 900
Ile jest liczb trzycyfrowych o różnych cyfrach? :: 648
Ile jest liczb dwucyfrowych o różnych cyfrach? :: 81
Wybór przewodniczącego i zastępcy z 20 osób :: $20 \cdot 19 = 380$
Ile kodów 4-cyfrowych (0–9, z powtórzeniami)? :: $10^4 = 10\,000$
:::

# Prawdopodobieństwo {mat-prawdopodobienstwo}

**Prawdopodobieństwo klasyczne:** gdy wszystkie wyniki są jednakowo prawdopodobne,
$$P(A) = \frac{\text{liczba wyników sprzyjających}}{\text{liczba wszystkich wyników}}$$

- $0 \le P(A) \le 1$; zdarzenie pewne — 1, niemożliwe — 0; **przeciwne:** $P(A') = 1 - P(A)$.
- Rzut kostką — 6 wyników; dwiema kostkami — 36 par (sumy od 2 do 12, najczęstsza 7 — 6 par); monetą $n$ razy — $2^n$ wyników.
- Losowanie **ze zwracaniem** i **bez zwracania** — inaczej liczymy wszystkie wyniki.

::: ex Przykład — dwie kostki
Rzucamy dwiema kostkami. Oblicz prawdopodobieństwo, że suma oczek wyniesie 9.
:: rozw
Pary: (3,6), (4,5), (5,4), (6,3) → $\frac{4}{36} = \frac{1}{9}$.
:::

::: ex Przykład — losowanie liczby
Z liczb 1–30 losujemy jedną. Jakie jest prawdopodobieństwo, że jest podzielna przez 3 lub przez 5?
:: rozw
Przez 3: 10, przez 5: 6, przez 15: 2 (policzone dwa razy). $10 + 6 - 2 = 14$ → $\frac{14}{30} = \frac{7}{15}$.
:::

::: fiszki
Prawdopodobieństwo klasyczne :: Liczba wyników sprzyjających / liczba wszystkich wyników.
Prawdopodobieństwo zdarzenia przeciwnego :: $1 - P(A)$
Ile wyników przy rzucie dwiema kostkami? :: 36
Najbardziej prawdopodobna suma przy dwóch kostkach :: 7 (prawdopodobieństwo $\frac{1}{6}$)
Ile wyników przy 3 rzutach monetą? :: 8
P(co najmniej jeden orzeł w 3 rzutach) :: $1 - \frac{1}{8} = \frac{7}{8}$
Liczby podzielne przez 2 lub 3 — jak nie liczyć podwójnie? :: Odjąć podzielne przez 6.
:::

# Statystyka opisowa {mat-statystyka}

- **Średnia arytmetyczna:** $\bar{x} = \frac{x_1 + \ldots + x_n}{n}$. **Ważona:** $\frac{w_1x_1 + \ldots + w_nx_n}{w_1 + \ldots + w_n}$.
- **Mediana** — środkowa wartość danych **uporządkowanych**; przy parzystej liczbie danych — średnia dwóch środkowych.
- **Dominanta (moda)** — wartość najczęstsza (może być kilka lub żadna).
- **Rozstęp** — różnica największej i najmniejszej wartości.
- Diagramy: słupkowy, kołowy (kąt wycinka = $\frac{\%}{100} \cdot 360°$, 1% = 3,6°), liniowy (wykres zmian), tabela liczności.
- Dodanie do każdej danej liczby $c$ zwiększa średnią i medianę o $c$; rozstęp się nie zmienia.

::: ex Przykład — brakująca ocena
Średnia 5 ocen wynosi 4,2. Jaką ocenę trzeba dostać, by średnia 6 ocen wyniosła 4,5?
:: rozw
Suma 5 ocen = 21; potrzebna suma 6 ocen = 27 → ocena **6**.
:::

::: fiszki
Średnia arytmetyczna :: Suma wartości podzielona przez ich liczbę.
Mediana :: Środkowa wartość uporządkowanych danych (dla parzystej liczby — średnia dwóch środkowych).
Dominanta :: Wartość występująca najczęściej.
Rozstęp :: Największa wartość minus najmniejsza.
Mediana danych 3, 8, 1, 9, 5, 7 :: 6 (uporządkowane: 1, 3, 5, 7, 8, 9)
Kąt wycinka diagramu kołowego dla 25% :: 90°
Ile stopni odpowiada 1% na diagramie kołowym? :: 3,6°
Do każdej danej dodano 2 — co z rozstępem? :: Nie zmienia się.
:::

# Zadania

::: q num 2 d2
Ile jest liczb czterocyfrowych o różnych cyfrach, w których zapisie występują tylko cyfry 1, 2, 3, 4?
:: ans 24
:::

::: q num 2 d2
Ile jest liczb dwucyfrowych, w których cyfra dziesiątek jest większa od cyfry jedności?
:: ans 45
:: wyj
Dla cyfry dziesiątek $d$ jest $d$ możliwości jedności (0…d−1): $1 + 2 + \ldots + 9 = 45$.
:::

::: q num 2 d2
W turnieju szachowym każdy gracz rozegrał z każdym jedną partię. Rozegrano 45 partii. Ilu było graczy?
:: ans 10
:::

::: q single 2 d2
Rzucamy dwa razy kostką. Prawdopodobieństwo, że za drugim razem wypadnie więcej oczek niż za pierwszym, wynosi:
- $\frac{1}{2}$
+ $\frac{5}{12}$
- $\frac{1}{6}$
- $\frac{7}{12}$
:: wyj
Par z równymi wynikami: 6; pozostałe 30 dzieli się po równo: 15 → $\frac{15}{36} = \frac{5}{12}$.
:::

::: q single 2 d2
Z liczb od 1 do 50 losujemy jedną. Prawdopodobieństwo, że jest kwadratem liczby naturalnej, wynosi:
- $\frac{1}{10}$
+ $\frac{7}{50}$
- $\frac{6}{50}$
- $\frac{8}{50}$
:::

::: q num 2 d2
Średnia wieku 4 osób wynosi 15 lat. Po dołączeniu piątej osoby średnia wzrosła do 17 lat. Ile lat ma piąta osoba?
:: ans 25
:::

::: q num 2 d1
Podaj medianę danych: 7, 2, 9, 4, 4, 10, 3, 8.
:: ans 5,5
:::

::: q num 2 d2
Na diagramie kołowym 30 uczniów: 12 wybrało piłkę nożną. Jaki kąt ma wycinek „piłka nożna” (w stopniach)?
:: ans 144 °
:::

::: q open 3 d3 tag=woj
W pudełku są kule białe i czarne, razem 20. Prawdopodobieństwo wylosowania kuli białej wynosi $\frac{2}{5}$. Ile kul białych trzeba dołożyć, aby prawdopodobieństwo wylosowania białej wyniosło $\frac{1}{2}$?
:: model
Białych: $\frac{2}{5} \cdot 20 = 8$, czarnych 12. $\frac{8 + x}{20 + x} = \frac{1}{2}$ → $16 + 2x = 20 + x$ → $x = 4$.
:: klucz
- 1 pkt: 8 białych
- 1 pkt: równanie
- 1 pkt: x = 4
:::

::: q tf 3 d2
Oceń prawdziwość.
+ Mediana zbioru 1, 2, 100 jest równa 2.
- Średnia arytmetyczna jest zawsze jedną z danych.
+ Prawdopodobieństwo wyrzucenia sumy 2 na dwóch kostkach wynosi $\frac{1}{36}$.
:::
