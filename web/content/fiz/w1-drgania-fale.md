---
id: fiz-fale
title: Ruch drgający i fale
stage: woj
order: 10
summary: Okres, częstotliwość, amplituda, wahadło, energia drgań, fale mechaniczne, dźwięk, infradźwięki i ultradźwięki, fale elektromagnetyczne.
---

# Ruch drgający {fiz-drgania}

**Ruch drgający** to ruch, w którym ciało cyklicznie wraca do tych samych położeń, poruszając się tam i z powrotem wokół **położenia równowagi**. Przykłady: wahadło zegara, ciężarek na sprężynie, struna gitary, membrana głośnika, skrzydła owadów.

::: def Wielkości opisujące drgania
- **Położenie równowagi** — miejsce, w którym ciało spoczywałoby, gdyby nie drgało (siły się równoważą).
- **Wychylenie** $x$ — odległość od położenia równowagi w danej chwili.
- **Amplituda** $A$ — największe wychylenie z położenia równowagi [m, cm].
- **Okres** $T$ — czas jednego pełnego drgania [s].
- **Częstotliwość** $f$ — liczba pełnych drgań w ciągu 1 sekundy [Hz = 1/s].
:::

**Pełne drganie** to ruch z jednego skrajnego położenia do drugiego i z powrotem (albo z położenia równowagi z powrotem do niego, ale po przejściu przez oba skrajne położenia). Droga przebyta w jednym okresie to $4A$.

$$f = \frac{1}{T} \qquad T = \frac{1}{f} \qquad T = \frac{t}{n} \qquad f = \frac{n}{t}$$

gdzie $n$ — liczba pełnych drgań wykonanych w czasie $t$.

::: tip
Okres mierzy się, licząc czas **wielu** drgań (np. 10 lub 20) i dzieląc przez ich liczbę. Zmniejsza to wpływ czasu reakcji przy włączaniu i wyłączaniu stopera — niepewność pomiaru dzieli się przez liczbę drgań.
:::

::: ex Przykład 1
Skrzydła komara wykonują 600 uderzeń w ciągu 1 sekundy. Oblicz częstotliwość i okres.
:: rozw
$f = 600\ \text{Hz}$, $T = \frac{1}{f} = \frac{1}{600}\ \text{s} \approx 0{,}0017\ \text{s} = 1{,}7\ \text{ms}$.
:::

## Wahadło i ciężarek na sprężynie

**Wahadło matematyczne** to (w przybliżeniu) mała ciężka kulka zawieszona na lekkiej, nierozciągliwej nici. Doświadczenia pokazują, że przy małych wychyleniach (do ok. 10°):

- okres **zależy od długości** wahadła — dłuższe wahadło waha się wolniej (4 razy dłuższe → 2 razy dłuższy okres),
- okres **nie zależy od masy** kulki,
- okres **nie zależy od amplitudy** (to tzw. izochronizm wahadła),
- okres zależy od przyspieszenia grawitacyjnego — na Księżycu to samo wahadło waha się wolniej.

::: note Wzór na okres (poza podstawą — przydatny w zadaniach)
$$T = 2\pi\sqrt{\frac{l}{g}} \qquad\qquad T_{\text{sprężyna}} = 2\pi\sqrt{\frac{m}{k}}$$
Dla ciężarka na sprężynie okres rośnie z masą ciężarka i maleje, gdy sprężyna jest sztywniejsza (większe $k$).
:::

::: widget pendulum
:::

## Energia w ruchu drgającym

W ruchu drgającym energia ciągle zmienia postać:

| Położenie | Prędkość | Energia kinetyczna | Energia potencjalna |
|---|---|---|---|
| skrajne (wychylenie $= A$) | 0 | 0 | największa |
| równowagi ($x = 0$) | największa | największa | najmniejsza |

Bez oporów ruchu suma energii jest stała, a drgania trwałyby wiecznie. W rzeczywistości opory zamieniają energię mechaniczną na wewnętrzną — **amplituda maleje** (drgania tłumione), choć okres prawie się nie zmienia.

