---
id: chem-obliczenia-woj
title: Obliczenia — stężenie molowe, hydraty, wzory związków
stage: woj
order: 12
beyond: tak
summary: Stężenie molowe, przeliczanie stężeń, rozcieńczanie, zatężanie i mieszanie roztworów, reakcje w roztworach, hydraty, ustalanie wzoru związku organicznego ze spalania.
---

# Stężenie molowe {chem-cm}

**Stężenie molowe** to liczba moli substancji rozpuszczonej w **1 dm³ roztworu** (nie rozpuszczalnika!):

$$C_m = \frac{n}{V}\qquad \left[\frac{\text{mol}}{\text{dm}^3}\right] \qquad n = \frac{m}{M}$$

::: warn
Objętość zawsze w **dm³**: $250\ \text{cm}^3 = 0{,}25\ \text{dm}^3$. Objętość roztworu to nie suma objętości wody i substancji.
:::

## Przeliczanie stężeń

Weź **1 dm³ roztworu** (1000 cm³). Jego masa to $m_r = 1000 \cdot d$ (gęstość w g/cm³), masa substancji $m_s = \frac{C_p \cdot m_r}{100\%}$, liczba moli $n = \frac{m_s}{M}$. Stąd:

$$C_m = \frac{C_p \cdot d \cdot 1000}{100\% \cdot M} \qquad C_p = \frac{C_m \cdot M \cdot 100\%}{1000 \cdot d}$$

::: ex Przykład 1
Oblicz stężenie molowe 36-procentowego kwasu solnego o gęstości 1,18 g/cm³ (M = 36,5 g/mol).
:: rozw
1 dm³ roztworu: $m_r = 1180\ \text{g}$, $m_{HCl} = 0{,}36 \cdot 1180 = 424{,}8\ \text{g}$, $n = \frac{424{,}8}{36{,}5} \approx 11{,}64\ \text{mol}$. $C_m \approx 11{,}6\ \tfrac{\text{mol}}{\text{dm}^3}$.
:::

## Rozcieńczanie i zatężanie

Przy dolewaniu wody (rozcieńczaniu) lub odparowaniu wody (zatężaniu) **liczba moli substancji się nie zmienia**:
$$C_1 V_1 = C_2 V_2$$

## Mieszanie roztworów tej samej substancji

Liczby moli się sumują (zakładamy, że objętości się sumują):
$$C_m = \frac{C_1V_1 + C_2V_2}{V_1 + V_2}$$

::: ex Przykład 2
Zmieszano 200 cm³ roztworu NaOH o stężeniu 0,5 mol/dm³ i 300 cm³ roztworu NaOH o stężeniu 2 mol/dm³. Oblicz stężenie molowe otrzymanego roztworu.
:: rozw
$n = 0{,}2 \cdot 0{,}5 + 0{,}3 \cdot 2 = 0{,}1 + 0{,}6 = 0{,}7\ \text{mol}$, $V = 0{,}5\ \text{dm}^3$, $C_m = 1{,}4\ \tfrac{\text{mol}}{\text{dm}^3}$.
:::

## Reakcje między roztworami

Liczbę moli reagenta w roztworze liczymy z $n = C_m \cdot V$, a dalej — ze stosunku molowego z równania.

::: ex Przykład 3 — zobojętnianie
Ile cm³ kwasu siarkowego(VI) o stężeniu 0,1 mol/dm³ potrzeba do zobojętnienia 50 cm³ roztworu NaOH o stężeniu 0,2 mol/dm³?
:: rozw
~H2SO4 + 2NaOH -> Na2SO4 + 2H2O~. $n_{NaOH} = 0{,}05 \cdot 0{,}2 = 0{,}01$ mol, więc $n_{H_2SO_4} = 0{,}005$ mol, $V = \frac{0{,}005}{0{,}1} = 0{,}05\ \text{dm}^3 = 50\ \text{cm}^3$.
:::

::: ex Przykład 4 — który reagent jest w nadmiarze
Zmieszano 100 cm³ HCl o stężeniu 0,3 mol/dm³ i 100 cm³ NaOH o stężeniu 0,2 mol/dm³. Jaki odczyn ma roztwór i jakie jest stężenie molowe substancji w nadmiarze?
:: rozw
$n_{HCl} = 0{,}03$ mol, $n_{NaOH} = 0{,}02$ mol, reagują 1 : 1 → zostaje 0,01 mol HCl w 0,2 dm³: $C_m = 0{,}05\ \tfrac{\text{mol}}{\text{dm}^3}$, odczyn **kwasowy**.
:::

::: widget conc {"mode":"conv"}
:::

