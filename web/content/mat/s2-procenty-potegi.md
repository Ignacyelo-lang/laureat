---
id: mat-procenty-potegi
title: Procenty, potęgi i pierwiastki
stage: szk
order: 31
beyond: tak
summary: Obliczenia procentowe, punkty procentowe, kolejne podwyżki i obniżki, lokaty; potęgi o wykładnikach naturalnych i całkowitych, dzielenie potęg o tych samych wykładnikach, notacja wykładnicza; pierwiastki, przekształcanie wyrażeń z pierwiastkami, usuwanie niewymierności.
---

# Obliczenia procentowe {mat-procenty}

$p\%$ liczby $a$ to $\frac{p}{100} \cdot a$. Trzy typy zadań:

| Szukamy | Wzór | Przykład |
|---|---|---|
| procentu z liczby | $x = \frac{p}{100} a$ | 15% z 80 = 12 |
| liczby z jej procentu | $a = x : \frac{p}{100}$ | 12 to 15% liczby 80 |
| jakim procentem $x$ jest $a$ | $\frac{x}{a} \cdot 100\%$ | 12 to 15% z 80 |

- **Podwyżka o $p\%$** → mnożenie przez $\left(1 + \frac{p}{100}\right)$; **obniżka** → przez $\left(1 - \frac{p}{100}\right)$.
- Kolejne zmiany **mnożą się**: podwyżka o 20%, potem obniżka o 20% → $1{,}2 \cdot 0{,}8 = 0{,}96$ — cena **spadła o 4%**.
- **Cofanie zmiany:** jeśli cena po podwyżce o 25% wynosi 150 zł, to przed: $150 : 1{,}25 = 120$ zł (nie $150 - 25\%$!).
- **Punkty procentowe** — różnica dwóch wartości procentowych: wzrost z 20% do 25% to **5 punktów procentowych**, ale **25%** względnie.
- **Lokata** z kapitalizacją roczną $p\%$: po $n$ latach $K = K_0\left(1 + \frac{p}{100}\right)^n$; podatek od odsetek (19%) odejmuje się od odsetek.
- **VAT** 23%: cena brutto = netto · 1,23.
- **Promil** ‰ = $\frac{1}{1000}$.

::: ex Przykład — dwie zmiany
Cenę podniesiono o 10%, a potem obniżono o 10%. O ile procent zmieniła się cena?
:: rozw
$1{,}1 \cdot 0{,}9 = 0{,}99$ → spadła o 1%.
:::

::: ex Przykład — mieszanina procentowa
Ile wody trzeba dolać do 2 kg solanki 10%, aby otrzymać solankę 8%?
:: rozw
Soli: $0{,}2$ kg. $\frac{0{,}2}{2 + x} = 0{,}08$ → $2 + x = 2{,}5$ → $x = 0{,}5$ kg.
:::

::: fiszki
Podwyżka o p% — przez co mnożymy? :: $1 + \frac{p}{100}$
Podwyżka o 20%, potem obniżka o 20% :: Cena spada o 4% ($1{,}2 \cdot 0{,}8 = 0{,}96$).
Cena po podwyżce o 25% wynosi 150 zł. Cena przed? :: 120 zł ($150 : 1{,}25$)
Punkt procentowy :: Różnica między dwiema wartościami wyrażonymi w procentach.
Wzrost z 40% do 50% — ile punktów procentowych i ile procent? :: 10 p.p., czyli 25% (względnie).
Lokata z kapitalizacją roczną po n latach :: $K_0\left(1 + \frac{p}{100}\right)^n$
Jakim procentem liczby 40 jest 50? :: 125%
O ile procent 50 jest większe od 40? :: O 25%.
O ile procent 40 jest mniejsze od 50? :: O 20%.
Promil :: Jedna tysięczna (‰).
:::

# Potęgi {mat-potegi}

| Prawo | Wzór |
|---|---|
| mnożenie, ta sama podstawa | $a^m \cdot a^n = a^{m+n}$ |
| dzielenie, ta sama podstawa | $a^m : a^n = a^{m-n}$ |
| potęga potęgi | $(a^m)^n = a^{mn}$ |
| potęga iloczynu | $(ab)^n = a^n b^n$ |
| **potęga ilorazu (dzielenie potęg o tych samych wykładnikach)** | $a^n : b^n = \left(\frac{a}{b}\right)^n$ |
| wykładnik zero | $a^0 = 1$ ($a \neq 0$) |
| **wykładnik ujemny** | $a^{-n} = \frac{1}{a^n}$, $\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n$ |

