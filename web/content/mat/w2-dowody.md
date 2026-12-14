---
id: mat-dowody
title: Zadania na dowodzenie
stage: woj
order: 11
summary: Jak zapisać dowód, zapis liczb parzystych, kolejnych i wielocyfrowych, podzielność, nierówności, dowody geometryczne (kąty, przystawanie, pola).
---

# Jak pisać dowód {mat-dowod-zasady}

**Dowód** to ciąg poprawnych wniosków prowadzących od **założeń** do **tezy**. Na konkursie liczy się kompletność: każdy krok musi wynikać z poprzednich, z definicji albo ze znanych twierdzeń.

::: tip Schemat zapisu
1. **Założenie:** co wiemy (np. $n$ — liczba całkowita).
2. **Teza:** co mamy udowodnić (np. $n^3 - n$ jest podzielne przez 6).
3. **Dowód:** przekształcenia z uzasadnieniem każdego kroku.
4. **Zakończenie:** zdanie podsumowujące, że teza została wykazana (np. „co należało wykazać”, c.n.w.).
:::

::: warn Czego nie robić
- Sprawdzenie na **przykładach** nie jest dowodem (chyba że dotyczy skończenie wielu przypadków i wszystkie sprawdzisz).
- Nie zaczynaj od tezy jako „prawdy” — nie przekształcaj tezy do oczywistej równości bez zaznaczenia, że przekształcenia są **równoważne** (np. mnożenie przez liczbę różną od zera, odejmowanie stronami).
- Rysunek pomaga, ale nie zastępuje argumentu.
:::

## Rodzaje dowodów

- **Wprost** — od założenia krok po kroku do tezy.
- **Nie wprost** — zakładamy, że teza jest fałszywa i dochodzimy do sprzeczności.
- **Kontrprzykład** — aby obalić zdanie ogólne („dla każdego…”), wystarczy jeden przykład, dla którego zdanie nie zachodzi.

## Przydatne zapisy liczb

| Liczba | Zapis ($k, n$ — całkowite) |
|---|---|
| parzysta | $2k$ |
| nieparzysta | $2k + 1$ |
| podzielna przez 3 / dająca resztę 1 / resztę 2 | $3k$ / $3k + 1$ / $3k + 2$ |
| trzy kolejne liczby całkowite | $n - 1,\ n,\ n + 1$ (albo $n, n+1, n+2$) |
| dwie kolejne nieparzyste | $2k + 1,\ 2k + 3$ |
| liczba dwucyfrowa o cyfrach $a$ (dziesiątki) i $b$ | $10a + b$ |
| liczba trzycyfrowa | $100a + 10b + c$ |

::: fiszki
Elementy dowodu :: Założenie, teza, uzasadnione kroki, zakończenie.
Czy przykład jest dowodem twierdzenia ogólnego? :: Nie — ale jeden kontrprzykład obala twierdzenie ogólne.
Na czym polega dowód nie wprost? :: Zakładamy zaprzeczenie tezy i dochodzimy do sprzeczności.
Zapis liczby nieparzystej :: $2k + 1$, $k$ — całkowita.
Zapis trzech kolejnych liczb całkowitych :: $n-1, n, n+1$
Zapis liczby dwucyfrowej o cyfrach a, b :: $10a + b$
Zapis liczby dającej resztę 2 z dzielenia przez 5 :: $5k + 2$
:::

# Dowody algebraiczne i podzielność {mat-dowod-algebra}

::: ex Przykład 1 — suma kolejnych liczb
Udowodnij, że suma trzech kolejnych liczb całkowitych jest podzielna przez 3.
:: rozw
$(n - 1) + n + (n + 1) = 3n$, a $3n$ jest podzielne przez 3. c.n.w.
:::

::: ex Przykład 2 — iloczyn kolejnych liczb
Udowodnij, że dla każdej liczby całkowitej $n$ liczba $n^3 - n$ jest podzielna przez 6.
:: rozw
$n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$ — iloczyn trzech kolejnych liczb całkowitych. Wśród dwóch kolejnych liczb jedna jest parzysta, więc iloczyn dzieli się przez 2; wśród trzech kolejnych jedna dzieli się przez 3, więc iloczyn dzieli się przez 3. Skoro dzieli się przez 2 i przez 3 (liczby względnie pierwsze), to dzieli się przez 6. c.n.w.
:::