::: ex Przykład 2 — wahadło i zasada zachowania energii
Kulka wahadła w skrajnym położeniu znajduje się 5 cm wyżej niż w położeniu równowagi. Jaką prędkość ma w najniższym punkcie? Przyjmij $g = 10\ \text{m/s}^2$, pomiń opory.
:: rozw
$mgh = \frac{mv^2}{2} \Rightarrow v = \sqrt{2gh} = \sqrt{2 \cdot 10 \cdot 0{,}05} = 1\ \text{m/s}$. Masa się skraca.
:::

## Wykres wychylenia od czasu

Na wykresie $x(t)$ ruchu drgającego (sinusoida) **amplitudę** odczytujesz jako największą wartość na osi wychylenia, a **okres** — jako odległość (w czasie) między dwoma kolejnymi szczytami albo między miejscami, w których wykres przechodzi przez zero „w tę samą stronę”.

::: warn
Odległość między dwoma kolejnymi przejściami przez położenie równowagi to **pół okresu**, nie cały okres. Podobnie od szczytu do najbliższej „doliny” mija $T/2$.
:::

::: q single 1 d1
Wahadło wykonało 30 pełnych drgań w ciągu 1 minuty. Jego okres i częstotliwość wynoszą:
- $T = 30\ \text{s}$, $f = 2\ \text{Hz}$
+ $T = 2\ \text{s}$, $f = 0{,}5\ \text{Hz}$
- $T = 0{,}5\ \text{s}$, $f = 2\ \text{Hz}$
- $T = 2\ \text{s}$, $f = 2\ \text{Hz}$
:: wyj
$T = \frac{60\ \text{s}}{30} = 2\ \text{s}$, $f = \frac{1}{T} = 0{,}5\ \text{Hz}$.
:::

::: fiszki
Co to jest amplituda drgań? :: Największe wychylenie ciała z położenia równowagi.
Co to jest okres drgań? Jednostka? :: Czas jednego pełnego drgania; sekunda [s].
Co to jest częstotliwość? Jednostka? :: Liczba pełnych drgań w ciągu sekundy; herc [Hz = 1/s].
Związek okresu i częstotliwości :: $f = \frac{1}{T}$, czyli $T = \frac{1}{f}$.
Jak dokładnie zmierzyć okres wahadła? :: Zmierzyć czas np. 10–20 pełnych drgań i podzielić przez ich liczbę: $T = t/n$.
Od czego zależy okres wahadła matematycznego (małe wychylenia)? :: Od długości nici (i od $g$). Nie zależy od masy ani amplitudy.
Jak zmieni się okres wahadła, gdy nić wydłużymy 4 razy? :: Wzrośnie 2 razy ($T \sim \sqrt{l}$).
Gdzie wahadło ma największą prędkość? :: W położeniu równowagi (najniższym punkcie).
Gdzie wahadło ma największą energię potencjalną? :: W skrajnych położeniach — tam prędkość jest równa zero.
Jaką drogę przebywa ciało drgające w czasie jednego okresu? :: $4A$ (cztery amplitudy).
Co to są drgania tłumione? :: Drgania, których amplituda maleje z powodu oporów ruchu (energia mechaniczna zamienia się w wewnętrzną).
Wzór na okres wahadła matematycznego (poza podstawą) :: $T = 2\pi\sqrt{l/g}$
Ile czasu mija między dwoma kolejnymi przejściami wahadła przez położenie równowagi? :: Pół okresu, $T/2$.
:::

# Fale mechaniczne {fiz-fale-mech}

**Fala mechaniczna** to rozchodzące się w ośrodku (gazie, cieczy, ciele stałym) zaburzenie — drgania przekazywane z cząsteczki na cząsteczkę. Fala **przenosi energię, ale nie przenosi materii**: cząsteczki ośrodka drgają wokół swoich położeń równowagi, a „wędruje” jedynie stan drgań. Fale mechaniczne **nie rozchodzą się w próżni**.

