---
id: fiz-optyka
title: Optyka
stage: woj
order: 11
summary: Światło i cień, odbicie, zwierciadła płaskie i kuliste, załamanie i współczynnik załamania, rozszczepienie, soczewki, równania soczewki i zwierciadła, oko, lupa, mikroskop, układy optyczne.
---

# Światło, cień i półcień {fiz-swiatlo}

**Źródła światła** dzielimy na naturalne (Słońce, gwiazdy, błyskawica, świetliki) i sztuczne (żarówka, LED, świeca). Księżyc i planety **nie są źródłami** — tylko odbijają światło Słońca (są ciałami oświetlonymi).

::: def Najważniejsze fakty
- W ośrodku jednorodnym światło rozchodzi się **po liniach prostych** — rysujemy je jako **promienie**.
- Prędkość światła w próżni: $c \approx 300\,000\ \tfrac{\text{km}}{\text{s}} = 3 \cdot 10^8\ \tfrac{\text{m}}{\text{s}}$. W powietrzu prawie taka sama, w wodzie i szkle mniejsza.
- Światło jest **falą elektromagnetyczną** — rozchodzi się także w próżni.
:::

## Cień i półcień

**Cień** to obszar, do którego światło ze źródła w ogóle nie dociera, bo zasłania je ciało nieprzezroczyste. Gdy źródło jest **punktowe** (bardzo małe), powstaje ostry cień. Gdy źródło jest **rozciągłe** (albo są dwa źródła), za przeszkodą powstaje też **półcień** — obszar oświetlony tylko przez część źródła (lub tylko przez jedno z dwóch źródeł).

::: tip Jak rozwiązywać zadania z cieniami
Od **każdego** źródła (albo od krańców rozciągłego źródła) poprowadź proste promienie przez **krawędzie** przeszkody aż do ekranu. Miejsce, do którego nie dociera żaden promień — cień. Miejsce, do którego docierają promienie tylko od części źródeł — półcień. Pozostałe — pełne oświetlenie.
:::

Wielkość cienia rośnie, gdy przeszkoda zbliża się do źródła (albo ekran oddala się od przeszkody). Wynika to z **podobieństwa trójkątów**: jeśli punktowe źródło jest w odległości $a$ od przeszkody o wysokości $h$, a ekran w odległości $b$ od źródła, to wysokość cienia $H = h \cdot \frac{b}{a}$.

::: ex Przykład — cień na ścianie
Lampka (źródło punktowe) stoi 0,5 m od kartki o wysokości 10 cm, a ściana jest 2 m od lampki. Jaka jest wysokość cienia?
:: rozw
Trójkąty podobne: $\frac{H}{h} = \frac{2\ \text{m}}{0{,}5\ \text{m}} = 4$, więc $H = 4 \cdot 10\ \text{cm} = 40\ \text{cm}$.
:::

## Zaćmienia

- **Zaćmienie Słońca** — Księżyc znajduje się między Słońcem a Ziemią (faza **nowiu**); cień Księżyca pada na Ziemię. Tam, gdzie jest cień — zaćmienie całkowite, w półcieniu — częściowe.
- **Zaćmienie Księżyca** — Ziemia znajduje się między Słońcem a Księżycem (faza **pełni**); Księżyc wchodzi w cień Ziemi.

::: q single 1 d1
W jakiej fazie Księżyca może wystąpić zaćmienie Słońca?
+ podczas nowiu
- podczas pełni
- w pierwszej kwadrze
- w każdej fazie
:: wyj
Księżyc musi znaleźć się między Słońcem a Ziemią, czyli zwrócić ku Ziemi stronę nieoświetloną — to nów.
:::

::: fiszki
Czy Księżyc jest źródłem światła? :: Nie — jest ciałem oświetlonym (odbija światło Słońca).
Prędkość światła w próżni :: $c \approx 3 \cdot 10^8$ m/s = 300 000 km/s
Jak rozchodzi się światło w ośrodku jednorodnym? :: Prostoliniowo.
Kiedy powstaje półcień? :: Gdy źródło jest rozciągłe (lub są co najmniej dwa źródła) — obszar oświetlony tylko przez część źródła.
Kiedy powstaje ostry cień bez półcienia? :: Gdy źródło jest punktowe.
Zaćmienie Słońca — układ ciał i faza Księżyca :: Słońce – Księżyc – Ziemia; nów.
Zaćmienie Księżyca — układ ciał i faza Księżyca :: Słońce – Ziemia – Księżyc; pełnia.
Jak zmienia się cień, gdy przedmiot zbliżamy do punktowego źródła? :: Cień na ekranie się powiększa.
:::

# Odbicie światła i zwierciadła płaskie {fiz-odbicie}

Gdy światło pada na granicę dwóch ośrodków, część (albo całość) wraca — to **odbicie**. Powierzchnie gładkie (lustro, spokojna woda) odbijają światło **kierunkowo**, a chropowate (kartka, ściana) — **rozpraszają** je we wszystkie strony. Dzięki rozproszeniu widzimy przedmioty oświetlone z każdego miejsca.

::: def Prawo odbicia
1. Kąt odbicia jest równy kątowi padania: $\beta = \alpha$.
2. Promień padający, promień odbity i **normalna** (prostopadła do powierzchni w punkcie padania) leżą w jednej płaszczyźnie.
:::

::: warn
Kąty padania i odbicia mierzymy **od normalnej**, a nie od powierzchni lustra. Jeśli promień tworzy z lustrem kąt 30°, to kąt padania wynosi 60°.
:::

## Obraz w zwierciadle płaskim

Promienie od punktu przedmiotu po odbiciu rozbiegają się tak, jakby wychodziły z punktu **za lustrem**. Oko „przedłuża” je wstecz — tam widzimy obraz.

::: tip Obraz w zwierciadle płaskim jest
- **pozorny** (powstaje z przedłużeń promieni, nie da się go uzyskać na ekranie),
- **prosty** (nieodwrócony góra–dół),
- **tej samej wielkości** co przedmiot,
- **symetryczny** względem lustra — w tej samej odległości za lustrem, co przedmiot przed nim (zamienia stronę prawą z lewą).
:::

Przydatne fakty:

- Aby zobaczyć się w całości w pionowym lustrze, lustro musi mieć co najmniej **połowę wzrostu** (niezależnie od odległości).
- Jeśli odsuniesz się od lustra o $d$, twój obraz oddali się od ciebie o $2d$.
- **Dwa zwierciadła** ustawione pod kątem $\alpha$ dają $n = \frac{360^\circ}{\alpha} - 1$ obrazów (gdy wynik jest liczbą całkowitą), np. pod kątem 90° — 3 obrazy, pod kątem 60° — 5 obrazów. Zwierciadła równoległe — teoretycznie nieskończenie wiele.
- **Peryskop** to dwa równoległe zwierciadła nachylone pod kątem 45° do osi rury.
- Obrót zwierciadła o kąt $\varphi$ obraca promień odbity o $2\varphi$.

