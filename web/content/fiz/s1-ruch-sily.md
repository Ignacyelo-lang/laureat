---
id: fiz-ruch
title: Ruch i siły
stage: szk
order: 30
summary: Jednostki i wektory, ruch jednostajny i zmienny, wykresy s(t), v(t), a(t), prędkość średnia i względna, ruch po okręgu, siły i zasady dynamiki, opory ruchu i tarcie, siła sprężystości, pęd.
---

# Wielkości fizyczne, jednostki i wektory {fiz-jednostki}

::: def Przedrostki
| Przedrostek | Znaczenie | Przedrostek | Znaczenie |
|---|---|---|---|
| giga (G) | $10^9$ | centy (c) | $10^{-2}$ |
| mega (M) | $10^6$ | mili (m) | $10^{-3}$ |
| kilo (k) | $10^3$ | mikro (µ) | $10^{-6}$ |
| hekto (h) | $10^2$ | nano (n) | $10^{-9}$ |
:::

**Przydatne przeliczenia:** $1\ \tfrac{\text{m}}{\text{s}} = 3{,}6\ \tfrac{\text{km}}{\text{h}}$ (km/h → m/s: dziel przez 3,6), $1\ \text{h} = 3600$ s, $1\ \text{dm}^3 = 1\ \text{l} = 1000\ \text{cm}^3 = 0{,}001\ \text{m}^3$, $1\ \tfrac{\text{g}}{\text{cm}^3} = 1000\ \tfrac{\text{kg}}{\text{m}^3}$.

## Pomiary i niepewności

Każdy pomiar obarczony jest **niepewnością**. Pomiar powtarzamy kilka razy i liczymy **średnią arytmetyczną**; wynik podajemy z rozsądną liczbą **cyfr znaczących** (tyle, ile mają dane). Niepewność pojedynczego pomiaru przyrządem analogowym to zwykle najmniejsza działka.

## Wektory

**Wielkości wektorowe** (przemieszczenie, prędkość, przyspieszenie, siła, pęd) mają **wartość, kierunek, zwrot i punkt przyłożenia**. **Skalarne** (masa, czas, temperatura, energia, praca) — tylko wartość.

- Wektory o tym samym kierunku i zwrocie — wartości **dodajemy**; o przeciwnych zwrotach — **odejmujemy** (wypadkowa ma zwrot większego).
- Wektory pod kątem — reguła **równoległoboku** (lub „wektor do wektora”). Dla **prostopadłych**: $F = \sqrt{F_1^2 + F_2^2}$.
- **Rozkład wektora na składowe** — zastępujemy go dwoma wektorami (zwykle prostopadłymi), których suma daje wektor wyjściowy.

::: ex Przykład
Na ciało działają dwie prostopadłe siły 6 N i 8 N. Oblicz wartość siły wypadkowej.
:: rozw
$F = \sqrt{36 + 64} = 10\ \text{N}$.
:::

::: fiszki
Ile m/s to 72 km/h? :: 20 m/s (72 : 3,6)
1 g/cm³ w kg/m³ :: 1000 kg/m³
Ile m³ to 1 dm³? :: 0,001 m³
Cechy wektora :: Wartość, kierunek, zwrot, punkt przyłożenia.
Przykłady wielkości wektorowych :: Prędkość, przyspieszenie, siła, przemieszczenie, pęd.
Przykłady wielkości skalarnych :: Masa, czas, temperatura, energia, praca.
Wypadkowa dwóch prostopadłych sił :: $F = \sqrt{F_1^2 + F_2^2}$
Wypadkowa dwóch sił o przeciwnych zwrotach :: Różnica wartości, zwrot siły większej.
Przedrostek mikro :: $10^{-6}$
Jak zmniejszyć wpływ niepewności pomiaru? :: Powtórzyć pomiar wiele razy i obliczyć średnią.
:::

# Ruch jednostajny i prędkość {fiz-ruch-jednostajny}

