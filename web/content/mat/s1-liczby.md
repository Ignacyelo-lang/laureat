---
id: mat-liczby
title: Liczby i działania, obliczenia praktyczne
stage: szk
order: 30
summary: Liczby naturalne, całkowite i wymierne; podzielność, NWD i NWW, liczby pierwsze; ułamki zwykłe i dziesiętne, rozwinięcia okresowe; kolejność działań; obliczenia praktyczne — jednostki, skala, prędkość, czas, kalendarz.
---

# Podzielność, liczby pierwsze, NWD i NWW {mat-podzielnosc}

## Cechy podzielności

| przez | warunek |
|---|---|
| 2 | ostatnia cyfra parzysta |
| 3 | suma cyfr podzielna przez 3 |
| 4 | liczba z dwóch ostatnich cyfr podzielna przez 4 |
| 5 | ostatnia cyfra 0 lub 5 |
| 6 | podzielna przez 2 i przez 3 |
| 8 | liczba z trzech ostatnich cyfr podzielna przez 8 |
| 9 | suma cyfr podzielna przez 9 |
| 10, 100 | kończy się na 0, 00 |
| 11 | różnica sum cyfr na miejscach parzystych i nieparzystych podzielna przez 11 |
| 12, 15, 18 | przez 3 i 4 / 3 i 5 / 2 i 9 (dzielniki **względnie pierwsze**) |

**Liczba pierwsza** ma dokładnie dwa dzielniki (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, …). 1 nie jest ani pierwsza, ani złożona. 2 jest jedyną parzystą liczbą pierwszą.

**Rozkład na czynniki pierwsze:** $360 = 2^3 \cdot 3^2 \cdot 5$.

- **NWD** — iloczyn wspólnych czynników w **najmniejszych** potęgach; **NWW** — wszystkich czynników w **największych** potęgach.
- $\text{NWD}(a, b) \cdot \text{NWW}(a, b) = a \cdot b$.
- **Liczba dzielników** $n = p^a q^b r^c$ wynosi $(a+1)(b+1)(c+1)$: $360$ ma $4 \cdot 3 \cdot 2 = 24$ dzielniki.

::: ex Przykład — NWD i NWW
$84 = 2^2 \cdot 3 \cdot 7$, $90 = 2 \cdot 3^2 \cdot 5$.
:: rozw
$\text{NWD} = 2 \cdot 3 = 6$, $\text{NWW} = 2^2 \cdot 3^2 \cdot 5 \cdot 7 = 1260$. Sprawdzenie: $6 \cdot 1260 = 7560 = 84 \cdot 90$ ✓
:::

::: tip Zadania z resztami
Liczba dająca resztę $r$ przy dzieleniu przez $n$: $a = kn + r$. Liczba, która przy dzieleniu przez 4, 5 i 6 daje resztę 1, to $\text{NWW}(4,5,6) \cdot k + 1 = 60k + 1$. **Ostatnia cyfra potęgi** powtarza się cyklicznie: $3^1 = 3$, $3^2 = 9$, $3^3 = 27$, $3^4 = 81$, $3^5 = 243$ → cykl 3, 9, 7, 1 (długość 4).
:::

::: fiszki
Cecha podzielności przez 4 :: Liczba utworzona z dwóch ostatnich cyfr dzieli się przez 4.
Cecha podzielności przez 9 :: Suma cyfr dzieli się przez 9.
Cecha podzielności przez 11 :: Różnica sum cyfr na pozycjach parzystych i nieparzystych dzieli się przez 11.
Cecha podzielności przez 12 :: Liczba dzieli się przez 3 i przez 4.
Czy 1 jest liczbą pierwszą? :: Nie — ma tylko jeden dzielnik.
Związek NWD i NWW :: $\text{NWD}(a,b) \cdot \text{NWW}(a,b) = a \cdot b$
Liczba dzielników $p^a q^b$ :: $(a+1)(b+1)$
Ile dzielników ma 72? :: 12 ($72 = 2^3 \cdot 3^2$, $4 \cdot 3$)
Cykl ostatnich cyfr potęg 2 :: 2, 4, 8, 6
Ostatnia cyfra $7^{100}$ :: 1 (cykl 7, 9, 3, 1; 100 dzieli się przez 4)
Liczby pierwsze mniejsze od 30 :: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29
:::

# Ułamki, liczby wymierne, kolejność działań {mat-ulamki}