::: ex Przykład — dwa zwierciadła pod kątem prostym
Promień pada na pierwsze z dwóch zwierciadeł ustawionych pod kątem 90° pod kątem padania 30°. Pod jakim kątem pada na drugie zwierciadło i jak biegnie po drugim odbiciu?
:: rozw
Po pierwszym odbiciu promień tworzy z pierwszym zwierciadłem kąt $90^\circ - 30^\circ = 60^\circ$. W trójkącie utworzonym przez promień i oba zwierciadła kąt przy drugim zwierciadle to $180^\circ - 90^\circ - 60^\circ = 30^\circ$ (od powierzchni), więc kąt padania na drugie zwierciadło to $60^\circ$. Po dwóch odbiciach promień wraca **równolegle** do kierunku padania (w przeciwną stronę) — tak działa odblask rowerowy (narożnik zwierciadeł).
:::

::: q num 1 d1
Promień światła tworzy z powierzchnią lustra kąt 25°. Ile wynosi kąt między promieniem padającym a odbitym?
:: ans 130 °
:: wyj
Kąt padania (od normalnej) $= 90^\circ - 25^\circ = 65^\circ$, kąt odbicia też $65^\circ$, więc między promieniami: $65^\circ + 65^\circ = 130^\circ$.
:::

::: fiszki
Prawo odbicia :: Kąt odbicia = kąt padania; promień padający, odbity i normalna leżą w jednej płaszczyźnie.
Od czego mierzymy kąt padania? :: Od normalnej — prostej prostopadłej do powierzchni w punkcie padania.
Czym różni się odbicie od rozproszenia światła? :: Odbicie (kierunkowe) — od powierzchni gładkich; rozproszenie — od chropowatych, we wszystkie strony.
Cechy obrazu w zwierciadle płaskim :: Pozorny, prosty, tej samej wielkości, symetryczny względem lustra (w tej samej odległości za lustrem).
Minimalna wysokość lustra, by zobaczyć się w całości :: Połowa wzrostu (niezależnie od odległości od lustra).
Liczba obrazów w dwóch zwierciadłach pod kątem α :: $n = 360^\circ/\alpha - 1$ (np. 90° → 3 obrazy).
Jak działa peryskop? :: Dwa równoległe zwierciadła nachylone pod kątem 45° przesuwają bieg światła.
O jaki kąt obróci się promień odbity, gdy lustro obrócimy o φ? :: O $2\varphi$.
Co to jest obraz pozorny? :: Obraz powstały z przecięcia przedłużeń promieni — nie można go zobaczyć na ekranie.
:::

# Zwierciadła kuliste {fiz-zwierciadla}

**Zwierciadło kuliste** to fragment powierzchni kuli. Jeśli odbija światło wewnętrzna strona — zwierciadło **wklęsłe** (skupiające), jeśli zewnętrzna — **wypukłe** (rozpraszające).

::: def Elementy zwierciadła kulistego
- **Środek krzywizny** $O$ (lub $C$) — środek kuli, **promień krzywizny** $r$.
- **Oś optyczna** — prosta przez środek krzywizny i środek zwierciadła (wierzchołek).
- **Ognisko** $F$ — punkt, w którym skupiają się po odbiciu promienie biegnące równolegle do osi (dla wypukłego: punkt, z którego zdają się wychodzić).
- **Ogniskowa** $f$ — odległość ogniska od zwierciadła: $f = \frac{r}{2}$.
:::

## Promienie konstrukcyjne (zwierciadło wklęsłe)

1. Promień **równoległy do osi** po odbiciu przechodzi **przez ognisko**.
2. Promień przechodzący **przez ognisko** po odbiciu biegnie **równolegle do osi**.
3. Promień przechodzący **przez środek krzywizny** pada prostopadle i **wraca tą samą drogą**.
4. Promień padający **w wierzchołek** odbija się symetrycznie względem osi.

Do konstrukcji obrazu wystarczą **dwa** z nich, poprowadzone z wierzchołka przedmiotu.

## Obrazy w zwierciadle wklęsłym

| Położenie przedmiotu | Obraz | Położenie obrazu |
|---|---|---|
| $x > 2f$ (dalej niż środek krzywizny) | rzeczywisty, odwrócony, **pomniejszony** | między $F$ a $O$ |
| $x = 2f$ (w środku krzywizny) | rzeczywisty, odwrócony, **tej samej wielkości** | w $O$ |
| $f < x < 2f$ | rzeczywisty, odwrócony, **powiększony** | dalej niż $O$ |
| $x = f$ (w ognisku) | **nie powstaje** — wiązka równoległa | — |
| $x < f$ | **pozorny, prosty, powiększony** | za zwierciadłem |

**Zwierciadło wypukłe** zawsze daje obraz **pozorny, prosty, pomniejszony** (za zwierciadłem, bliżej niż ognisko).

::: widget lens {"mode":"cmirror","x":14,"f":6}
:::

## Równanie zwierciadła (poza podstawą)

