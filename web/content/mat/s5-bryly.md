---
id: mat-bryly
title: Graniastosłupy i ostrosłupy
stage: szk
order: 34
summary: Graniastosłupy (prostopadłościan, sześcian, graniastosłupy prawidłowe) i ostrosłupy — siatki, liczba krawędzi, ścian i wierzchołków, przekątne, pole powierzchni i objętość; dla dociekliwych — walec, stożek i kula.
---

# Graniastosłupy {mat-graniastoslupy}

Graniastosłup $n$-kątny: $2n$ wierzchołków, $3n$ krawędzi, $n + 2$ ściany. **Prosty** — krawędzie boczne prostopadłe do podstaw (ściany boczne to prostokąty). **Prawidłowy** — prosty, podstawa jest wielokątem foremnym.

$$P_c = 2P_p + P_b, \qquad V = P_p \cdot H$$

| Bryła | Pole | Objętość | Przekątna |
|---|---|---|---|
| sześcian $a$ | $6a^2$ | $a^3$ | $a\sqrt{3}$ (ściany: $a\sqrt{2}$) |
| prostopadłościan $a, b, c$ | $2(ab + bc + ac)$ | $abc$ | $\sqrt{a^2 + b^2 + c^2}$ |
| graniastosłup prawidłowy trójkątny | $2 \cdot \frac{a^2\sqrt{3}}{4} + 3aH$ | $\frac{a^2\sqrt{3}}{4}H$ | — |
| graniastosłup prawidłowy sześciokątny | $2 \cdot \frac{3a^2\sqrt{3}}{2} + 6aH$ | $\frac{3a^2\sqrt{3}}{2}H$ | — |

- Przekątna graniastosłupa łączy wierzchołki nieleżące na jednej ścianie; liczy się ją z Pitagorasa (przekątna podstawy, krawędź boczna).
- **Skala w bryłach:** krawędzie $k$ razy → pole $k^2$ razy, objętość $k^3$ razy.
- Jednostki: 1 l = 1 dm³; 1 m³ = 1000 l.

::: ex Przykład
Prostopadłościan ma wymiary 3 × 4 × 12. Oblicz przekątną, pole i objętość.
:: rozw
$d = \sqrt{9 + 16 + 144} = 13$; $P = 2(12 + 48 + 36) = 192$; $V = 144$.
:::

::: fiszki
Liczba krawędzi graniastosłupa n-kątnego :: $3n$
Liczba wierzchołków graniastosłupa n-kątnego :: $2n$
Liczba ścian graniastosłupa n-kątnego :: $n + 2$
Graniastosłup prawidłowy :: Prosty, o podstawie będącej wielokątem foremnym.
Przekątna sześcianu :: $a\sqrt{3}$
Przekątna prostopadłościanu :: $\sqrt{a^2 + b^2 + c^2}$
Objętość graniastosłupa :: $P_p \cdot H$
Krawędzie zwiększono 2 razy — objętość? :: Wzrośnie 8 razy.
1 dm³ to ile litrów? :: 1 l
:::

# Ostrosłupy {mat-ostroslupy}

Ostrosłup $n$-kątny: $n + 1$ wierzchołków, $2n$ krawędzi, $n + 1$ ścian. **Prawidłowy** — podstawa foremna, spodek wysokości w środku podstawy, ściany boczne to przystające trójkąty równoramienne.

$$P_c = P_p + P_b, \qquad V = \frac{1}{3}P_p \cdot H$$

- **Wysokość ściany bocznej** $h$ (apotema), **wysokość ostrosłupa** $H$, **krawędź boczna** $b$ — powiązane trójkątami prostokątnymi:
 - $H$, promień okręgu wpisanego w podstawę $r$, apotema $h$: $H^2 + r^2 = h^2$;
 - $H$, promień okręgu opisanego $R$, krawędź $b$: $H^2 + R^2 = b^2$;
 - $h$, połowa krawędzi podstawy, krawędź $b$: $h^2 + \left(\frac{a}{2}\right)^2 = b^2$.
- W ostrosłupie prawidłowym czworokątnym: $r = \frac{a}{2}$, $R = \frac{a\sqrt{2}}{2}$.
- **Czworościan foremny** (wszystkie krawędzie $a$): $P_c = a^2\sqrt{3}$, $H = \frac{a\sqrt{6}}{3}$, $V = \frac{a^3\sqrt{2}}{12}$.

::: ex Przykład
Ostrosłup prawidłowy czworokątny: krawędź podstawy 6, wysokość 4. Oblicz pole powierzchni i objętość.
:: rozw
$h = \sqrt{4^2 + 3^2} = 5$; $P_c = 36 + 4 \cdot \frac{6 \cdot 5}{2} = 96$; $V = \frac{1}{3} \cdot 36 \cdot 4 = 48$.
:::