**Ruch** jest **względny** — opisujemy go względem **układu odniesienia** (pasażer w pociągu spoczywa względem pociągu, ale porusza się względem peronu). **Tor** — linia, po której porusza się ciało; **droga** $s$ — długość toru (skalar); **przemieszczenie** — wektor od położenia początkowego do końcowego.

**Ruch jednostajny prostoliniowy** — prędkość stała co do wartości i kierunku:
$$v = \frac{s}{t} \qquad s = v \cdot t$$

- Wykres $s(t)$ — **linia prosta** (nachylenie = prędkość).
- Wykres $v(t)$ — **linia pozioma**; **pole pod wykresem = droga**.

## Prędkość średnia

$$v_{śr} = \frac{s_{całkowita}}{t_{całkowity}}$$

::: warn Pułapka
Prędkość średnia **nie jest** średnią arytmetyczną prędkości! Jedziesz 60 km z prędkością 60 km/h i wracasz z prędkością 30 km/h: czas 1 h + 2 h = 3 h, droga 120 km → $v_{śr} = 40\ \text{km/h}$, a nie 45 km/h.
:::

## Prędkość względna (poza podstawą)

Prędkość ciała A względem ciała B: $\vec{v}_{AB} = \vec{v}_A - \vec{v}_B$. Dla ruchu wzdłuż prostej:
- poruszają się **w przeciwne strony** (zbliżają się): $v_{wzgl} = v_1 + v_2$,
- **w tę samą stronę**: $v_{wzgl} = |v_1 - v_2|$.

::: ex Przykład — mijanie się
Dwa samochody jadą naprzeciw siebie z prędkościami 50 km/h i 70 km/h, odległość między nimi 30 km. Kiedy się miną?
:: rozw
$v_{wzgl} = 120$ km/h, $t = \frac{30}{120} = 0{,}25$ h = 15 min.
:::

::: ex Przykład — doganianie na torze kolarskim
Dwaj kolarze startują razem na torze w kształcie okręgu o obwodzie 250 m z prędkościami 15 m/s i 17,5 m/s. Po jakim czasie szybszy zdubluje wolniejszego?
:: rozw
Szybszy musi przejechać o jedno okrążenie więcej: $t = \frac{250}{17{,}5 - 15} = 100$ s.
:::

::: fiszki
Względność ruchu :: Ruch opisujemy zawsze względem układu odniesienia.
Droga a przemieszczenie :: Droga — długość toru (skalar); przemieszczenie — wektor od początku do końca ruchu.
Ruch jednostajny prostoliniowy :: Ruch ze stałą prędkością (wartość i kierunek).
Wykres s(t) w ruchu jednostajnym :: Linia prosta, nachylenie = prędkość.
Co oznacza pole pod wykresem v(t)? :: Przebytą drogę.
Wzór na prędkość średnią :: $v_{śr} = s_{całk}/t_{całk}$
Prędkość względna ciał jadących naprzeciw siebie :: Suma prędkości.
Prędkość względna ciał jadących w tę samą stronę :: Różnica prędkości.
Czy prędkość średnia to średnia arytmetyczna prędkości? :: Nie (tylko przy równych czasach jazdy).
:::

# Ruch jednostajnie zmienny {fiz-ruch-zmienny}

**Przyspieszenie** — szybkość zmiany prędkości:
$$a = \frac{\Delta v}{\Delta t}\quad \left[\frac{\text{m}}{\text{s}^2}\right]$$

**Ruch jednostajnie przyspieszony** (a = const > 0) i **jednostajnie opóźniony** (prędkość maleje równomiernie):

$$v = v_0 + a t \qquad s = v_0 t + \frac{a t^2}{2} \qquad s = \frac{v_0 + v}{2} \cdot t$$

Dla ruchu opóźnionego aż do zatrzymania: $t = \frac{v_0}{a}$, $s = \frac{v_0 t}{2} = \frac{v_0^2}{2a}$.

