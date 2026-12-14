---
id: fiz-elektrycznosc
title: Elektryczność
stage: rej
order: 21
summary: Elektryzowanie, ładunek, przewodniki i izolatory, prawo Coulomba, prąd, natężenie, napięcie, opór i opór właściwy, prawo Ohma, łączenie odbiorników, prawa Kirchhoffa, praca, moc i sprawność.
---

# Ładunek elektryczny i elektryzowanie {fiz-ladunek}

Ciała mają ładunki dodatnie (protony w jądrach) i ujemne (elektrony). Ciało obojętne ma ich tyle samo. **Naelektryzowanie** to przewaga jednego rodzaju ładunku — w ciałach stałych przemieszczają się **elektrony**: ciało, które je **zyskało**, jest naładowane **ujemnie**, a które **straciło** — dodatnio.

::: def Najważniejsze fakty
- Ładunki **jednoimienne odpychają się**, **różnoimienne przyciągają**.
- Jednostka ładunku: **kulomb (C)**. Ładunek elementarny (elektronu): $e = 1{,}6 \cdot 10^{-19}\ \text{C}$. Każdy ładunek jest wielokrotnością $e$.
- **Zasada zachowania ładunku:** w układzie izolowanym suma ładunków jest stała — ładunki się przemieszczają, nie powstają z niczego.
- **Przewodniki** (metale, grafit, roztwory elektrolitów, ciało człowieka) mają swobodne nośniki ładunku; **izolatory** (szkło, plastik, guma, suche powietrze) — nie.
:::

## Sposoby elektryzowania

1. **Przez tarcie** — elektrony przechodzą z jednego ciała na drugie; oba ciała mają ładunki **równe co do wartości, przeciwne co do znaku** (laska ebonitowa potarta futrem — ujemna, szklana potarta jedwabiem — dodatnia).
2. **Przez dotyk (zetknięcie)** — z ciała naelektryzowanego część ładunku przechodzi na drugie; oba mają ładunek **tego samego znaku**. Dwie jednakowe metalowe kulki po zetknięciu dzielą ładunek po równo: $q = \frac{q_1 + q_2}{2}$.
3. **Przez indukcję (wpływ)** — zbliżenie naelektryzowanego ciała rozsuwa ładunki w przewodniku (bez dotyku); jeśli w tym czasie uziemimy przewodnik, zostanie naładowany ładunkiem **przeciwnym** niż ciało zbliżone.

**Elektroskop** wykrywa naelektryzowanie — listki (wskazówka) odchylają się, bo mają ładunek tego samego znaku. **Uziemienie** odprowadza ładunek do ziemi. Naelektryzowane ciało przyciąga też drobne **obojętne** skrawki papieru (polaryzacja).

## Prawo Coulomba (poza podstawą)

$$F = k \frac{q_1 q_2}{r^2}, \qquad k = 9 \cdot 10^9\ \frac{\text{N} \cdot \text{m}^2}{\text{C}^2}$$

Siła rośnie proporcjonalnie do iloczynu ładunków i maleje z **kwadratem** odległości: 2 razy większa odległość → siła **4 razy mniejsza**; 3 razy większa → 9 razy mniejsza.

::: ex Przykład
Dwie kulki z ładunkami 2 µC i 3 µC są oddalone o 30 cm. Oblicz siłę oddziaływania. Jak zmieni się siła po zetknięciu kulek i rozsunięciu na tę samą odległość?
:: rozw
$F = 9 \cdot 10^9 \cdot \frac{2 \cdot 10^{-6} \cdot 3 \cdot 10^{-6}}{0{,}09} = 0{,}6\ \text{N}$ (odpychanie).
Po zetknięciu każda ma $\frac{2 + 3}{2} = 2{,}5\ \mu\text{C}$: $F' = 9 \cdot 10^9 \cdot \frac{(2{,}5 \cdot 10^{-6})^2}{0{,}09} = 0{,}625\ \text{N}$ — siła wzrosła nieznacznie.
:::