::: def Rodzaje fal
- **Fala poprzeczna** — cząsteczki ośrodka drgają **prostopadle** do kierunku rozchodzenia się fali (fala na sznurze, fala na strunie).
- **Fala podłużna** — cząsteczki drgają **wzdłuż** kierunku rozchodzenia się fali; powstają zagęszczenia i rozrzedzenia (dźwięk w powietrzu, fala w sprężynie „slinky”).
:::

## Wielkości opisujące falę

- **Długość fali** $\lambda$ — odległość między dwoma najbliższymi punktami drgającymi tak samo (w tej samej fazie), np. między sąsiednimi grzbietami albo zagęszczeniami. To droga, którą fala przebywa w czasie jednego okresu.
- **Okres** $T$ i **częstotliwość** $f$ fali — takie same jak źródła drgań.
- **Amplituda** $A$ — największe wychylenie cząsteczek ośrodka.
- **Prędkość fali** $v$ — szybkość przemieszczania się zaburzenia (zależy od ośrodka).

$$v = \frac{\lambda}{T} = \lambda \cdot f \qquad \lambda = \frac{v}{f}$$

::: tip
Gdy fala przechodzi do innego ośrodka, **częstotliwość się nie zmienia** (narzuca ją źródło). Zmienia się prędkość, a więc i długość fali: $\lambda = v/f$.
:::

::: widget wave
:::

::: ex Przykład — fala na jeziorze
Korek na wodzie podskakuje 12 razy w ciągu 6 s, a odległość między sąsiednimi grzbietami fali wynosi 1,5 m. Oblicz prędkość fali.
:: rozw
$f = \frac{12}{6\ \text{s}} = 2\ \text{Hz}$, $v = \lambda f = 1{,}5\ \text{m} \cdot 2\ \text{Hz} = 3\ \text{m/s}$. Korek nie odpływa z falą — fala nie przenosi materii.
:::

## Zjawiska falowe

- **Odbicie** — fala odbija się od przeszkody (echo, fala wraca od brzegu basenu).
- **Załamanie** — zmiana kierunku przy przejściu do ośrodka, w którym fala ma inną prędkość.
- **Ugięcie (dyfrakcja)** — fala „zagina się” za krawędzią przeszkody lub za szczeliną; wyraźne, gdy szczelina jest porównywalna z długością fali. Dlatego słyszymy rozmowę zza rogu budynku.
- **Interferencja** — nakładanie się fal: w jednych miejscach się wzmacniają (grzbiet + grzbiet), w innych osłabiają lub wygaszają (grzbiet + dolina).

::: q tf 3 d2
Oceń prawdziwość zdań.
+ Fala przenosi energię, ale nie przenosi materii.
- Gdy fala przechodzi z powietrza do wody, zmienia się jej częstotliwość.
+ W fali podłużnej cząsteczki drgają wzdłuż kierunku rozchodzenia się fali.
:: wyj
Częstotliwość fali jest stała (jak źródła) — przy zmianie ośrodka zmieniają się prędkość i długość fali.
:::

::: fiszki
Co przenosi fala mechaniczna? :: Energię (bez przenoszenia materii).
Fala poprzeczna — definicja i przykład :: Cząsteczki drgają prostopadle do kierunku rozchodzenia się fali; np. fala na sznurze.
Fala podłużna — definicja i przykład :: Cząsteczki drgają wzdłuż kierunku rozchodzenia się; zagęszczenia i rozrzedzenia; np. dźwięk w powietrzu.
Co to jest długość fali λ? :: Odległość między najbliższymi punktami drgającymi w tej samej fazie (np. dwoma grzbietami); droga fali w czasie jednego okresu.
Wzór na prędkość fali :: $v = \lambda f = \lambda / T$
Co się nie zmienia przy przejściu fali do innego ośrodka? :: Częstotliwość (i okres).
Czy fala mechaniczna rozchodzi się w próżni? :: Nie — potrzebuje ośrodka sprężystego.
Co to jest dyfrakcja (ugięcie fali)? :: Zmiana kierunku fali na krawędziach przeszkód i szczelinach — fala „wchodzi” w obszar cienia.
Co to jest interferencja? :: Nakładanie się fal, prowadzące do wzmocnienia lub osłabienia (wygaszenia) drgań.
:::

