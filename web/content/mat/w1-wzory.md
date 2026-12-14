---
id: mat-wsm
title: Wzory skróconego mnożenia
stage: woj
order: 10
summary: Kwadrat sumy, kwadrat różnicy, różnica kwadratów; rachunki w pamięci, usuwanie niewymierności z mianownika, przekształcanie wyrażeń, równania w liczbach całkowitych.
---

# Trzy wzory {mat-wsm-wzory}

::: tip Wzory skróconego mnożenia
$$(a+b)^2 = a^2 + 2ab + b^2$$
$$(a-b)^2 = a^2 - 2ab + b^2$$
$$a^2 - b^2 = (a-b)(a+b)$$
:::

Wzory wynikają z mnożenia sum: $(a+b)^2 = (a+b)(a+b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$.

**Interpretacja geometryczna:** kwadrat o boku $a + b$ składa się z kwadratu $a^2$, kwadratu $b^2$ i dwóch prostokątów $a \cdot b$ — stąd składnik $2ab$.

::: warn Najczęstsze błędy
- $(a+b)^2 \neq a^2 + b^2$ — brakuje podwojonego iloczynu $2ab$.
- $(-a-b)^2 = (a+b)^2$, a $(b-a)^2 = (a-b)^2$ — kwadrat nie zależy od znaku wyrażenia w nawiasie.
- $(2x - 3)^2 = 4x^2 - 12x + 9$, a nie $2x^2 - \ldots$ — do kwadratu podnosimy **cały** wyraz $2x$.
- $a^2 + b^2$ nie da się rozłożyć na czynniki wzorem skróconego mnożenia (w liczbach rzeczywistych).
:::

::: ex Przykład 1 — rozwijanie
Rozwiń: a) $(3x + 2y)^2$, b) $(\frac{1}{2}a - 4)^2$, c) $(5 - 2x)(5 + 2x)$.
:: rozw
a) $9x^2 + 12xy + 4y^2$
b) $\frac{1}{4}a^2 - 4a + 16$
c) $25 - 4x^2$
:::

::: ex Przykład 2 — zwijanie (rozkład na czynniki)
a) $x^2 - 10x + 25$, b) $49 - 9y^2$, c) $4a^2 + 12ab + 9b^2$, d) $x^4 - 16$.
:: rozw
a) $(x - 5)^2$
b) $(7 - 3y)(7 + 3y)$
c) $(2a + 3b)^2$
d) $(x^2 - 4)(x^2 + 4) = (x - 2)(x + 2)(x^2 + 4)$
:::

::: note Dla dociekliwych — wzory trzeciego stopnia
$(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, $a^3 - b^3 = (a-b)(a^2+ab+b^2)$, $a^3 + b^3 = (a+b)(a^2-ab+b^2)$. Nie są wymagane, ale przydają się w zadaniach olimpijskich.
:::

::: q single 1 d1
Wyrażenie $(2x - 5)^2$ jest równe:
- $4x^2 - 25$
- $4x^2 + 25$
+ $4x^2 - 20x + 25$
- $2x^2 - 20x + 25$
:::

::: fiszki
Kwadrat sumy :: $(a+b)^2 = a^2 + 2ab + b^2$
Kwadrat różnicy :: $(a-b)^2 = a^2 - 2ab + b^2$
Różnica kwadratów :: $a^2 - b^2 = (a-b)(a+b)$
Czy $(a+b)^2 = a^2 + b^2$? :: Nie — brakuje $2ab$.
Czy $(b-a)^2 = (a-b)^2$? :: Tak.
Rozłóż $x^2 - 6x + 9$ :: $(x-3)^2$
Rozłóż $9x^2 - 1$ :: $(3x - 1)(3x + 1)$
Rozwiń $(x + \frac{1}{x})^2$ :: $x^2 + 2 + \frac{1}{x^2}$
Interpretacja geometryczna $(a+b)^2$ :: Kwadrat o boku $a+b$ = kwadrat $a^2$ + kwadrat $b^2$ + dwa prostokąty $ab$.
Rozłóż $x^4 - 1$ :: $(x-1)(x+1)(x^2+1)$
:::

# Zastosowania w rachunkach {mat-wsm-rachunki}

## Liczenie w pamięci

- $99^2 = (100 - 1)^2 = 10000 - 200 + 1 = 9801$
- $51 \cdot 49 = (50 + 1)(50 - 1) = 2500 - 1 = 2499$
- $103^2 = 10000 + 600 + 9 = 10609$
- $1001^2 - 999^2 = (1001 - 999)(1001 + 999) = 2 \cdot 2000 = 4000$

::: tip
Szukaj **różnicy kwadratów** wszędzie tam, gdzie dwie liczby są „symetryczne” wokół okrągłej liczby albo gdy odejmujesz kwadraty dużych liczb.
:::

## Liczby niewymierne

- $(\sqrt{3} + 1)^2 = 3 + 2\sqrt{3} + 1 = 4 + 2\sqrt{3}$
- $(2\sqrt{5} - 3)^2 = 20 - 12\sqrt{5} + 9 = 29 - 12\sqrt{5}$
- $(\sqrt{7} - \sqrt{2})(\sqrt{7} + \sqrt{2}) = 7 - 2 = 5$
- $(3 - 2\sqrt{2})(3 + 2\sqrt{2}) = 9 - 8 = 1$

## Usuwanie niewymierności z mianownika

**Mianownik postaci $\sqrt{a}$:** mnożymy licznik i mianownik przez $\sqrt{a}$: $\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}$.

