---
id: mat-algebra
title: Wyrażenia algebraiczne, równania, proporcjonalność
stage: szk
order: 32
summary: Wyrażenia algebraiczne — redukcja wyrazów podobnych, mnożenie sum, wyłączanie przed nawias, wartość wyrażenia; równania liniowe, przekształcanie wzorów, zadania tekstowe; proporcjonalność prosta.
---

# Wyrażenia algebraiczne {mat-wyrazenia}

- **Jednomian** — iloczyn liczby i liter: $-3x^2y$. **Wyrazy podobne** różnią się tylko współczynnikiem: $5ab$ i $-2ab$.
- **Mnożenie sumy przez jednomian:** $3x(2x - 5) = 6x^2 - 15x$.
- **Mnożenie sum:** $(a + b)(c + d) = ac + ad + bc + bd$; np. $(x + 3)(2x - 1) = 2x^2 + 5x - 3$.
- **Wyłączanie wspólnego czynnika:** $6x^2 - 9x = 3x(2x - 3)$.
- **Minus przed nawiasem** zmienia znaki wszystkich wyrazów: $5 - (2x - 3) = 8 - 2x$.
- **Wartość wyrażenia:** najpierw upraszczamy, potem podstawiamy (w nawiasach, jeśli liczba ujemna).

**Zapisywanie algebraiczne** (podstawa dowodów):

| Opis | Zapis |
|---|---|
| liczba parzysta / nieparzysta | $2n$ / $2n + 1$ |
| trzy kolejne liczby | $n, n+1, n+2$ |
| liczba dwucyfrowa o cyfrach $a$, $b$ | $10a + b$ |
| liczba trzycyfrowa | $100a + 10b + c$ |
| liczba dająca resztę 2 z dzielenia przez 3 | $3k + 2$ |
| o 20% większa od $x$ | $1{,}2x$ |

::: ex Przykład
Uprość i oblicz dla $x = -2$: $(2x - 3)(x + 4) - 2x(x + 1)$.
:: rozw
$2x^2 + 8x - 3x - 12 - 2x^2 - 2x = 3x - 12$; dla $x = -2$: $-18$.
:::

::: fiszki
Wyrazy podobne :: Jednomiany różniące się tylko współczynnikiem liczbowym.
$(x + 3)(x - 5)$ :: $x^2 - 2x - 15$
Wyłącz przed nawias: $4a^2b - 6ab^2$ :: $2ab(2a - 3b)$
$-(3 - 2x + y)$ :: $-3 + 2x - y$
Zapis liczby dwucyfrowej o cyfrze dziesiątek a i jedności b :: $10a + b$
Liczba po zamianie cyfr w $10a + b$ :: $10b + a$
Suma liczby dwucyfrowej i liczby o przestawionych cyfrach :: $11(a + b)$ — podzielna przez 11
Różnica liczby dwucyfrowej i liczby o przestawionych cyfrach :: $9(a - b)$ — podzielna przez 9
:::

# Równania i zadania tekstowe {mat-rownania}

**Równanie liniowe** $ax = b$: jedno rozwiązanie ($a \neq 0$), brak ($a = 0$, $b \neq 0$ — **sprzeczne**), nieskończenie wiele ($a = 0$, $b = 0$ — **tożsamościowe**).

Rozwiązywanie: usuń mianowniki (pomnóż przez NWW), opuść nawiasy, przenieś niewiadome na jedną stronę, podziel przez współczynnik, **sprawdź**.

::: ex Przykład
Rozwiąż $\frac{x - 1}{3} - \frac{2x + 1}{4} = 1$.
:: rozw
$\cdot 12$: $4(x - 1) - 3(2x + 1) = 12$ → $4x - 4 - 6x - 3 = 12$ → $-2x = 19$ → $x = -9{,}5$.
:::

## Przekształcanie wzorów

Z $P = \frac{(a + b)h}{2}$: $a = \frac{2P}{h} - b$; z $v = \frac{s}{t}$: $t = \frac{s}{v}$; z $\frac{1}{f} = \frac{1}{x} + \frac{1}{y}$: $f = \frac{xy}{x + y}$.

## Schemat zadań tekstowych

1. Oznacz niewiadomą (co? w jakich jednostkach?).
2. Wyraź pozostałe wielkości przez niewiadomą.
3. Ułóż równanie z warunku zadania.
4. Rozwiąż, **sprawdź z treścią**, napisz odpowiedź.

Typowe zadania: wiek (różnica wieku stała), ruch, praca wspólna (wydajności się dodają: $\frac{1}{a} + \frac{1}{b}$ pracy na godzinę), cyfry, procenty, mieszaniny, monety, kolejne liczby.

::: ex Przykład — praca wspólna
Jedna pompa napełnia basen w 6 h, druga w 3 h. W jakim czasie napełnią go razem?
:: rozw
$\frac{1}{6} + \frac{1}{3} = \frac{1}{2}$ basenu na godzinę → **2 h**.
:::

::: ex Przykład — wiek
Ojciec ma 40 lat, syn 12. Za ile lat ojciec będzie 2 razy starszy od syna?
:: rozw
$40 + x = 2(12 + x)$ → $x = 16$.
:::