- $(-1)^{n}$: $1$ dla parzystego, $-1$ dla nieparzystego $n$.
- **Notacja wykładnicza:** $a \cdot 10^k$, $1 \le a < 10$: $0{,}00034 = 3{,}4 \cdot 10^{-4}$; $52\,000 = 5{,}2 \cdot 10^4$.
- **Porównywanie potęg:** sprowadź do wspólnej podstawy lub wykładnika: $2^{300} = 8^{100}$, $3^{200} = 9^{100}$ → $3^{200} > 2^{300}$.

::: ex Przykład — dzielenie potęg o tych samych wykładnikach
Oblicz $\frac{12^7}{4^7} \cdot \frac{1}{3^6}$.
:: rozw
$\frac{12^7}{4^7} = 3^7$, a $3^7 : 3^6 = 3$.
:::

::: ex Przykład — wykładniki ujemne
Oblicz $\left(\frac{2}{3}\right)^{-2} + 2^{-3} \cdot 16$.
:: rozw
$\left(\frac{3}{2}\right)^2 + \frac{16}{8} = \frac{9}{4} + 2 = 4{,}25$.
:::

::: tip Wyłączanie potęgi przed nawias
$2^{20} + 2^{21} + 2^{22} = 2^{20}(1 + 2 + 4) = 7 \cdot 2^{20}$ — przydatne w dowodach podzielności.
:::

::: fiszki
$a^m \cdot a^n$ :: $a^{m+n}$
$(a^m)^n$ :: $a^{mn}$
$a^n : b^n$ :: $\left(\frac{a}{b}\right)^n$
$a^0$ :: 1 (dla $a \neq 0$)
$a^{-n}$ :: $\frac{1}{a^n}$
$\left(\frac{2}{5}\right)^{-1}$ :: $\frac{5}{2}$
$10^{-3}$ :: 0,001
$0{,}00052$ w notacji wykładniczej :: $5{,}2 \cdot 10^{-4}$
Porównaj $2^{30}$ i $3^{20}$ :: $2^{30} = 8^{10} < 9^{10} = 3^{20}$
$3^{10} + 3^{10} + 3^{10}$ :: $3^{11}$
$(-2)^5$ :: $-32$
:::

# Pierwiastki {mat-pierwiastki}

- $\sqrt{a} = b$ ⇔ $b^2 = a$, $b \ge 0$ (dla $a \ge 0$). $\sqrt[3]{a} = b$ ⇔ $b^3 = a$ (istnieje też dla $a < 0$: $\sqrt[3]{-8} = -2$).
- $\sqrt{a^2} = |a|$.
- $\sqrt{ab} = \sqrt{a}\sqrt{b}$, $\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$ ($a, b \ge 0$; $b \neq 0$). **Uwaga:** $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$.
- **Wyłączanie czynnika:** $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt{2}$; $\sqrt[3]{54} = 3\sqrt[3]{2}$.
- **Włączanie czynnika:** $3\sqrt{5} = \sqrt{45}$ — pomaga porównywać: $3\sqrt{5}$ vs $2\sqrt{11}$ → $\sqrt{45} > \sqrt{44}$.
- **Usuwanie niewymierności z mianownika:** $\frac{6}{\sqrt{3}} = \frac{6\sqrt{3}}{3} = 2\sqrt{3}$; z sumą — wzorem $(a-b)(a+b)$: $\frac{1}{\sqrt{5} - 2} = \frac{\sqrt{5} + 2}{5 - 4} = \sqrt{5} + 2$.
- **Liczby niewymierne:** $\sqrt{2}, \sqrt{3}, \pi, \sqrt[3]{2}$… — rozwinięcie nieskończone nieokresowe. Szacowanie: $\sqrt{50}$ jest między 7 a 8.

::: ex Przykład — wyrażenie z pierwiastkami
Oblicz $\sqrt{50} - 2\sqrt{18} + \sqrt{8}$.
:: rozw
$5\sqrt{2} - 6\sqrt{2} + 2\sqrt{2} = \sqrt{2}$.
:::

::: ex Przykład — iloraz
Oblicz $\frac{\sqrt{3} \cdot \sqrt{27}}{\sqrt[3]{-27}} + \sqrt{2\frac{1}{4}}$.
:: rozw
$\frac{\sqrt{81}}{-3} + \sqrt{\frac{9}{4}} = \frac{9}{-3} + \frac{3}{2} = -1{,}5$.
:::

