---
id: mat-rej
title: Układ współrzędnych i trójkąty specjalne
stage: rej
order: 20
beyond: tak
summary: Pola wielokątów w prostokątnym układzie współrzędnych, długość odcinka i środek odcinka, trójkąty o kątach 30°–60°–90° i 45°–45°–90°.
---

# Pola wielokątów w układzie współrzędnych {mat-pola-xy}

## Odcinki w układzie współrzędnych

- **Długość odcinka** $AB$, gdzie $A = (x_1, y_1)$, $B = (x_2, y_2)$ — z twierdzenia Pitagorasa:
$$|AB| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$
- **Środek odcinka:** $S = \left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.
- Odcinek **poziomy** (te same $y$) ma długość $|x_2 - x_1|$, **pionowy** — $|y_2 - y_1|$.

## Metody obliczania pól

**1. Gdy bok leży na prostej poziomej lub pionowej** — użyj wzoru $P = \frac{1}{2} a h$; wysokość to różnica współrzędnych.

**2. Metoda prostokąta opisanego (zawsze działa):** opisz na wielokącie prostokąt o bokach równoległych do osi; od pola prostokąta odejmij pola trójkątów prostokątnych (i prostokątów) „wokół” wielokąta.

**3. Podział** wielokąta na trójkąty/trapezy o wygodnych bokach.

**4. Wzór „sznurowadłowy” (dla dociekliwych):** dla wierzchołków podanych kolejno
$$P = \tfrac{1}{2}\left|x_1y_2 - x_2y_1 + x_2y_3 - x_3y_2 + \ldots + x_ny_1 - x_1y_n\right|$$

::: ex Przykład 1 — metoda prostokąta
Oblicz pole trójkąta $A = (1, 1)$, $B = (6, 2)$, $C = (3, 5)$.
:: rozw
Prostokąt opisany: $x$ od 1 do 6, $y$ od 1 do 5 → pole $5 \cdot 4 = 20$.
Trójkąty do odjęcia: między $A$ i $B$: $\frac{1}{2} \cdot 5 \cdot 1 = 2{,}5$; między $B$ i $C$: $\frac{1}{2} \cdot 3 \cdot 3 = 4{,}5$; między $C$ i $A$: $\frac{1}{2} \cdot 2 \cdot 4 = 4$.
$P = 20 - 2{,}5 - 4{,}5 - 4 = 9$.
Sprawdzenie wzorem: $\frac{1}{2}|1\cdot2 - 6\cdot1 + 6\cdot5 - 3\cdot2 + 3\cdot1 - 1\cdot5| = \frac{1}{2}|2 - 6 + 30 - 6 + 3 - 5| = 9$ ✓
:::

::: ex Przykład 2 — okrąg i kwadrat (typ konkursowy)
Odcinek o końcach $P = (-3, 7)$ i $Q = (5, 3)$ jest średnicą okręgu. Oblicz pole kwadratu opisanego na tym okręgu.
:: rozw
$|PQ| = \sqrt{8^2 + 4^2} = \sqrt{80}$. Bok kwadratu opisanego jest równy średnicy, więc $P = (\sqrt{80})^2 = 80$.
:::

::: widget shoelace
:::

::: fiszki
Długość odcinka AB w układzie współrzędnych :: $\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}$
Środek odcinka AB :: $\left(\frac{x_1+x_2}{2}, \frac{y_1+y_2}{2}\right)$
Metoda prostokąta opisanego :: Pole prostokąta opisanego minus pola figur (trójkątów) wokół wielokąta.
Bok kwadratu opisanego na okręgu :: Równy średnicy okręgu.
Bok kwadratu wpisanego w okrąg o promieniu r :: $r\sqrt{2}$ (przekątna kwadratu = średnica).
Pole trójkąta, gdy jeden bok leży na osi OX :: $\frac{1}{2} \cdot |\text{bok}| \cdot |y|$ trzeciego wierzchołka.
:::

# Trójkąty 30°–60°–90° i 45°–45°–90° {mat-trojkaty-specjalne}

## Trójkąt 45°–45°–90° (połowa kwadratu)

Przyprostokątne równe $a$, przeciwprostokątna $a\sqrt{2}$.

$$a : a : a\sqrt{2}$$

## Trójkąt 30°–60°–90° (połowa trójkąta równobocznego)

Przyprostokątna naprzeciw kąta **30°** ma długość $a$, przeciwprostokątna — $2a$, przyprostokątna naprzeciw kąta **60°** — $a\sqrt{3}$.

$$a : a\sqrt{3} : 2a$$