::: fiszki
Definicja stężenia molowego :: Liczba moli substancji w 1 dm³ roztworu: $C_m = n/V$.
Jednostka stężenia molowego :: mol/dm³ (czasem zapisywana M)
Przeliczanie Cp na Cm :: $C_m = \frac{C_p \cdot d \cdot 1000}{100\% \cdot M}$ (d w g/cm³)
Co się nie zmienia przy rozcieńczaniu roztworu? :: Liczba moli (i masa) substancji rozpuszczonej.
Wzór na rozcieńczanie :: $C_1V_1 = C_2V_2$
Stężenie molowe po zmieszaniu dwóch roztworów tej samej substancji :: $C_m = \frac{C_1V_1 + C_2V_2}{V_1 + V_2}$
Ile moli NaOH jest w 250 cm³ roztworu 0,4 mol/dm³? :: $n = 0{,}4 \cdot 0{,}25 = 0{,}1$ mol
Jak obliczyć liczbę moli substancji w roztworze o znanym Cm? :: $n = C_m \cdot V$ (V w dm³).
:::

# Hydraty {chem-hydraty}

**Hydraty** to sole zawierające w krysztale cząsteczki **wody krystalizacyjnej**, np. ~CuSO4·5H2O~ (siarczan(VI) miedzi(II)—woda (1/5), niebieski), ~Na2CO3·10H2O~ (soda krystaliczna), ~CaSO4·2H2O~ (gips). Podczas ogrzewania hydraty tracą wodę: ~CuSO4·5H2O -> CuSO4 + 5H2O~ (biały bezwodny ~CuSO4~ — wykrywanie wody: znów niebieszczeje).

::: def Masa molowa hydratu
$M_{hydratu} = M_{soli\ bezw.} + x \cdot 18$, np. $M_{CuSO_4 \cdot 5H_2O} = 160 + 5 \cdot 18 = 250\ \tfrac{\text{g}}{\text{mol}}$.
Zawartość soli bezwodnej w hydracie: $\frac{160}{250} = 64\%$.
:::

## Stężenie roztworu otrzymanego z hydratu

Po rozpuszczeniu hydratu **woda krystalizacyjna staje się częścią rozpuszczalnika**. Do stężenia liczymy tylko **sól bezwodną**:

$$m_{soli} = m_{hydratu} \cdot \frac{M_{soli}}{M_{hydratu}} \qquad C_p = \frac{m_{soli}}{m_{hydratu} + m_{wody}} \cdot 100\%$$

::: ex Przykład 1
W 175 g wody rozpuszczono 25 g ~CuSO4·5H2O~. Oblicz stężenie procentowe roztworu.
:: rozw
$m_{CuSO_4} = 25 \cdot \frac{160}{250} = 16\ \text{g}$, $m_r = 200\ \text{g}$, $C_p = \frac{16}{200} \cdot 100\% = 8\%$.
:::

::: ex Przykład 2 — ustalanie liczby cząsteczek wody (typ konkursowy)
Próbkę hydratu ~MgSO4·xH2O~ o masie 24,6 g wyprażono do stałej masy, otrzymując 12,0 g soli bezwodnej. Ustal wzór hydratu (Mg = 24, S = 32, O = 16, H = 1).
:: rozw
$n_{MgSO_4} = \frac{12{,}0}{120} = 0{,}1$ mol, $m_{H_2O} = 24{,}6 - 12{,}0 = 12{,}6$ g, $n_{H_2O} = 0{,}7$ mol. Stosunek $1 : 7$ → ~MgSO4·7H2O~ (sól gorzka).
:::

::: ex Przykład 3 — hydrat i zadane stężenie
Ile gramów ~Na2CO3·10H2O~ trzeba rozpuścić w wodzie, aby otrzymać 500 g roztworu o stężeniu 5,3%? (Na = 23, C = 12, O = 16, H = 1)
:: rozw
Potrzeba $m_{Na_2CO_3} = 0{,}053 \cdot 500 = 26{,}5$ g, czyli $0{,}25$ mol. Tyle samo moli hydratu: $0{,}25 \cdot 286 = 71{,}5$ g hydratu (i $500 - 71{,}5 = 428{,}5$ g wody).
:::

::: fiszki
Co to jest hydrat? :: Sól zawierająca w krysztale cząsteczki wody krystalizacyjnej, np. ~CuSO4·5H2O~.
Masa molowa CuSO4·5H2O :: 250 g/mol (160 + 90)
Masa molowa Na2CO3·10H2O :: 286 g/mol (106 + 180)
Co dzieje się z wodą krystalizacyjną po rozpuszczeniu hydratu? :: Staje się częścią rozpuszczalnika.
Jak obliczyć masę soli bezwodnej w hydracie? :: $m_{soli} = m_{hydratu} \cdot M_{soli} / M_{hydratu}$
Wykrywanie wody bezwodnym CuSO4 :: Biały bezwodny siarczan miedzi(II) niebieszczeje (powstaje hydrat).
Jak ustalić x w hydracie z prażenia? :: Policzyć mole soli bezwodnej i mole wody (ubytek masy / 18) i wyznaczyć ich stosunek.
:::