$$\frac{1}{f} = \frac{1}{x} + \frac{1}{y} \qquad p = \frac{|y|}{x} = \frac{h'}{h}$$

gdzie $x$ — odległość przedmiotu, $y$ — odległość obrazu od zwierciadła, $h$ i $h'$ — wysokości przedmiotu i obrazu, $p$ — powiększenie.

::: tip Umowa znaków
Obraz rzeczywisty: $y > 0$. Obraz pozorny (za zwierciadłem): $y < 0$. Dla zwierciadła wypukłego ogniskowa jest ujemna: $f < 0$.
:::

::: ex Przykład 1 — obraz rzeczywisty
Przedmiot stoi 30 cm przed zwierciadłem wklęsłym o ogniskowej 10 cm. Gdzie powstanie obraz i jakie ma powiększenie?
:: rozw
$\frac{1}{y} = \frac{1}{10} - \frac{1}{30} = \frac{3 - 1}{30} = \frac{2}{30}$, więc $y = 15\ \text{cm}$. $p = \frac{15}{30} = 0{,}5$ — obraz rzeczywisty, odwrócony, pomniejszony dwukrotnie.
:::

::: ex Przykład 2 — obraz pozorny
Przedmiot stoi 5 cm przed zwierciadłem wklęsłym o ogniskowej 10 cm.
:: rozw
$\frac{1}{y} = \frac{1}{10} - \frac{1}{5} = -\frac{1}{10}$, $y = -10\ \text{cm}$ (obraz pozorny, 10 cm za zwierciadłem). $p = \frac{10}{5} = 2$ — prosty, powiększony dwukrotnie (tak działa lusterko kosmetyczne).
:::

## Zastosowania

- **Wklęsłe:** reflektory i latarki (żarówka w ognisku → wiązka równoległa), lusterka kosmetyczne i dentystyczne (przedmiot bliżej niż $f$ → obraz powiększony), teleskopy zwierciadlane, piece i kuchenki słoneczne, anteny satelitarne (dla fal radiowych).
- **Wypukłe:** lusterka samochodowe, lustra na skrzyżowaniach i w sklepach — dają szerokie pole widzenia (kosztem pomniejszenia obrazu).

::: q single 1 d2
Żarówkę umieszczono w ognisku zwierciadła wklęsłego. Po odbiciu promienie:
- skupiają się w środku krzywizny
+ tworzą wiązkę równoległą do osi optycznej
- skupiają się z powrotem w ognisku
- rozbiegają się, jakby wychodziły ze środka krzywizny
:: wyj
Odwracalność biegu promieni: równoległe skupiają się w ognisku, więc wychodzące z ogniska po odbiciu stają się równoległe — zasada działania reflektora.
:::

::: fiszki
Związek ogniskowej i promienia krzywizny zwierciadła :: $f = r/2$
Promień równoległy do osi po odbiciu od zwierciadła wklęsłego :: Przechodzi przez ognisko.
Promień przechodzący przez środek krzywizny :: Odbija się i wraca tą samą drogą.
Obraz w zwierciadle wklęsłym, gdy x > 2f :: Rzeczywisty, odwrócony, pomniejszony (między F a O).
Obraz w zwierciadle wklęsłym, gdy x = 2f :: Rzeczywisty, odwrócony, tej samej wielkości (w O).
Obraz w zwierciadle wklęsłym, gdy f < x < 2f :: Rzeczywisty, odwrócony, powiększony (dalej niż O).
Obraz w zwierciadle wklęsłym, gdy x < f :: Pozorny, prosty, powiększony (za zwierciadłem).
Przedmiot w ognisku zwierciadła wklęsłego :: Obraz nie powstaje — promienie po odbiciu są równoległe.
Obraz w zwierciadle wypukłym :: Zawsze pozorny, prosty, pomniejszony.
Równanie zwierciadła :: $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$
Powiększenie obrazu :: $p = \frac{|y|}{x} = \frac{h'}{h}$
Znak y dla obrazu pozornego :: Ujemny ($y < 0$).
Gdzie stosuje się zwierciadła wypukłe? :: Lusterka samochodowe, lustra na skrzyżowaniach i w sklepach (szerokie pole widzenia).
Zasada działania reflektora :: Źródło w ognisku zwierciadła wklęsłego → odbita wiązka równoległa.
:::

# Załamanie światła i współczynnik załamania {fiz-zalamanie}

Gdy światło przechodzi z jednego ośrodka do drugiego, w którym ma **inną prędkość**, zmienia kierunek — to **załamanie**. Promień padający **prostopadle** do granicy ośrodków przechodzi bez zmiany kierunku.

::: def Reguły jakościowe
- Do ośrodka **gęstszego optycznie** (światło w nim wolniejsze, np. z powietrza do wody) promień załamuje się **do normalnej**: kąt załamania $\beta$ jest **mniejszy** od kąta padania $\alpha$.
- Do ośrodka **rzadszego optycznie** (np. z wody do powietrza) — **od normalnej**: $\beta > \alpha$.
- Na granicy zawsze część światła się też odbija.
:::

## Współczynnik załamania (poza podstawą)

**Bezwzględny współczynnik załamania** ośrodka mówi, ile razy światło jest w nim wolniejsze niż w próżni:

$$n = \frac{c}{v}$$

| Ośrodek | $n$ (przybliżenie) | prędkość światła |
|---|---|---|
| próżnia, powietrze | 1,00 | 300 000 km/s |
| woda | 1,33 | ok. 225 000 km/s |
| szkło | ok. 1,5 | ok. 200 000 km/s |
| diament | 2,42 | ok. 124 000 km/s |

**Względny współczynnik załamania** ośrodka 2 względem ośrodka 1:
$$n_{2,1} = \frac{n_2}{n_1} = \frac{v_1}{v_2}$$

::: note Prawo załamania (prawo Snella) — dla chętnych
$$\frac{\sin\alpha}{\sin\beta} = \frac{v_1}{v_2} = \frac{n_2}{n_1}$$
Sinus kąta ostrego w trójkącie prostokątnym to stosunek przyprostokątnej leżącej naprzeciw kąta do przeciwprostokątnej. Przydatne: $\sin 30^\circ = \frac{1}{2}$, $\sin 45^\circ = \frac{\sqrt{2}}{2}$, $\sin 60^\circ = \frac{\sqrt{3}}{2}$, $\sin 90^\circ = 1$.
:::

::: widget refraction {"n1":1,"n2":1.33}
:::

## Całkowite wewnętrzne odbicie

Gdy światło przechodzi z ośrodka **gęstszego do rzadszego**, kąt załamania jest większy od kąta padania. Przy pewnym kącie padania — **kącie granicznym** $\alpha_{gr}$ — kąt załamania osiąga 90°. Dla jeszcze większych kątów światło w ogóle nie wychodzi — **całe się odbija**. Dla granicy ośrodka o współczynniku $n$ z powietrzem: $\sin\alpha_{gr} = \frac{1}{n}$ (woda: ok. 49°, szkło: ok. 42°, diament: ok. 24°).

**Zastosowania:** światłowody (internet, endoskopy medyczne), pryzmaty w lornetkach i peryskopach, blask oszlifowanego diamentu.

## Skutki załamania w życiu codziennym

- Łyżeczka w szklance wydaje się „złamana”.
- Dno basenu wydaje się płytsze, niż jest naprawdę (promienie wychodzące z wody załamują się od normalnej, a oko przedłuża je wstecz).
- Miraże na rozgrzanej drodze (załamanie w warstwach powietrza o różnej temperaturze).

::: q num 1 d2
Prędkość światła w pewnym szkle wynosi 200 000 km/s. Oblicz współczynnik załamania tego szkła (c = 300 000 km/s).
:: ans 1,5
:: wyj
$n = \frac{c}{v} = \frac{300\,000}{200\,000} = 1{,}5$.
:::

::: fiszki
Kiedy promień światła nie zmienia kierunku na granicy ośrodków? :: Gdy pada prostopadle do tej granicy.
Jak załamuje się światło przechodzące do ośrodka gęstszego optycznie? :: Do normalnej — kąt załamania mniejszy od kąta padania.
Bezwzględny współczynnik załamania :: $n = c/v$ — ile razy światło w ośrodku jest wolniejsze niż w próżni.
Współczynnik załamania wody i szkła :: woda ≈ 1,33; szkło ≈ 1,5 (diament 2,42).
Względny współczynnik załamania ośrodka 2 względem 1 :: $n_{2,1} = n_2/n_1 = v_1/v_2$
Prawo załamania (Snella) :: $\frac{\sin\alpha}{\sin\beta} = \frac{v_1}{v_2} = \frac{n_2}{n_1}$
Warunki całkowitego wewnętrznego odbicia :: Światło przechodzi z ośrodka gęstszego do rzadszego, a kąt padania jest większy od granicznego.
Wzór na kąt graniczny (ośrodek → powietrze) :: $\sin\alpha_{gr} = 1/n$
Zastosowania całkowitego wewnętrznego odbicia :: Światłowody, endoskopy, pryzmaty w lornetkach i peryskopach, blask diamentu.
Dlaczego basen wydaje się płytszy? :: Światło wychodzące z wody załamuje się od normalnej; oko przedłuża promienie wstecz i widzi dno wyżej.
:::

# Rozszczepienie światła i barwy {fiz-barwy}

**Światło białe** (słoneczne, z żarówki) jest **mieszaniną barw**. W pryzmacie światło białe ulega **rozszczepieniu**, bo współczynnik załamania szkła jest trochę inny dla każdej barwy: **najmniej załamuje się światło czerwone, najbardziej fioletowe**. Na ekranie powstaje **widmo**: czerwony, pomarańczowy, żółty, zielony, niebieski, (indygo), fioletowy.

- Pryzmat odchyla promienie **w stronę swojej podstawy** (grubszej części).
- **Światło jednobarwne (monochromatyczne)**, np. z lasera, w pryzmacie się załamuje, ale **nie rozszczepia**.
- **Tęcza** powstaje dzięki rozszczepieniu i odbiciu światła słonecznego w kroplach wody; widzimy ją, stojąc tyłem do Słońca.
- Barwy widma po złożeniu (np. soczewką albo wirującym krążkiem Newtona) dają z powrotem światło białe.

## Barwy ciał

- Ciało **nieprzezroczyste** ma barwę światła, które **odbija** (resztę pochłania). Czerwone jabłko odbija głównie czerwień.
- Ciało **białe** odbija wszystkie barwy, **czarne** pochłania prawie wszystkie (dlatego czarne ubranie bardziej nagrzewa się na słońcu).
- Ciało **przezroczyste** ma barwę światła, które **przepuszcza**: czerwona szybka (filtr) przepuszcza tylko czerwień.
- Czerwony przedmiot oświetlony **zielonym** światłem wydaje się **czarny** — nie ma czego odbić.

::: q single 1 d2
Białą kartkę z napisem wykonanym czerwonym flamastrem oglądamy przez czerwony filtr. Co zobaczymy?
- czerwony napis na białym tle
- czarny napis na czerwonym tle
+ prawie niewidoczny napis — wszystko jest czerwone
- biały napis na czarnym tle
:: wyj
Filtr przepuszcza tylko czerwień. Białe tło odbija m.in. czerwień, a napis też odbija czerwień — oba wyglądają tak samo czerwono, napis „znika”.
:::

::: fiszki
Która barwa najbardziej załamuje się w pryzmacie? :: Fioletowa (najmniej — czerwona).
Kolejność barw w widmie światła białego :: Czerwony, pomarańczowy, żółty, zielony, niebieski, (indygo), fioletowy.
W którą stronę pryzmat odchyla światło? :: W stronę swojej podstawy.
Czy światło lasera ulega rozszczepieniu w pryzmacie? :: Nie — jest jednobarwne (załamuje się, ale się nie rozszczepia).
Dlaczego ciało ma określoną barwę? :: Odbija (lub przepuszcza) światło tej barwy, a pozostałe pochłania.
Jak wygląda czerwony przedmiot w zielonym świetle? :: Czarny — nie ma czerwieni do odbicia.
Warunki obserwacji tęczy :: Słońce za plecami obserwatora, krople wody (deszcz) przed nim.
:::

# Soczewki i równanie soczewki {fiz-soczewki}

**Soczewka** to przezroczyste ciało (najczęściej szkło lub plastik) ograniczone powierzchniami kulistymi. W powietrzu:

- soczewki **wypukłe** (grubsze w środku) są **skupiające**,
- soczewki **wklęsłe** (cieńsze w środku) są **rozpraszające**.

::: def Pojęcia
- **Oś optyczna** — prosta przechodząca przez środki krzywizn powierzchni soczewki.
- **Środek optyczny** — punkt w środku soczewki; promienie przechodzące przez niego nie zmieniają kierunku (dla cienkiej soczewki).
- **Ognisko** $F$ — punkt, w którym skupiają się promienie równoległe do osi (dla rozpraszającej — punkt, z którego zdają się wychodzić). Cienka soczewka ma **dwa ogniska**, po obu stronach, w tej samej odległości $f$.
- **Zdolność skupiająca** $Z = \frac{1}{f}$, jednostka **dioptria** $1\ \text{D} = \frac{1}{\text{m}}$ (ogniskowa w metrach!). Dla soczewki rozpraszającej $Z < 0$.
:::

Im bardziej wypukłe powierzchnie i im większy współczynnik załamania materiału, tym krótsza ogniskowa i większa zdolność skupiająca. Zdolności skupiające cienkich soczewek złożonych razem **dodają się**: $Z = Z_1 + Z_2$.

::: warn
Soczewka skupiająca w powietrzu może być rozpraszająca w ośrodku, który ma **większy** współczynnik załamania niż szkło soczewki. O działaniu decyduje różnica współczynników, nie sam kształt.
:::

## Promienie konstrukcyjne

**Soczewka skupiająca:**
1. Promień **równoległy do osi** po przejściu przechodzi **przez ognisko** po drugiej stronie.
2. Promień przez **środek optyczny** — bez zmiany kierunku.
3. Promień przez **ognisko** po stronie przedmiotu — po przejściu biegnie **równolegle do osi**.

**Soczewka rozpraszająca:**
1. Promień równoległy do osi po przejściu biegnie tak, **jakby wychodził z ogniska** po stronie przedmiotu (rysujemy przedłużenie przerywaną linią).
2. Promień przez środek optyczny — bez zmiany kierunku.

## Obrazy w soczewce skupiającej

| Położenie przedmiotu | Cechy obrazu | Przykład zastosowania |
|---|---|---|
| $x > 2f$ | rzeczywisty, odwrócony, **pomniejszony**, $f < y < 2f$ | aparat fotograficzny, oko |
| $x = 2f$ | rzeczywisty, odwrócony, **tej samej wielkości**, $y = 2f$ | kopiowanie 1:1 |
| $f < x < 2f$ | rzeczywisty, odwrócony, **powiększony**, $y > 2f$ | projektor, rzutnik, obiektyw mikroskopu |
| $x = f$ | **nie powstaje** (promienie równoległe) | — |
| $x < f$ | **pozorny, prosty, powiększony**, po stronie przedmiotu | lupa, okular |

**Soczewka rozpraszająca** zawsze daje obraz **pozorny, prosty, pomniejszony** (po stronie przedmiotu, bliżej niż ognisko).

::: widget lens {"mode":"lens","x":9,"f":6}
:::

## Równanie soczewki (poza podstawą)

$$\frac{1}{f} = \frac{1}{x} + \frac{1}{y} \qquad p = \frac{|y|}{x} = \frac{h'}{h}$$

Umowa znaków jak dla zwierciadeł: obraz rzeczywisty — $y > 0$ (po drugiej stronie soczewki), obraz pozorny — $y < 0$; soczewka rozpraszająca — $f < 0$. Z równania wynika wygodny wzór: $y = \frac{x f}{x - f}$.

::: ex Przykład 1
Świecę ustawiono 15 cm od soczewki skupiającej o ogniskowej 10 cm. Gdzie trzeba ustawić ekran, aby zobaczyć ostry obraz? Jakie jest powiększenie?
:: rozw
$y = \frac{x f}{x - f} = \frac{15 \cdot 10}{15 - 10} = 30\ \text{cm}$. $p = \frac{30}{15} = 2$ — obraz rzeczywisty, odwrócony, dwukrotnie powiększony.
:::

::: ex Przykład 2 — zadanie typu konkursowego
Odległość przedmiotu od jego obrazu rzeczywistego, otrzymanego za pomocą soczewki skupiającej, wynosi 90 cm, a obraz jest dwukrotnie powiększony. Oblicz ogniskową.
:: rozw
$x + y = 90$ i $y = 2x$, więc $x = 30\ \text{cm}$, $y = 60\ \text{cm}$. $\frac{1}{f} = \frac{1}{30} + \frac{1}{60} = \frac{3}{60}$, czyli $f = 20\ \text{cm}$.
:::

::: ex Przykład 3 — soczewka rozpraszająca
Przedmiot stoi 12 cm od soczewki rozpraszającej o ogniskowej 6 cm ($f = -6$ cm).
:: rozw
$\frac{1}{y} = \frac{1}{f} - \frac{1}{x} = -\frac{1}{6} - \frac{1}{12} = -\frac{3}{12}$, $y = -4\ \text{cm}$ — obraz pozorny, 4 cm od soczewki po stronie przedmiotu, $p = \frac{4}{12} = \frac{1}{3}$ (pomniejszony, prosty).
:::

::: q single 1 d2
Na ekranie otrzymano ostry obraz świecy, dwukrotnie powiększony. Gdzie stała świeca?
- dalej niż w podwójnej ogniskowej
+ między ogniskiem a podwójną ogniskową
- w ognisku
- bliżej soczewki niż ognisko
:: wyj
Obraz na ekranie jest rzeczywisty; powiększony obraz rzeczywisty daje tylko przedmiot w zakresie $f < x < 2f$.
:::

::: fiszki
Jakie soczewki są skupiające w powietrzu? :: Wypukłe — grubsze w środku niż na brzegach.
Zdolność skupiająca soczewki :: $Z = 1/f$ (f w metrach), jednostka dioptria D.
Znak zdolności skupiającej soczewki rozpraszającej :: Ujemny ($Z < 0$).
Zdolność skupiająca dwóch złożonych cienkich soczewek :: $Z = Z_1 + Z_2$
Promień przez środek optyczny soczewki :: Nie zmienia kierunku.
Promień równoległy do osi po przejściu przez soczewkę skupiającą :: Przechodzi przez ognisko po drugiej stronie.
Promień przez ognisko (przed soczewką skupiającą) :: Po przejściu biegnie równolegle do osi.
Soczewka skupiająca, x > 2f — obraz :: Rzeczywisty, odwrócony, pomniejszony (aparat, oko).
Soczewka skupiająca, f < x < 2f — obraz :: Rzeczywisty, odwrócony, powiększony (projektor).
Soczewka skupiająca, x < f — obraz :: Pozorny, prosty, powiększony (lupa).
Soczewka skupiająca, x = 2f — obraz :: Rzeczywisty, odwrócony, tej samej wielkości, y = 2f.
Obraz w soczewce rozpraszającej :: Zawsze pozorny, prosty, pomniejszony.
Równanie soczewki :: $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$
Wzór na odległość obrazu z równania soczewki :: $y = \frac{x f}{x - f}$
Czy soczewka skupiająca zawsze skupia światło? :: Nie — w ośrodku o większym współczynniku załamania niż jej materiał działa rozpraszająco.
:::

# Oko i wady wzroku {fiz-oko}

Oko działa jak aparat fotograficzny. Światło przechodzi przez **rogówkę**, **źrenicę** (otwór w **tęczówce**, regulujący ilość światła), **soczewkę** i **ciało szkliste**, a obraz powstaje na **siatkówce**, gdzie znajdują się komórki światłoczułe: **czopki** (widzenie barw, przy dobrym świetle; najwięcej w **plamce żółtej**) i **pręciki** (widzenie przy słabym świetle, czarno-białe). W miejscu wyjścia nerwu wzrokowego nie ma receptorów — to **plamka ślepa**.

::: tip Obraz na siatkówce jest
**rzeczywisty, odwrócony i pomniejszony** (przedmioty są dalej niż $2f$ układu optycznego oka). Mózg „odwraca” go w odbiorze.
:::

**Akomodacja** — zmiana kształtu (a więc ogniskowej) soczewki dzięki mięśniom rzęskowym, aby ostry obraz bliskich i dalekich przedmiotów zawsze powstawał na siatkówce. Przy patrzeniu z bliska soczewka staje się bardziej wypukła (większa zdolność skupiająca). **Odległość dobrego widzenia** dla zdrowego oka to ok. **25 cm**.

## Wady wzroku

| Wada | Gdzie powstaje obraz dalekich/bliskich przedmiotów | Przyczyna | Korekcja |
|---|---|---|---|
| **krótkowzroczność** | obraz dalekich przedmiotów **przed** siatkówką | gałka oczna za długa lub układ zbyt silnie skupia | soczewki **rozpraszające** ($Z < 0$, „minusy”) |
| **dalekowzroczność** | obraz bliskich przedmiotów **za** siatkówką | gałka za krótka lub układ za słabo skupia | soczewki **skupiające** ($Z > 0$, „plusy”) |
| **starczowzroczność** | trudność z widzeniem z bliska | soczewka traci elastyczność (słabsza akomodacja) | okulary skupiające do czytania |

::: q single 1 d1
Okulary o zdolności skupiającej −2 D nosi osoba, która:
+ jest krótkowzroczna i ma soczewki o ogniskowej 0,5 m
- jest dalekowzroczna i ma soczewki o ogniskowej 0,5 m
- jest krótkowzroczna i ma soczewki o ogniskowej 2 m
- jest dalekowzroczna i ma soczewki o ogniskowej 2 m
:: wyj
Ujemna zdolność skupiająca — soczewki rozpraszające — korygują krótkowzroczność. $|f| = \frac{1}{2\ \text{D}} = 0{,}5\ \text{m}$.
:::

::: fiszki
Cechy obrazu na siatkówce :: Rzeczywisty, odwrócony, pomniejszony.
Co to jest akomodacja oka? :: Zmiana kształtu (ogniskowej) soczewki, by obraz zawsze powstawał na siatkówce.
Rola tęczówki i źrenicy :: Regulują ilość światła wpadającego do oka.
Czopki i pręciki :: Czopki — widzenie barwne przy dobrym świetle (plamka żółta); pręciki — widzenie przy słabym świetle.
Plamka ślepa :: Miejsce wyjścia nerwu wzrokowego — brak receptorów.
Odległość dobrego widzenia :: ok. 25 cm
Krótkowzroczność — obraz i korekcja :: Obraz dalekich przedmiotów przed siatkówką; soczewki rozpraszające (Z < 0).
Dalekowzroczność — obraz i korekcja :: Obraz bliskich przedmiotów za siatkówką; soczewki skupiające (Z > 0).
Starczowzroczność :: Utrata elastyczności soczewki z wiekiem; okulary skupiające do czytania.
:::

# Lupa, mikroskop i inne przyrządy {fiz-przyrzady}

## Lupa

**Lupa** to soczewka skupiająca o krótkiej ogniskowej. Przedmiot umieszczamy **bliżej niż ognisko** ($x < f$) — powstaje obraz **pozorny, prosty, powiększony**. Powiększenie lupy szacuje się wzorem
$$p \approx \frac{d}{f}, \qquad d = 25\ \text{cm}$$
(niektóre podręczniki podają $p = \frac{d}{f} + 1$ — dla obrazu w odległości dobrego widzenia). Lupa o ogniskowej 5 cm powiększa więc ok. 5 razy.

## Mikroskop

Mikroskop ma dwa układy soczewek skupiających:

1. **Obiektyw** (bardzo krótka ogniskowa) — przedmiot leży między $f$ a $2f$ obiektywu, powstaje obraz **rzeczywisty, odwrócony, powiększony** wewnątrz tubusu.
2. **Okular** działa jak **lupa** — oglądamy przez niego obraz z obiektywu (leży on bliżej okularu niż jego ognisko). Obraz końcowy jest **pozorny, powiększony i odwrócony** względem przedmiotu.

$$p_{\text{mikroskopu}} = p_{\text{obiektywu}} \cdot p_{\text{okularu}}$$

Obiektyw 40× i okular 10× dają powiększenie 400×.

::: warn
Powiększenia mikroskopu się **mnożą**, a nie dodają. Pojedyncze zdolności skupiające soczewek złożonych razem się dodają — to dwie różne sytuacje.
:::

## Inne przyrządy

- **Aparat fotograficzny** — obiektyw skupiający, przedmiot daleko ($x > 2f$) → obraz rzeczywisty, odwrócony, pomniejszony na matrycy. Ostrość ustawia się, zmieniając odległość obiektywu od matrycy.
- **Projektor (rzutnik)** — przedmiot (slajd, matryca) między $f$ a $2f$ → obraz rzeczywisty, powiększony i **odwrócony** — dlatego slajd wkłada się „do góry nogami”.
- **Luneta** — obiektyw o długiej ogniskowej daje rzeczywisty obraz dalekiego przedmiotu, okular działa jak lupa.

::: q num 1 d1
Pierwsza soczewka mikroskopu powiększa 20 razy, a druga 8 razy. Ile wynosi powiększenie mikroskopu?
:: ans 160
:: wyj
Powiększenia się mnożą: $20 \cdot 8 = 160$.
:::

::: fiszki
Gdzie umieszczamy przedmiot oglądany przez lupę? :: Bliżej soczewki niż ognisko (x < f).
Cechy obrazu w lupie :: Pozorny, prosty, powiększony.
Powiększenie lupy :: $p \approx d/f$, gdzie d = 25 cm.
Jaki obraz tworzy obiektyw mikroskopu? :: Rzeczywisty, odwrócony, powiększony.
Jak działa okular mikroskopu? :: Jak lupa — powiększa obraz z obiektywu.
Powiększenie mikroskopu :: Iloczyn powiększeń obiektywu i okularu: $p = p_{ob} \cdot p_{ok}$.
Obraz końcowy w mikroskopie :: Pozorny, powiększony, odwrócony względem przedmiotu.
Dlaczego slajd w projektorze wkłada się odwrotnie? :: Projektor daje obraz odwrócony (rzeczywisty, powiększony).
Obraz w aparacie fotograficznym :: Rzeczywisty, odwrócony, pomniejszony.
:::

# Układy optyczne {fiz-uklady}

W układzie dwóch elementów (dwie soczewki, soczewka i zwierciadło, dwa zwierciadła) obowiązuje jedna zasada:

::: tip Zasada
**Obraz utworzony przez pierwszy element jest przedmiotem dla drugiego.** Odległość tego „przedmiotu” od drugiego elementu liczysz, odejmując od odległości między elementami odległość pierwszego obrazu. Powiększenie całkowite to **iloczyn** powiększeń: $p = p_1 \cdot p_2$.
:::

::: ex Przykład 1 — dwie soczewki skupiające
Przedmiot stoi 30 cm przed soczewką $S_1$ ($f_1 = 10$ cm). Za nią, w odległości 25 cm, stoi soczewka $S_2$ ($f_2 = 5$ cm). Gdzie powstaje obraz końcowy i jaki jest?
:: rozw
$S_1$: $y_1 = \frac{30 \cdot 10}{30 - 10} = 15\ \text{cm}$, $p_1 = \frac{15}{30} = 0{,}5$, obraz rzeczywisty, odwrócony.
Ten obraz jest $25 - 15 = 10\ \text{cm}$ przed $S_2$: $x_2 = 10$ cm $= 2f_2$, więc $y_2 = 10\ \text{cm}$, $p_2 = 1$.
Obraz końcowy: 10 cm za $S_2$, rzeczywisty, $p = 0{,}5 \cdot 1 = 0{,}5$. Został odwrócony dwa razy, więc względem przedmiotu jest **prosty**.
:::

::: ex Przykład 2 — soczewka i zwierciadło płaskie
Za soczewką skupiającą ($f = 10$ cm), w odległości 40 cm, ustawiono zwierciadło płaskie prostopadłe do osi. Przedmiot stoi 20 cm przed soczewką. Gdzie powstaje obraz w zwierciadle?
:: rozw
Soczewka: $x = 20 = 2f$ → obraz rzeczywisty, odwrócony, tej samej wielkości, $y = 20$ cm za soczewką, czyli 20 cm przed zwierciadłem. Zwierciadło płaskie tworzy obraz tego obrazu symetrycznie — 20 cm **za** zwierciadłem (pozorny, tej samej wielkości). Promienie odbite wracają też do soczewki i mogą utworzyć trzeci obraz — w zadaniach zwykle pytają tylko o pierwsze dwa.
:::

::: ex Przykład 3 — konstrukcja graficzna
Jak skonstruować obraz w układzie dwóch soczewek skupiających?
:: rozw
1. Skonstruuj obraz $A'B'$ w pierwszej soczewce dwoma promieniami konstrukcyjnymi.
2. Potraktuj $A'B'$ jak nowy przedmiot i z jego wierzchołka poprowadź promienie konstrukcyjne dla drugiej soczewki (równoległy do osi → przez ognisko $F_2'$, przez środek drugiej soczewki → prosto).
3. Przecięcie tych promieni (lub ich przedłużeń) to obraz końcowy $A''B''$.
:::

::: fiszki
Podstawowa zasada w układach optycznych :: Obraz z pierwszego elementu jest przedmiotem dla drugiego.
Powiększenie układu dwóch elementów :: Iloczyn powiększeń: $p = p_1 \cdot p_2$.
Obraz odwrócony dwukrotnie — jaki jest względem przedmiotu? :: Prosty.
Jak liczyć odległość „przedmiotu” dla drugiej soczewki? :: $x_2 = d - y_1$, gdzie d — odległość między soczewkami, $y_1$ — odległość pierwszego obrazu.
:::

# Doświadczenia optyczne {fiz-optyka-dosw}

## Wyznaczanie ogniskowej soczewki skupiającej

**Metoda 1 — odległy przedmiot.** Skieruj soczewkę na bardzo odległy przedmiot (okno, drzewo za oknem, ale **nigdy na Słońce bez zabezpieczenia**). Przesuwaj kartkę (ekran), aż obraz będzie ostry. Odległość soczewki od ekranu ≈ ogniskowa, bo promienie od dalekiego przedmiotu są prawie równoległe.

**Metoda 2 — obraz tej samej wielkości.** Przesuwaj przedmiot (np. świecącą strzałkę) i ekran tak, by obraz był ostry i tej samej wielkości co przedmiot. Wtedy $x = y = 2f$, więc $f = \frac{x}{2}$.

**Metoda 3 — równanie soczewki.** Zmierz kilka par $(x, y)$ dla ostrych obrazów i z każdej oblicz $f = \frac{x y}{x + y}$, a potem średnią.

**Niepewności:** trudno dokładnie ocenić, kiedy obraz jest najostrzejszy — warto zbliżać ekran raz z jednej, raz z drugiej strony i brać średnie położenie, a pomiary powtarzać.

## Obserwacje jakościowe

- Bieg promieni w wodzie z dodatkiem mleka lub w dymie (laser) — widać prostoliniowe rozchodzenie się światła, odbicie i załamanie.
- Moneta na dnie kubka: niewidoczna pod pewnym kątem, staje się widoczna po nalaniu wody — dowód załamania.
- Pryzmat i światło słoneczne/latarka — rozszczepienie.

::: q open 3 d2
Opisz, jak wyznaczyć ogniskową soczewki skupiającej, mając soczewkę, świeczkę, ekran i taśmę mierniczą. Podaj wzór, z którego obliczysz ogniskową.
:: model
Ustawiamy świeczkę, soczewkę i ekran na jednej linii. Przesuwamy ekran (i świeczkę), aż na ekranie powstanie ostry obraz. Mierzymy odległość świeczki od soczewki $x$ i obrazu od soczewki $y$. Ogniskowa: $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$, czyli $f = \frac{xy}{x+y}$. Pomiar powtarzamy dla kilku położeń świeczki i liczymy średnią. (Albo: szukamy położenia, w którym obraz ma tę samą wielkość co przedmiot — wtedy $f = x/2$.)
:: klucz
- 1 pkt: opis ustawienia i uzyskania ostrego obrazu na ekranie
- 1 pkt: pomiar x i y (lub sytuacja x = y = 2f)
- 1 pkt: poprawny wzór na f i powtórzenie pomiarów
:::

# Zadania

::: q single 1 d1
Obraz przedmiotu w zwierciadle płaskim jest:
- rzeczywisty, prosty, tej samej wielkości
+ pozorny, prosty, tej samej wielkości
- pozorny, odwrócony, tej samej wielkości
- rzeczywisty, odwrócony, pomniejszony
:::

::: q num 1 d1
Stoisz 1,5 m przed lustrem płaskim. Jaka jest odległość między tobą a twoim obrazem?
:: ans 3 m
:::

::: q num 2 d2
Dwa zwierciadła płaskie ustawiono pod kątem 45°. Ile obrazów świecy postawionej między nimi powstanie?
:: ans 7
:: wyj
$n = \frac{360^\circ}{45^\circ} - 1 = 7$.
:::

::: q num 2 d2
Punktowe źródło światła znajduje się 40 cm od krążka o średnicy 6 cm, a ekran stoi 1,2 m od źródła (krążek równoległy do ekranu). Oblicz średnicę cienia na ekranie (w cm).
:: ans 18 cm
:: wyj
Podobieństwo: $\frac{D}{6} = \frac{120}{40} = 3$, więc $D = 18\ \text{cm}$.
:::

::: q fill 4 d2
Uzupełnij zdania.
Promień światła przechodzący z powietrza do wody załamuje się [[+do normalnej|od normalnej]], ponieważ prędkość światła w wodzie jest [[+mniejsza|większa]] niż w powietrzu. Całkowite wewnętrzne odbicie może zajść, gdy światło przechodzi [[+z wody do powietrza|z powietrza do wody]]. W pryzmacie najmniej załamuje się światło [[+czerwone|fioletowe]].
:::

::: q num 2 d2
Promień krzywizny zwierciadła wklęsłego wynosi 40 cm. Przedmiot ustawiono 30 cm przed zwierciadłem. Oblicz odległość obrazu od zwierciadła (cm).
:: ans 60 cm
:: wyj
$f = r/2 = 20$ cm. $y = \frac{x f}{x - f} = \frac{30 \cdot 20}{10} = 60\ \text{cm}$ (obraz rzeczywisty, odwrócony, 2× powiększony).
:::

::: q num 2 d2
Soczewka ma zdolność skupiającą 5 D. Przedmiot ustawiono 30 cm od niej. W jakiej odległości od soczewki powstanie obraz (cm)?
:: ans 60 cm
:: wyj
$f = \frac{1}{5}\ \text{m} = 20$ cm. $y = \frac{30 \cdot 20}{30 - 20} = 60\ \text{cm}$.
:::

::: q open 6 d3 tag=woj
Odległość przedmiotu od obrazu rzeczywistego uzyskanego na ekranie za pomocą cienkiej soczewki skupiającej wynosi 9 m. Obraz jest 2 razy większy od przedmiotu. a) Oblicz odległość przedmiotu i obrazu od soczewki. b) Oblicz ogniskową i zdolność skupiającą soczewki. c) Podaj cechy obrazu.
:: model
a) $x + y = 9$ m, $y = 2x$ → $x = 3$ m, $y = 6$ m.
b) $\frac{1}{f} = \frac{1}{3} + \frac{1}{6} = \frac{1}{2}$ → $f = 2$ m, $Z = \frac{1}{f} = 0{,}5$ D.
c) Rzeczywisty, odwrócony, powiększony (dwukrotnie).
:: klucz
- 1 pkt: ułożenie układu $x + y = 9$, $y = 2x$
- 1 pkt: $x = 3$ m, $y = 6$ m
- 1 pkt: zastosowanie równania soczewki
- 1 pkt: $f = 2$ m
- 1 pkt: $Z = 0{,}5$ D
- 1 pkt: cechy obrazu: rzeczywisty, odwrócony, powiększony
:::

