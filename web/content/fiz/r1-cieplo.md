---
id: fiz-cieplo
title: Zjawiska cieplne
stage: rej
order: 20
summary: Temperatura i skale, energia wewnętrzna i ciepło, przewodnictwo, konwekcja, promieniowanie, ciepło właściwe, przemiany fazowe, bilans cieplny, wykresy T(Q) i Q(t), rozszerzalność termiczna i anomalia wody.
---

# Temperatura, energia wewnętrzna i ciepło {fiz-temperatura}

**Energia wewnętrzna** ciała to suma energii kinetycznej chaotycznego ruchu jego cząsteczek i energii ich wzajemnych oddziaływań. **Temperatura** jest miarą średniej energii kinetycznej ruchu cząsteczek — im wyższa temperatura, tym szybciej poruszają się cząsteczki.

::: def Skale temperatur
- Skala Celsjusza: 0 °C — topnienie lodu, 100 °C — wrzenie wody (pod ciśnieniem normalnym).
- Skala Kelwina (bezwzględna): $T = t + 273$ (dokładnie 273,15). Zero bezwzględne: 0 K = −273 °C.
- **Zmiana** temperatury o 1 °C to zmiana o 1 K: $\Delta T [\text{K}] = \Delta t [°\text{C}]$.
:::

Energię wewnętrzną można zmienić na dwa sposoby:
1. **wykonując pracę** (tarcie, uderzanie, sprężanie gazu — np. nagrzewanie się pompki),
2. **przez przepływ ciepła** — energia przechodzi samorzutnie od ciała cieplejszego do zimniejszego, aż do wyrównania temperatur (**równowaga termiczna**).

**Ciepło** $Q$ to energia przekazana w wyniku różnicy temperatur [J]. Nie mówimy, że ciało „ma ciepło” — ma energię wewnętrzną.

## Sposoby przekazywania ciepła

- **Przewodnictwo** — przekazywanie energii przez zderzenia cząsteczek, bez przemieszczania materii (łyżeczka w gorącej herbacie). Dobre przewodniki: metale; izolatory: powietrze, styropian, wełna, drewno.
- **Konwekcja** — przenoszenie energii przez ruch ogrzanej cieczy lub gazu (ciepłe, mniej gęste unosi się, zimne opada): kaloryfer, bryza, prądy w czajniku.
- **Promieniowanie** — przez fale elektromagnetyczne (podczerwień), także w próżni (ciepło Słońca). Ciała ciemne i matowe lepiej pochłaniają i wysyłają promieniowanie niż jasne i błyszczące.

::: fiszki
Czym jest temperatura w ujęciu cząsteczkowym? :: Miarą średniej energii kinetycznej chaotycznego ruchu cząsteczek.
Energia wewnętrzna :: Suma energii kinetycznej ruchu cząsteczek i energii ich wzajemnych oddziaływań.
Przeliczanie °C na K :: $T = t + 273$
Zero bezwzględne :: 0 K = −273 °C (dokładnie −273,15 °C)
Dwa sposoby zmiany energii wewnętrznej :: Wykonanie pracy i przepływ ciepła.
Co to jest ciepło? :: Energia przekazana między ciałami w wyniku różnicy temperatur.
Przewodnictwo cieplne :: Przekazywanie energii przez zderzenia cząsteczek, bez ruchu materii.
Konwekcja :: Przenoszenie energii przez ruch ogrzanego płynu (cieczy lub gazu).
Promieniowanie cieplne :: Przekazywanie energii przez fale elektromagnetyczne (podczerwień), także w próżni.
Dobre izolatory cieplne :: Powietrze, styropian, wełna, drewno, szkło.
Które ciała lepiej pochłaniają promieniowanie? :: Ciemne i matowe.
:::

# Ciepło właściwe i przemiany fazowe {fiz-cieplo-wlasciwe}

**Ciepło właściwe** $c$ — ilość energii potrzebna do ogrzania 1 kg substancji o 1 °C (1 K):

$$Q = m \cdot c \cdot \Delta T \qquad c = \frac{Q}{m \Delta T}\ \left[\frac{\text{J}}{\text{kg}\cdot°\text{C}}\right]$$

| Substancja | $c$ [J/(kg·°C)] |
|---|---|
| woda | 4200 |
| lód | 2100 |
| aluminium | 900 |
| żelazo, stal | 450 |
| miedź | 385 |
| ołów | 130 |

Duże ciepło właściwe wody sprawia, że morza wolno się nagrzewają i wolno stygną — łagodzą klimat; woda dobrze sprawdza się w chłodnicach i termoforach.

## Przemiany fazowe