- Wykres $v(t)$ — **linia prosta nachylona**; **pole pod wykresem = droga** (trójkąt lub trapez).
- Wykres $a(t)$ — linia pozioma; **pole pod wykresem a(t) = zmiana prędkości**.
- Wykres $s(t)$ — fragment paraboli.

::: tip Drogi w kolejnych sekundach
W ruchu jednostajnie przyspieszonym **bez prędkości początkowej** drogi przebyte w kolejnych sekundach mają się jak **1 : 3 : 5 : 7 : …**, a drogi przebyte od startu do końca kolejnych sekund — jak $1 : 4 : 9 : 16 : \ldots$ (kwadraty).
:::

**Spadek swobodny** — ruch jednostajnie przyspieszony z przyspieszeniem $g \approx 9{,}81 \approx 10\ \tfrac{\text{m}}{\text{s}^2}$ (bez oporu powietrza wszystkie ciała spadają tak samo szybko).

::: widget vt {"v0":0,"a":2}
:::

::: ex Przykład — hamowanie
Hulajnoga jedzie z prędkością 18 km/h i hamuje ruchem jednostajnie opóźnionym na drodze 2,5 m. Oblicz opóźnienie i czas hamowania.
:: rozw
$v_0 = 5$ m/s. $s = \frac{v_0^2}{2a}$ → $a = \frac{25}{5} = 5\ \tfrac{\text{m}}{\text{s}^2}$; $t = \frac{v_0}{a} = 1$ s.
:::

::: fiszki
Definicja przyspieszenia :: $a = \Delta v / \Delta t$ [m/s²]
Prędkość w ruchu jednostajnie przyspieszonym :: $v = v_0 + at$
Droga w ruchu jednostajnie przyspieszonym :: $s = v_0t + \frac{at^2}{2}$
Droga hamowania do zatrzymania :: $s = \frac{v_0^2}{2a}$ (lub $\frac{v_0 t}{2}$)
Pole pod wykresem a(t) :: Zmiana prędkości.
Stosunek dróg w kolejnych sekundach (v₀ = 0) :: 1 : 3 : 5 : 7 …
Przyspieszenie ziemskie :: $g \approx 9{,}81 \approx 10$ m/s²
Kształt wykresu s(t) w ruchu przyspieszonym :: Fragment paraboli.
Czy bez oporu powietrza piórko spada tak samo jak kamień? :: Tak (np. w próżni).
:::

# Ruch po okręgu {fiz-okrag}

**Ruch jednostajny po okręgu** — wartość prędkości stała, ale **kierunek** ciągle się zmienia (wektor prędkości jest styczny do okręgu). Dlatego jest to ruch **z przyspieszeniem** (dośrodkowym).

$$T = \frac{t}{n} \qquad f = \frac{1}{T} \qquad v = \frac{2\pi r}{T} = 2\pi r f$$

- **Okres** $T$ — czas jednego obiegu, **częstotliwość** $f$ — liczba obiegów na sekundę [Hz], obr/min → podziel przez 60.
- **Prędkość kątowa** $\omega = \frac{2\pi}{T}$ [rad/s], $v = \omega r$.
- Na ciało musi działać **siła dośrodkowa** skierowana do środka okręgu: $F = \frac{m v^2}{r}$ (rolę tę pełni np. naprężenie nici, tarcie opon, grawitacja).
- **Ruch obrotowy bryły:** wszystkie punkty mają ten sam okres, a punkty dalej od osi — większą prędkość liniową.

::: ex Przykład
Koło rowerowe o promieniu 35 cm wykonuje 2 obroty na sekundę. Z jaką prędkością jedzie rower?
:: rozw
$v = 2\pi r f = 2 \cdot 3{,}14 \cdot 0{,}35 \cdot 2 \approx 4{,}4\ \text{m/s}$ ($\approx 15{,}8$ km/h).
:::