# Dźwięk, infradźwięki i ultradźwięki {fiz-dzwiek}

**Dźwięk** to fala mechaniczna (w powietrzu — **podłużna**) wywołana drganiami źródła: struny, membrany, słupa powietrza w piszczałce, strun głosowych. Drgające źródło na przemian zagęszcza i rozrzedza powietrze, a te zmiany ciśnienia docierają do ucha i wprawiają w drgania błonę bębenkową.

::: def Prędkość dźwięku (przybliżone wartości)
| Ośrodek | Prędkość |
|---|---|
| powietrze (ok. 20 °C) | ok. 340 m/s |
| woda | ok. 1500 m/s |
| stal | ok. 5000–6000 m/s |
| próżnia | dźwięk się **nie rozchodzi** |

Zwykle: najszybciej w ciałach stałych, wolniej w cieczach, najwolniej w gazach. W powietrzu prędkość rośnie z temperaturą.
:::

## Cechy dźwięku

- **Wysokość** dźwięku zależy od **częstotliwości**: im większa częstotliwość, tym wyższy dźwięk (krótsza struna, mocniej napięta, cieńsza → wyższy dźwięk).
- **Głośność** zależy od **amplitudy** (natężenia fali, czyli przenoszonej energii). Poziom natężenia mierzy się w **decybelach (dB)**: szept ok. 20–30 dB, rozmowa ok. 60 dB, ruch uliczny ok. 80 dB, próg bólu ok. 120–130 dB. Długotrwały hałas powyżej ok. 85 dB uszkadza słuch.
- **Barwa** zależy od tego, jakie drgania (tony) składają się na dźwięk — dlatego ta sama nuta brzmi inaczej na skrzypcach i na flecie.

## Zakres słyszalności

Człowiek słyszy dźwięki o częstotliwościach mniej więcej od **16–20 Hz do 20 000 Hz** (z wiekiem górna granica się obniża).

- **Infradźwięki** — poniżej ok. 16–20 Hz: wytwarzają je trzęsienia ziemi, burze, wulkany, wiatr, maszyny; posługują się nimi m.in. słonie i wieloryby.
- **Ultradźwięki** — powyżej 20 kHz: słyszą je psy, koty, delfiny, nietoperze. Zastosowania: **USG** (badania medyczne), **sonar** i echosonda, wykrywanie wad materiałów (defektoskopia), myjki ultradźwiękowe, odstraszacze.

::: warn
Różne podręczniki podają dolną granicę słyszalności jako 16 Hz albo 20 Hz. Na konkursie przyjmuj wartość podaną w treści zadania.
:::

## Echo i echolokacja

**Echo** to dźwięk odbity od przeszkody, słyszany osobno od pierwotnego. Ucho rozróżnia dwa dźwięki, jeśli dzieli je co najmniej ok. 0,1 s — dlatego echo słychać, gdy przeszkoda jest dalej niż ok. 17 m ($340\ \text{m/s} \cdot 0{,}1\ \text{s} / 2$).

Ponieważ dźwięk pokonuje drogę **tam i z powrotem**:
$$d = \frac{v \cdot t}{2}$$

**Echolokacja** (nietoperze, delfiny) i **sonar** wykorzystują ten sam wzór.

::: ex Przykład — echosonda
Sygnał echosondy wrócił od dna jeziora po 0,04 s. Prędkość dźwięku w wodzie to 1500 m/s. Jaka jest głębokość?
:: rozw
$d = \frac{1500 \cdot 0{,}04}{2} = 30\ \text{m}$.
:::