# Ustalanie wzoru związku ze spalania {chem-wzor-spalanie}

Spalając znaną masę związku organicznego i mierząc masy powstałego ~CO2~ i ~H2O~, można ustalić jego wzór.

::: tip Schemat postępowania
1. Cały węgiel ze związku przechodzi do ~CO2~: $m_C = m_{CO_2} \cdot \frac{12}{44}$.
2. Cały wodór przechodzi do ~H2O~: $m_H = m_{H_2O} \cdot \frac{2}{18}$.
3. Jeśli $m_C + m_H <$ masa próbki — różnica to **tlen**: $m_O = m_{próbki} - m_C - m_H$.
4. Oblicz liczby moli $n_C, n_H, n_O$ i ich **najprostszy stosunek całkowity** → **wzór empiryczny** (elementarny).
5. Jeśli znasz masę molową (z gęstości gazu, z treści), wyznacz **wzór rzeczywisty**: $k = \frac{M}{M_{empiryczny}}$.
:::

::: ex Przykład 1
Spalono 2,3 g związku organicznego i otrzymano 4,4 g ~CO2~ oraz 2,7 g ~H2O~. Masa molowa związku wynosi 46 g/mol. Ustal wzór.
:: rozw
$m_C = 4{,}4 \cdot \frac{12}{44} = 1{,}2$ g, $m_H = 2{,}7 \cdot \frac{2}{18} = 0{,}3$ g, $m_O = 2{,}3 - 1{,}5 = 0{,}8$ g.
$n_C = 0{,}1$, $n_H = 0{,}3$, $n_O = 0{,}05$ → stosunek $2 : 6 : 1$ → ~C2H6O~ (M = 46 g/mol) — to wzór rzeczywisty, np. etanol.
:::

::: ex Przykład 2 — węglowodór
Spalono 0,7 g węglowodoru i otrzymano 2,2 g ~CO2~ i 0,9 g ~H2O~. Gęstość par tego węglowodoru (warunki normalne) wynosi 3,125 g/dm³. Ustal wzór i podaj możliwe izomery łańcuchowe.
:: rozw
$m_C = 0{,}6$ g ($0{,}05$ mol), $m_H = 0{,}1$ g ($0{,}1$ mol) — suma 0,7 g, tlenu brak. Stosunek $1 : 2$ → ~CH2~ (14 g/mol). $M = 3{,}125 \cdot 22{,}4 = 70$ g/mol → $k = 5$ → ~C5H10~ (alken, np. pent-1-en, pent-2-en, 2-metylobut-1-en…).
:::

## Wzór z innych reakcji

Ten sam sposób myślenia stosuje się do **rozkładu** związków (np. ubytek masy przy prażeniu węglanu lub wodorotlenku) i do reakcji z znanym reagentem (np. ilość bromu przyłączonego do węglowodoru wskazuje liczbę wiązań wielokrotnych).

::: ex Przykład 3 — z addycji bromu
0,1 mola węglowodoru przyłączyło 32 g bromu. Jaki to może być węglowodór?
:: rozw
$n_{Br_2} = \frac{32}{160} = 0{,}2$ mol, czyli 2 mole ~Br2~ na mol węglowodoru → jedno wiązanie potrójne (alkin) albo dwa podwójne.
:::

::: fiszki
Jak obliczyć masę węgla z masy CO2? :: $m_C = m_{CO_2} \cdot 12/44$
Jak obliczyć masę wodoru z masy H2O? :: $m_H = m_{H_2O} \cdot 2/18$
Skąd wiadomo, że związek zawiera tlen? :: Gdy suma mas C i H jest mniejsza od masy próbki.
Co to jest wzór empiryczny (elementarny)? :: Najprostszy stosunek liczb atomów pierwiastków w związku.
Jak przejść od wzoru empirycznego do rzeczywistego? :: Podzielić masę molową związku przez masę wzoru empirycznego i pomnożyć indeksy przez wynik.
Masa molowa gazu z gęstości (warunki normalne) :: $M = d \cdot 22{,}4\ \text{dm}^3/\text{mol}$
Ile moli Br2 przyłącza mol alkinu (całkowita addycja)? :: 2 mole.
:::

# Zadania

::: q num 2 d2
W 200 cm³ roztworu znajduje się 4 g NaOH (M = 40 g/mol). Oblicz stężenie molowe.
:: ans 0,5 mol/dm³
:::

::: q num 2 d2
Ile cm³ wody trzeba dodać do 50 cm³ roztworu kwasu o stężeniu 2 mol/dm³, aby otrzymać roztwór 0,5 mol/dm³?
:: ans 150 cm³
:: wyj
$V_2 = \frac{2 \cdot 50}{0{,}5} = 200\ \text{cm}^3$, wody: $200 - 50 = 150\ \text{cm}^3$.
:::