::: tip Skąd to wiadomo?
Trójkąt równoboczny o boku $2a$ dzielimy wysokością na dwa trójkąty 30°–60°–90°. Krótsza przyprostokątna to połowa boku ($a$), przeciwprostokątna to bok ($2a$), a wysokość z Pitagorasa: $\sqrt{4a^2 - a^2} = a\sqrt{3}$.
:::

::: warn
Najkrótszy bok zawsze leży **naprzeciw najmniejszego kąta**. Gdy znasz dłuższą przyprostokątną $b$, krótsza to $\frac{b}{\sqrt{3}} = \frac{b\sqrt{3}}{3}$.
:::

::: widget special
:::

## Typowe zastosowania

- Wysokość trójkąta równobocznego: $h = \frac{a\sqrt{3}}{2}$, pole: $P = \frac{a^2\sqrt{3}}{4}$.
- Przekątna kwadratu: $d = a\sqrt{2}$.
- Sześciokąt foremny o boku $a$ to 6 trójkątów równobocznych: $P = \frac{6a^2\sqrt{3}}{4} = \frac{3a^2\sqrt{3}}{2}$.
- Trapez równoramienny o kącie 60° przy podstawie: ramię $c$, wysokość $\frac{c\sqrt{3}}{2}$, a „wystające” odcinki podstawy mają po $\frac{c}{2}$.
- Romb o kącie 60° składa się z dwóch trójkątów równobocznych.

::: ex Przykład 1 — trapez
W trapezie równoramiennym kąt ostry ma 60°, ramię ma 8 cm, a krótsza podstawa 5 cm. Oblicz pole.
:: rozw
Wysokość $h = \frac{8\sqrt{3}}{2} = 4\sqrt{3}$, odcinki przy dłuższej podstawie: $\frac{8}{2} = 4$, więc dłuższa podstawa $= 5 + 2 \cdot 4 = 13$. $P = \frac{(5 + 13) \cdot 4\sqrt{3}}{2} = 36\sqrt{3}\ \text{cm}^2$.
:::

::: ex Przykład 2 — koła wpisane (typ konkursowy)
Trójkąt równoboczny i sześciokąt foremny mają boki długości $a$. Ile razy pole koła wpisanego w sześciokąt jest większe od pola koła wpisanego w trójkąt?
:: rozw
Promień koła wpisanego w sześciokąt = wysokość trójkąta równobocznego o boku $a$: $r_6 = \frac{a\sqrt{3}}{2}$. Promień koła wpisanego w trójkąt równoboczny = $\frac{1}{3}h = \frac{a\sqrt{3}}{6}$. Stosunek promieni: $3$, więc stosunek pól: $9$.
:::

::: fiszki
Boki trójkąta 45°–45°–90° :: $a, a, a\sqrt{2}$
Boki trójkąta 30°–60°–90° :: $a$ (naprzeciw 30°), $a\sqrt{3}$ (naprzeciw 60°), $2a$
Wysokość trójkąta równobocznego o boku a :: $\frac{a\sqrt{3}}{2}$
Pole trójkąta równobocznego o boku a :: $\frac{a^2\sqrt{3}}{4}$
Przekątna kwadratu o boku a :: $a\sqrt{2}$
Promień okręgu wpisanego w trójkąt równoboczny :: $\frac{1}{3}h = \frac{a\sqrt{3}}{6}$
Promień okręgu opisanego na trójkącie równobocznym :: $\frac{2}{3}h = \frac{a\sqrt{3}}{3}$
Pole sześciokąta foremnego o boku a :: $\frac{3a^2\sqrt{3}}{2}$
Promień koła wpisanego w sześciokąt foremny o boku a :: $\frac{a\sqrt{3}}{2}$ (wysokość trójkąta równobocznego)
Dłuższa przyprostokątna b w trójkącie 30–60–90; krótsza = ? :: $\frac{b\sqrt{3}}{3}$
:::

# Zadania

::: q num 2 d1
Oblicz długość odcinka o końcach $A = (-2, 1)$ i $B = (4, 9)$.
:: ans 10
:::

::: q num 3 d2
Oblicz pole czworokąta o wierzchołkach $A = (0, 0)$, $B = (6, 0)$, $C = (8, 4)$, $D = (2, 5)$.
:: ans 28
:: wyj
Prostokąt opisany: $8 \times 5 = 40$. Odejmujemy trójkąty: przy boku $BC$ — $\frac{1}{2}\cdot 2 \cdot 4 = 4$; przy boku $CD$ — $\frac{1}{2}\cdot 6 \cdot 1 = 3$; przy boku $DA$ — $\frac{1}{2}\cdot 2 \cdot 5 = 5$ (bok $AB$ leży na osi). $P = 40 - 12 = 28$. Wzór sznurowadłowy: $\frac{1}{2}|0 + 24 + 32 + 0| = 28$ ✓
:::