::: fiszki
Jak oddziałują ładunki jednoimienne i różnoimienne? :: Jednoimienne się odpychają, różnoimienne przyciągają.
Ładunek elementarny :: $e = 1{,}6 \cdot 10^{-19}$ C
Co przemieszcza się przy elektryzowaniu ciał stałych? :: Elektrony.
Ciało naładowane ujemnie — co się stało? :: Zyskało elektrony.
Elektryzowanie przez tarcie — znaki ładunków :: Ładunki równe co do wartości, przeciwnych znaków.
Elektryzowanie przez dotyk — znaki ładunków :: Tego samego znaku.
Dwie jednakowe kulki q₁ i q₂ po zetknięciu :: Każda ma $(q_1 + q_2)/2$.
Elektryzowanie przez indukcję :: Rozsunięcie ładunków w przewodniku pod wpływem zbliżonego ciała naelektryzowanego.
Zasada zachowania ładunku :: W układzie izolowanym suma ładunków jest stała.
Prawo Coulomba :: $F = k \frac{q_1q_2}{r^2}$, $k = 9 \cdot 10^9$ N·m²/C²
Jak zmieni się siła Coulomba przy 3-krotnym zwiększeniu odległości? :: Zmaleje 9 razy.
Do czego służy elektroskop? :: Do wykrywania naelektryzowania ciał.
:::

# Prąd, napięcie, opór {fiz-prad}

**Prąd elektryczny** — uporządkowany ruch ładunków: w metalach — **elektronów**, w roztworach elektrolitów — jonów. **Umowny kierunek prądu**: od bieguna dodatniego (+) do ujemnego (−) w obwodzie zewnętrznym (elektrony płyną odwrotnie).

| Wielkość | Wzór | Jednostka | Pomiar |
|---|---|---|---|
| natężenie prądu | $I = \frac{q}{t}$ | amper (A) | **amperomierz — szeregowo** |
| napięcie | $U = \frac{W}{q}$ | wolt (V) | **woltomierz — równolegle** |
| opór (rezystancja) | $R = \frac{U}{I}$ | om (Ω) | omomierz |

**Prawo Ohma:** dla przewodnika metalowego w **stałej temperaturze** natężenie prądu jest wprost proporcjonalne do napięcia: $I = \frac{U}{R}$. Wykres $I(U)$ — prosta przez początek układu.

## Opór właściwy (poza podstawą)

$$R = \rho \frac{l}{S}$$

Opór przewodnika rośnie z jego **długością** $l$, maleje ze wzrostem **pola przekroju** $S$ i zależy od **materiału** (opór właściwy $\rho$ [Ω·m]; miedź ok. $1{,}7 \cdot 10^{-8}$, aluminium ok. $2{,}8 \cdot 10^{-8}$). Opór metali **rośnie z temperaturą**.

::: ex Przykład
Drut o oporze 12 Ω przecięto na pół, a obie połówki skręcono razem (równolegle). Jaki jest opór?
:: rozw
Każda połówka: 6 Ω (połowa długości). Dwie połówki razem to przewodnik o połowie długości i podwójnym przekroju: $R = \frac{6}{2} = 3\ \Omega$ — 4 razy mniej niż na początku.
:::

::: fiszki
Co to jest prąd elektryczny? :: Uporządkowany ruch ładunków elektrycznych.
Nośniki prądu w metalach :: Elektrony swobodne.
Umowny kierunek prądu :: Od + do − w obwodzie zewnętrznym (przeciwnie do ruchu elektronów).
Wzór na natężenie prądu :: $I = q/t$ [A]
Jak włącza się amperomierz? :: Szeregowo.
Jak włącza się woltomierz? :: Równolegle.
Prawo Ohma :: $I = U/R$ — natężenie proporcjonalne do napięcia (stała temperatura).
Wzór na opór przewodnika :: $R = \rho l / S$
Jak opór zależy od długości i przekroju? :: Rośnie z długością, maleje ze wzrostem przekroju.
Jak opór metali zależy od temperatury? :: Rośnie wraz z temperaturą.
Jednostka oporu właściwego :: Ω·m
:::

# Łączenie odbiorników i prawa Kirchhoffa {fiz-kirchhoff}

**I prawo Kirchhoffa:** suma natężeń prądów **wpływających** do węzła = suma natężeń **wypływających** (wynika z zasady zachowania ładunku).

**II prawo Kirchhoffa:** w zamkniętym obwodzie (oczku) suma napięć na odbiornikach jest równa napięciu źródła.