::: fiszki
Czy w ruchu jednostajnym po okręgu jest przyspieszenie? :: Tak — dośrodkowe (zmienia się kierunek prędkości).
Prędkość w ruchu po okręgu :: $v = 2\pi r / T = 2\pi r f$
Kierunek wektora prędkości w ruchu po okręgu :: Styczny do okręgu.
Siła dośrodkowa :: $F = mv^2/r$, skierowana do środka okręgu.
Prędkość kątowa :: $\omega = 2\pi/T$, $v = \omega r$
Które punkty obracającej się płyty mają większą prędkość? :: Leżące dalej od osi (okres ten sam).
:::

# Siły i zasady dynamiki {fiz-dynamika}

**Siła** [N] jest miarą oddziaływania; oddziaływania są **wzajemne**. Siły mierzymy siłomierzem. **Ciężar** (siła grawitacji przy Ziemi): $F_g = m g$.

::: def Zasady dynamiki Newtona
**I (bezwładności):** jeśli na ciało nie działają siły lub się równoważą, ciało pozostaje w spoczynku albo porusza się ruchem jednostajnym prostoliniowym.

**II:** przyspieszenie jest wprost proporcjonalne do siły wypadkowej i odwrotnie proporcjonalne do masy: $a = \frac{F_w}{m}$, czyli $F_w = m a$.

**III (akcji i reakcji):** jeśli ciało A działa na B siłą $\vec{F}$, to B działa na A siłą $-\vec{F}$ — o tej samej wartości i kierunku, przeciwnym zwrocie. **Siły te nie równoważą się**, bo działają na **różne** ciała.
:::

**Bezwładność** — skłonność ciał do zachowania stanu ruchu; miarą bezwładności jest **masa**. Przykłady: pasażer „poleci” do przodu przy hamowaniu (pasy!), strzepywanie wody z rąk.

## Opory ruchu i tarcie (poza podstawą)

- **Opór powietrza / cieczy** rośnie z prędkością i polem przekroju (kształt opływowy go zmniejsza). Gdy opór zrówna się z ciężarem, spadający skoczek porusza się **ze stałą prędkością**.
- **Tarcie** — siła przeciwdziałająca ruchowi (lub jego rozpoczęciu) na styku powierzchni:
$$T = \mu \cdot N$$
gdzie $N$ — siła nacisku (na poziomej powierzchni $N = mg$), $\mu$ — współczynnik tarcia (zależy od rodzaju powierzchni, nie od pola styku). **Tarcie statyczne** (spoczynkowe) jest zwykle większe od **kinetycznego** (ruchowego).
- Tarcie bywa pożyteczne (chodzenie, hamowanie, opony), bywa szkodliwe (zużycie części) — zmniejszamy je smarowaniem i łożyskami.

## Siła sprężystości (poza podstawą)

**Prawo Hooke'a:** siła sprężystości jest proporcjonalna do wydłużenia (w zakresie sprężystym): $F = k \cdot \Delta x$, gdzie $k$ [N/m] — współczynnik sprężystości (sztywność).

::: ex Przykład — hamowanie z tarciem
Hulajnoga z Jankiem (razem 70 kg) hamuje z opóźnieniem 5 m/s². Oblicz siłę hamującą i (pomijając inne opory) współczynnik tarcia (g = 10 m/s²).
:: rozw
$F = m a = 70 \cdot 5 = 350$ N; $\mu = \frac{F}{mg} = \frac{350}{700} = 0{,}5$.
:::

::: ex Przykład — helikopter w zawisie (typ wojewódzki)
Śmigłowiec zawisł nieruchomo w powietrzu; łopaty wirnika działają na powietrze siłą 20 000 N skierowaną w dół. Jaka jest masa śmigłowca? Jak zmieni się ruch, gdy siła wzrośnie?
:: rozw
Z III zasady powietrze działa na wirnik siłą 20 000 N w górę. W zawisie siły się równoważą (I zasada): $mg = 20\,000$ N → $m = 2000$ kg. Gdy siła wzrośnie, wypadkowa skieruje się w górę — śmigłowiec zacznie wznosić się ruchem przyspieszonym (II zasada).
:::