::: fiszki
Równanie sprzeczne :: Nie ma rozwiązań (np. $0x = 5$).
Równanie tożsamościowe :: Każda liczba jest rozwiązaniem (np. $0x = 0$).
Pierwszy krok przy równaniu z ułamkami :: Pomnożyć obie strony przez NWW mianowników.
Z $s = vt$ wyznacz $t$ :: $t = \frac{s}{v}$
Z $P = \frac{(a+b)h}{2}$ wyznacz $h$ :: $h = \frac{2P}{a + b}$
Praca wspólna dwóch osób (czas a i b) :: Razem: $\frac{ab}{a + b}$
Ostatni krok zadania tekstowego :: Sprawdzenie z treścią i odpowiedź.
:::

# Proporcjonalność prosta {mat-proporcjonalnosc}

$y$ jest **wprost proporcjonalne** do $x$, gdy $y = ax$ ($a \neq 0$) — iloraz $\frac{y}{x} = a$ jest stały (**współczynnik proporcjonalności**). Wykres — półprosta/prosta przez początek układu.

- Ile razy wzrośnie $x$, tyle razy wzrośnie $y$.
- **Proporcja:** $\frac{a}{b} = \frac{c}{d}$ ⇔ $ad = bc$.
- **Podział w stosunku** $a : b$: części $\frac{a}{a + b}$ i $\frac{b}{a + b}$ całości.
- (Dla porównania) **proporcjonalność odwrotna:** $xy = $ const, np. liczba pracowników i czas pracy.

::: ex Przykład
Kwotę 1200 zł podzielono w stosunku $3 : 5$. Ile wynosi większa część?
:: rozw
$\frac{5}{8} \cdot 1200 = 750$ zł.
:::

::: fiszki
Proporcjonalność prosta :: $y = ax$; iloraz $y/x$ stały.
Wykres proporcjonalności prostej :: Prosta (półprosta) przechodząca przez początek układu.
Własność proporcji $\frac{a}{b} = \frac{c}{d}$ :: $ad = bc$
Podział 60 w stosunku 2 : 3 :: 24 i 36
Proporcjonalność odwrotna :: $xy$ = const (np. prędkość i czas przy stałej drodze).
:::

# Zadania

::: q num 2 d2
Rozwiąż równanie: $3(x - 2) - 2(2x + 1) = x - 4$.
:: ans -2
:::

::: q single 1 d2
Równanie $2(x + 3) = 2x + 5$:
- ma jedno rozwiązanie
+ jest sprzeczne
- jest tożsamościowe
- ma dwa rozwiązania
:::

::: q num 2 d2
Uprość wyrażenie $(3x - 2)(x + 1) - 3x^2$ i oblicz jego wartość dla $x = 4$.
:: ans 2
:: wyj
$3x^2 + 3x - 2x - 2 - 3x^2 = x - 2$ → $2$.
:::

::: q num 2 d2
Jeden robotnik wykonuje pracę w 10 dni, drugi w 15 dni. W ile dni wykonają ją razem?
:: ans 6
:::

::: q num 3 d2
Suma trzech kolejnych liczb parzystych wynosi 138. Podaj największą z nich.
:: ans 48
:::

::: q num 2 d2
W klasie stosunek liczby dziewcząt do chłopców wynosi $4 : 3$. Dziewcząt jest o 4 więcej niż chłopców. Ilu uczniów jest w klasie?
:: ans 28
:::

::: q open 3 d3 tag=woj
Liczba dwucyfrowa jest 4 razy większa od sumy swoich cyfr. Gdy przestawimy cyfry, otrzymamy liczbę o 36 większą. Znajdź tę liczbę.
:: model
$10a + b = 4(a + b)$ → $6a = 3b$ → $b = 2a$. $10b + a - (10a + b) = 9(b - a) = 36$ → $b - a = 4$ → $a = 4$, $b = 8$. Liczba **48** (sprawdzenie: $4 \cdot 12 = 48$, $84 - 48 = 36$ ✓).
:: klucz
- 1 pkt: zapis $10a + b$ i pierwszego warunku
- 1 pkt: drugi warunek $9(b - a) = 36$
- 1 pkt: rozwiązanie 48 ze sprawdzeniem
:::

::: q single 1 d1
Z wzoru $F = \frac{9}{5}C + 32$ wyznaczono $C$. Poprawny wynik to:
+ $C = \frac{5}{9}(F - 32)$
- $C = \frac{9}{5}(F - 32)$
- $C = \frac{5}{9}F - 32$
- $C = \frac{5F - 32}{9}$
:::

::: q num 2 d2
Matka ma 38 lat, córka 14. Ile lat temu matka była 4 razy starsza od córki?
:: ans 6
:::

::: q match 3 d2
Dopasuj zależność do typu.
obwód kwadratu i długość boku => proporcjonalność prosta
czas jazdy i prędkość przy stałej drodze => proporcjonalność odwrotna
pole kwadratu i długość boku => żadna z nich
:::