::: q single 1 d2
Przedmiot przesuwamy od bardzo dużej odległości w stronę soczewki skupiającej, aż do podwójnej ogniskowej. Jak zmienia się obraz?
+ oddala się od soczewki i rośnie, ale pozostaje pomniejszony lub (w 2f) tej samej wielkości
- zbliża się do soczewki i maleje
- staje się pozorny
- nie zmienia położenia
:: wyj
Dla $x$ malejącego od $\infty$ do $2f$ obraz przesuwa się od $f$ do $2f$ i rośnie aż do wielkości przedmiotu.
:::

::: q multi 2 d2
Które obrazy mogą powstać w soczewce rozpraszającej?
- rzeczywisty, odwrócony, pomniejszony
+ pozorny, prosty, pomniejszony
- pozorny, prosty, powiększony
- rzeczywisty, prosty, tej samej wielkości
:: wyj
Soczewka rozpraszająca (dla rzeczywistego przedmiotu) zawsze daje obraz pozorny, prosty, pomniejszony.
:::

::: q match 4 d2
Dopasuj przyrząd do położenia przedmiotu względem soczewki skupiającej (lub obiektywu).
lupa => $x < f$
projektor => $f < x < 2f$
aparat fotograficzny => $x > 2f$
reflektor (źródło światła) => w ognisku
:::