::: fiszki
I zasada dynamiki :: Gdy siły się równoważą, ciało spoczywa lub porusza się ruchem jednostajnym prostoliniowym.
II zasada dynamiki :: $F_w = m \cdot a$
III zasada dynamiki :: Siły akcji i reakcji mają równe wartości, przeciwne zwroty i działają na różne ciała.
Dlaczego siły akcji i reakcji się nie równoważą? :: Działają na różne ciała.
Miara bezwładności :: Masa.
Ciężar ciała :: $F_g = mg$
Siła tarcia :: $T = \mu N$
Czy tarcie zależy od pola powierzchni styku? :: Nie (w przybliżeniu) — zależy od nacisku i rodzaju powierzchni.
Tarcie statyczne a kinetyczne :: Statyczne zwykle większe.
Prawo Hooke'a :: $F = k \Delta x$
Dlaczego skoczek ze spadochronem spada ze stałą prędkością? :: Opór powietrza równoważy ciężar (siła wypadkowa = 0).
:::

# Pęd i zasada zachowania pędu {fiz-ped}

**Pęd** ciała: $\vec{p} = m \vec{v}$ [kg·m/s] — wektor o zwrocie prędkości. Pęd układu ciał to **suma wektorowa** pędów.

**Zasada zachowania pędu:** jeśli na układ ciał nie działają siły zewnętrzne (lub się równoważą), całkowity pęd układu się nie zmienia.

**Zastosowania:** odrzut broni, napęd odrzutowy rakiet (gazy wyrzucane w tył, rakieta do przodu), wyskakiwanie z łódki, zderzenia.

::: ex Przykład 1 — zderzenie niesprężyste
Wagon o masie 20 t jedzie z prędkością 3 m/s i zderza się ze stojącym wagonem 10 t; sczepiają się. Z jaką prędkością jadą razem?
:: rozw
$20 \cdot 3 + 10 \cdot 0 = 30 \cdot v$ → $v = 2$ m/s.
:::

::: ex Przykład 2 — odrzut
Chłopiec (50 kg) stojący na łyżwach rzuca do przodu piłkę lekarską (5 kg) z prędkością 4 m/s. Z jaką prędkością odjedzie do tyłu?
:: rozw
Pęd początkowy 0: $50 \cdot v = 5 \cdot 4$ → $v = 0{,}4$ m/s (w przeciwną stronę).
:::

::: fiszki
Wzór na pęd :: $p = mv$ [kg·m/s]
Zasada zachowania pędu :: Gdy na układ nie działają siły zewnętrzne, całkowity pęd się nie zmienia.
Przykłady zasady zachowania pędu :: Odrzut broni, napęd rakiety, zderzenia, wyskakiwanie z łódki.
Zderzenie niesprężyste (ciała się łączą) :: $m_1v_1 + m_2v_2 = (m_1 + m_2)v$
Czy pęd jest wektorem? :: Tak — ma zwrot prędkości.
:::

# Zadania

::: q num 1 d1
Samochód przejechał 150 km w czasie 2,5 h. Oblicz jego średnią prędkość w m/s. Wynik do 0,1.
:: ans 16,7 ±0,1 m/s
:::

::: q num 2 d2
Rowerzysta pierwszą połowę drogi jechał z prędkością 20 km/h, a drugą — 30 km/h. Oblicz prędkość średnią na całej trasie.
:: ans 24 km/h
:: wyj
Dla drogi 2s: $t = \frac{s}{20} + \frac{s}{30} = \frac{5s}{60}$, $v_{śr} = \frac{2s}{5s/60} = 24$ km/h.
:::