::: q single 1 d1
Dźwięk o częstotliwości 680 Hz rozchodzi się w powietrzu z prędkością 340 m/s. Długość fali wynosi:
- 2 m
+ 0,5 m
- 231 200 m
- 1,5 m
:: wyj
$\lambda = \frac{v}{f} = \frac{340}{680} = 0{,}5\ \text{m}$.
:::

::: fiszki
Jaką falą jest dźwięk w powietrzu? :: Falą mechaniczną podłużną (zagęszczenia i rozrzedzenia powietrza).
Prędkość dźwięku w powietrzu :: ok. 340 m/s
Prędkość dźwięku w wodzie :: ok. 1500 m/s
Czy dźwięk rozchodzi się w próżni? :: Nie.
Od czego zależy wysokość dźwięku? :: Od częstotliwości — większa częstotliwość, wyższy dźwięk.
Od czego zależy głośność dźwięku? :: Od amplitudy (natężenia) fali; mierzy się ją w decybelach.
Od czego zależy barwa dźwięku? :: Od składu drgań (tonów składowych) — różni ją u różnych instrumentów.
Zakres słyszalności człowieka :: ok. 16 (20) Hz – 20 000 Hz
Infradźwięki — co to i przykłady źródeł :: Dźwięki poniżej ok. 16–20 Hz; trzęsienia ziemi, burze, wulkany, słonie, wieloryby.
Ultradźwięki — co to i zastosowania :: Powyżej 20 kHz; USG, sonar, echosonda, defektoskopia, echolokacja nietoperzy i delfinów.
Wzór na odległość przeszkody z echa :: $d = v t / 2$ (dźwięk przebywa drogę tam i z powrotem).
Minimalna odległość przeszkody, by usłyszeć echo :: ok. 17 m (opóźnienie ≥ 0,1 s).
Jak zmienić wysokość dźwięku struny? :: Skrócić strunę, mocniej ją napiąć lub użyć cieńszej — dźwięk będzie wyższy.
:::

# Fale elektromagnetyczne {fiz-em}

**Fale elektromagnetyczne** to rozchodzące się zmiany pola elektrycznego i magnetycznego. W odróżnieniu od fal mechanicznych **nie potrzebują ośrodka** — rozchodzą się także w próżni. Wszystkie fale elektromagnetyczne mają w próżni tę samą prędkość:

$$c \approx 3 \cdot 10^8\ \tfrac{\text{m}}{\text{s}} = 300\,000\ \tfrac{\text{km}}{\text{s}} \qquad c = \lambda \cdot f$$

## Widmo fal elektromagnetycznych

Od najdłuższych fal (najmniejsza częstotliwość, najmniejsza energia) do najkrótszych:

| Rodzaj | Przykłady źródeł i zastosowań |
|---|---|
| fale radiowe | radio, telewizja, telefonia komórkowa, łączność |
| mikrofale | kuchenka mikrofalowa, radar, Wi-Fi, Bluetooth |
| podczerwień (IR) | promieniowanie cieplne, piloty, termowizja, noktowizja |
| światło widzialne | od czerwonego (najdłuższe, ok. 700–780 nm) do fioletowego (najkrótsze, ok. 380–400 nm) |
| nadfiolet (UV) | Słońce, lampy kwarcowe; opalanie, wytwarzanie witaminy D, sterylizacja; w nadmiarze — oparzenia, rak skóry |
| promieniowanie rentgenowskie (X) | zdjęcia RTG, tomografia, kontrola bagażu |
| promieniowanie gamma (γ) | przemiany promieniotwórcze; radioterapia, sterylizacja sprzętu |

::: tip
Im krótsza fala (większa częstotliwość), tym większa energia i przenikliwość promieniowania. Dlatego UV, X i γ mogą uszkadzać komórki, a fale radiowe — nie w taki sposób.
:::