| Przemiana | Kierunek | Energia |
|---|---|---|
| topnienie | ciało stałe → ciecz | pobierana |
| krzepnięcie | ciecz → ciało stałe | oddawana |
| parowanie (i wrzenie) | ciecz → gaz | pobierana |
| skraplanie | gaz → ciecz | oddawana |
| sublimacja | ciało stałe → gaz | pobierana |
| resublimacja | gaz → ciało stałe | oddawana |

**Podczas przemiany fazowej temperatura się nie zmienia** (substancje krystaliczne), choć energia jest dostarczana lub oddawana — zużywa się ją na zmianę ułożenia cząsteczek.

- **Ciepło topnienia** $c_t = \frac{Q}{m}$ — energia potrzebna do stopienia 1 kg w temperaturze topnienia. Lód: ok. **335 000 J/kg** (335 kJ/kg).
- **Ciepło parowania** $c_p = \frac{Q}{m}$ — dla wody ok. **2 260 000 J/kg** (w temperaturze wrzenia).

**Parowanie** zachodzi w każdej temperaturze z powierzchni cieczy (szybciej: wyższa temperatura, większa powierzchnia, wiatr, mniejsza wilgotność) i **ochładza** ciecz (pocenie się). **Wrzenie** zachodzi w całej objętości w temperaturze wrzenia, która zależy od ciśnienia (w górach woda wrze poniżej 100 °C, w szybkowarze powyżej).

## Wykresy T(Q) i Q(t)

Na wykresie temperatury od dostarczonego ciepła **T(Q)** podczas ogrzewania lodu:

1. odcinek rosnący — ogrzewanie lodu (nachylenie zależy od $m c$),
2. **odcinek poziomy** w 0 °C — topnienie (jego długość = $m c_t$),
3. odcinek rosnący — ogrzewanie wody (mniej stromy niż dla lodu, bo $c_{wody} > c_{lodu}$),
4. odcinek poziomy w 100 °C — wrzenie (długość = $m c_p$).

Jeśli grzałka ma stałą moc $P$, to **$Q = P \cdot t$** — wykres $Q(t)$ jest linią prostą, a wykres $T(t)$ ma ten sam kształt co $T(Q)$.

::: ex Przykład — ile energii do zamiany lodu w wodę o 20 °C
0,5 kg lodu o temperaturze −10 °C zamieniamy w wodę o temperaturze 20 °C.
:: rozw
$Q_1 = 0{,}5 \cdot 2100 \cdot 10 = 10\,500$ J (ogrzanie lodu), $Q_2 = 0{,}5 \cdot 335\,000 = 167\,500$ J (topnienie), $Q_3 = 0{,}5 \cdot 4200 \cdot 20 = 42\,000$ J (ogrzanie wody). Razem: $220\,000\ \text{J} = 220$ kJ. Najwięcej energii pochłania topnienie!
:::

::: fiszki
Wzór na ciepło przy zmianie temperatury :: $Q = m c \Delta T$
Co to jest ciepło właściwe? :: Energia potrzebna do ogrzania 1 kg substancji o 1 °C.
Ciepło właściwe wody :: 4200 J/(kg·°C)
Ciepło topnienia lodu :: ok. 335 000 J/kg
Ciepło parowania wody :: ok. 2 260 000 J/kg
Jak zmienia się temperatura podczas topnienia lodu? :: Nie zmienia się (0 °C), mimo dostarczania energii.
Sublimacja i resublimacja :: Sublimacja: ciało stałe → gaz; resublimacja: gaz → ciało stałe (np. szron).
Czym różni się parowanie od wrzenia? :: Parowanie — z powierzchni w każdej temperaturze; wrzenie — w całej objętości w temperaturze wrzenia.
Dlaczego parowanie ochładza? :: Uciekają najszybsze cząsteczki, więc średnia energia pozostałych maleje.
Od czego zależy temperatura wrzenia? :: Od ciśnienia (niższe ciśnienie → niższa temperatura wrzenia).
Co oznacza poziomy odcinek na wykresie T(Q)? :: Przemianę fazową (topnienie lub wrzenie).
Związek ciepła z mocą grzałki :: $Q = P \cdot t$
Dlaczego klimat nadmorski jest łagodny? :: Woda ma duże ciepło właściwe — wolno się nagrzewa i wolno stygnie.
:::

# Bilans cieplny {fiz-bilans}

Gdy ciała o różnych temperaturach się stykają (i nie ma strat do otoczenia), **ciepło oddane przez ciało cieplejsze jest równe ciepłu pobranemu przez ciało zimniejsze**:

$$Q_{oddane} = Q_{pobrane}$$
$$m_1 c_1 (t_1 - t_k) = m_2 c_2 (t_k - t_2)$$

gdzie $t_k$ — temperatura końcowa (wspólna). Dla tej samej substancji (np. woda + woda) ciepło właściwe się skraca:
$$t_k = \frac{m_1 t_1 + m_2 t_2}{m_1 + m_2}$$

::: ex Przykład 1 — mieszanie wody
Zmieszano 2 kg wody o temperaturze 80 °C z 3 kg wody o temperaturze 20 °C. Oblicz temperaturę końcową.
:: rozw
$t_k = \frac{2 \cdot 80 + 3 \cdot 20}{5} = \frac{220}{5} = 44\ °\text{C}$.
:::

::: ex Przykład 2 — wyznaczanie ciepła właściwego
Kawałek metalu o masie 0,5 kg ogrzany do 100 °C wrzucono do 1 kg wody o temperaturze 20 °C. Temperatura końcowa wyniosła 24 °C. Oblicz ciepło właściwe metalu.
:: rozw
$0{,}5 \cdot c \cdot (100 - 24) = 1 \cdot 4200 \cdot (24 - 20)$ → $38c = 16\,800$ → $c \approx 442\ \tfrac{\text{J}}{\text{kg}\cdot°\text{C}}$ (prawdopodobnie żelazo/stal).
:::

::: ex Przykład 3 — z topnieniem lodu
Do 1 kg wody o temperaturze 50 °C wrzucono 0,2 kg lodu o temperaturze 0 °C. Oblicz temperaturę końcową.
:: rozw
Najpierw sprawdź, czy cały lód się stopi: potrzeba $0{,}2 \cdot 335\,000 = 67\,000$ J; woda oddając ciepło do 0 °C może dać $1 \cdot 4200 \cdot 50 = 210\,000$ J — wystarczy. Bilans: $1 \cdot 4200 (50 - t_k) = 67\,000 + 0{,}2 \cdot 4200 \cdot t_k$ → $210\,000 - 4200 t_k = 67\,000 + 840 t_k$ → $t_k = \frac{143\,000}{5040} \approx 28{,}4\ °\text{C}$.
:::

::: widget heat
:::

::: fiszki
Zasada bilansu cieplnego :: Ciepło oddane przez ciało cieplejsze = ciepło pobrane przez zimniejsze (bez strat).
Równanie bilansu dla dwóch ciał :: $m_1c_1(t_1 - t_k) = m_2c_2(t_k - t_2)$
Temperatura końcowa po zmieszaniu dwóch porcji wody :: $t_k = \frac{m_1t_1 + m_2t_2}{m_1 + m_2}$
Pierwszy krok w zadaniu z lodem :: Sprawdzić, czy dostępne ciepło wystarczy do stopienia całego lodu.
Do czego służy kalorymetr? :: Do pomiarów ciepła (np. wyznaczania ciepła właściwego) w warunkach ograniczonej wymiany ciepła z otoczeniem.
:::

# Rozszerzalność termiczna {fiz-rozszerzalnosc}

Większość ciał przy ogrzewaniu **zwiększa objętość** (cząsteczki drgają energiczniej i oddalają się od siebie), a przy ochładzaniu — zmniejsza. Najbardziej rozszerzają się gazy, mniej ciecze, najmniej ciała stałe. Masa się nie zmienia, więc przy ogrzewaniu **gęstość maleje**.

**Przykłady i zastosowania:** szczeliny dylatacyjne w mostach i chodnikach, przerwy w szynach (dawniej), zwisające latem przewody elektryczne, termometr cieczowy, **bimetal** (paski dwóch metali o różnej rozszerzalności wyginają się przy ogrzaniu — termostaty, czajniki), pękanie grubej szklanki przy nalaniu wrzątku.

## Anomalia wody

Woda zachowuje się nietypowo: przy ochładzaniu od 4 °C do 0 °C jej objętość **rośnie**. Dlatego:

- **największą gęstość woda ma w temperaturze 4 °C** (ok. 1000 kg/m³),
- lód ma mniejszą gęstość (ok. 900–920 kg/m³) niż woda i **pływa** po niej,
- zbiorniki zamarzają **od góry**; przy dnie zimą utrzymuje się woda o temperaturze ok. 4 °C — organizmy wodne przeżywają,
- zamarzająca woda rozsadza skały (wietrzenie mrozowe), butelki, rury.