| | Szeregowo | Równolegle |
|---|---|---|
| natężenie | **takie samo** przez każdy odbiornik | **sumuje się**: $I = I_1 + I_2$ |
| napięcie | **sumuje się**: $U = U_1 + U_2$ | **takie samo** na każdym |
| opór zastępczy | $R = R_1 + R_2 + \ldots$ | $\frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} + \ldots$ |
| opór zastępczy jest | większy od największego | mniejszy od najmniejszego |
| przepalenie jednej żarówki | gasną wszystkie | pozostałe świecą |

Dla **dwóch** oporników równolegle: $R = \frac{R_1 R_2}{R_1 + R_2}$; dla $n$ jednakowych: $R = \frac{R_1}{n}$.

Instalacje domowe są połączone **równolegle** — każde urządzenie dostaje 230 V i działa niezależnie.

::: ex Przykład — obwód mieszany
Opornik 4 Ω połączono szeregowo z układem dwóch równolegle połączonych oporników 6 Ω i 3 Ω; całość podłączono do 12 V. Oblicz natężenia prądów.
:: rozw
Równolegle: $\frac{6 \cdot 3}{6 + 3} = 2\ \Omega$; razem $4 + 2 = 6\ \Omega$. $I = \frac{12}{6} = 2$ A (przez 4 Ω). Napięcie na układzie równoległym: $2 \cdot 2 = 4$ V → przez 6 Ω: $\frac{4}{6} \approx 0{,}67$ A, przez 3 Ω: $\frac{4}{3} \approx 1{,}33$ A (suma 2 A ✓).
:::

::: widget circuit
:::

::: fiszki
I prawo Kirchhoffa :: Suma natężeń prądów wpływających do węzła = suma wypływających.
II prawo Kirchhoffa :: W oczku suma napięć na odbiornikach = napięcie źródła.
Połączenie szeregowe — co jest wspólne? :: Natężenie prądu.
Połączenie równoległe — co jest wspólne? :: Napięcie.
Opór zastępczy szeregowo :: $R = R_1 + R_2 + \ldots$
Opór zastępczy równolegle :: $1/R = 1/R_1 + 1/R_2 + \ldots$
Dwa oporniki równolegle — szybki wzór :: $R = \frac{R_1R_2}{R_1 + R_2}$
n jednakowych oporników R równolegle :: $R/n$
Jak połączone są urządzenia w instalacji domowej? :: Równolegle.
:::

# Praca i moc prądu, sprawność {fiz-moc}

$$W = U \cdot I \cdot t \qquad P = \frac{W}{t} = U \cdot I = I^2 R = \frac{U^2}{R}$$

- Jednostka mocy: **wat (W)**; pracy: dżul (J), w praktyce **kilowatogodzina**: $1\ \text{kWh} = 1000\ \text{W} \cdot 3600\ \text{s} = 3{,}6 \cdot 10^6\ \text{J}$.
- **Koszt energii** = zużycie [kWh] × cena 1 kWh.
- **Sprawność** urządzenia: $\eta = \frac{W_{użyteczna}}{W_{włożona}} \cdot 100\% = \frac{P_{użyteczna}}{P_{pobrana}} \cdot 100\%$ — zawsze mniejsza niż 100% (część energii zamienia się w ciepło).

::: ex Przykład — urządzenie przy innym napięciu
Czajnik przy napięciu 230 V ma moc 1500 W. Jaką moc miałby przy 120 V (opór bez zmian)?
:: rozw
$R = \frac{U^2}{P} = \frac{230^2}{1500} \approx 35{,}3\ \Omega$; $P' = \frac{120^2}{35{,}3} \approx 408\ \text{W}$. Szybciej: $P' = P \cdot \left(\frac{120}{230}\right)^2 \approx 408$ W.
:::

::: ex Przykład — sprawność czajnika
Czajnik o mocy 2000 W zagotował 1 kg wody (od 20 °C do 100 °C) w 3 minuty. Oblicz sprawność.
:: rozw
$W_u = 1 \cdot 4200 \cdot 80 = 336\,000$ J, $W = 2000 \cdot 180 = 360\,000$ J, $\eta = \frac{336\,000}{360\,000} \approx 93\%$.
:::