::: ex Przykład
Stacja radiowa nadaje na częstotliwości 100 MHz. Oblicz długość fali.
:: rozw
$\lambda = \frac{c}{f} = \frac{3 \cdot 10^8}{100 \cdot 10^6} = 3\ \text{m}$.
:::

::: q order 2 d2
Uporządkuj rodzaje fal elektromagnetycznych od najdłuższej do najkrótszej fali.
+ fale radiowe
+ mikrofale
+ podczerwień
+ światło widzialne
+ nadfiolet
+ promieniowanie rentgenowskie
+ promieniowanie gamma
:::

::: fiszki
Czym różnią się fale EM od mechanicznych? :: Nie potrzebują ośrodka — rozchodzą się także w próżni.
Prędkość fal EM w próżni :: $c \approx 3 \cdot 10^8$ m/s = 300 000 km/s (taka sama dla wszystkich).
Kolejność widma EM od najdłuższych fal :: radiowe, mikrofale, podczerwień, światło widzialne, nadfiolet, rentgenowskie, gamma.
Która barwa światła ma najdłuższą falę? :: Czerwona (najkrótszą — fioletowa).
Zastosowania podczerwieni :: Piloty, termowizja, noktowizja, ogrzewanie (promienniki), czujniki ruchu.
Zastosowania i zagrożenia UV :: Wytwarzanie witaminy D, sterylizacja, lampy; zagrożenie: oparzenia, nowotwory skóry, uszkodzenie oczu.
Zastosowania promieniowania rentgenowskiego :: Zdjęcia RTG, tomografia komputerowa, kontrola bagażu.
Związek długości fali EM i częstotliwości :: $\lambda = c / f$
Jak zmienia się energia promieniowania wraz ze skracaniem fali? :: Rośnie (rośnie też przenikliwość).
:::

# Doświadczenia: okres i dźwięk {fiz-fale-dosw}

Na konkursie często pojawia się **opis doświadczenia**: cel, przyrządy, przebieg, wyniki, wnioski i źródła niepewności.

## Wyznaczanie okresu i częstotliwości wahadła

1. **Przyrządy:** statyw, nić, mała ciężka kulka, stoper, linijka/miarka.
2. Wychyl kulkę o niewielki kąt (kilka stopni) i puść.
3. Zmierz czas $t$ np. 20 pełnych drgań (zacznij liczyć od „zera” przy pierwszym przejściu).
4. Oblicz $T = t/20$ i $f = 1/T$.
5. Powtórz pomiar kilka razy i oblicz średnią.
6. Badając zależność od długości, zmieniaj tylko $l$, a masę i wychylenie zostaw bez zmian (**zmienia się jedna wielkość naraz**).

**Wnioski:** okres rośnie wraz z długością wahadła, nie zależy od masy kulki ani (przy małych wychyleniach) od amplitudy.

## Wyznaczanie okresu drgań ciężarka na sprężynie

Analogicznie: zawieś ciężarek, odciągnij w dół, puść, zmierz czas np. 10 drgań. Większa masa → dłuższy okres; sztywniejsza sprężyna → krótszy okres.

## Demonstracja dźwięków o różnej częstotliwości

- Linijka przyciśnięta do brzegu stołu: im krótszy wystający fragment, tym wyższy dźwięk.
- Szklanki z różną ilością wody (uderzane): drgania szkła i wody — im więcej wody, tym niższy dźwięk.
- Struna (gumka) napinana mocniej → wyższy dźwięk.
- Generator dźwięku w telefonie: zmiana częstotliwości słyszana jako zmiana wysokości.