::: q num 2 d2
Okular mikroskopu powiększa 15 razy. Jakie powiększenie musi mieć obiektyw, aby całkowite powiększenie wyniosło 600?
:: ans 40
:::

::: q tf 4 d2
Oceń prawdziwość zdań.
+ Zdolności skupiające dwóch złożonych cienkich soczewek się dodają.
- Obraz na siatkówce oka jest prosty.
+ Krótkowzroczność koryguje się soczewkami o ujemnej zdolności skupiającej.
- Zwierciadło wypukłe może dać obraz rzeczywisty przedmiotu rzeczywistego.
:::

::: q num 2 d3
Przedmiot stoi 15 cm przed zwierciadłem wypukłym o ogniskowej 10 cm. Oblicz powiększenie obrazu.
:: ans 0,4
:: wyj
$f = -10$ cm. $\frac{1}{y} = -\frac{1}{10} - \frac{1}{15} = -\frac{5}{30}$, $y = -6$ cm. $p = \frac{6}{15} = 0{,}4$.
:::

::: q open 5 d3
Przedmiot stoi 30 cm przed soczewką skupiającą $S_1$ o ogniskowej 20 cm. W odległości 90 cm za $S_1$ stoi soczewka skupiająca $S_2$ o ogniskowej 10 cm. a) Oblicz położenie obrazu wytworzonego przez $S_1$. b) Oblicz położenie obrazu końcowego. c) Oblicz powiększenie układu i określ, czy obraz końcowy jest prosty, czy odwrócony względem przedmiotu.
:: model
a) $y_1 = \frac{30 \cdot 20}{30 - 20} = 60$ cm za $S_1$, $p_1 = 2$ (obraz rzeczywisty, odwrócony).
b) $x_2 = 90 - 60 = 30$ cm, $y_2 = \frac{30 \cdot 10}{30 - 10} = 15$ cm za $S_2$, $p_2 = 0{,}5$.
c) $p = 2 \cdot 0{,}5 = 1$; obraz odwrócony dwukrotnie → prosty względem przedmiotu, tej samej wielkości.
:: klucz
- 1 pkt: $y_1 = 60$ cm
- 1 pkt: $x_2 = 30$ cm (obraz 1 jako przedmiot dla $S_2$)
- 1 pkt: $y_2 = 15$ cm
- 1 pkt: $p = 1$ (iloczyn powiększeń)
- 1 pkt: obraz prosty względem przedmiotu
:::