**Mianownik postaci $\sqrt{a} \pm b$ albo $\sqrt{a} \pm \sqrt{b}$:** mnożymy przez **sprzężenie** (ten sam wyraz z przeciwnym znakiem) — w mianowniku powstaje różnica kwadratów:

$$\frac{1}{\sqrt{5} - 2} = \frac{\sqrt{5} + 2}{(\sqrt{5} - 2)(\sqrt{5} + 2)} = \frac{\sqrt{5} + 2}{5 - 4} = \sqrt{5} + 2$$

::: ex Przykład 1
Usuń niewymierność z mianownika: $\frac{4}{\sqrt{7} + \sqrt{3}}$.
:: rozw
$\frac{4(\sqrt{7} - \sqrt{3})}{7 - 3} = \sqrt{7} - \sqrt{3}$.
:::

::: ex Przykład 2 — upraszczanie
Oblicz: $\frac{1}{\sqrt{2} - 1} - \frac{1}{\sqrt{2} + 1}$.
:: rozw
$= (\sqrt{2} + 1) - (\sqrt{2} - 1) = 2$.
:::

::: ex Przykład 3 — pierwiastek z wyrażenia z pierwiastkiem
Oblicz $\sqrt{7 - 4\sqrt{3}}$.
:: rozw
Szukamy $(a - b\sqrt{3})^2 = a^2 + 3b^2 - 2ab\sqrt{3} = 7 - 4\sqrt{3}$, czyli $ab = 2$ i $a^2 + 3b^2 = 7$ → $a = 2$, $b = 1$. Zatem $7 - 4\sqrt{3} = (2 - \sqrt{3})^2$, a $\sqrt{7 - 4\sqrt{3}} = |2 - \sqrt{3}| = 2 - \sqrt{3}$ (bo $2 > \sqrt{3}$).
:::

::: warn
$\sqrt{x^2} = |x|$. Przy wyciąganiu wyrażenia spod pierwiastka sprawdź, czy jest dodatnie: $\sqrt{(1 - \sqrt{2})^2} = \sqrt{2} - 1$.
:::

## Porównywanie liczb

Aby porównać np. $\sqrt{5} + \sqrt{3}$ i $\sqrt{15}$ (obie dodatnie), porównaj ich kwadraty: $8 + 2\sqrt{15}$ i $15$. Ponieważ $2\sqrt{15} = \sqrt{60} > 7$, mamy $8 + 2\sqrt{15} > 15$, więc $\sqrt{5} + \sqrt{3} > \sqrt{15}$.

::: q single 1 d2
Liczba $\frac{2}{\sqrt{3} - 1}$ jest równa:
+ $\sqrt{3} + 1$
- $\sqrt{3} - 1$
- $2\sqrt{3} + 2$
- $\frac{\sqrt{3} + 1}{2}$
:: wyj
$\frac{2(\sqrt{3}+1)}{3 - 1} = \sqrt{3} + 1$.
:::