::: q open 3 d2
Zaplanuj doświadczenie, w którym sprawdzisz, czy okres drgań wahadła zależy od masy kulki. Podaj przyrządy, przebieg i sposób zmniejszenia niepewności pomiaru.
:: model
Przyrządy: statyw, nić, kilka kulek o różnej masie (ale podobnej wielkości), stoper, miarka. Przebieg: zawieszamy kolejne kulki na nici tej samej długości, wychylamy o ten sam mały kąt, mierzymy czas 20 pełnych drgań, obliczamy $T = t/20$. Zmieniamy tylko masę — długość i wychylenie bez zmian. Pomiary powtarzamy kilka razy i liczymy średnią. Mierzymy wiele drgań, a nie jedno, by zmniejszyć wpływ czasu reakcji.
:: klucz
- 1 pkt: zmiana wyłącznie masy przy stałej długości i stałym (małym) wychyleniu
- 1 pkt: pomiar czasu wielu drgań i obliczenie $T = t/n$
- 1 pkt: powtórzenie pomiarów i średnia lub inny poprawny sposób zmniejszenia niepewności
:::

# Zadania

::: q single 1 d1
Ciało drgające przebyło w ciągu jednego okresu drogę 20 cm. Amplituda drgań wynosi:
- 20 cm
- 10 cm
+ 5 cm
- 40 cm
:: wyj
W czasie jednego okresu ciało przebywa drogę $4A$, więc $A = 20/4 = 5$ cm.
:::

::: q num 1 d1
Struna gitary drga z częstotliwością 440 Hz. Ile pełnych drgań wykona w ciągu 0,5 s?
:: ans 220
:: wyj
$n = f \cdot t = 440 \cdot 0{,}5 = 220$.
:::

::: q num 2 d2
Wahadło A ma długość 1 m, a wahadło B — 4 m (oba na Ziemi, małe wychylenia). Okres wahadła A wynosi 2 s. Oblicz okres wahadła B.
:: ans 4 s
:: wyj
$T \sim \sqrt{l}$: długość wzrosła 4 razy, więc okres rośnie $\sqrt{4} = 2$ razy: $T_B = 4$ s.
:::

::: q multi 2 d2
Które zmiany **wydłużą** okres drgań ciężarka zawieszonego na sprężynie?
+ zawieszenie cięższego ciężarka
- zastąpienie sprężyny sztywniejszą
+ zastąpienie sprężyny bardziej miękką (łatwiej rozciągliwą)
- zwiększenie amplitudy drgań (przy małych drganiach)
:: wyj
$T = 2\pi\sqrt{m/k}$: okres rośnie z masą i maleje ze sztywnością $k$. Nie zależy od amplitudy.
:::

::: q fill 3 d2
Uzupełnij zdania.
W położeniu równowagi wahadło ma [[+największą|najmniejszą]] prędkość. W skrajnym położeniu jego energia kinetyczna jest [[+równa zeru|największa]]. Gdy działają opory ruchu, [[+amplituda|częstotliwość]] drgań stopniowo maleje.
:::

::: q num 2 d2
Odległość między sąsiednimi grzbietami fali na wodzie wynosi 40 cm, a fala rozchodzi się z prędkością 1,2 m/s. Oblicz częstotliwość drgań łódki kołysanej przez tę falę.
:: ans 3 Hz
:: wyj
$f = \frac{v}{\lambda} = \frac{1{,}2\ \text{m/s}}{0{,}4\ \text{m}} = 3\ \text{Hz}$.
:::

::: q num 2 d2
Fala dźwiękowa o długości 0,68 m w powietrzu (340 m/s) przechodzi do wody (1500 m/s). Oblicz długość tej fali w wodzie.
:: ans 3 m
:: wyj
Częstotliwość się nie zmienia: $f = 340/0{,}68 = 500\ \text{Hz}$. W wodzie $\lambda = 1500/500 = 3\ \text{m}$.
:::

::: q num 2 d2
Podczas burzy grzmot usłyszano 6 s po błysku. W jakiej odległości uderzył piorun? Przyjmij prędkość dźwięku 340 m/s, a czas biegu światła pomiń.
:: ans 2040 m
:: wyj
$s = v t = 340 \cdot 6 = 2040\ \text{m} \approx 2\ \text{km}$. (Tu dźwięk biegnie tylko w jedną stronę — to nie echo.)
:::

