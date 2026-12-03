<!-- gp:readme -->
# GitHub Plus

[English](README.md) · [Русский](README.ru.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-BR.md) · [中文（简体）](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Polski**

**Witryna:** [nemoking1210.github.io/github-plus](https://nemoking1210.github.io/github-plus/) — zrzuty ekranu, dokumentacja i dziennik zmian w dziesięciu językach.

[![CI](https://github.com/NemoKing1210/github-plus/actions/workflows/ci.yml/badge.svg)](https://github.com/NemoKing1210/github-plus/actions/workflows/ci.yml)
[![Website](https://img.shields.io/badge/Website-github--plus-0d1117?style=for-the-badge)](https://nemoking1210.github.io/github-plus/)
[![Install userscript](https://img.shields.io/badge/Install-userscript-1f6feb?style=for-the-badge&labelColor=0d1117)](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/github-plus.user.js)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](https://github.com/NemoKing1210/github-plus/blob/main/LICENSE)
[![Version](https://img.shields.io/badge/version-0.36.0-green?style=for-the-badge)](https://github.com/NemoKing1210/github-plus/blob/main/CHANGELOG.md)

Userskrypt ulepszający GitHub: pełny panel ustawień, paleta poleceń pod
`Ctrl/⌘+K`, galeria obrazów dla renderowanego Markdownu, kolorowe ikony plików
wszędzie tam, gdzie GitHub wyświetla pliki, kolory wieku tych plików w stylu
blame, rozwijane foldery na liście repozytorium, rozmiary plików i pobieranie
jednym kliknięciem, menu kontekstowe
plików i folderów, szybki podgląd dowolnego pliku, odznaki Conventional Commits,
tłumaczenie treści na stronie, panel podobnych repozytoriów na pasku bocznym
oraz awatary autorów na listach zgłoszeń i pull requestów.

> **Status:** wczesny etap (`0.36.0`). Panel ustawień z natychmiastowym
> wyszukiwaniem (Ogólne · Galeria · Pliki · Zgłoszenia · Commity · Tłumaczenie · Paleta · Odkrywanie · Kopia
> zapasowa · Informacje), paleta poleceń pod `Ctrl/⌘+K`, galeria obrazów
> Markdownu, kolorowe ikony plików, kolory wieku w stylu blame, rozwijane foldery,
> rozmiary plików z przyciskami pobierania, menu kontekstowe plików i folderów,
> szybki podgląd plików,
> odznaki commitów, tłumaczenie treści strony i awatary autorów na listach zgłoszeń
> i pull requestów. W planach kolejne ulepszenia
> GitHuba.

> Dyrektywy `@updateURL` / `@downloadURL` skryptu wskazują na `main` w GitHubie —
> link instalacyjny poniżej zawsze prowadzi do najnowszej kompilacji.

<!-- /gp:readme -->

## Zrzuty ekranu

Prawdziwy userscript działający na prawdziwej stronie GitHub.

![Panel ustawień z otwartą stroną „Pliki”](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/settings-panel.png)

**Panel ustawień** — dziesięć stron ustawień, zapis na podstawie szkicu i natychmiastowe wyszukiwanie po wszystkich etykietach.

| | |
|---|---|
| ![Lista plików repozytorium z ikonami, kolorami wieku, rozmiarami i rozwiniętymi folderami](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/file-browser.png)<br>**Pliki** — kolorowe ikony, kolory wieku w stylu blame, rozmiary z pobieraniem jednym kliknięciem, rozwijanie folderów w liście i przycisk podglądu w każdym wierszu | ![Przeglądarka obrazów na pełnym ekranie otwarta nad README](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/image-gallery.png)<br>**Galeria obrazów** — dowolny obraz markdown otwiera się na pełnym ekranie z całym zestawem, miniaturami, powiększeniem, przesuwaniem i obrotem |
| ![Paleta poleceń ograniczona do repozytorium](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/command-palette.png)<br>**Paleta poleceń** — `Ctrl/⌘+K` otwiera paletę ograniczoną do repozytorium: strony, pliki, issues, polecenia, ulubione i ostatnie | ![Szybki podgląd pliku z podświetlonym kodem](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/quick-preview.png)<br>**Szybki podgląd** — dowolny plik otwiera się bez opuszczania strony: wyrenderowany markdown, podświetlony kod, obrazy, multimedia i pliki PDF |
| ![Menu kontekstowe pliku na wierszu repozytorium](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/context-menu.png)<br>**Menu kontekstowe pliku** — kliknij prawym przyciskiem plik lub folder, aby go otworzyć, pobrać, skopiować zawartość, link, ścieżkę lub nazwę oraz rozwinąć albo zwinąć folder | ![Odznaki Conventional Commits na liście commitów](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/commit-badges.png)<br>**Odznaki commitów** — typy i zakresy Conventional Commits stają się kolorowym znacznikiem na liście commitów, stronie commita i w bloku ostatniego commita |
| ![Awatary autorów na liście issues](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/issue-avatars.png)<br>**Awatary autorów** — awatar autora wraca do każdego wiersza list issues i pull requestów | ![README przetłumaczony na niemiecki w miejscu](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/translation.png)<br>**Tłumaczenie** — tłumacz README, komentarze, commity lub tytuły w miejscu, a linki, kod i obrazy zachowują swoje znaczniki |

![Panel podobnych repozytoriów w pasku bocznym](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/docs/screenshots/similar-repositories.png)

**Podobne repozytoria** — panel boczny poleca publiczne repozytoria bliskie temu, które czytasz, uszeregowane według wspólnych tematów, języka i gwiazdek.

## Szybka instalacja

1. Zainstaluj menedżer userskryptów ([Tampermonkey](https://www.tampermonkey.net/),
   [Violentmonkey](https://violentmonkey.github.io/) lub
   [ScriptCat](https://scriptcat.org/) — zalecane).
2. Zainstaluj skrypt z GitHuba (surowy link poniżej).

**Link instalacyjny (GitHub — najnowszy):**

```
https://raw.githubusercontent.com/NemoKing1210/github-plus/main/github-plus.user.js
```

[![Install](https://img.shields.io/badge/Install-GitHub_raw-1f6feb?style=for-the-badge&labelColor=0d1117)](https://raw.githubusercontent.com/NemoKing1210/github-plus/main/github-plus.user.js)

### Instalacja z adresu URL (panel)

| Menedżer | Ścieżka |
|---------|------|
| Tampermonkey | Panel → **Utilities** → **Install from URL** |
| Violentmonkey | Panel → **+** → **Install from URL** |
| Greasemonkey | Menu dodatku → **New User Script** → wklej surowy URL |
| ScriptCat | Zainstaluj [rozszerzenie](https://scriptcat.org/), następnie **Install from URL** z surowym adresem GitHuba |

### Instalacja ręczna

1. Otwórz zbudowany plik [`github-plus.user.js`](https://github.com/NemoKing1210/github-plus/blob/main/github-plus.user.js) w tym repozytorium (lub uruchom `npm run build` po sklonowaniu).
2. Skopiuj całą zawartość pliku.
3. W menedżerze userskryptów utwórz nowy skrypt i wklej kod.
4. Zapisz i włącz skrypt.

## Aktualizacje

Skrypt zawiera metadane `@updateURL` i `@downloadURL` wskazujące na surowy plik w
GitHubie, więc obsługiwane menedżery aktualizują go automatycznie.

Kroki wydania dla opiekunów: zobacz
[docs/DEVELOPMENT.md § Releasing](docs/DEVELOPMENT.md#releasing).

## Funkcje

Każda funkcja poniżej ma własny przełącznik w panelu ustawień: włącz to, czego potrzebujesz, a resztę zostaw w spokoju.

### Galeria obrazów dla Markdownu

Każdy renderowany kontener Markdownu w GitHubie to jeden zestaw galerii:

- **Kliknij dowolny obraz** — w README repozytorium, podglądzie pliku `.md`, stronie
  wiki, zgłoszeniu, pull requeście, komentarzu recenzji (wszędzie, gdzie GitHub
  renderuje `.markdown-body`) lub w wyrenderowanym Markdownie szybkiego podglądu —
  otworzy się pełnoekranowo w wbudowanej przeglądarce.
- **Przeglądaj cały zestaw** — `←`/`→` (lub strzałki) przechodzą do pozostałych
  obrazów z tego samego kontenera, wyśrodkowany pasek miniatur pozwala przeskoczyć
  w dowolne miejsce, a licznik pokazuje pozycję.
- **Powiększanie i przesuwanie** — kółko myszy, `+`/`−`, podwójne kliknięcie i
  pinch powiększają do skonfigurowanego limitu; przeciąganie przesuwa obraz przy
  każdym powiększeniu; `0` resetuje, `r` obraca; sąsiednie obrazy są wstępnie
  ładowane, więc przeglądanie jest natychmiastowe.
- **Pełny rozmiar na żądanie** — gdy obraz linkuje do większego pliku (plik
  repozytorium za stroną `/blob/`, przesłany załącznik, dowolny URL obrazu), plik
  jest sprawdzany i podstawiany, więc otrzymujesz oryginalną rozdzielczość, a gdy
  jest niedostępny, obraz się nie psuje.
- **Pobierz to, co widzisz** — po najechaniu na obraz w Markdown pojawia się
  przycisk pobierania, a przeglądarka ma własny; plik jest zapisywany pod swoją
  nazwą (adres proxy jest rozwijany do oryginalnej nazwy pliku), a jedno
  ustawienie ukrywa oba przyciski.
- **Dyskretne domyślnie** — odznaki, fragmenty statusu, emoji i maleńkie ikony
  nigdy nie zajmują miejsca w galerii; obrazy zachowują wygląd GitHuba (tylko
  kursor podpowiada, że otwierają galerię), a kliknięcia z modyfikatorami
  (Ctrl/Cmd/Shift/Alt) i środkowym przyciskiem pozostają dla GitHuba, więc
  otwieranie pliku w nowej karcie działa jak wcześniej.
- **Zgodne z motywem** — galeria i panel ustawień używają zmiennych kolorów
  GitHuba, więc oba podążają za wybranym motywem (jasny, ciemny, przygaszony).

### Ikony plików

GitHub rysuje każdy plik i folder tym samym szarym glifem, więc `.ts` i `.css`
wyglądają identycznie, dopóki nie przeczytasz nazwy. GitHub Plus je koloruje:

- **Typ według rozszerzenia** — języki, formaty konfiguracji i danych, obrazy,
  multimedia, archiwa i dokumenty dostają własną ikonę; złożone rozszerzenia,
  takie jak `.d.ts` i `.spec.ts`, są sprawdzane przed rozszerzeniem bazowym.
- **Znane nazwy plików** — `Dockerfile`, `package.json`, `README`, `.gitignore`,
  `tsconfig.json` i podobne dostają dedykowaną ikonę.
- **Role folderów** — `src`, `dist`, `node_modules`, `docs`, `.github`,
  `components`, `utils` i inne popularne foldery również są oznaczane.
- **Wszędzie, gdzie GitHub wyświetla pliki** — drzewo repozytorium i podfoldery,
  boczny panel drzewa plików na stronach kodu, nagłówek pliku na stronach blob,
  tree i blame, nagłówki plików w pull requestach i drzewo diffu, listy plików
  commitów, wyszukiwanie kodu, gisty i zasoby wydań.
- **Dyskretnie** — natywny glif GitHuba jest ukrywany i zastępowany w miejscu; bez
  zmian układu, bez dodatkowych obramowań, a wyłączenie funkcji przywraca GitHuba
  do stanu wyjściowego.

Ikony to wyselekcjonowany podzbiór
[Material Icon Theme](https://github.com/material-extensions/vscode-material-icon-theme)
(MIT); informacja o autorstwie znajduje się w
[third-party license notes](THIRD_PARTY_LICENSES).

### Wiek plików

GitHub już pokazuje, jak dawno zmienił się każdy plik, ale na pierwszy rzut oka
wszystkie daty wyglądają tak samo. GitHub Plus zapożycza legendę blame i koloruje
sam tekst daty:

- **Jeden rzut oka, jeden wiek** — najnowsze daty są ciepłe (`#ffd78d` w ciemnym
  motywie, złoto uwagi w jasnym), a starsze blakną do przygaszonego szarości
  motywu, więc plik sprzed czterech miesięcy wygląda już na stary. Skala jest
  celowo przesunięta ku teraźniejszości: dni, tygodnie i miesiące pozostają
  rozróżnialne, a wszystko starsze niż rok jest po prostu szare. Jasny i ciemny
  motyw mają własną paletę, więc kolor pozostaje mocny i czytelny w obu.
- **Nic się nie przesuwa** — data zachowuje własny tekst, względne sformułowanie i
  podpowiedź GitHuba; zmienia się tylko kolor, więc żaden wiersz nie zmienia
  rozmiaru, a dostępna etykieta pozostaje dokładnie taka, jaką wyrenderował GitHub.
- **Pliki i foldery** — wiersze folderów też są kolorowane (data oznacza ich
  ostatnią zmianę), a ustawienie pozwala ograniczyć funkcję do plików.
- **Dyskretnie** — wyłączenie funkcji przywraca własny kolor daty GitHuba i nie
  pozostawia śladów.

### Rozwijane foldery

Lista repozytorium pokazuje tylko jeden poziom naraz, więc podążanie ścieżką
oznacza wczytanie strony dla każdego folderu. GitHub Plus zamienia listę w
drzewo:

- **Jedno kliknięcie, by zajrzeć do środka** — każdy wiersz folderu zaczyna się od
  szewronu; zawartość folderu pojawia się tuż pod nim jako zwykłe wiersze, wcięte
  o jeden krok na poziom, a ten sam szewron je zwija. Zagnieżdżone foldery
  rozwijają się tak samo, na dowolną głębokość.
- **Nazwa folderu nadal nawiguje** — rozwija tylko szewron, więc zwykłe kliknięcie
  nazwy otwiera folder jak dotąd; szewron to prawdziwy przycisk (`aria-expanded`,
  etykieta dla każdego folderu), obsługiwany też z klawiatury.
- **Wszystko inne działa dalej** — zagnieżdżone wiersze mają kształt wierszy
  GitHuba, więc ikony plików, kolory wieku w stylu blame, rozmiary, przyciski
  pobierania, szybki podgląd (poprzedni/następny zostaje w folderze) i menu
  kontekstowe plików działają na nich bez zmian.
- **Daty i komunikaty w zestawie** — każdy zagnieżdżony wiersz pokazuje komunikat
  ostatniego commita i kolor wieku, czytane z tej samej sesji co strona, więc
  prywatne repozytoria działają, a token API nie jest zużywany.
- **Uczciwe ograniczenia** — pusty folder to zgłasza, folder z ponad 1000 pozycji
  pokazuje pierwsze 1000 z uwagą, a nieudane żądanie zostawia folder zwinięty
  z powiadomieniem zamiast na wpół narysowanego drzewa.
- **Dyskretnie** — wyłączenie funkcji usuwa wszystkie szewrony i zagnieżdżone
  wiersze, zostawiając GitHuba bez zmian; po nawigacji wszystkie foldery są znów
  zwinięte.

### Rozmiary i pobieranie plików

Lista katalogu w GitHubie pokazuje, kiedy plik się zmienił, ale nie jego rozmiar,
a aby go zapisać, trzeba go najpierw otworzyć. GitHub Plus dodaje jedno i drugie
wprost do wierszy plików:

- **Rozmiar na pierwszy rzut oka** — każdy plik na liście repozytorium ma w
  osobnej kolumnie dyskretny rozmiar. Rozmiary są pobierane tylko dla wierszy
  blisko widocznego obszaru, buforowane na czas sesji, a plik, którego rozmiaru
  nie można odczytać, po prostu go nie pokazuje.
- **Pobieranie na miejscu** — każdy wiersz pliku pokazuje rozmiar przy lewej
  krawędzi kolumny, a przy prawej przycisk pobierania w stylu ikonowych
  przycisków GitHuba. Plik zapisuje się pod własną nazwą; trasa raw tego samego
  originu działa też w prywatnych repozytoriach, a zablokowane żądanie otwiera
  plik w nowej karcie. Strona pliku (blob) w GitHubie sama pokazuje rozmiar i
  przycisk pobierania, więc pozostaje nietknięta.
- **Bez limitu API** — rozmiary pochodzą z żądania HEAD do adresu raw samego
  pliku, a nie z API GitHuba, więc anonimowy limit 60 żądań na godzinę pozostaje
  nietknięty.
- **Dyskretnie** — foldery zachowują pustą kolumnę, a wyłączenie funkcji usuwa
  każdy rozmiar, przycisk i komórkę, przywracając zwykłego GitHuba.

### Menu kontekstowe plików i folderów

Kliknięcie pliku lub folderu prawym przyciskiem to najkrótsza droga do tego, co
chcesz z nim zrobić — a własne menu GitHuba nie oferuje niczego z tego. GitHub
Plus zastępuje je dla plików i folderów:

- **Szybkie akcje** — kliknięcie pliku prawym przyciskiem na liście repozytorium,
  w bocznym panelu drzewa plików lub linku do pliku w wyrenderowanym Markdownie
  otwiera **Otwórz**, **Otwórz w nowej
  karcie**, **Pobierz**, **Kopiuj zawartość**, **Kopiuj link**, **Kopiuj
  ścieżkę** i **Kopiuj nazwę**. Na stronie pliku lub blame pojawia się to samo
  menu (bez **Otwórz**, bo już tam jesteś).
- **Także foldery** — folder na liście, w panelu bocznym lub link do folderu
  w wyrenderowanym Markdownie ma własne krótkie menu: **Otwórz**, **Otwórz
  w nowej karcie**, **Kopiuj link**, **Kopiuj ścieżkę** i **Kopiuj nazwę**.
  W folderze nie ma czego pobierać ani czytać, więc tych akcji tam nie ma.
- **Rozwijanie z menu** — dla folderu na liście repozytorium menu oferuje
  **Rozwiń** albo **Zwiń**: ten sam przełącznik co strzałka wiersza, tylko bez
  celowania w nią.
- **Kopiowanie zawartości** — zawartość pliku tekstowego trafia prosto do
  schowka bez otwierania strony; pliki binarne i wszystko powyżej 1 MiB jest
  odrzucane z czytelnym komunikatem, zamiast wklejać śmieci albo zawieszać
  kartę.
- **Kopiowanie ścieżki** — ścieżka względna wobec repozytorium (`src/main.js`),
  gotowa do wklejenia w terminalu, imporcie lub linku.
- **Kopiowanie nazwy** — tylko nazwa elementu (`src`, `README.md`), przydatna
  w imporcie, opisie commita lub wyszukiwaniu.
- **Tylko tam, gdzie pomaga** — natywne menu pozostaje nietknięte dla
  podmodułów, obrazów, multimediów i zwykłych linków (w tym linków Markdown,
  które nie prowadzą do żadnego pliku repozytorium); kliknięcie prawym
  przyciskiem, które nie trafia w plik ani folder, działa jak wcześniej.
- **Także z klawiatury** — klawisz menu kontekstowego otwiera to samo menu przy
  linku do pliku, z nawigacją strzałkami i przywróceniem fokusu po zamknięciu;
  wyłączenie funkcji przywraca menu przeglądarki wszędzie.

### Szybki podgląd plików

Otwórz dowolny plik bez opuszczania strony — przyciskiem oka na liście plików,
linkiem do pliku w wyrenderowanym Markdownie lub przez **Podgląd** w menu
kontekstowym pliku:

- **Wyrenderowane, nie surowe** — Markdown jest renderowany i oczyszczany, pliki
  źródłowe otrzymują podświetlanie składni i numery wierszy, obrazy, wideo i audio
  odtwarzają się na miejscu, a PDF-y otwierają się w przeglądarce, gdy polityka
  strony GitHuba pozwala na osadzenie ramki. W pozostałych przypadkach — także
  gdy strona blokuje PDF — pojawia się uczciwa karta z **Otwórz na GitHubie**
  i **Pobierz** zamiast zepsutej ramki.
- **Przechodzenie po folderze** — pliki z tego samego katalogu tworzą zbiór:
  przyciski poprzedni/następny i klawisze strzałek przełączają między nimi, a
  bieżąca pozycja jest w stopce.
- **Podgląd po przytrzymaniu** — przytrzymaj lewy przycisk myszy na nazwie pliku
  na liście lub na linku do pliku w wyrenderowanym Markdownie (także w otwartym
  już szybkim podglądzie), aby otworzyć jego podgląd; czas przytrzymania
  (domyślnie 450 ms) i okrąg postępu przy wskaźniku można skonfigurować; szybkie
  kliknięcie nadal otwiera plik, a przeciąganie lub zaznaczanie tekstu anuluje gest.
- **Działania w nagłówku** — otwórz plik na GitHubie, skopiuj jego surową treść,
  link lub ścieżkę albo pobierz go pod jego własną nazwą.
- **Markdown: podgląd lub źródło** — kontrolka segmentowa przełącza wyrenderowany
  Markdown na jego oryginalny tekst, podświetlony jako Markdown.
- **Bezpiecznie w prywatnych repozytoriach** — względne obrazy i linki przechodzą
  przez trasę raw tego samego originu, więc prywatny README zachowuje obrazy;
  Markdown jest oczyszczany, a zewnętrzne obrazy ładują się bez referrera.
- **Uczciwe limity** — tekst i Markdown do 2 MiB, PDF-y do 25 MiB, a podświetlanie
  ma limit, aby ogromny plik nie zawiesił karty; powyżej limitu karta prowadzi do
  GitHuba i surowego pliku.

### Odznaki commitów

Tytuły w stylu Conventional Commits pokazują prefiks `type(scope):` jako jedną
etykietę na stronie:

- **Jedna dwukolorowa etykieta** — typ w kolorowym segmencie, a zakres w
  stonowanym, razem w jednym zaokrąglonym obrysie, po którym następuje stonowany
  dwukropek: `fix(parser): handle empty input` czyta się na pierwszy rzut oka,
  a tekst tytułu nie zmienia się ani o znak.
- **Kolor według rodzaju, uczciwie wobec reszty** — `feat`, `fix`, `docs`,
  `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore` i `revert` mają
  własne kolory; pozostałe małe litery typów dostają neutralny (można je też
  zostawić bez ozdób), a prefiks z `!` pokazuje czerwony znacznik zmiany
  niekompatybilnej.
- **Wszędzie, gdzie GitHub pokazuje tytuł** — historia commitów, karta
  **Commits** pull requesta, strona pojedynczego commita, blok ostatniego
  commita na stronie głównej repozytorium i klasyczne widoki commitów. Tekst
  pozostaje bez zmian, więc kopiowanie, wyszukiwanie i tłumaczenie działają jak
  dotąd, a wyłączenie funkcji przywraca wygląd GitHuba.

### Awatary autorów

Autor każdego wiersza na listach zgłoszeń i pull requestów odzyskuje swoją
twarz:

- **Twarz obok loginu** — każdy wiersz pokazuje okrągły awatar 16 px tuż przed
  nazwą, w samej linii metadanych GitHuba, więc lista czyta się jak nagłówek
  komentarza, a nie kolumna samych loginów.
- **Dwie listy, jedna zasada** — strony zgłoszeń i pull requestów repozytorium
  oraz panele konta korzystają z tego samego widoku listy GitHuba, więc awatar
  pojawia się we wszystkich; kliknięcie nazwy nadal filtruje listę jak wcześniej.
- **Wyłączanie na stronie zgłoszeń** — jeden przełącznik przywraca znaczniki
  GitHuba; konto bota lub aplikacji bez adresu awatara zachowuje po prostu login.

### Tłumaczenie

Tłumacz tekst strony bez utraty znaczników — README, zgłoszenie lub dyskusję,
pull request, komentarz, komunikaty commitów, tytuł albo plik Markdown otwarty
w szybkim podglądzie:

- **Przycisk tam, gdzie jest tekst** — w nagłówku pliku README, w wierszu akcji
  komentarza, przy commicie, tytule zgłoszenia, w nagłówku wydania lub w nagłówku
  karty w kanale
  aktywności. Gdy GitHub nie ma nagłówka, nad tekstem pojawia się mały pasek.
- **Znaczniki pozostają** — linki, obrazy, kod w linii, pola zadań i wyróżnienia
  nadal działają: tłumaczenie zastępuje bloki tekstu, nigdy otaczającej je
  struktury.
- **Przyciskiem lub automatycznie** — domyślnie nic nie jest wysyłane, dopóki nie
  klikniesz; tryb automatyczny tłumaczy blok, gdy wchodzi w widok, i zachowuje
  przycisk **Pokaż oryginał**.
- **W miejscu lub pod spodem** — zastąp tekst źródłowy albo pokaż tłumaczenie pod
  nim; **Pokaż oryginał** przywraca dokładny tekst, a podgląd po najechaniu
  pozwala zajrzeć do oryginału, gdy wskaźnik lub fokus jest w bloku.
- **Także pliki tekstowe** — pliki licencji i informacji (LICENSE, COPYING)
  wyświetlane jako kod dostają ten sam przycisk; tłumaczenie pojawia się pod
  plikiem, a sam kod nigdy nie jest przepisywany.
- **Sześć usług** — domyślnie darmowy Google (bez klucza, nieoficjalny i z
  limitem zapytań) albo DeepL, Microsoft, Yandex, punkt końcowy zgodny z OpenAI
  lub własna instancja LibreTranslate. Tłumaczony tekst trafia do wybranej
  usługi; klucze API zostają w tej przeglądarce, więc kopia zapasowa ustawień je
  zawiera.
- **Pamięć podręczna** — tłumaczenie jest używane ponownie przez 24 godziny
  domyślnie (konfigurowalne; 0 wyłącza pamięć) i można je wyczyścić na stronie
  ustawień.

### Paleta poleceń

Naciśnij `Ctrl/⌘+K` na dowolnej stronie GitHuba, aby otworzyć jedno pole
wyszukiwania obejmujące wszystko, co tam robisz:

- **Zaczyna tam, gdzie jesteś** — na stronie repozytorium paleta otwiera się z
  tym repozytorium już w ścieżce, więc pierwsza lista to jego strony.
- **Zagłębiaj się klawiszem `Tab`** — pole to ścieżka (`owner / repo / folder /
  zapytanie`). Naciśnij `Tab` na wierszu repozytorium, aby je dodać, i jeszcze raz
  na wierszu folderu, aby do niego wejść: lista staje się plikami tego folderu,
  a ścieżki są pokazywane względem bieżącego miejsca; `Tab` schodzi tak głęboko,
  jak pozwala drzewo. Gdy pole jest puste, `→` i `←` działają tak samo, więc po
  ścieżce można chodzić samymi strzałkami. `Backspace` usuwa ostatni poziom,
  `Ctrl/⌘+Backspace` czyści ścieżkę i zapytanie, a kliknięcie segmentu ścieżki
  odrzuca wszystko poniżej.
- **Twoje repozytoria** — wszystkie, których jesteś właścicielem, własne
  najpierw, z gwiazdkami, językiem, ostatnim push i widocznością w wierszu.
  Wpisz `@`, aby szukać tylko repozytoriów.
- **Repozytoria z gwiazdką** — projekty, do których wracasz; są po twoich
  własnych i oznaczone gwiazdką.
- **Pliki repozytorium ze ścieżki** — `/` pokazuje wszystkie jego ścieżki lub
  pasujące zapytanie; wiersze folderów są oznaczone i otwierają się jako poziom
  klawiszem `Tab`, a plik otwiera się w GitHubie na wersji, którą przeglądasz.
- **Otwarte issue i pull requesty** — `#` pokazuje otwarte issue i pull requesty
  repozytorium, oznaczone plakietką issue lub pull requesta, z autorem i datą
  aktualizacji; szukaj po tytule, numerze lub autorze. Naciśnij `Tab` na wierszu
  Issues lub Pull requests repozytorium, aby otworzyć tę listę jako osobny
  poziom, bez wpisywania `#`.
- **Wyrozumiałe dopasowanie** — zapytania ignorują wielkość liter i łacińskie
  znaki diakrytyczne (`cafe` znajduje `Café`), preferują początki i całe słowa
  oraz dzielą się na spacje, a każda część musi pasować.
- **Strony jako wiersze** — własne strony repozytorium ze ścieżki (Code, Issues,
  Pull requests, nowe zgłoszenie, porównanie zmian, Actions, Projects,
  Discussions, Releases, Wiki, Security, Insights i Settings, jeśli należy do
  ciebie) albo, na najwyższym poziomie, strony konta (profil, repozytoria,
  gwiazdki, nowe repozytorium, powiadomienia, gists, ustawienia GitHuba, panel),
  każda o jeden wiersz dalej; wiersz repozytorium ma podpowiedź `Przejdź`, a
  wiersz wyszukiwania GitHuba kończy każde zapytanie: kod w ścieżce, issue dla
  `#`, repozytoria dla `@` i dla swobodnego zapytania poza ścieżką.
- **Akcje GitHub Plus** — otwórz panel, przełącz jego funkcje lub odśwież pamięć
  podręczną; `>` zawęża do poleceń.
- **Ulubione i ostatnie** — przypnij to, czego używasz stale (`Alt+P`);
  przypięte wiersze mają gwiazdkę i idą pierwsze, zarówno na pustej liście, jak
  i w wynikach wyszukiwania. Ostatnio otwarte wiersze wrócą na górę przy
  następnym otwarciu, osobno dla każdego konta GitHuba.
- **Akcje dla każdego wiersza** — kliknij wiersz prawym przyciskiem lub naciśnij
  `Shift+F10`, aby go otworzyć, otworzyć w nowej karcie, skopiować link, ścieżkę,
  adres do klonowania lub numer issue, a także przypiąć go lub odpiąć.
- **Szybko i dyskretnie** — paleta od razu pokazuje listę z pamięci podręcznej,
  odświeża ją w tle i zachowuje zaznaczony wiersz. Wyniki są buforowane z ETagami
  w ramach sesji i między przeładowaniami, więc paleta nie zużywa limitu API; bez
  tokenu czyta dane publiczne, a wszystkie polecenia nadal działają.
- **Opcjonalny token GitHuba** — dodaj go na stronie ustawień palety, aby widzieć
  prywatne repozytoria i pełne listy (5 000 żądań na godzinę zamiast 60). Token
  jest sprawdzany przed użyciem, przechowywany tylko w tej przeglądarce, nigdy nie
  trafia do kopii zapasowej i jest wysyłany wyłącznie na `api.github.com`; pamięć
  podręczna należy do każdego konta, więc zmiana konta nigdy nie pokazuje cudzych
  repozytoriów.
- **Najpierw klawiatura** — `↑`/`↓` przesuwają zaznaczenie, `Enter` otwiera,
  `Ctrl/⌘+Enter` otwiera w nowej karcie, `Tab` wchodzi do repozytorium, folderu
  lub listy issue, `←`/`→` przechodzą po ścieżce, `Backspace` opuszcza poziom ścieżki, `Alt+P` przypina, `Ctrl/⌘+C`
  kopiuje
  wiersz, `?` pokazuje wszystkie klawisze i prefiksy, a `Esc` zamyka (najpierw
  pomoc); paleta nie przeszkadza podczas pisania w edytorze komentarza lub
  README i sama zamyka się przy nawigacji. Skrót to ustawienie wstępne lub
  dowolna kombinacja nagrana na stronie ustawień palety.

### Podobne repozytoria

Każda publiczna strona repozytorium zyskuje na pasku bocznym sekcję **Podobne
repozytoria** z projektami bliskimi temu, który czytasz:

- **Dwa źródła danych do wyboru** — **GitHub** (domyślnie) wyszukuje po tematach
  i głównym języku repozytorium w `api.github.com` i porządkuje wyniki według
  wspólnych tematów, tego samego języka i zbliżonej liczby gwiazdek. **SimRepo**
  pokazuje gotowe dane o podobieństwie; to usługa zewnętrzna, więc panel wysyła
  jej nazwę otwartego repozytorium, a kolejne strony wymagają gwiazdki dla
  projektu SimRepo — mówi o tym wprost karta ustawień.
- **Wiersz oceniany na pierwszy rzut oka** — właściciel/nazwa, opis, główny
  język z kolorem, gwiazdki, forki, etykieta archiwum i względny procent
  zgodności; najsilniejsze dopasowanie w zestawie czyta się jako 100%.
- **Stronicowanie** — **Pokaż więcej** dokłada kolejne wyniki, gdy źródło je ma.
- **Uczciwe stany** — ładowanie, brak wyników, repozytorium poza zestawem danych,
  osiągnięty limit zapytań z czasem resetu i nieudane zapytanie mają własny
  wiersz, więc pasek boczny nigdy nie pokazuje pustego pola.
- **Tylko publiczne** — panel jest pobierany wyłącznie na repozytorium, które
  GitHub oznacza jako publiczne; prywatne, wewnętrzne lub o nieznanej
  widoczności nigdy nie wysyła zapytania, a panel się tam nie pojawia.
- **Twoje ustawienia** — przełącznik główny, źródło danych, liczba wyników na
  stronie i czas życia pamięci podręcznej są na stronie **Odkrywanie**.

### Panel ustawień

Otwórz go wierszem **Ustawienia GitHub Plus** w menu awatara (tuż pod własnym
**Settings** GitHuba), poleceniem ustawień palety lub poleceniem menu menedżera
userskryptów. Otwiera się jako panel zadokowany przy prawej krawędzi, więc strona pozostaje
widoczna i użyteczna obok; przeciągnij lewą krawędź (albo użyj na niej klawiszy
strzałek), aby zmienić szerokość, a poniżej 1100 px szerokości okna zajmuje cały
widok. Zmiany są wersją roboczą: nic nie zostaje zapisane, dopóki nie klikniesz
**Zapisz**; **Anuluj**, przycisk zamykania i `Escape` odrzucają wersję roboczą;
**Przywróć domyślne** najpierw prosi o potwierdzenie.

## Ustawienia

Przechowywane pod `gp_settings_v1`.

| Klucz | Domyślnie | Uwagi |
|-----|---------|------|
| `language` | `'auto'` | Język interfejsu panelu ustawień (`'auto'` podąża za przeglądarką) |
| `gallery.enabled` | `true` | Główny przełącznik galerii obrazów Markdownu |
| `gallery.sources.markdown` | `true` | Przełącznik dla źródła (jeden wpis na zarejestrowane źródło) |
| `gallery.skipBadges` | `true` | Pomija serwisy odznak (w tym odznaki za proxy camo GitHuba i odznaki statusu Actions), emoji, obrazy o wysokości ≤ 40 px i obrazy mniejsze niż 80 px w obu osiach |
| `gallery.upgradeFullSize` | `true` | Sprawdza i wczytuje powiązany oryginał w pełnym rozmiarze |
| `gallery.download` | `true` | Przycisk pobierania w przeglądarce i po najechaniu na obrazy Markdown |
| `gallery.thumbnails` | `true` | Pasek miniatur w przeglądarce |
| `gallery.loop` | `true` | Przejście z ostatniego obrazu do pierwszego |
| `gallery.maxZoom` | `8` | Limit powiększenia (2× … 16×) |
| `toasts.enabled` | `true` | Powiadomienia toast |
| `toasts.position` | `'bottom-right'` | `bottom-right`, `bottom-left`, `top-right`, `top-left` |
| `toasts.duration` | `5000` | Opóźnienie automatycznego ukrycia w ms (`0` oznacza toast do zamknięcia) |
| `logging.enabled` | `false` | Diagnostyka w konsoli: kody GP, moduł, szczegóły i stos; domyślnie wyłączona |
| `fileIcons.enabled` | `true` | Główny przełącznik ikon plików i folderów |
| `fileIcons.folders` | `true` | Ikony dla popularnych nazw folderów |
| `fileIcons.specialNames` | `true` | Dedykowane ikony dla znanych nazw plików |
| `fileAges.enabled` | `true` | Główny przełącznik; kolory wieku w stylu blame dla wyświetlanych plików |
| `fileAges.folders` | `true` | Koloruj także wiersze folderów |
| `fileMeta.enabled` | `true` | Główny przełącznik rozmiarów i przycisków pobierania |
| `fileMeta.sizes` | `true` | Pokazuj rozmiar każdego pliku na listach repozytorium |
| `fileMeta.download` | `true` | Przycisk pobierania na listach repozytorium |
| `fileMenu.enabled` | `true` | Główny przełącznik menu kontekstowego plików i folderów |
| `filePreview.enabled` | `true` | Główny przełącznik szybkiego podglądu plików |
| `filePreview.rowButton` | `true` | Przycisk oka w wierszach listy plików (menu kontekstowe zawsze oferuje **Podgląd**) |
| `filePreview.longPress` | `true` | Otwieraj podgląd po przytrzymaniu lewego przycisku myszy na nazwie pliku lub linku Markdown |
| `filePreview.longPressMs` | `450` | Czas przytrzymania w ms do otwarcia podglądu (200–2000) |
| `filePreview.longPressRing` | `true` | Okrąg postępu przy wskaźniku podczas przytrzymania |
| `folderTree.enabled` | `true` | Główny przełącznik rozwijanych folderów na listach repozytorium |
| `commitBadges.enabled` | `true` | Główny przełącznik odznak Conventional Commits |
| `commitBadges.unknownTypes` | `true` | Stylizuj także małe litery typów spoza konwencjonalnego zestawu |
| `commitBadges.breaking` | `true` | Czerwony znacznik dla prefiksu `!` (zmiana niekompatybilna) |
| `listAvatars.enabled` | `true` | Przełącznik awatarów autorów na listach zgłoszeń i pull requestów |
| `translate.enabled` | `true` | Główny przełącznik tłumaczenia strony |
| `translate.provider` | `'google'` | `google` (darmowy), `deepl`, `microsoft`, `yandex`, `openai`, `libretranslate` |
| `translate.providerConfig.<id>` | zależnie od usługi | Dane dostępowe i punkt końcowy usługi (klucz API, region, folder, model, URL) |
| `translate.targetLang` | `'auto'` | `'auto'` podąża za językiem ustawień; inaczej dowolny oferowany kod języka |
| `translate.mode` | `'button'` | `button` tłumaczy po kliknięciu; `auto` tłumaczy bloki wchodzące w widok |
| `translate.display` | `'replace'` | `replace` zastępuje tekst; `below` pokazuje tłumaczenie pod oryginałem |
| `translate.reveal` | `'button'` | Tryb zastępowania: `button` pokazuje **Pokaż oryginał**; `hover` pokazuje oryginał po najechaniu lub fokusie |
| `translate.linkLabels` | `true` | Tłumacz także teksty linków |
| `translate.surfaces.<id>` | `true` | Przełączniki miejsc: `markdown`, `plaintext`, `commits`, `titles`, `preview` |
| `translate.cacheHours` | `24` | Czas życia pamięci podręcznej w godzinach (0 wyłącza) |
| `commandPalette.enabled` | `true` | Główny przełącznik palety poleceń `Ctrl/⌘+K` |
| `commandPalette.shortcut` | `'mod+k'` | `mod+k`, `mod+shift+k`, `mod+space`, `alt+k`, `off` lub kombinacja nagrana na stronie ustawień |
| `commandPalette.token` | `''` | Opcjonalny token GitHuba dla prywatnych repozytoriów i wyższych limitów (tylko na `api.github.com`, nigdy nie eksportowany) |
| `commandPalette.sources.<id>` | `true` | Przełączniki źródeł: `commands`, `repositories`, `starred`, `files`, `issues`, `recent` |
| `commandPalette.sources.issues` | `true` | Otwarte issue i pull requesty bieżącego repozytorium |
| `commandPalette.hideForks` | `false` | Ukrywaj forki repozytoriów |
| `commandPalette.hideArchived` | `false` | Ukrywaj zarchiwizowane repozytoria |
| `commandPalette.cacheHours` | `6` | Czas życia pamięci podręcznej repozytoriów i drzew plików w godzinach (0 wyłącza) |
| `commandPalette.maxResults` | `30` | Maksymalna liczba wierszy w zestawie wyników (10–100) |
| `similarRepos.enabled` | `true` | Przełącznik główny panelu **Podobne repozytoria** na pasku bocznym |
| `similarRepos.provider` | `'github'` | Źródło danych: `github` (własne wyszukiwanie) lub `simrepo` (usługa zewnętrzna) |
| `similarRepos.results` | `5` | Wyników na stronę (3–20) |
| `similarRepos.cacheHours` | `24` | Czas życia pamięci podręcznej w godzinach (0 wyłącza) |

## Jak zbudowana jest galeria

Galeria to mały framework plus jedno źródło dla każdego miejsca, w którym są
obrazy, więc dodanie nowego miejsca nigdy nie dotyka samej galerii:

| Plik | Rola |
|------|------|
| `src/ui/viewer.js` | Lightbox: `openViewer({ images, index, loop, thumbnails, download, minZoom, maxZoom, resolveImage, labels, onClose })` oraz `closeViewer()` / `isViewerOpen()`. Samodzielny — może go użyć dowolna funkcja. |
| `src/gallery/sources.js` | Rejestr źródeł: `registerSource`, `listSources`. |
| `src/gallery/collect.js` | Zbieranie: normalizacja, filtrowanie (odznaki/emoji/małe ikony), deduplikacja, limit. |
| `src/gallery/index.js` | Połączenia: jeden nasłuch kliknięć w fazie przechwytywania, wygenerowany arkusz stylów kursora, delegowane nasłuchy najechania dla przycisku pobierania, nasłuch ustawień. |
| `src/gallery/sources/markdown.js` | Źródło Markdownu: kontenery, wyszukiwanie obrazów, ustalanie pełnego rozmiaru. |

Ponieważ wskazówka to CSS zbudowany z rejestru, a obsługa kliknięć to jeden
delegowany nasłuch przechodzący po żywym DOM, galeria działa po nawigacji po
stronie klienta GitHuba i ponownych renderach Reacta — bez pętli skanowania i bez
stanu dla każdego obrazu.

### Dodawanie źródła

```js
import { registerSource } from '../sources.js';

registerSource({
  id: 'mySurface',            // also the settings switch key (gallery.sources.mySurface)
  labelKey: 'source.mySurface',
  hintKey: 'source.mySurfaceDesc',
  containerSelector: '.my-surface',   // one container = one gallery set
  cursorSelector: '.my-surface img',  // gets cursor: zoom-in while enabled
  collect(container) {
    // return [{ node, src, alt?, title?, href? }]
  },
  resolveFull(item) {
    // return the best full-size URL for item, or '' when unknown
  },
});
```

Następnie dodaj przełączniki w czterech miejscach naraz: moduł źródła i jego
import, `DEFAULT_GALLERY.sources.<id>` w `src/core/constants.js` oraz klucze
`source.<id>` / `source.<id>Desc` we **wszystkich dziesięciu** plikach
`src/i18n/locales/*.js`. Panel ustawień automatycznie pobiera nowe źródło z
rejestru.

## Rozwój

Wymaga Node.js 22 (zobacz `.nvmrc`).

```bash
npm install
npm run dev                # vite-plugin-monkey dev server (dev: prefix)
npm run build              # vite build + copy dist/ → root artifacts
npm run verify:artifacts   # fail if dist/ and root artifacts differ
npm run ci                 # build + verify (CI gate)
npm run icons:build        # regenerate the embedded icon subset
npm test                   # Node test runner (unit tests)
```

Edytuj tylko pliki w `src/` — `github-plus.user.js` i `github-plus.meta.js` są
generowane. Testy i debugowanie opisuje [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md),
zasady — [CONTRIBUTING.md](CONTRIBUTING.md), mapę modułów i przepływy danych —
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), a przed zmianą jakiegokolwiek
widocznego elementu przeczytaj [DESIGN.md](DESIGN.md).

## Licencja

[MIT](LICENSE).

Dołączone ikony plików pochodzą z Material Icon Theme (MIT); zobacz
[third-party license notes](THIRD_PARTY_LICENSES).

Niezależny projekt, niepowiązany z GitHub, Inc.