::: fiszki
Objętość ostrosłupa :: $\frac{1}{3}P_p \cdot H$
Liczba krawędzi ostrosłupa n-kątnego :: $2n$
Liczba ścian ostrosłupa n-kątnego :: $n + 1$
Ostrosłup prawidłowy :: Podstawa foremna, spodek wysokości w środku podstawy.
Związek H, r i apotemy :: $H^2 + r^2 = h^2$
Związek H, R i krawędzi bocznej :: $H^2 + R^2 = b^2$
Czworościan foremny — pole całkowite :: $a^2\sqrt{3}$
Ostrosłup i graniastosłup o tej samej podstawie i wysokości — stosunek objętości :: $1 : 3$
:::

# Walec, stożek, kula (dla dociekliwych) {mat-obrotowe}

Na konkursach (także na etapach z podstawą kl. VII–VIII) pojawiają się bryły obrotowe — warto znać wzory:

| Bryła | Pole powierzchni | Objętość |
|---|---|---|
| walec | $2\pi r^2 + 2\pi r H$ | $\pi r^2 H$ |
| stożek (tworząca $l$) | $\pi r^2 + \pi r l$ | $\frac{1}{3}\pi r^2 H$ |
| kula | $4\pi r^2$ | $\frac{4}{3}\pi r^3$ |

Stożek: $H^2 + r^2 = l^2$. Przekrój osiowy walca — prostokąt $2r \times H$; stożka — trójkąt równoramienny.

::: fiszki
Objętość walca :: $\pi r^2 H$
Objętość stożka :: $\frac{1}{3}\pi r^2 H$
Pole boczne stożka :: $\pi r l$
Objętość kuli :: $\frac{4}{3}\pi r^3$
Pole powierzchni kuli :: $4\pi r^2$
:::

# Zadania

::: q num 1 d1
Ile krawędzi ma graniastosłup dziesięciokątny?
:: ans 30
:::

::: q num 2 d2
Przekątna sześcianu ma długość $6\sqrt{3}$. Oblicz objętość sześcianu.
:: ans 216
:::

::: q num 2 d2
Akwarium ma wymiary 50 cm × 30 cm × 40 cm. Ile litrów wody mieści?
:: ans 60 l
:::

::: q num 3 d2
Ostrosłup prawidłowy czworokątny ma krawędź podstawy 10 i krawędź boczną 13. Oblicz pole powierzchni bocznej.
:: ans 240
:: wyj
Apotema $h = \sqrt{13^2 - 5^2} = 12$; $P_b = 4 \cdot \frac{10 \cdot 12}{2} = 240$.
:::

::: q num 3 d3
Ostrosłup prawidłowy czworokątny ma krawędź podstawy 8 i pole powierzchni bocznej 80. Oblicz objętość ostrosłupa.
:: ans 64
:: wyj
$4 \cdot \frac{8h}{2} = 80$ → $h = 5$; $H = \sqrt{25 - 16} = 3$; $V = \frac{1}{3} \cdot 64 \cdot 3 = 64$.
:::

::: q single 1 d2
Krawędź sześcianu zwiększono 3 razy. Pole powierzchni całkowitej wzrosło:
- 3 razy
- 6 razy
+ 9 razy
- 27 razy
:::

::: q num 2 d2
Graniastosłup prawidłowy trójkątny ma krawędź podstawy 4 i wysokość $5\sqrt{3}$. Oblicz objętość.
:: ans 60
:: wyj
$P_p = \frac{16\sqrt{3}}{4} = 4\sqrt{3}$; $V = 4\sqrt{3} \cdot 5\sqrt{3} = 60$.
:::

::: q open 3 d3 tag=woj
Z sześcianu o krawędzi 6 wycięto ostrosłup, którego podstawą jest jedna ściana sześcianu, a wierzchołkiem — środek przeciwległej ściany. Oblicz objętość pozostałej bryły i stosunek objętości ostrosłupa do objętości sześcianu.
:: model
$V_{sz} = 216$; ostrosłup: podstawa 36, wysokość 6 → $V = 72$. Pozostało $216 - 72 = 144$; stosunek $72 : 216 = 1 : 3$.
:: klucz
- 1 pkt: objętość ostrosłupa 72
- 1 pkt: pozostała bryła 144
- 1 pkt: stosunek 1 : 3
:::

::: q num 2 d3
Stożek ma promień podstawy 6 i tworzącą 10. Oblicz objętość (podaj współczynnik przy $\pi$).
:: ans 96
:: wyj
$H = 8$; $V = \frac{1}{3}\pi \cdot 36 \cdot 8 = 96\pi$.
:::

::: q match 3 d2
Dopasuj bryłę do liczby wierzchołków.
ostrosłup pięciokątny => 6
graniastosłup pięciokątny => 10
czworościan => 4
=> 8
:::