::: ex Przykład 3 — kwadrat liczby nieparzystej
Udowodnij, że kwadrat liczby nieparzystej daje z dzielenia przez 8 resztę 1.
:: rozw
$(2k + 1)^2 = 4k^2 + 4k + 1 = 4k(k + 1) + 1$. Iloczyn $k(k+1)$ dwóch kolejnych liczb jest parzysty: $k(k+1) = 2m$, więc $4k(k+1) = 8m$, a całość $= 8m + 1$. c.n.w.
:::

::: ex Przykład 4 — liczba dwucyfrowa
Udowodnij, że różnica liczby dwucyfrowej i liczby zapisanej tymi samymi cyframi w odwrotnej kolejności jest podzielna przez 9.
:: rozw
$(10a + b) - (10b + a) = 9a - 9b = 9(a - b)$. c.n.w.
:::

## Nierówności

Kluczowy fakt: **kwadrat dowolnej liczby rzeczywistej jest nieujemny**, $x^2 \geq 0$.

::: ex Przykład 5
Udowodnij, że dla dowolnych liczb rzeczywistych $a, b$ zachodzi $a^2 + b^2 \geq 2ab$.
:: rozw
$a^2 + b^2 - 2ab = (a - b)^2 \geq 0$, więc $a^2 + b^2 \geq 2ab$. Równość zachodzi tylko dla $a = b$. c.n.w.
:::

::: ex Przykład 6
Udowodnij, że dla liczb dodatnich $a, b$: $\frac{a}{b} + \frac{b}{a} \geq 2$.
:: rozw
Mnożymy obie strony przez $ab > 0$ (nierówność się nie zmienia, przekształcenie równoważne): $a^2 + b^2 \geq 2ab$, co jest prawdą z przykładu 5. c.n.w.
:::

::: ex Przykład 7 — dowód nie wprost
Udowodnij, że $\sqrt{2}$ jest liczbą niewymierną.
:: rozw
Załóżmy, że $\sqrt{2} = \frac{p}{q}$, gdzie $p, q$ — naturalne, ułamek nieskracalny. Wtedy $p^2 = 2q^2$, więc $p^2$ jest parzyste, a zatem $p$ jest parzyste: $p = 2r$. Stąd $4r^2 = 2q^2$, $q^2 = 2r^2$ — więc $q$ też parzyste. Ale wtedy ułamek $\frac{p}{q}$ da się skrócić przez 2 — sprzeczność. Zatem $\sqrt{2}$ jest niewymierne.
:::

::: fiszki
Dlaczego $(n-1)n(n+1)$ dzieli się przez 6? :: Wśród kolejnych liczb jest liczba parzysta i liczba podzielna przez 3.
Iloczyn dwóch kolejnych liczb całkowitych jest… :: …parzysty.
Reszta z dzielenia kwadratu liczby nieparzystej przez 8 :: 1
Różnica liczby dwucyfrowej i jej „odwrotności” dzieli się przez… :: …9 (bo $= 9(a-b)$).
Podstawowy fakt przy dowodzeniu nierówności :: $x^2 \geq 0$ dla każdej liczby rzeczywistej.
$a^2 + b^2 \geq$ ? :: $2ab$ (bo $(a-b)^2 \geq 0$).
Dla $a, b > 0$: $\frac{a}{b} + \frac{b}{a} \geq$ ? :: 2
Suma liczby i jej odwrotności (dla x > 0) :: $x + \frac{1}{x} \geq 2$
Podzielność przez 6 — warunek :: Podzielność przez 2 i przez 3.
:::

# Dowody geometryczne {mat-dowod-geometria}

## Najważniejsze twierdzenia, na które można się powoływać