::: widget special
:::

::: fiszki
Oblicz $99^2$ w pamięci :: $(100-1)^2 = 9801$
Oblicz $51 \cdot 49$ :: $(50+1)(50-1) = 2499$
$(\sqrt{3} + 1)^2$ :: $4 + 2\sqrt{3}$
$(\sqrt{a} - \sqrt{b})(\sqrt{a} + \sqrt{b})$ :: $a - b$
Jak usunąć niewymierność z mianownika $\sqrt{a} - b$? :: Pomnożyć licznik i mianownik przez sprzężenie $\sqrt{a} + b$.
$\frac{1}{\sqrt{2} + 1}$ :: $\sqrt{2} - 1$
$\sqrt{x^2}$ :: $|x|$
$\sqrt{3 - 2\sqrt{2}}$ :: $\sqrt{2} - 1$ (bo $(\sqrt{2} - 1)^2 = 3 - 2\sqrt{2}$)
Jak porównać dwie dodatnie liczby z pierwiastkami? :: Porównać ich kwadraty.
:::

# Przekształcanie wyrażeń i równania {mat-wsm-wyrazenia}

## Wartości wyrażeń przy warunkach

Często nie trzeba znać $x$, wystarczy zręcznie użyć wzorów.

::: ex Przykład 1
Wiadomo, że $x + \frac{1}{x} = 4$. Oblicz $x^2 + \frac{1}{x^2}$.
:: rozw
$\left(x + \frac{1}{x}\right)^2 = x^2 + 2 + \frac{1}{x^2} = 16$, więc $x^2 + \frac{1}{x^2} = 14$.
:::

::: ex Przykład 2
Wiadomo, że $a - b = 3$ i $ab = 10$. Oblicz $a^2 + b^2$.
:: rozw
$(a - b)^2 = a^2 + b^2 - 2ab$ → $9 = a^2 + b^2 - 20$ → $a^2 + b^2 = 29$.
:::

::: ex Przykład 3 — stosunek
Wiadomo, że $\frac{4a + 3b}{5a} = 2$. Oblicz $\frac{5b}{4b + 3a}$.
:: rozw
$4a + 3b = 10a$ → $3b = 6a$ → $b = 2a$. Wtedy $\frac{5b}{4b + 3a} = \frac{10a}{8a + 3a} = \frac{10}{11}$.
:::

## Równania w liczbach całkowitych

Rozkład na czynniki zamienia równanie na pytanie: **jakie dwie liczby całkowite dają dany iloczyn?**

::: ex Przykład 4
Znajdź wszystkie pary liczb całkowitych $(x, y)$ spełniające $x^2 - y^2 = 12$.
:: rozw
$(x - y)(x + y) = 12$. Czynniki $x - y$ i $x + y$ mają **tę samą parzystość** (ich suma $2x$ jest parzysta), więc obie są parzyste: $(2, 6)$, $(6, 2)$, $(-2, -6)$, $(-6, -2)$.
- $x - y = 2$, $x + y = 6$ → $(4, 2)$
- $x - y = 6$, $x + y = 2$ → $(4, -2)$
- $x - y = -2$, $x + y = -6$ → $(-4, -2)$
- $x - y = -6$, $x + y = -2$ → $(-4, 2)$
Odpowiedź: $(4, 2), (4, -2), (-4, -2), (-4, 2)$.
:::

::: ex Przykład 5 — suma kwadratów równa zero
Rozwiąż $x^2 + y^2 - 6x + 4y + 13 = 0$.
:: rozw
$(x^2 - 6x + 9) + (y^2 + 4y + 4) = 0$ → $(x - 3)^2 + (y + 2)^2 = 0$. Suma kwadratów jest zerem tylko gdy oba są zerami: $x = 3$, $y = -2$.
:::

## Najmniejsza i największa wartość

$x^2 - 8x + 20 = (x - 4)^2 + 4 \geq 4$ — najmniejsza wartość 4 dla $x = 4$. Ten zabieg to **dopełnianie do pełnego kwadratu**.