::: fiszki
$\sqrt{a^2}$ :: $|a|$
$\sqrt{72}$ po wyłączeniu czynnika :: $6\sqrt{2}$
$\sqrt[3]{-64}$ :: $-4$
Czy $\sqrt{9 + 16} = 3 + 4$? :: Nie: $\sqrt{25} = 5$.
Usuń niewymierność: $\frac{10}{\sqrt{5}}$ :: $2\sqrt{5}$
Usuń niewymierność: $\frac{1}{\sqrt{3} + 1}$ :: $\frac{\sqrt{3} - 1}{2}$
Między jakimi liczbami całkowitymi leży $\sqrt{90}$? :: 9 i 10
Porównaj $4\sqrt{3}$ i $3\sqrt{5}$ :: $\sqrt{48} > \sqrt{45}$, więc $4\sqrt{3} > 3\sqrt{5}$.
$\sqrt[3]{0{,}008}$ :: 0,2
:::

# Zadania

::: q num 2 d2
Cenę towaru podniesiono o 30%, a następnie obniżono o 30%. O ile procent nowa cena jest niższa od pierwotnej?
:: ans 9 %
:::

::: q num 2 d2
Po obniżce o 15% kurtka kosztuje 340 zł. Ile kosztowała przed obniżką (zł)?
:: ans 400 zł
:::

::: q single 1 d1
Oprocentowanie kredytu wzrosło z 8% do 10%. Oprocentowanie wzrosło o:
- 2%
+ 2 punkty procentowe
- 20 punktów procentowych
- 10%
:::

::: q num 2 d2
Oblicz $\frac{15^{8}}{5^{8}} : 3^{6}$.
:: ans 9
:::

::: q num 2 d2
Oblicz $\left(\frac{1}{2}\right)^{-3} - \left(\frac{3}{4}\right)^{-1} \cdot 0{,}75 + 2^0$.
:: ans 8
:: wyj
$8 - \frac{4}{3} \cdot \frac{3}{4} + 1 = 8 - 1 + 1 = 8$.
:::

::: q single 2 d2
Która liczba jest największa?
- $2^{60}$
+ $3^{40}$
- $5^{20}$
- $10^{15}$
:: wyj
$2^{60} = 8^{20} < 9^{20} = 3^{40}$; $5^{20} < 9^{20}$; $10^{15} < 2^{60}$, bo $2^{60} = 1024^6 > 1000^6 = 10^{18}$. Największa jest $3^{40}$.
:::

::: q num 2 d2
Oblicz $\sqrt{75} - \sqrt{48} + \sqrt{27}$ i podaj wynik jako współczynnik przy $\sqrt{3}$ (np. dla $5\sqrt{3}$ wpisz 5).
:: ans 4
:::

::: q single 2 d2
Liczba $\frac{2}{\sqrt{7} - \sqrt{5}}$ jest równa:
- $\sqrt{7} - \sqrt{5}$
+ $\sqrt{7} + \sqrt{5}$
- $\frac{\sqrt{7} + \sqrt{5}}{2}$
- $2\sqrt{2}$
:::

::: q open 3 d3 tag=woj
Wykaż, że liczba $2^{2027} + 2^{2026} + 2^{2025}$ jest podzielna przez 14.
:: model
$2^{2025}(4 + 2 + 1) = 7 \cdot 2^{2025} = 14 \cdot 2^{2024}$ — iloczyn 14 i liczby naturalnej.
:: klucz
- 1 pkt: wyłączenie $2^{2025}$
- 1 pkt: zapis $7 \cdot 2^{2025}$
- 1 pkt: przekształcenie do $14 \cdot 2^{2024}$ i wniosek
:::

::: q num 2 d2
Do 3 kg solanki o stężeniu 6% dosypano 0,6 kg soli. Oblicz stężenie procentowe otrzymanej solanki.
:: ans 21,67 ±0,05 %
:: wyj
Soli $0{,}18 + 0{,}6 = 0{,}78$ kg, masa $3{,}6$ kg; $\frac{0{,}78}{3{,}6} \approx 21{,}67\%$.
:::

::: q num 2 d3
Kapitał 5000 zł złożono na 2 lata na lokacie 4% w skali roku z roczną kapitalizacją (bez podatku). Ile wyniosą odsetki (zł)?
:: ans 408 zł
:: wyj
$5000 \cdot 1{,}04^2 = 5408$ zł.
:::

::: q tf 4 d2
Oceń prawdziwość.
+ $\sqrt{(-5)^2} = 5$
- $\sqrt{16 + 9} = 7$
+ $2^{-2} = 0{,}25$
- $(2^3)^2 = 2^9$
:::