::: fiszki
Wzór na pracę prądu :: $W = U I t$
Wzory na moc prądu :: $P = UI = I^2R = U^2/R$
Ile dżuli to 1 kWh? :: $3{,}6 \cdot 10^6$ J
Sprawność urządzenia :: $\eta = W_{użyteczna}/W_{włożona} \cdot 100\%$
Jak zmienia się moc grzałki przy 2 razy mniejszym napięciu (R stałe)? :: Maleje 4 razy ($P = U^2/R$).
Jak obliczyć koszt energii? :: Energia w kWh × cena 1 kWh.
:::

# Zadania

::: q num 2 d1
Przez przewodnik w czasie 2 minut przepłynął ładunek 30 C. Oblicz natężenie prądu.
:: ans 0,25 A
:::

::: q num 2 d2
Ile elektronów przepływa w ciągu 1 s przez przewodnik, w którym płynie prąd 0,8 A? Podaj wynik jako liczbę ·10¹⁸ (np. 3,2).
:: ans 5
:: wyj
$q = 0{,}8$ C, $N = \frac{0{,}8}{1{,}6 \cdot 10^{-19}} = 5 \cdot 10^{18}$.
:::

::: q num 2 d2
Siła oddziaływania dwóch ładunków wynosi 36 N. Jaka będzie, gdy odległość między nimi zwiększymy 3 razy?
:: ans 4 N
:::

::: q num 2 d2
Oblicz opór zastępczy trzech oporników 6 Ω połączonych równolegle.
:: ans 2 Ω
:::

::: q num 3 d2
Żarówka 60 W i żarówka 100 W świecą 5 godzin dziennie przez 30 dni. Ile zapłacimy, jeśli 1 kWh kosztuje 1,20 zł?
:: ans 28,8 zł
:: wyj
$W = 0{,}16\ \text{kW} \cdot 150\ \text{h} = 24$ kWh → $24 \cdot 1{,}2 = 28{,}80$ zł.
:::

::: q num 4 d3 tag=woj
Czajnik po podłączeniu do napięcia 230 V ma moc 1500 W. Oblicz jego moc po podłączeniu do sieci 120 V (opór się nie zmienia). Wynik zaokrąglij do pełnych watów.
:: ans 408 ±2 W
:::

::: q single 1 d2
Kulkę naelektryzowaną ładunkiem +6 nC zetknięto z identyczną kulką o ładunku −2 nC. Jaki ładunek ma każda kulka po rozsunięciu?
- +4 nC
+ +2 nC
- +3 nC i −1 nC
- 0
:: wyj
$\frac{6 + (-2)}{2} = +2$ nC.
:::

::: q tf 4 d2
Oceń prawdziwość.
+ W połączeniu szeregowym przez każdy odbiornik płynie prąd o tym samym natężeniu.
- Opór zastępczy oporników połączonych równolegle jest większy od największego z nich.
+ Woltomierz włączamy równolegle do odbiornika.
- Dwukrotne skrócenie drutu dwukrotnie zwiększa jego opór.
:::

::: q open 4 d3
Opornik 2 Ω połączono szeregowo z dwoma równolegle połączonymi opornikami po 6 Ω. Układ zasila źródło 10 V. Oblicz: a) opór zastępczy, b) natężenie prądu ze źródła, c) napięcie na oporniku 2 Ω, d) natężenie prądu w jednym oporniku 6 Ω.
:: model
a) $6 \| 6 = 3$ Ω, $R = 2 + 3 = 5$ Ω. b) $I = 10/5 = 2$ A. c) $U = 2 \cdot 2 = 4$ V. d) Na układzie równoległym 6 V, $I = 6/6 = 1$ A.
:: klucz
- 1 pkt: a
- 1 pkt: b
- 1 pkt: c
- 1 pkt: d
:::

::: q num 3 d3
Grzałka czajnika ma opór 40 Ω i jest podłączona do 230 V. W ciągu 5 minut ogrzała 1,5 kg wody o 55 °C. Oblicz sprawność czajnika (%). Wynik do pełnych procent.
:: ans 87 ±1 %
:: wyj
$P = \frac{230^2}{40} = 1322{,}5$ W, $W = 1322{,}5 \cdot 300 = 396\,750$ J; $Q = 1{,}5 \cdot 4200 \cdot 55 = 346\,500$ J; $\eta \approx 87\%$.
:::