::: q num 2 d2
Ciało rusza z miejsca z przyspieszeniem 2 m/s². Jaką drogę przebędzie w czwartej sekundzie ruchu?
:: ans 7 m
:: wyj
$s(4) - s(3) = \frac{2 \cdot 16}{2} - \frac{2 \cdot 9}{2} = 16 - 9 = 7$ m (proporcja 1 : 3 : 5 : 7 → 7 · 1 m).
:::

::: q num 2 d2
Jaką siłą trzeba działać na wózek o masie 40 kg, aby nadać mu przyspieszenie 1,5 m/s² (bez oporów)?
:: ans 60 N
:::

::: q num 2 d2
Na ciało działają dwie siły 30 N i 40 N skierowane prostopadle do siebie. Oblicz wartość siły wypadkowej.
:: ans 50 N
:::

::: q num 3 d3 tag=woj
Na torze w kształcie okręgu o promieniu 40 m dwaj kolarze wystartowali razem w tym samym kierunku z prędkościami 54 km/h i 63 km/h. Po jakim czasie szybszy zdubluje wolniejszego? Przyjmij π = 3,14. Wynik do pełnych sekund.
:: ans 100 ±1 s
:: wyj
Obwód $2\pi r = 251{,}2$ m. Różnica prędkości $17{,}5 - 15 = 2{,}5$ m/s. $t = 251{,}2 / 2{,}5 \approx 100$ s.
:::

::: q single 1 d2
Książka leży na stole. Siłą reakcji (w sensie III zasady dynamiki) dla siły, z jaką Ziemia przyciąga książkę, jest:
- siła nacisku książki na stół
- siła sprężystości stołu działająca na książkę
+ siła, z jaką książka przyciąga Ziemię
- siła tarcia
:: wyj
Para akcja–reakcja to te same oddziaływania (grawitacja) między tymi samymi ciałami: Ziemia–książka.
:::

::: q num 2 d2
Skrzynię o masie 50 kg ciągniemy poziomo ruchem jednostajnym siłą 150 N. Oblicz współczynnik tarcia (g = 10 m/s²).
:: ans 0,3
:::

::: q num 2 d2
Kula o masie 10 g wylatuje z karabinu (4 kg) z prędkością 600 m/s. Oblicz prędkość odrzutu karabinu.
:: ans 1,5 m/s
:::

::: q open 4 d3 tag=woj
Pudełko o masie 2 kg przyczepione do sprężyny (k = 200 N/m) postawiono na taśmie przesuwającej się ze stałą prędkością; drugi koniec sprężyny jest przymocowany do nieruchomej ściany. Po chwili pudełko spoczywa (względem ściany), a sprężyna jest wydłużona o 4 cm. a) Narysuj/opisz siły działające na pudełko w poziomie. b) Oblicz siłę tarcia. c) Oblicz współczynnik tarcia (g = 10 m/s²).
:: model
a) W poziomie: siła sprężystości (w stronę ściany) i siła tarcia kinetycznego (zgodnie z ruchem taśmy) — równoważą się. b) $T = F_s = k \Delta x = 200 \cdot 0{,}04 = 8$ N. c) $\mu = \frac{T}{mg} = \frac{8}{20} = 0{,}4$.
:: klucz
- 1 pkt: siły sprężystości i tarcia z kierunkami, równowaga
- 1 pkt: zastosowanie prawa Hooke'a
- 1 pkt: T = 8 N
- 1 pkt: μ = 0,4
:::

::: q tf 4 d2
Oceń prawdziwość.
+ W ruchu jednostajnym po okręgu wektor prędkości ciągle zmienia kierunek.
- Ciało porusza się zawsze w kierunku działania siły wypadkowej.
+ Pole pod wykresem v(t) jest równe przebytej drodze.
- Masa ciała na Księżycu jest mniejsza niż na Ziemi.
:: wyj
Kierunek siły wypadkowej wyznacza kierunek przyspieszenia, nie ruchu (np. rzut ukośny, hamowanie). Masa jest stała — zmienia się ciężar.
:::