- **Kąty:** wierzchołkowe są równe; przyległe sumują się do 180°; przy prostych równoległych przeciętych prostą kąty **odpowiadające** i **naprzemianległe** są równe.
- **Suma kątów** w trójkącie = 180°, w czworokącie = 360°, w $n$-kącie $= (n - 2) \cdot 180^\circ$.
- **Kąt zewnętrzny** trójkąta jest równy sumie dwóch kątów wewnętrznych do niego nieprzyległych.
- **Trójkąt równoramienny:** kąty przy podstawie są równe (i odwrotnie); wysokość opuszczona na podstawę jest też środkową i dwusieczną.
- **Cechy przystawania trójkątów:** **bbb** (trzy boki), **bkb** (dwa boki i kąt między nimi), **kbk** (bok i dwa kąty do niego przyległe).
- **Twierdzenie Pitagorasa** i twierdzenie odwrotne.
- **Pola:** trójkąty o tej samej podstawie i równych wysokościach mają równe pola; środkowa dzieli trójkąt na dwa trójkąty o równych polach.
- **Równoległobok:** przeciwległe boki równe i równoległe, przekątne dzielą się na połowy.

::: ex Przykład 1 — kąty
W trójkącie $ABC$ dwusieczne kątów $A$ i $B$ przecinają się w punkcie $S$. Udowodnij, że $|\angle ASB| = 90^\circ + \frac{1}{2}|\angle C|$.
:: rozw
W trójkącie $ABS$: $|\angle ASB| = 180^\circ - \frac{\alpha}{2} - \frac{\beta}{2} = 180^\circ - \frac{\alpha + \beta}{2}$. Ponieważ $\alpha + \beta = 180^\circ - \gamma$, to $|\angle ASB| = 180^\circ - 90^\circ + \frac{\gamma}{2} = 90^\circ + \frac{\gamma}{2}$. c.n.w.
:::

::: ex Przykład 2 — przystawanie
W kwadracie $ABCD$ na bokach $AB$ i $BC$ wybrano punkty $K$ i $L$ tak, że $|AK| = |BL|$. Udowodnij, że $|DK| = |AL|$.
:: rozw
Trójkąty $DAK$ i $ABL$: $|DA| = |AB|$ (boki kwadratu), $|AK| = |BL|$ (założenie), $|\angle DAK| = |\angle ABL| = 90^\circ$. Z cechy **bkb** trójkąty są przystające, więc $|DK| = |AL|$. c.n.w.
:::

::: ex Przykład 3 — pola
Udowodnij, że przekątne równoległoboku dzielą go na cztery trójkąty o równych polach.
:: rozw
Przekątne dzielą się na połowy w punkcie $O$. W trójkącie $ABC$ odcinek $BO$ jest środkową (bo $O$ — środek $AC$), więc $P_{ABO} = P_{CBO}$. Analogicznie $P_{CBO} = P_{CDO}$ (środkowa $CO$ w trójkącie $BCD$) i $P_{CDO} = P_{ADO}$. Wszystkie cztery pola są równe. c.n.w.
:::

::: ex Przykład 4 — Pitagoras
Udowodnij, że przekątna kwadratu o boku $a$ ma długość $a\sqrt{2}$, a wysokość trójkąta równobocznego o boku $a$ ma długość $\frac{a\sqrt{3}}{2}$.
:: rozw
Przekątna: $d^2 = a^2 + a^2 = 2a^2$ → $d = a\sqrt{2}$. Wysokość trójkąta równobocznego dzieli podstawę na połowy: $h^2 + \left(\frac{a}{2}\right)^2 = a^2$ → $h^2 = \frac{3a^2}{4}$ → $h = \frac{a\sqrt{3}}{2}$.
:::

::: fiszki
Cechy przystawania trójkątów :: bbb, bkb (kąt między bokami), kbk (bok i dwa kąty przyległe).
Kąt zewnętrzny trójkąta :: Równy sumie dwóch kątów wewnętrznych do niego nieprzyległych.
Suma kątów wewnętrznych n-kąta :: $(n-2) \cdot 180^\circ$
Kąty przy prostych równoległych przeciętych prostą :: Odpowiadające i naprzemianległe są równe.
Własność środkowej trójkąta a pola :: Dzieli trójkąt na dwa trójkąty o równych polach.
Kąt między dwusiecznymi kątów A i B trójkąta :: $90^\circ + \frac{\gamma}{2}$
Własności przekątnych równoległoboku :: Dzielą się na połowy.
Wysokość w trójkącie równoramiennym poprowadzona na podstawę :: Jest też środkową i dwusieczną.
:::