::: q num 2 d2
Wiadomo, że $a + b = 7$ i $ab = 12$. Oblicz $a^2 + b^2$.
:: ans 25
:: wyj
$a^2 + b^2 = (a+b)^2 - 2ab = 49 - 24 = 25$.
:::

::: fiszki
Jak obliczyć $a^2 + b^2$, znając $a + b$ i $ab$? :: $a^2 + b^2 = (a+b)^2 - 2ab$
Jak obliczyć $x^2 + 1/x^2$, znając $x + 1/x$? :: $(x + 1/x)^2 - 2$
Co oznacza $(x-a)^2 + (y-b)^2 = 0$? :: $x = a$ i $y = b$.
Dopełnianie do kwadratu: $x^2 + 6x + 5$ :: $(x + 3)^2 - 4$
Własność czynników $x - y$ i $x + y$ dla całkowitych x, y :: Mają tę samą parzystość.
Najmniejsza wartość $x^2 - 2x + 5$ :: 4 (dla $x = 1$), bo $= (x-1)^2 + 4$.
:::

# Zadania

::: q num 3 d2
Oblicz bez kalkulatora: $1002^2 - 998^2$.
:: ans 8000
:: wyj
$(1002 - 998)(1002 + 998) = 4 \cdot 2000 = 8000$.
:::

::: q single 3 d2 tag=woj
Wartość wyrażenia $(\sqrt{6} - \sqrt{2})^2 + \sqrt{48}$ jest równa:
- $8 - \sqrt{12}$
+ $8$
- $4 + 4\sqrt{3}$
- $8 + 4\sqrt{3}$
:: wyj
$(\sqrt{6} - \sqrt{2})^2 = 6 - 2\sqrt{12} + 2 = 8 - 4\sqrt{3}$, a $\sqrt{48} = 4\sqrt{3}$; suma $= 8$.
:::

::: q open 4 d2
Usuń niewymierność z mianownika i uprość: $\frac{3}{\sqrt{5} - \sqrt{2}} + \frac{1}{\sqrt{2} + 1}$.
:: model
$\frac{3(\sqrt{5} + \sqrt{2})}{5 - 2} = \sqrt{5} + \sqrt{2}$; $\frac{\sqrt{2} - 1}{2 - 1} = \sqrt{2} - 1$. Suma: $\sqrt{5} + 2\sqrt{2} - 1$.
:: klucz
- 1 pkt: pomnożenie pierwszego ułamka przez sprzężenie
- 1 pkt: wynik $\sqrt{5} + \sqrt{2}$
- 1 pkt: drugi ułamek $\sqrt{2} - 1$
- 1 pkt: wynik końcowy $\sqrt{5} + 2\sqrt{2} - 1$
:::

::: q open 4 d3 tag=woj
Wyznacz wszystkie pary liczb całkowitych $(x, y)$ spełniające równanie $4x^2 - y^2 = 4$.
:: model
$(2x - y)(2x + y) = 4$. Czynniki mają tę samą parzystość (różnią się o $2y$), więc możliwe są tylko pary $(2, 2)$ i $(-2, -2)$ (pary $(1,4)$, $(4,1)$ itd. mają różną parzystość).
$2x - y = 2$, $2x + y = 2$ → $x = 1$, $y = 0$; $2x - y = -2$, $2x + y = -2$ → $x = -1$, $y = 0$.
Odpowiedź: $(1, 0)$ i $(-1, 0)$.
:: klucz
- 1 pkt: rozkład $(2x-y)(2x+y) = 4$
- 1 pkt: uzasadnienie wyboru par (parzystość lub sprawdzenie wszystkich przypadków)
- 1 pkt: rozwiązanie układów
- 1 pkt: obie pary $(1,0)$ i $(-1,0)$ i brak innych
:::

::: q num 3 d2
Wiadomo, że $x - \frac{1}{x} = 3$. Oblicz $x^2 + \frac{1}{x^2}$.
:: ans 11
:: wyj
$(x - \frac{1}{x})^2 = x^2 - 2 + \frac{1}{x^2} = 9$ → $11$.
:::