::: q num 3 d3
Oblicz stężenie molowe roztworu ~H2SO4~ o stężeniu 20% i gęstości 1,14 g/cm³ (M = 98 g/mol). Wynik do dwóch miejsc po przecinku.
:: ans 2,33 ±0,02 mol/dm³
:: wyj
$C_m = \frac{20 \cdot 1{,}14 \cdot 1000}{100 \cdot 98} \approx 2{,}33\ \tfrac{\text{mol}}{\text{dm}^3}$.
:::

::: q num 2 d2
W 87,5 g wody rozpuszczono 12,5 g ~CuSO4·5H2O~. Oblicz stężenie procentowe roztworu.
:: ans 8 %
:: wyj
$m_{CuSO_4} = 12{,}5 \cdot \frac{160}{250} = 8$ g, $m_r = 100$ g → 8%.
:::

::: q open 4 d3 tag=woj
Próbkę soli uwodnionej ~Na2CO3·xH2O~ o masie 28,6 g rozpuszczono w 71,4 g wody i otrzymano roztwór o stężeniu 10,6%. Ustal wzór hydratu. (Na = 23, C = 12, O = 16, H = 1)
:: model
$m_r = 100$ g, $m_{Na_2CO_3} = 10{,}6$ g → $n = 0{,}1$ mol. Masa wody krystalizacyjnej: $28{,}6 - 10{,}6 = 18$ g → 1 mol. Stosunek $0{,}1 : 1 = 1 : 10$ → ~Na2CO3·10H2O~.
:: klucz
- 1 pkt: masa roztworu i masa soli bezwodnej
- 1 pkt: liczba moli Na₂CO₃ (0,1 mol)
- 1 pkt: liczba moli wody krystalizacyjnej (1 mol)
- 1 pkt: wzór Na₂CO₃·10H₂O
:::

::: q open 4 d3 tag=woj
Próbkę związku organicznego X o masie 1,8 g spalono, uzyskując 2,64 g ~CO2~ i 1,08 g ~H2O~. Masa molowa X wynosi 60 g/mol. a) Ustal wzór sumaryczny X. b) Podaj wzór półstrukturalny i nazwę kwasu karboksylowego o tym wzorze.
:: model
a) $m_C = 2{,}64 \cdot \frac{12}{44} = 0{,}72$ g (0,06 mol), $m_H = 1{,}08 \cdot \frac{2}{18} = 0{,}12$ g (0,12 mol), $m_O = 1{,}8 - 0{,}84 = 0{,}96$ g (0,06 mol) → ~CH2O~ (30 g/mol), $k = 2$ → ~C2H4O2~.
b) ~CH3COOH~ — kwas etanowy (octowy).
:: klucz
- 1 pkt: masy (lub mole) C i H
- 1 pkt: masa tlenu
- 1 pkt: wzór ~C2H4O2~
- 1 pkt: kwas etanowy ~CH3COOH~
:::

::: q num 2 d3
Zmieszano 150 cm³ roztworu KOH o stężeniu 0,2 mol/dm³ z 50 cm³ roztworu HCl o stężeniu 0,4 mol/dm³. Oblicz stężenie molowe KOH po reakcji (mol/dm³).
:: ans 0,05 mol/dm³
:: wyj
$n_{KOH} = 0{,}03$, $n_{HCl} = 0{,}02$ → zostaje 0,01 mol KOH w 0,2 dm³ → $0{,}05\ \tfrac{\text{mol}}{\text{dm}^3}$ (odczyn zasadowy).
:::

::: q num 2 d2
Ile gramów ~CuSO4·5H2O~ potrzeba do przygotowania 250 cm³ roztworu ~CuSO4~ o stężeniu 0,2 mol/dm³?
:: ans 12,5 g
:: wyj
$n = 0{,}2 \cdot 0{,}25 = 0{,}05$ mol hydratu, $m = 0{,}05 \cdot 250 = 12{,}5$ g.
:::

::: q single 1 d2
Roztwór NaOH o stężeniu 1 mol/dm³ rozcieńczono wodą 4-krotnie (objętość wzrosła 4 razy). Stężenie wynosi teraz:
- 4 mol/dm³
+ 0,25 mol/dm³
- 0,4 mol/dm³
- 0,75 mol/dm³
:::

::: q num 2 d3
0,05 mola węglowodoru przyłączyło całkowicie 1,12 dm³ wodoru (warunki normalne). Ile wiązań podwójnych (lub równoważnie) ma cząsteczka, jeśli wiadomo, że nie ma wiązań potrójnych?
:: ans 1
:: wyj
$n_{H_2} = 0{,}05$ mol — stosunek 1 : 1, więc jedno wiązanie podwójne.
:::
