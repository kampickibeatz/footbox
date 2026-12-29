# Footbox

Piłka nożna gladiatorów z pierwszej osoby: gole, boks, broń na arenie i rzucanie ludźmi. Działa w przeglądarce, bez instalacji.

## Jak włączyć stronę

1. W repozytorium wejdź w **Settings → Pages**.
2. **Source**: Deploy from a branch, **Branch**: `main`, folder `/ (root)`, **Save**.
3. Po minucie lub dwóch gra działa pod `https://kampickibeatz.github.io/footbox/`.

## Mapy

Każdy tryb ma własny zestaw map (`SETS` w `maps.js`), a „Losowa” kręci kołem z kartami map.

- 1 na 1: Studnia głodnych, Most nad przepaścią, Katakumby
- 3 na 3: Koloseum, Targ w Pompejach, Pokład triremy, Port w Ostii, Gaj druidów
- 5 na 5: Forum Romanum, Obóz legionów, Koloseum nocą, Zimowy obóz, Olimp
- Rzut kolegą: Kuźnia Wulkana, Zagroda, Krater Etny
- Zbijak: Termy Karakalli, Biblioteka Aleksandryjska, Oaza faraona
- Chaos: Stół olbrzyma, Sen Bachusa, Wyspa rozbitków
- Wyścigi: Circus Maximus, Szlak maratoński, Alpejska przełęcz, Czerwony wąwóz
- Pusta Planeta (1 na 1, 3 na 3, 5 na 5, Chaos): boisko leży wewnątrz kuli. Gra liczy świat na płasko, a `bend.js` zawija go na karcie graficznej.

## Tryby

- **1 na 1** do 3 goli albo 90 sekund, **3 na 3** i **5 na 5** z autami, rożnymi, spalonymi, faulami i karnymi (do wyłączenia w ustawieniach)
- **Mapy**: Koloseum, Koloseum nocą, Zimowy obóz, Krater Etny, Port w Ostii, Katakumby
- **Rzut kolegą**: bez piłki, gole zdobywa się wrzucając do bramki kolegów albo rywali
- **Zbijak**: 5 na 5, dzbany i trójzęby, trafiony odpada, garda w ostatniej chwili łapie rzut, po 35 sekundach znika linia środkowa
- **Chaos**: 3 na 3, co 30 sekund nowa zasada (niska grawitacja, wielka piłka, bez rąk, turbo nogi, lód, deszcz broni, żelazne pięści, gole razy dwa)
- **Kariera**: ranking (od Brązu do Legendy Koloseum, ranga ustala poziom botów), od niewolnika do mistrza, szkoła gladiatorów, szybka drabinka
- **Trening**: strzelanie bez rywali, opcjonalnie z bramkarzem i ruchomym manekinem (T: nowa piłka)
- **Multiplayer**: stwórz pokój, wyślij znajomym link i wybierzcie w poczekalni drużyny: razem na boty albo przeciwko sobie

## Sterowanie

| Klawisz | Działanie |
| --- | --- |
| W A S D, Shift | bieg, sprint |
| Lewy przycisk | cios (przytrzymaj: mocny) |
| Prawy przycisk | strzał, a bez piłki garda |
| F | podanie albo „podaj do mnie!” |
| Q, także z W A S D | sztuczki z piłką |
| lewy przycisk jako bramkarz | obrona, z A lub D rzut w wybraną stronę |
| B | radość wybrana w szafce |
| R | podbicie i żonglerka, na rywala: tęcza |
| E | podnieś broń, chwyć kolegę albo rywala |
| G | rzut bronią |
| C, Spacja, V | wślizg, skok, zmiana widoku |

Bramkarza losuje się co rundę, także spośród graczy. Broni w polu karnym, a biega po całym boisku. Tryb „Wyścigi” to trzy okrążenia dookoła areny dla dziesięciu zawodników: płotki, laury dające przyspieszenie i bójki po drodze.

Broń sieczna odcina ręce i nogi, a zniszczona głowa wyłącza gracza do następnej rundy. Krew i odcinanie wyłączysz w ustawieniach.

Działa też na padzie i telefonie.

Wszystkie klawisze zmienisz w Ustawieniach. Za mecze dostajesz doświadczenie, monety i skrzynkę; monety wydajesz w sklepie, którego oferta zmienia się o północy. Zapis (poziom, monety, szafka) leży w przeglądarce.

## Sieć

Gracze łączą się wprost (WebRTC przez PeerJS), a gdy router na to nie pozwala, przez publiczne przekaźniki MQTT. Idą tam tylko ksywka, wygląd postaci i stan gry. Własne serwery ustawisz w `window.KOPANINA_PEER` i `window.KOPANINA_MQTT`.

## Uruchomienie lokalne

`python3 -m http.server` w tym folderze i `http://localhost:8000`.

## Źródła

- Ciała i fryzury: MakeHuman (CC0)
- Ruch: CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu, finansowana z NSF EIA-0196217
- Dźwięki: CC0 oraz własne, wygenerowane kroki, piłka, ciosy, strzał i gwizdek
- Muzyka w menu: własna kompozycja, brzmienia FluidR3 GM (MIT)
- three.js i PeerJS (MIT), z jsDelivr