# Zadania

::: q open 3 d2
Udowodnij, że suma czterech kolejnych liczb naturalnych nie jest podzielna przez 4.
:: model
$n + (n+1) + (n+2) + (n+3) = 4n + 6 = 4(n + 1) + 2$ — daje resztę 2 z dzielenia przez 4, więc nie jest podzielna przez 4.
:: klucz
- 1 pkt: zapis czterech kolejnych liczb
- 1 pkt: suma $4n + 6$
- 1 pkt: uzasadnienie reszty 2
:::

::: q open 3 d2
Udowodnij, że dla każdej liczby całkowitej $n$ liczba $(n + 3)^2 - (n - 3)^2$ jest podzielna przez 12.
:: model
$(n+3)^2 - (n-3)^2 = [(n+3) - (n-3)][(n+3) + (n-3)] = 6 \cdot 2n = 12n$ — podzielne przez 12.
:: klucz
- 1 pkt: zastosowanie wzoru (różnica kwadratów lub rozwinięcie)
- 1 pkt: wynik $12n$
- 1 pkt: wniosek
:::

::: q open 3 d2
Udowodnij, że dla dowolnych liczb rzeczywistych $x, y$ zachodzi $x^2 + y^2 + 2 \geq 2x + 2y$.
:: model
$x^2 - 2x + 1 + y^2 - 2y + 1 = (x - 1)^2 + (y - 1)^2 \geq 0$, co jest równoważne tezie.
:: klucz
- 1 pkt: przeniesienie wyrazów na jedną stronę
- 1 pkt: zapis jako suma kwadratów
- 1 pkt: uzasadnienie nieujemności i wniosek
:::

::: q open 4 d3
Udowodnij, że jeśli liczba naturalna $n$ nie jest podzielna przez 3, to $n^2 - 1$ jest podzielna przez 3.
:: model
$n = 3k + 1$ lub $n = 3k + 2$. W pierwszym przypadku $n^2 - 1 = 9k^2 + 6k = 3(3k^2 + 2k)$. W drugim $n^2 - 1 = 9k^2 + 12k + 3 = 3(3k^2 + 4k + 1)$. Alternatywnie: $n^2 - 1 = (n-1)(n+1)$, a wśród $n-1, n, n+1$ jedna dzieli się przez 3 — i nie jest to $n$.
:: klucz
- 1 pkt: rozpatrzenie przypadków (lub rozkład na $(n-1)(n+1)$)
- 1 pkt: przypadek $3k+1$
- 1 pkt: przypadek $3k+2$
- 1 pkt: wniosek
:::

::: q open 4 d3
W trójkącie $ABC$ punkt $D$ jest środkiem boku $BC$. Udowodnij, że trójkąty $ABD$ i $ADC$ mają równe pola.
:: model
Trójkąty $ABD$ i $ADC$ mają podstawy $BD$ i $DC$ równej długości (D — środek BC) i wspólną wysokość — odległość punktu $A$ od prostej $BC$. Pole $= \frac{1}{2} \cdot$ podstawa $\cdot$ wysokość, więc pola są równe.
:: klucz
- 1 pkt: równe podstawy $|BD| = |DC|$
- 1 pkt: wspólna wysokość z wierzchołka A
- 1 pkt: wzór na pole
- 1 pkt: wniosek
:::

::: q open 3 d2
Udowodnij, że kąt zewnętrzny trójkąta jest równy sumie dwóch kątów wewnętrznych do niego nieprzyległych.
:: model
Niech $\alpha, \beta, \gamma$ — kąty trójkąta, $\delta$ — kąt zewnętrzny przy wierzchołku z kątem $\gamma$. Kąty $\gamma$ i $\delta$ są przyległe: $\delta = 180^\circ - \gamma$. Z sumy kątów trójkąta $\alpha + \beta = 180^\circ - \gamma$. Zatem $\delta = \alpha + \beta$.
:: klucz
- 1 pkt: kąty przyległe sumują się do 180°
- 1 pkt: suma kątów trójkąta
- 1 pkt: wniosek
:::