- **Liczby wymierne** — dają się zapisać jako $\frac{p}{q}$ ($p, q$ całkowite, $q \neq 0$). Mają rozwinięcie dziesiętne **skończone** albo **nieskończone okresowe**.
- Ułamek nieskracalny ma rozwinięcie skończone ⇔ mianownik ma tylko dzielniki pierwsze 2 i 5.
- **Zamiana okresowego na zwykły:** $0{,}(3) = \frac{1}{3}$, $0{,}(27) = \frac{27}{99} = \frac{3}{11}$, $0{,}1(6) = \frac{16 - 1}{90} = \frac{1}{6}$.
- **Kolejność:** nawiasy → potęgi i pierwiastki → mnożenie i dzielenie (od lewej) → dodawanie i odejmowanie.
- **Odwrotność** $a$: $\frac{1}{a}$; **liczba przeciwna**: $-a$; **wartość bezwzględna** $|a|$ — odległość od zera na osi.
- **Oś liczbowa:** odległość punktów $a$ i $b$ to $|a - b|$; środek odcinka — $\frac{a + b}{2}$.

::: ex Przykład — ułamek okresowy
Zamień $2{,}1(45)$ na ułamek zwykły.
:: rozw
$x = 2{,}14545\ldots$; $1000x = 2145{,}45\ldots$, $10x = 21{,}45\ldots$; $990x = 2124$ → $x = \frac{2124}{990} = \frac{118}{55}$.
:::

::: warn Typowe błędy
$-2^2 = -4$, ale $(-2)^2 = 4$. Dzielenie przez ułamek = mnożenie przez odwrotność. $a : b \cdot c$ liczymy od lewej: $12 : 3 \cdot 2 = 8$, nie $2$.
:::

::: fiszki
Kiedy ułamek nieskracalny ma skończone rozwinięcie dziesiętne? :: Gdy mianownik ma tylko czynniki pierwsze 2 i 5.
$0{,}(6)$ jako ułamek :: $\frac{2}{3}$
$0{,}(12)$ jako ułamek :: $\frac{12}{99} = \frac{4}{33}$
$0{,}1(6)$ jako ułamek :: $\frac{1}{6}$
Kolejność działań :: Nawiasy, potęgi i pierwiastki, mnożenie i dzielenie, dodawanie i odejmowanie.
Ile wynosi $12 : 3 \cdot 2$? :: 8 (działania tej samej rangi od lewej)
Odległość punktów a i b na osi :: $|a - b|$
Środek odcinka o końcach a i b na osi :: $\frac{a+b}{2}$
Jaka cyfra stoi na 50. miejscu po przecinku w $\frac{1}{7} = 0{,}(142857)$? :: 4 ($50 = 6 \cdot 8 + 2$ → druga cyfra okresu)
:::

# Obliczenia praktyczne {mat-praktyczne}

| Jednostki | Przeliczniki |
|---|---|
| długość | 1 km = 1000 m, 1 m = 100 cm, 1 cm = 10 mm |
| pole | 1 m² = 10 000 cm², 1 ha = 10 000 m², 1 a = 100 m², 1 km² = 100 ha |
| objętość | 1 m³ = 1000 dm³, 1 dm³ = 1 l = 1000 cm³, 1 ml = 1 cm³ |
| masa | 1 t = 1000 kg, 1 kg = 1000 g, 1 dag = 10 g |
| czas | 1 h = 60 min = 3600 s; 1 doba = 24 h |
| prędkość | 1 m/s = 3,6 km/h |

- **Skala** $1 : k$ — 1 cm na mapie to $k$ cm w terenie; pola zmieniają się w skali $1 : k^2$.
- **Droga, prędkość, czas:** $s = v \cdot t$. **Prędkość średnia** na całej trasie: $v_{śr} = \frac{s_{całk}}{t_{całk}}$ (nie średnia prędkości!). Ruch naprzeciw: prędkości się dodają; w pogoni — odejmują.
- **Kalendarz:** rok przestępny — podzielny przez 4, ale lata stulecia tylko gdy podzielne przez 400 (2000 tak, 1900 nie). 365 dni = 52 tygodnie + 1 dzień.
- **Zegar:** wskazówka minutowa — 6° na minutę, godzinowa — 0,5° na minutę.