::: q single 3 d2
Liczba $\sqrt{11 + 6\sqrt{2}}$ jest równa:
+ $3 + \sqrt{2}$
- $\sqrt{11} + \sqrt{6}$
- $1 + 3\sqrt{2}$
- $2 + 3\sqrt{2}$
:: wyj
$(3 + \sqrt{2})^2 = 9 + 6\sqrt{2} + 2 = 11 + 6\sqrt{2}$.
:::

::: q open 3 d2
Rozłóż na czynniki: a) $9a^2 - 24ab + 16b^2$, b) $(x+3)^2 - 4x^2$, c) $x^3 - 9x$.
:: model
a) $(3a - 4b)^2$; b) $(x + 3 - 2x)(x + 3 + 2x) = (3 - x)(3x + 3) = 3(3 - x)(x + 1)$; c) $x(x - 3)(x + 3)$.
:: klucz
- 1 pkt: a
- 1 pkt: b
- 1 pkt: c
:::

::: q num 3 d3
Znajdź najmniejszą wartość wyrażenia $a^2 + b^2 - 4a + 2b + 10$ dla rzeczywistych $a, b$.
:: ans 5
:: wyj
$(a - 2)^2 + (b + 1)^2 + 5 \geq 5$, równość dla $a = 2$, $b = -1$.
:::

::: q tf 3 d2
Oceń prawdziwość.
+ $(\sqrt{5} - 2)(\sqrt{5} + 2) = 1$
- $(a - b)^2 = a^2 - b^2$ dla wszystkich $a, b$
+ $\sqrt{(2 - \sqrt{5})^2} = \sqrt{5} - 2$
:::

::: q single 2 d2
Oblicz $(2\sqrt{3} + 1)^2 - (2\sqrt{3} - 1)^2$.
+ $8\sqrt{3}$
- $2$
- $4\sqrt{3}$
- $26$
:: wyj
Różnica kwadratów: $[(2\sqrt{3}+1) - (2\sqrt{3}-1)] \cdot [(2\sqrt{3}+1) + (2\sqrt{3}-1)] = 2 \cdot 4\sqrt{3} = 8\sqrt{3}$.
:::

::: q num 3 d3 tag=woj
Wiadomo, że $a - b = 3$ i $a^2 + b^2 = 29$. Oblicz $(a + b)^2$.
:: ans 49
:: wyj
$(a - b)^2 = a^2 + b^2 - 2ab$ → $9 = 29 - 2ab$ → $2ab = 20$. $(a + b)^2 = 29 + 20 = 49$.
:::

::: q single 2 d2
Liczba $(\sqrt{7} + \sqrt{3})^2 + (\sqrt{7} - \sqrt{3})^2$ jest równa:
- $10$
+ $20$
- $20 + 4\sqrt{21}$
- $4\sqrt{21}$
:::

::: q num 3 d3 tag=woj
Oblicz wartość wyrażenia $\frac{2025^2 - 4}{2023 \cdot 2027} \cdot 2025$. (Wskazówka: przekształć licznik i mianownik.)
:: ans 2025
:: wyj
$2025^2 - 4 = (2025 - 2)(2025 + 2) = 2023 \cdot 2027$, więc ułamek = 1; wynik 2025.
:::

::: q open 3 d3 tag=woj
Wykaż, że liczba $\sqrt{9 - 4\sqrt{5}} - \sqrt{5}$ jest całkowita.
:: model
$9 - 4\sqrt{5} = 4 - 4\sqrt{5} + 5 = (2 - \sqrt{5})^2$, więc $\sqrt{9 - 4\sqrt{5}} = |2 - \sqrt{5}| = \sqrt{5} - 2$ (bo $\sqrt{5} > 2$). Zatem liczba $= \sqrt{5} - 2 - \sqrt{5} = -2$ — jest całkowita.
:: klucz
- 1 pkt: zapis $9 - 4\sqrt{5}$ jako $(2 - \sqrt{5})^2$ (lub $(\sqrt{5} - 2)^2$)
- 1 pkt: $\sqrt{(2-\sqrt{5})^2} = \sqrt{5} - 2$ — uwzględnienie wartości bezwzględnej
- 1 pkt: wynik $-2$ i wniosek
:::