::: q single 1 d1
Które zdanie jest kontrprzykładem dla twierdzenia „Każda liczba pierwsza jest nieparzysta”?
- 9 jest nieparzysta i nie jest pierwsza
+ 2 jest liczbą pierwszą i jest parzysta
- 3 jest pierwsza i nieparzysta
- 1 nie jest liczbą pierwszą
:::

::: q open 4 d3
Udowodnij, że suma kwadratów dwóch kolejnych liczb nieparzystych, pomniejszona o 2, jest podzielna przez 8.
:: model
$(2k+1)^2 + (2k+3)^2 - 2 = 4k^2 + 4k + 1 + 4k^2 + 12k + 9 - 2 = 8k^2 + 16k + 8 = 8(k+1)^2$ — podzielne przez 8.
:: klucz
- 1 pkt: zapis dwóch kolejnych liczb nieparzystych
- 1 pkt: poprawne rozwinięcie
- 1 pkt: wyłączenie 8 przed nawias
- 1 pkt: wniosek
:::

::: q open 3 d3 tag=woj
Udowodnij, że dla każdej liczby naturalnej $n$ liczba $n^3 - n$ jest podzielna przez 6.
:: model
$n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$ — iloczyn trzech kolejnych liczb całkowitych. Wśród nich jest co najmniej jedna parzysta (podzielność przez 2) i dokładnie jedna podzielna przez 3. Ponieważ 2 i 3 są względnie pierwsze, iloczyn dzieli się przez 6.
:: klucz
- 1 pkt: rozkład na $(n-1)n(n+1)$
- 1 pkt: uzasadnienie podzielności przez 2 i przez 3
- 1 pkt: wniosek (2 i 3 względnie pierwsze)
:::

::: q open 3 d3 tag=woj
Udowodnij, że jeśli $a > 0$ i $b > 0$, to $\frac{a}{b} + \frac{b}{a} \geq 2$.
:: model
Mnożymy obie strony przez $ab > 0$: $a^2 + b^2 \geq 2ab$ ⇔ $a^2 - 2ab + b^2 \geq 0$ ⇔ $(a - b)^2 \geq 0$ — prawda dla dowolnych $a, b$. Przekształcenia są równoważne (mnożenie przez liczbę dodatnią), więc teza zachodzi; równość dla $a = b$.
:: klucz
- 1 pkt: pomnożenie przez $ab$ z uzasadnieniem $ab > 0$
- 1 pkt: sprowadzenie do $(a - b)^2 \geq 0$
- 1 pkt: wniosek (równoważność przekształceń)
:::

::: q open 3 d3 tag=woj
W równoległoboku $ABCD$ punkt $M$ jest środkiem boku $BC$. Odcinek $AM$ przecina przekątną $BD$ w punkcie $P$. Udowodnij, że $|BP| = \frac{1}{3}|BD|$.
:: model
Trójkąty $BPM$ i $DPA$ są podobne (kąty wierzchołkowe przy $P$ równe, $\angle PBM = \angle PDA$ jako naprzemianległe, bo $BC \parallel AD$). Skala podobieństwa: $\frac{|BM|}{|DA|} = \frac{1}{2}$ (bo $|BM| = \frac{1}{2}|BC| = \frac{1}{2}|AD|$). Zatem $|BP| = \frac{1}{2}|PD|$, czyli $|BP| = \frac{1}{3}|BD|$.
:: klucz
- 1 pkt: wskazanie trójkątów podobnych z uzasadnieniem kątów
- 1 pkt: skala $\frac{1}{2}$
- 1 pkt: wniosek $|BP| : |PD| = 1 : 2$
:::

::: q open 2 d2
Udowodnij, że suma liczby dwucyfrowej i liczby zapisanej tymi samymi cyframi w odwrotnej kolejności jest podzielna przez 11.
:: model
$(10a + b) + (10b + a) = 11a + 11b = 11(a + b)$ — podzielna przez 11.
:: klucz
- 1 pkt: zapis obu liczb
- 1 pkt: przekształcenie do $11(a + b)$ i wniosek
:::
