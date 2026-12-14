# Laureat

Aplikacja do przygotowań do **Wojewódzkich Konkursów Przedmiotowych** (Kuratorium Oświaty w Łodzi, 2026/2027): **fizyka, chemia, matematyka, biologia**.

- Lekcje z teorią, przykładami i interaktywnymi narzędziami (ława optyczna, kod genetyczny, krzyżówki, układ okresowy, kalkulatory stężeń…)
- Fiszki z powtórkami rozłożonymi w czasie
- Zadania zamknięte i otwarte z kluczem, arkusze próbne 120 min, bank błędów, generator ćwiczeń
- Linki do oficjalnych arkuszy i kluczy kuratorium (2022–2026)
- Eksport/import postępu między urządzeniami, aktualizacje treści bez reinstalacji

## Jak to jest zbudowane

| Katalog | Zawartość |
|---|---|
| `web/` | interfejs (HTML/CSS/JS) i treści (`web/content/<przedmiot>/*.md`) |
| `ios/` | natywna powłoka iOS (SwiftUI + WKWebView), projekt XcodeGen |
| `.github/workflows/build.yml` | kompilacja: wersja web → GitHub Pages, aplikacja iOS → plik `.ipa` w zakładce Releases |

Każdy `push` do gałęzi `main` buduje nową wersję (ok. 5–10 min).

## Instalacja na iPhonie (z Windowsa, za darmo)

1. Pobierz najnowszy `Laureat.ipa` z zakładki **Releases** tego repozytorium.
2. Zainstaluj **iTunes** i **iCloud** w wersji ze strony Apple (nie z Microsoft Store) oraz **Sideloadly** (sideloadly.io).
3. Podłącz iPhone’a kablem, otwórz Sideloadly, przeciągnij `Laureat.ipa`, wpisz swój Apple ID, kliknij **Start**.
4. Na iPhonie: Ustawienia → Ogólne → VPN i zarządzanie urządzeniem → zaufaj swojemu Apple ID. Włącz też **Tryb dewelopera** (Ustawienia → Prywatność i ochrona), jeśli iOS o to poprosi.
5. Co 7 dni podpis wygasa — ponów krok 3 z tym samym plikiem i Apple ID (postęp zostaje) albo włącz w Sideloadly automatyczne odświeżanie.

## Wersja przeglądarkowa

Po włączeniu GitHub Pages (Settings → Pages → Source: **GitHub Actions**) aplikacja działa też pod adresem `https://<użytkownik>.github.io/laureat/` — na komputerze, iPadzie czy Androidzie. Postęp przenosisz plikiem: Więcej → Synchronizacja.

## Format treści

Każdy dział to plik Markdown z nagłówkiem (`id`, `title`, `stage: szk|rej|woj`). Lekcje zaczynają się od `# Tytuł {id}`, a w treści można używać bloków `::: def`, `::: tip`, `::: warn`, `::: ex` (z `:: rozw`), `::: widget`, `::: struct`, `::: fiszki` oraz zadań `::: q <typ> <pkt>` (typy: `single`, `multi`, `tf`, `match`, `order`, `fill`, `num`, `text`, `open`). Wzory: `$…$` (KaTeX), chemia: `~H2SO4~`.