::: fiszki
Dlaczego ciała rozszerzają się przy ogrzewaniu? :: Cząsteczki poruszają się energiczniej i średnio oddalają od siebie.
Jak zmienia się gęstość ciała przy ogrzewaniu? :: Maleje (masa stała, objętość rośnie).
Co to jest bimetal? :: Złączone paski dwóch metali o różnej rozszerzalności — wyginają się przy zmianie temperatury (termostaty).
W jakiej temperaturze woda ma największą gęstość? :: 4 °C
Dlaczego lód pływa po wodzie? :: Ma mniejszą gęstość niż woda (anomalia wody).
Dlaczego jeziora zamarzają od góry? :: Najgęstsza woda (4 °C) opada na dno, a chłodniejsza i lód zostają na powierzchni.
Zastosowanie szczelin dylatacyjnych :: Umożliwiają rozszerzanie się mostów i nawierzchni bez pękania.
:::

# Zadania

::: q num 2 d2
Ile energii trzeba dostarczyć, aby 3 kg wody ogrzać od 15 °C do 65 °C? Wynik podaj w kJ.
:: ans 630 kJ
:::

::: q num 2 d2
Grzałka o mocy 500 W ogrzewa 1 kg wody. O ile stopni wzrośnie temperatura wody po 84 s (bez strat)?
:: ans 10 °C
:: wyj
$Q = Pt = 500 \cdot 84 = 42\,000$ J; $\Delta T = \frac{42\,000}{1 \cdot 4200} = 10\ °\text{C}$.
:::

::: q num 2 d2
Zmieszano 0,3 kg wody o temperaturze 90 °C z 0,7 kg wody o temperaturze 10 °C. Oblicz temperaturę końcową.
:: ans 34 °C
:::

::: q num 2 d3
Ile energii (kJ) potrzeba, aby stopić 2 kg lodu o temperaturze 0 °C i otrzymaną wodę ogrzać do 10 °C?
:: ans 754 kJ
:: wyj
$Q = 2 \cdot 335\,000 + 2 \cdot 4200 \cdot 10 = 670\,000 + 84\,000 = 754\,000$ J.
:::

::: q multi 2 d2
Które zjawiska wymagają dostarczenia energii?
+ topnienie
- krzepnięcie
+ sublimacja
- skraplanie
:::

::: q fill 4 d2
Uzupełnij.
Podczas topnienia lodu temperatura mieszaniny lodu i wody [[+nie zmienia się|rośnie|maleje]]. Woda ma największą gęstość w temperaturze [[+4 °C|0 °C|100 °C]]. Metalowa łyżeczka nagrzewa się w herbacie głównie dzięki [[+przewodnictwu|konwekcji|promieniowaniu]]. Ciepło ze Słońca dociera do Ziemi przez [[+promieniowanie|konwekcję|przewodnictwo]].
:::

::: q open 4 d3 tag=rej
Na wykresie T(Q) dla 0,5 kg substancji (początkowo ciało stałe) widać: wzrost temperatury od −20 °C do 0 °C przy dostarczeniu 21 kJ, odcinek poziomy o długości 167,5 kJ, a następnie wzrost od 0 °C do 40 °C przy dostarczeniu 84 kJ. a) Oblicz ciepło właściwe ciała stałego. b) Oblicz ciepło topnienia. c) Oblicz ciepło właściwe cieczy. d) Podaj, co to za substancja.
:: model
a) $c = \frac{21\,000}{0{,}5 \cdot 20} = 2100\ \tfrac{\text{J}}{\text{kg}\cdot°\text{C}}$. b) $c_t = \frac{167\,500}{0{,}5} = 335\,000\ \tfrac{\text{J}}{\text{kg}}$. c) $c = \frac{84\,000}{0{,}5 \cdot 40} = 4200\ \tfrac{\text{J}}{\text{kg}\cdot°\text{C}}$. d) Woda (lód).
:: klucz
- 1 pkt: a
- 1 pkt: b
- 1 pkt: c
- 1 pkt: d
:::

::: q num 3 d3
Do kalorymetru z 0,4 kg wody o temperaturze 20 °C wrzucono 0,1 kg aluminium (c = 900) o temperaturze 100 °C. Oblicz temperaturę końcową (pomiń ciepło pobrane przez kalorymetr). Wynik do 0,1 °C.
:: ans 24,1 ±0,1 °C
:: wyj
$0{,}1 \cdot 900 (100 - t) = 0{,}4 \cdot 4200 (t - 20)$ → $9000 - 90t = 1680t - 33\,600$ → $t = \frac{42\,600}{1770} \approx 24{,}1\ °\text{C}$.
:::

::: q single 1 d1
Temperatura 300 K to w przybliżeniu:
- 573 °C
+ 27 °C
- −27 °C
- 300 °C
:::