::: q single 3 d2 tag=woj
Trójkąt równoboczny i sześciokąt foremny mają boki równej długości. Ile razy pole koła wpisanego w sześciokąt foremny jest większe od pola koła wpisanego w trójkąt?
- 3
- 4
+ 9
- 6
:::

::: q num 2 d2
Przeciwprostokątna trójkąta prostokątnego o kącie 30° ma 14 cm. Oblicz długość krótszej przyprostokątnej.
:: ans 7 cm
:::

::: q single 2 d2
Przekątna kwadratu ma długość 10. Pole kwadratu wynosi:
- 100
+ 50
- $50\sqrt{2}$
- 25
:: wyj
$a = \frac{10}{\sqrt{2}} = 5\sqrt{2}$, $P = 50$ (albo $P = \frac{d^2}{2}$).
:::

::: q open 4 d3
W trapezie równoramiennym kąty ostre mają po 60°. Suma długości ramion stanowi $\frac{2}{11}$ obwodu, a stosunek podstaw wynosi $4 : 5$. Wyznacz miary kątów trapezu i wykaż, że dane są spójne, obliczając podstawy i ramię przy obwodzie 22.
:: model
Kąty: 60°, 60°, 120°, 120°. Obwód 22 → ramiona razem 4, ramię $c = 2$. Przy kącie 60° różnica podstaw $= 2 \cdot \frac{c}{2} = c = 2$. Podstawy $4k$ i $5k$: $5k - 4k = 2$ → $k = 2$, podstawy 8 i 10. Sprawdzenie: $8 + 10 + 4 = 22$ ✓.
:: klucz
- 1 pkt: kąty 60° i 120°
- 1 pkt: długość ramienia
- 1 pkt: różnica podstaw równa ramieniu (z trójkąta 30–60–90)
- 1 pkt: podstawy 8 i 10 i sprawdzenie obwodu
:::

::: q num 2 d2
Środek odcinka $AB$ to $S = (3, -1)$, a $A = (-1, 4)$. Oblicz sumę współrzędnych punktu $B$.
:: ans 1
:: wyj
$B = (2 \cdot 3 - (-1),\ 2 \cdot (-1) - 4) = (7, -6)$, suma $= 1$.
:::

::: q num 3 d2
W trójkącie prostokątnym kąt ostry ma 30°, a dłuższa przyprostokątna ma długość $6\sqrt{3}$. Oblicz obwód trójkąta, podając go w postaci $a + b\sqrt{3}$ — wpisz sumę $a + b$.
:: ans 24
:: wyj
Krótsza przyprostokątna $6$, przeciwprostokątna $12$; obwód $18 + 6\sqrt{3}$ → $18 + 6 = 24$.
:::

::: q num 3 d3 tag=woj
Romb ma bok 8 i kąt ostry 60°. Oblicz iloczyn długości jego przekątnych podzielony przez $\sqrt{3}$.
:: ans 64
:: wyj
Krótsza przekątna dzieli romb na 2 trójkąty równoboczne → $e = 8$; dłuższa $f = 2 \cdot \frac{8\sqrt{3}}{2} = 8\sqrt{3}$. $ef = 64\sqrt{3}$ → $64$.
:::

::: q num 3 d2
Oblicz pole trójkąta o wierzchołkach $A = (-2, -1)$, $B = (4, 1)$, $C = (1, 5)$.
:: ans 15
:: wyj
Prostokąt opisany $6 \times 6 = 36$; trójkąty: $\frac{1}{2}\cdot6\cdot2 = 6$, $\frac{1}{2}\cdot3\cdot4 = 6$, $\frac{1}{2}\cdot3\cdot6 = 9$. $P = 36 - 21 = 15$.
:::

::: q single 2 d2
Trójkąt prostokątny równoramienny ma przeciwprostokątną długości 10. Jego pole wynosi:
- 50
+ 25
- $25\sqrt{2}$
- $50\sqrt{2}$
:::

::: q open 3 d3 tag=woj
Punkty $A = (0, 0)$, $B = (6, 0)$ i $C$ tworzą trójkąt równoboczny, przy czym $C$ leży nad osią $OX$. Wyznacz współrzędne punktu $C$ i pole trójkąta.
:: model
$C$ leży na symetralnej $AB$: $x = 3$; wysokość $h = \frac{6\sqrt{3}}{2} = 3\sqrt{3}$, więc $C = (3, 3\sqrt{3})$. Pole $= \frac{6^2\sqrt{3}}{4} = 9\sqrt{3}$.
:: klucz
- 1 pkt: $x_C = 3$
- 1 pkt: $y_C = 3\sqrt{3}$
- 1 pkt: pole $9\sqrt{3}$
:::
