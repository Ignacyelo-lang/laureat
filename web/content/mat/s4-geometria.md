---
id: mat-geometria
title: Geometria płaska
stage: szk
order: 33
summary: Kąty, proste równoległe; trójkąty — nierówność trójkąta, suma kątów, przystawanie, twierdzenie Pitagorasa; czworokąty i ich pola; wielokąty; okrąg i koło; symetria osiowa i środkowa; układ współrzędnych.
---

# Kąty i trójkąty {mat-trojkaty}

## Kąty

- **Przyległe** — sumują się do 180°; **wierzchołkowe** — równe.
- Proste równoległe przecięte trzecią: kąty **odpowiadające** równe, **naprzemianległe** równe.
- **Suma kątów** trójkąta 180°, czworokąta 360°, $n$-kąta $(n - 2) \cdot 180°$. Kąt $n$-kąta foremnego: $\frac{(n-2) \cdot 180°}{n}$.
- **Kąt zewnętrzny** trójkąta = suma dwóch kątów wewnętrznych do niego nieprzyległych.
- Liczba przekątnych $n$-kąta: $\frac{n(n - 3)}{2}$.

## Trójkąty

- **Nierówność trójkąta:** każdy bok krótszy od sumy dwóch pozostałych ($a < b + c$). Odcinki 3, 4, 8 nie tworzą trójkąta.
- Naprzeciw dłuższego boku leży większy kąt.
- **Równoramienny** — kąty przy podstawie równe; wysokość na podstawę jest też środkową i dwusieczną.
- **Równoboczny** o boku $a$: $h = \frac{a\sqrt{3}}{2}$, $P = \frac{a^2\sqrt{3}}{4}$.
- **Cechy przystawania:** bbb, bkb, kbk.
- **Pole:** $P = \frac{1}{2}ah$.

## Twierdzenie Pitagorasa

W trójkącie prostokątnym $a^2 + b^2 = c^2$ ($c$ — przeciwprostokątna). **Twierdzenie odwrotne:** jeśli $a^2 + b^2 = c^2$, trójkąt jest prostokątny. Trójki pitagorejskie: 3-4-5, 5-12-13, 8-15-17, 7-24-25 (i wielokrotności).

- Przekątna kwadratu: $a\sqrt{2}$; prostokąta: $\sqrt{a^2 + b^2}$.
- W trójkącie prostokątnym: $P = \frac{ab}{2}$, wysokość na przeciwprostokątną $h = \frac{ab}{c}$; środek przeciwprostokątnej jest środkiem okręgu opisanego ($R = \frac{c}{2}$).

::: ex Przykład
Trójkąt równoramienny ma podstawę 10 i ramię 13. Oblicz pole.
:: rozw
$h = \sqrt{13^2 - 5^2} = 12$; $P = \frac{10 \cdot 12}{2} = 60$.
:::

::: fiszki
Suma kątów n-kąta :: $(n - 2) \cdot 180°$
Kąt wewnętrzny sześciokąta foremnego :: 120°
Liczba przekątnych n-kąta :: $\frac{n(n-3)}{2}$
Kąt zewnętrzny trójkąta :: Suma dwóch kątów wewnętrznych do niego nieprzyległych.
Nierówność trójkąta :: Każdy bok jest krótszy od sumy dwóch pozostałych.
Cechy przystawania trójkątów :: bbb, bkb, kbk
Wysokość trójkąta równobocznego :: $\frac{a\sqrt{3}}{2}$
Pole trójkąta równobocznego :: $\frac{a^2\sqrt{3}}{4}$
Trójki pitagorejskie :: 3-4-5, 5-12-13, 8-15-17, 7-24-25
Wysokość na przeciwprostokątną :: $h = \frac{ab}{c}$
Promień okręgu opisanego na trójkącie prostokątnym :: Połowa przeciwprostokątnej.
Kąty odpowiadające i naprzemianległe przy równoległych :: Są równe.
:::

# Czworokąty i wielokąty {mat-czworokaty}

| Figura | Własności | Pole |
|---|---|---|
| kwadrat | boki równe, kąty proste, przekątne równe, prostopadłe, dzielą się na połowy | $a^2 = \frac{d^2}{2}$ |
| prostokąt | kąty proste, przekątne równe, dzielą się na połowy | $ab$ |
| równoległobok | boki przeciwległe równe i równoległe, kąty przy jednym boku sumują się do 180°, przekątne dzielą się na połowy | $ah$ |
| romb | wszystkie boki równe, przekątne prostopadłe, dzielą się na połowy, są dwusiecznymi kątów | $ah = \frac{ef}{2}$ |
| trapez | co najmniej jedna para boków równoległych; kąty przy ramieniu sumują się do 180° | $\frac{(a + b)h}{2}$ |
| deltoid | dwie pary sąsiednich boków równych, przekątne prostopadłe | $\frac{ef}{2}$ |