::: q num 2 d2
Nietoperz wysłał ultradźwięk i odebrał echo od ćmy po 0,02 s. Jak daleko była ćma? (v = 340 m/s)
:: ans 3,4 m
:: wyj
$d = \frac{v t}{2} = \frac{340 \cdot 0{,}02}{2} = 3{,}4\ \text{m}$.
:::

::: q match 4 d2
Dopasuj rodzaj promieniowania do zastosowania.
fale radiowe => łączność radiowa i telewizja
podczerwień => termowizja i piloty
nadfiolet => sterylizacja i powstawanie witaminy D w skórze
promieniowanie rentgenowskie => prześwietlanie kości
=> nagrzewanie potraw w kuchence
:::

::: q tf 4 d2
Oceń prawdziwość zdań.
+ Światło jest falą elektromagnetyczną.
- Fale radiowe w próżni rozchodzą się wolniej niż światło.
+ Ultradźwięki rozchodzą się w powietrzu z taką samą prędkością jak dźwięki słyszalne.
- Głośność dźwięku zależy przede wszystkim od jego częstotliwości.
:: wyj
Wszystkie fale EM mają w próżni prędkość $c$. Prędkość dźwięku zależy od ośrodka, nie od częstotliwości. Głośność zależy od amplitudy (natężenia), a wysokość od częstotliwości.
:::

::: q num 3 d3 tag=woj
Na wykresie EKG zapis przesuwa się z prędkością 25 mm/s. Odległość między kolejnymi szczytami (uderzeniami serca) na taśmie wynosi 20 mm. Oblicz, ile uderzeń wykonuje serce w ciągu minuty.
:: ans 75
:: wyj
Czas między uderzeniami: $T = \frac{20\ \text{mm}}{25\ \text{mm/s}} = 0{,}8\ \text{s}$, $f = 1{,}25\ \text{Hz}$, czyli $1{,}25 \cdot 60 = 75$ uderzeń na minutę.
:::

::: q num 2 d3
Fala na sznurze ma okres 0,25 s i długość 0,6 m. Jaką drogę przebędzie ta fala w ciągu 3 s?
:: ans 7,2 m
:: wyj
$v = \lambda / T = 0{,}6 / 0{,}25 = 2{,}4\ \text{m/s}$, $s = v t = 7{,}2\ \text{m}$.
:::

::: q open 4 d3
Kulkę wahadła o masie 100 g wychylono tak, że uniosła się o 20 cm ponad najniższe położenie, i puszczono. a) Oblicz prędkość kulki w najniższym punkcie (pomiń opory, g = 10 m/s²). b) Wyjaśnij, czy wynik zmieni się dla kulki o masie 200 g.
:: model
a) $E_p = E_k$: $mgh = \frac{mv^2}{2}$, $v = \sqrt{2gh} = \sqrt{2 \cdot 10 \cdot 0{,}2} = 2\ \text{m/s}$.
b) Nie zmieni się — masa skraca się w równaniu, prędkość zależy tylko od wysokości (i $g$).
:: klucz
- 1 pkt: zastosowanie zasady zachowania energii $mgh = mv^2/2$
- 1 pkt: poprawny wynik 2 m/s
- 2 pkt: poprawne wyjaśnienie, że masa się skraca, więc prędkość się nie zmieni
:::

::: q single 1 d2
Pierwsze wahadło wykonuje 30 drgań na minutę, drugie ma okres 1,5 s. Które zdanie jest prawdziwe?
- Oba mają ten sam okres.
+ Pierwsze ma dłuższy okres niż drugie.
- Drugie ma mniejszą częstotliwość niż pierwsze.
- Pierwsze ma częstotliwość 30 Hz.
:: wyj
Pierwsze: $T = 60/30 = 2$ s ($f = 0{,}5$ Hz), drugie: $T = 1{,}5$ s ($f \approx 0{,}67$ Hz). Pierwsze ma dłuższy okres i mniejszą częstotliwość.
:::