::: ex Przykład — prędkość średnia
Tam 60 km/h, z powrotem 40 km/h. Prędkość średnia?
:: rozw
Dla drogi $s$ w jedną stronę: $t = \frac{s}{60} + \frac{s}{40} = \frac{5s}{120} = \frac{s}{24}$; $v_{śr} = \frac{2s}{s/24} = 48$ km/h (nie 50).
:::

::: ex Przykład — kąt między wskazówkami o 3:40
:: rozw
Minutowa: $40 \cdot 6° = 240°$. Godzinowa: $3 \cdot 30° + 40 \cdot 0{,}5° = 110°$. Kąt: $240° - 110° = 130°$.
:::

::: fiszki
1 ha to ile m²? :: 10 000 m²
1 a (ar) to ile m²? :: 100 m²
1 m³ to ile litrów? :: 1000 l
Zamiana m/s na km/h :: Mnożymy przez 3,6.
Skala 1 : 1000 — jak zmienia się pole? :: W skali $1 : 1000^2 = 1 : 1\,000\,000$.
Prędkość średnia :: Cała droga podzielona przez cały czas.
Kiedy rok jest przestępny? :: Podzielny przez 4, a lata kończące stulecie — tylko gdy podzielne przez 400.
O ile stopni przesuwa się wskazówka godzinowa w minutę? :: 0,5°
Ruch naprzeciw siebie — prędkość zbliżania :: Suma prędkości.
:::

# Zadania

::: q num 1 d1
Oblicz $\text{NWW}(12, 18, 30)$.
:: ans 180
:::

::: q num 2 d2
Ile dzielników naturalnych ma liczba 540?
:: ans 24
:: wyj
$540 = 2^2 \cdot 3^3 \cdot 5$ → $3 \cdot 4 \cdot 2 = 24$.
:::

::: q num 2 d2
Jaka jest ostatnia cyfra liczby $3^{2027}$?
:: ans 7
:: wyj
Cykl 3, 9, 7, 1; $2027 = 4 \cdot 506 + 3$ → trzecia pozycja: 7.
:::

::: q single 1 d2
Który ułamek ma rozwinięcie dziesiętne skończone?
- $\frac{5}{12}$
+ $\frac{21}{75}$
- $\frac{7}{30}$
- $\frac{2}{9}$
:: wyj
$\frac{21}{75} = \frac{7}{25}$ — mianownik $5^2$.
:::

::: q num 2 d2
Oblicz: $\left(1\frac{1}{2} - \frac{3}{4}\right) : \frac{3}{8} + 0{,}(3) \cdot 3$.
:: ans 3
:::

::: q num 2 d2
Samochód jechał 2 h z prędkością 90 km/h, a potem 1 h z prędkością 60 km/h. Oblicz prędkość średnią (km/h).
:: ans 80 km/h
:::

::: q num 2 d2
Najmniejsza liczba naturalna większa od 1, która przy dzieleniu przez 3, 4, 5 i 6 daje resztę 1, to:
:: ans 61
:::

::: q num 2 d3
Działka na mapie w skali $1 : 2000$ ma pole $12\ \text{cm}^2$. Ile arów ma w rzeczywistości?
:: ans 48 a
:: wyj
$12 \cdot 2000^2\ \text{cm}^2 = 48\,000\,000\ \text{cm}^2 = 4800\ \text{m}^2 = 48$ a.
:::

::: q num 2 d2
Jaki kąt (mniejszy) tworzą wskazówki zegara o godzinie 7:20?
:: ans 100 °
:: wyj
Minutowa $120°$, godzinowa $210° + 10° = 220°$; różnica $100°$.
:::

::: q open 3 d3 tag=woj
Wykaż, że suma pięciu kolejnych liczb naturalnych jest podzielna przez 5.
:: model
$n + (n+1) + (n+2) + (n+3) + (n+4) = 5n + 10 = 5(n + 2)$ — iloczyn 5 i liczby całkowitej, więc podzielny przez 5.
:: klucz
- 1 pkt: zapis algebraiczny kolejnych liczb
- 1 pkt: przekształcenie do $5(n+2)$
- 1 pkt: wniosek
:::

::: q tf 4 d2
Oceń prawdziwość.
+ Liczba 2 jest jedyną parzystą liczbą pierwszą.
- Rok 1900 był przestępny.
+ $0{,}(9) = 1$
- Iloczyn dwóch liczb niewymiernych jest zawsze niewymierny.
:::