- **Trapez równoramienny:** kąty przy podstawie równe, przekątne równe; rzut ramienia na dłuższą podstawę $= \frac{a - b}{2}$.
- **Sześciokąt foremny** = 6 trójkątów równobocznych: $P = \frac{3a^2\sqrt{3}}{2}$.
- Pola figur „nieregularnych”: dzielenie na części lub uzupełnianie do prostokąta.

::: ex Przykład — trapez
Trapez równoramienny ma podstawy 16 i 6, ramię 13. Oblicz pole.
:: rozw
Rzut ramienia $\frac{16 - 6}{2} = 5$, $h = \sqrt{169 - 25} = 12$, $P = \frac{(16 + 6) \cdot 12}{2} = 132$.
:::

::: fiszki
Pole rombu z przekątnych :: $\frac{ef}{2}$
Pole trapezu :: $\frac{(a+b)h}{2}$
Pole kwadratu z przekątnej :: $\frac{d^2}{2}$
Które czworokąty mają przekątne prostopadłe? :: Kwadrat, romb, deltoid.
Które czworokąty mają przekątne równe? :: Kwadrat, prostokąt, trapez równoramienny.
Rzut ramienia trapezu równoramiennego na dłuższą podstawę :: $\frac{a - b}{2}$
Pole sześciokąta foremnego :: $\frac{3a^2\sqrt{3}}{2}$
Kąty przy jednym ramieniu trapezu :: Sumują się do 180°.
:::

# Okrąg i koło {mat-kolo}

- **Długość okręgu:** $L = 2\pi r$; **pole koła:** $P = \pi r^2$.
- **Łuk** o kącie środkowym $\alpha$: $l = \frac{\alpha}{360°} \cdot 2\pi r$; **wycinek koła:** $P = \frac{\alpha}{360°}\pi r^2$.
- **Pierścień:** $P = \pi(R^2 - r^2)$.
- Okrąg wpisany w kwadrat: $r = \frac{a}{2}$; opisany: $R = \frac{a\sqrt{2}}{2}$. W trójkąt równoboczny: $r = \frac{h}{3}$, $R = \frac{2h}{3}$.
- Styczna do okręgu jest prostopadła do promienia w punkcie styczności.
- Kąt wpisany oparty na półokręgu jest prosty.
- Gdy promień zwiększymy $k$ razy, obwód wzrośnie $k$ razy, a pole $k^2$ razy.

::: ex Przykład
Koło wpisano w kwadrat o boku 10. Oblicz pole części kwadratu poza kołem.
:: rozw
$100 - 25\pi \approx 21{,}5$.
:::

::: fiszki
Długość okręgu :: $2\pi r$
Pole koła :: $\pi r^2$
Pole wycinka koła o kącie α :: $\frac{\alpha}{360°}\pi r^2$
Długość łuku o kącie α :: $\frac{\alpha}{360°} \cdot 2\pi r$
Promień okręgu wpisanego w trójkąt równoboczny :: $\frac{1}{3}h = \frac{a\sqrt{3}}{6}$
Promień okręgu opisanego na trójkącie równobocznym :: $\frac{2}{3}h = \frac{a\sqrt{3}}{3}$
Promień zwiększono 3 razy — pole koła? :: Wzrośnie 9 razy.
Styczna a promień :: Styczna jest prostopadła do promienia w punkcie styczności.
:::

# Symetrie i układ współrzędnych {mat-symetrie}

- **Symetria osiowa** względem prostej $l$: punkt i jego obraz leżą na prostej prostopadłej do $l$, w równej odległości. **Oś symetrii figury:** kwadrat — 4, prostokąt — 2, romb — 2, trójkąt równoboczny — 3, $n$-kąt foremny — $n$, okrąg — nieskończenie wiele.
- **Symetria środkowa** względem punktu $S$: $S$ jest środkiem odcinka łączącego punkt z obrazem. **Środek symetrii** mają: równoległobok (więc prostokąt, romb, kwadrat), okrąg, $n$-kąt foremny o parzystym $n$; trójkąt — nie.
- W układzie współrzędnych dla $A = (x, y)$:

| Symetria względem | Obraz |
|---|---|
| osi $OX$ | $(x, -y)$ |
| osi $OY$ | $(-x, y)$ |
| początku układu | $(-x, -y)$ |
| punktu $S = (a, b)$ | $(2a - x, 2b - y)$ |
| prostej $y = x$ | $(y, x)$ |

- Ćwiartki: I $(+, +)$, II $(-, +)$, III $(-, -)$, IV $(+, -)$.

::: fiszki
Obraz punktu (x, y) w symetrii względem osi OX :: $(x, -y)$
Obraz punktu (x, y) w symetrii względem osi OY :: $(-x, y)$
Obraz punktu (x, y) w symetrii względem początku układu :: $(-x, -y)$
Obraz (x, y) w symetrii względem punktu S = (a, b) :: $(2a - x,\ 2b - y)$
Ile osi symetrii ma kwadrat? :: 4
Ile osi symetrii ma prostokąt niebędący kwadratem? :: 2
Czy trójkąt równoboczny ma środek symetrii? :: Nie (ma 3 osie symetrii).
Które czworokąty mają środek symetrii? :: Równoległoboki (w tym prostokąt, romb, kwadrat).
Znaki współrzędnych w II ćwiartce :: $(-, +)$
:::

# Zadania

::: q single 1 d1
Z których odcinków można zbudować trójkąt?
- 2, 3, 5
+ 4, 5, 8
- 1, 2, 4
- 3, 3, 7
:::

::: q num 2 d2
Ile przekątnych ma dwunastokąt?
:: ans 54
:::

::: q num 2 d2
Jaka jest miara kąta wewnętrznego ośmiokąta foremnego (w stopniach)?
:: ans 135 °
:::

::: q num 2 d2
Romb ma przekątne 12 i 16. Oblicz obwód rombu.
:: ans 40
:: wyj
Bok $= \sqrt{6^2 + 8^2} = 10$.
:::

::: q num 2 d2
Oblicz wysokość opuszczoną na przeciwprostokątną w trójkącie prostokątnym o przyprostokątnych 9 i 12.
:: ans 7,2
:::

::: q num 2 d2
Pole koła wynosi $36\pi$. Oblicz długość okręgu, podając współczynnik przy $\pi$.
:: ans 12
:::

::: q num 2 d2
Punkt $A = (3, -5)$ odbito symetrycznie względem punktu $S = (1, 2)$. Podaj sumę współrzędnych obrazu.
:: ans 8
:: wyj
$(2 - 3, 4 + 5) = (-1, 9)$.
:::

::: q num 3 d3
Trapez równoramienny ma podstawy 21 i 9, a przekątną 17. Oblicz pole trapezu.
:: ans 120
:: wyj
Spodek wysokości poprowadzonej z wierzchołka krótszej podstawy dzieli dłuższą na odcinki 6 i 15 (bo $\frac{21 - 9}{2} = 6$). Przekątna jest przeciwprostokątną trójkąta o przyprostokątnych 15 i $h$: $h = \sqrt{17^2 - 15^2} = 8$. $P = \frac{21 + 9}{2} \cdot 8 = 120$.
:::

::: q num 2 d2
Wycinek koła o promieniu 6 ma kąt środkowy 60°. Oblicz jego pole (podaj współczynnik przy $\pi$).
:: ans 6
:::

::: q tf 4 d2
Oceń prawdziwość.
+ Każdy romb ma środek symetrii.
- Każdy trapez ma oś symetrii.
+ Przekątne prostokąta są równej długości.
- Pole koła zwiększy się 2 razy, gdy promień zwiększymy 2 razy.
:::

::: q open 3 d3 tag=woj
W trójkącie $ABC$ kąt przy wierzchołku $C$ jest prosty, $|AC| = 6$, $|BC| = 8$. Oblicz długość środkowej $CM$ i promień okręgu wpisanego w ten trójkąt.
:: model
$|AB| = 10$; środkowa na przeciwprostokątną = połowa przeciwprostokątnej: $|CM| = 5$. Promień wpisanego: $r = \frac{2P}{a + b + c} = \frac{48}{24} = 2$ (lub $r = \frac{a + b - c}{2} = 2$).
:: klucz
- 1 pkt: przeciwprostokątna 10
- 1 pkt: $|CM| = 5$ z uzasadnieniem
- 1 pkt: $r = 2$
:::