::: q num 2 d3
Światło przechodzi z wody (n = 1,33) do szkła (n = 1,6). Oblicz względny współczynnik załamania szkła względem wody (do dwóch miejsc po przecinku).
:: ans 1,2 ±0,01
:: wyj
$n_{sz,w} = \frac{1{,}6}{1{,}33} \approx 1{,}20$.
:::

::: q open 4 d3
Na ekranie oświetlonym przez dwie małe żarówki ustawione obok siebie (na tej samej wysokości) postawiono nieprzezroczysty prostokąt. Opisz, jakie obszary powstaną na ekranie, i wyjaśnij, skąd się biorą. Co się stanie z tymi obszarami, gdy jedną żarówkę wyłączymy?
:: model
Powstanie obszar cienia (tam nie dociera światło od żadnej żarówki), dwa obszary półcienia (oświetlone tylko przez jedną z żarówek) i obszary w pełni oświetlone (światło od obu). Wynika to z prostoliniowego rozchodzenia się światła — promienie od każdej żarówki przechodzące przez krawędzie prostokąta wyznaczają granice. Po wyłączeniu jednej żarówki zostaje tylko ostry cień od drugiej i obszar oświetlony — półcienie znikają.
:: klucz
- 1 pkt: cień — brak światła od obu źródeł
- 1 pkt: półcień — światło tylko od jednego źródła
- 1 pkt: uzasadnienie prostoliniowym rozchodzeniem się światła
- 1 pkt: po wyłączeniu jednej żarówki — tylko cień i obszar oświetlony
:::

::: q single 1 d2
Kąt graniczny dla pewnego szkła na granicy z powietrzem wynosi 42°. Promień biegnący w szkle pada na granicę ze szkła do powietrza pod kątem 50°. Co się stanie?
- załamie się pod kątem mniejszym niż 50°
- przejdzie do powietrza bez zmiany kierunku
+ ulegnie całkowitemu wewnętrznemu odbiciu
- załamie się pod kątem 90°
:: wyj
Kąt padania (50°) jest większy od kąta granicznego (42°) i światło przechodzi do ośrodka rzadszego — całkowite wewnętrzne odbicie.
:::
