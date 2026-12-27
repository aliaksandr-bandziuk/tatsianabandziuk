import type { Post } from "../../../types";
import { postPlan } from "../../registry";

export const post: Post = {
  ...postPlan("sell-through-rate", "pl"),
  title: "Wskaźnik sell-through: wzór, dobry wynik i obliczenia w Excelu i Power BI",
  h1: { before: "Wskaźnik sell-through: wzór, dobry wynik i", accent: "obliczenia w Excelu i Power BI" },
  excerpt: "Co to jest sell-through, jak go obliczyć, jaki wynik jest dobry w modzie według źródeł i jak wyznaczyć własny cel z marży.",
  lead: "Sell-through to procent dostępnego towaru, który kupili klienci: sprzedaż minus zwroty, podzielona przez zapas początkowy plus dostawy. W modzie sezonowej częsty cel to 60–70% sprzedane w pełnej cenie przed startem wyprzedaży, a na koniec sezonu poradniki najczęściej podają 60–80% łącznie. Własny cel zależy od tygodnia sezonu i od marży, dlatego niżej są średnie dla kolejnych tygodni i wzór na cel.",
  date: "2026-07-28",
  readingMinutes: 15,
  body: [
    { type: "h2", id: "co-oznacza-sell-through", text: "Co to jest sell-through w handlu" },
    {
      type: "p",
      text: "Sell-through (STR, od angielskiego sell-through rate) pokazuje, jaka część towaru, który był do dyspozycji, została już sprzedana. Jeśli marka miała 1000 sukienek, a klientki kupiły i zatrzymały 600, sell-through wynosi 60%. Pozostałe 400 sztuk trzeba jeszcze sprzedać w pełnej cenie, przecenić, przesunąć do innego sklepu albo przenieść na kolejny sezon.",
    },
    {
      type: "p",
      text: "Wskaźnik liczy się zwykle w sztukach. Sam procent bez okresu nic nie mówi: 40% po trzech tygodniach i 40% na koniec sezonu to dwa przeciwne wyniki.",
    },
    { type: "h2", id: "wzor-na-sell-through", text: "Wzór na sell-through i trzy mianowniki" },
    { type: "formula", text: "Sell-through od dostępnego towaru % = (sprzedaż − zwroty) ÷ (zapas początkowy + dostawy) × 100%" },
    { type: "formula", text: "Sell-through od dostaw % = (sprzedaż − zwroty) ÷ dostawy × 100%" },
    { type: "formula", text: "Sell-through od całego zakupu % = (sprzedaż − zwroty) ÷ (zapas początkowy + wszystko, co zamówiono na sezon) × 100%" },
    {
      type: "p",
      text: "Przykład: koszulka zaczyna sezon z zapasem 200 sztuk, dojeżdża 800, sprzedaje się 640, a 40 wraca. Od dostępnego towaru sell-through wynosi 600 ÷ 1000 = 60%. Od dostaw 600 ÷ 800 = 75%. Jeśli zamówiono jeszcze 200 sztuk, które nie dojechały, wynik od całego zakupu to 600 ÷ 1200 = 50%. Wszystkie trzy liczby są poprawne, ale odpowiadają na inne pytania:",
    },
    {
      type: "list",
      items: [
        "Dostępny towar: ile z tego, co klient mógł kupić, już się sprzedało. To domyślna wersja do raportu sprzedaży.",
        "Dostawy: jak sprzedaje się nowa partia albo nowy model. Gdy nie ma zapasu początkowego, wynik jest taki sam jak w pierwszej wersji.",
        "Cały zakup: jaka część sezonowego zamówienia jest już sprzedana. Przydaje się, gdy towar przyjeżdża w kilku dostawach.",
      ],
    },
    {
      type: "p",
      text: "Gdy zapas początkowy nie jest zapisany, można podzielić sprzedaż przez sprzedaż plus bieżący zapas. Wynik jest ten sam co w pierwszym wzorze, o ile nic nie spisano i nie przesunięto między lokalizacjami. Dla pojedynczego sklepu przesunięcia przychodzące dodaje się do dostaw, a wychodzące odejmuje.",
    },
    {
      type: "calculator",
      kind: "sellThrough",
      title: "Kalkulator sell-through",
      labels: {
        opening: "Zapas początkowy (szt.)",
        received: "Dostawy (szt.)",
        sold: "Sprzedaż w sztukach",
        returned: "Zwroty (szt.)",
        rate: "Sell-through od całej dostępności",
        rateReceived: "Sell-through od dostaw",
      },
      note: "Sell-through = (sprzedaż − zwroty) ÷ (zapas początkowy + dostawy). Wariant od dostaw dzieli sprzedaż netto tylko przez dostawy z okresu. Dane nie są nigdzie wysyłane.",
    },
    { type: "h2", id: "sell-through-w-pelnej-cenie", text: "Sell-through w pełnej cenie: wzór" },
    { type: "formula", text: "Sell-through w pełnej cenie % = sprzedaż netto w pełnej cenie ÷ (zapas początkowy + dostawy) × 100%" },
    {
      type: "p",
      text: "Mianownik zostaje ten sam, dzieli się tylko sprzedaż. Jeśli z 1000 dostępnych sztuk 450 sprzedało się w pełnej cenie, a 150 z obniżką, łączny sell-through to 60%, a w pełnej cenie 45%. Pozostałe 15 punktów kupiono rabatem. Dwie kolekcje z tym samym wynikiem 60% mogą więc dać zupełnie inną marżę. Trzeba z góry ustalić, czy sprzedaż z kodem rabatowym lub zniżką lojalnościową liczy się jako pełna cena, a zwrot przypisywać do ceny, w której sztuka została sprzedana.",
    },
    { type: "h2", id: "sztuki-czy-wartosc", text: "Sell-through w sztukach czy w wartości" },
    {
      type: "p",
      text: "Obie wersje potrafią się mocno różnić. Przykład: sprzedało się 100 z 200 koszulek o koszcie 20 zł i 10 ze 100 płaszczy o koszcie 400 zł. W sztukach to 110 ÷ 300 = 36,7%. W koszcie zakupu to 6000 ÷ 44 000 = 13,6%: większość pieniędzy nadal wisi na wieszakach, w płaszczach.",
    },
    {
      type: "list",
      items: [
        "Sztuki: do decyzji o modelu, kolorze i rozmiarze. Obniżka nie zniekształca wyniku.",
        "Koszt zakupu: do oceny całej kolekcji i rozmowy z finansami, bo pokazuje, jaka część wydanych pieniędzy wróciła.",
        "Wartość w cenach sprzedaży: tylko wtedy, gdy sprzedaż i zapas są wycenione w cenie pierwotnej. Sprzedaż po obniżce podzielona przez zapas w pełnej cenie zaniża wynik.",
      ],
    },
    { type: "h2", id: "zwroty-a-sell-through", text: "Jak zwroty zmieniają sell-through" },
    {
      type: "p",
      text: "Przy 1000 dostępnych sztuk, 500 sprzedanych i 150 zwróconych wynik przed zwrotami to 50%, a po zwrotach 35%. Zwroty przychodzą też z opóźnieniem, więc w e-commerce ostatnie tygodnie zawsze wyglądają lepiej, niż jest naprawdę: sprzedaż już jest w raporcie, a zwrotów jeszcze nie ma. Ostatnie tygodnie warto oznaczyć jako wstępne albo pomniejszyć świeżą sprzedaż o typowy odsetek zwrotów w kategorii.",
    },
    { type: "h2", id: "ponad-100", text: "Czy sell-through może przekroczyć 100%" },
    {
      type: "p",
      text: "Liczony od dostaw tak: przy dostawie 800 sztuk i sprzedaży 900 wychodzi 112,5%, bo 100 sztuk pochodziło z zapasu początkowego. Liczony od dostępnego towaru powyżej 100% wskazuje na błąd w danych: przedsprzedaż przed dostawą, przesunięcia między sklepami niezapisane jako dostawa albo zły stan magazynowy. Najpierw trzeba poprawić mianownik, a dopiero potem oceniać wynik.",
    },
    { type: "h2", id: "dobry-sell-through-w-modzie", text: "Jaki sell-through jest dobry w modzie: dane ze źródeł" },
    {
      type: "p",
      text: "Oficjalnej normy branżowej nie ma. Publikowane liczby mierzą różne rzeczy, więc przed porównaniem ze swoim raportem warto sprawdzić, co się za nimi kryje.",
    },
    {
      type: "table",
      caption: "Publikowane wartości sell-through i to, co mierzą",
      columns: [
        { label: "Źródło", kind: "text" },
        { label: "Co zmierzono", kind: "text" },
        { label: "Wartość", kind: "text" },
      ],
      rows: [
        { cells: ["FashionUnited, 2023", "Część kolekcji sprzedana w pierwotnej cenie przed wyprzedażą, w wartości zakupu, nie w sztukach", "cel 70%, dziś często około 60%"] },
        { cells: ["Coresight Research i Celect, 2018", "Sprzedaż w pełnej cenie, ankieta wśród 200 menedżerów w USA; w pytaniu udział zapasu, w tekście udział sprzedaży", "60%, w odzieży tyle samo"] },
        { cells: ["Kearney, 2023", "Sztuki sprzedane ÷ zamówione lub wyprodukowane, 10 firm luksusowych", "60–80%"] },
        { cells: ["Shopify", "Towar kupiony na jeden okres, bez podania źródła", "70–80%"] },
        { cells: ["SPS Commerce", "Moda sezonowa na koniec sezonu, wartość „czasem używana”, bez źródła danych", "60–80%"] },
        { cells: ["Wall Street Prep", "Poradnik z serwisu szkoleń finansowych, bez źródła danych", "60–80% w tańszym handlu, 20–40% w drogim"] },
        { cells: ["Toolio", "Pisze, że opublikowanej normy branżowej nie ma", "brak"] },
      ],
    },
    {
      type: "p",
      text: "Dla kolekcji sezonowej wynikają z tego dwa punkty odniesienia. Przed pierwszą obniżką celem jest 60–70% zakupu sprzedane w pełnej cenie. Na koniec sezonu, razem z wyprzedażą, poradniki najczęściej podają 60–80%, więc 80% to mocny wynik. To cele, a nie średnie: w danych poniżej odzież modowa osiąga 41% po 13 tygodniach i 61,5% po 26. Towar bazowy, stale uzupełniany, lepiej oceniać według pokrycia zapasu w tygodniach.",
    },
    { type: "h2", id: "sell-through-po-tygodniach", text: "Średni sell-through według kategorii po 8, 13, 26 i 52 tygodniach" },
    {
      type: "p",
      text: "Najbardziej szczegółowe otwarte dane, jakie znalazłam, publikuje Accelerated Analytics, firma analityczna pracująca dla dostawców sieci handlowych. Widać w nich, jak bardzo typowy wynik zależy od czasu.",
    },
    {
      type: "table",
      caption: "Średni sell-through w procentach. Źródło: Accelerated Analytics",
      columns: [
        { label: "Kategoria", kind: "text" },
        { label: "8 tygodni", kind: "number", suffix: "%" },
        { label: "13 tygodni", kind: "number", suffix: "%" },
        { label: "26 tygodni", kind: "number", suffix: "%" },
        { label: "52 tygodnie", kind: "number", suffix: "%", format: "scale" },
      ],
      rows: [
        { cells: ["Odzież modowa", 35.6, 41, 61.5, 75.8] },
        { cells: ["Odzież", 24.3, 28.5, 45.5, 68.7] },
        { cells: ["Dodatki modowe", 27.9, 33.7, 51.1, 74.9] },
        { cells: ["Perfumy", 22.8, 27.7, 39.8, 62.8] },
        { cells: ["Kosmetyki", 25.4, 34.9, 33.1, 47.8] },
      ],
    },
    {
      type: "p",
      text: "Trzy zastrzeżenia. Zestawienie opublikowano w marcu 2016 roku, więc dane mają około dziesięciu lat. Nie podaje wielkości próby. Dzieli sprzedaż przez sprzedaż plus bieżący zapas, więc nowa dostawa obniża wynik. Być może dlatego kosmetyki mają po 26 tygodniach mniej niż po 13. Poradnik Shopify powtarza liczby dla perfum i kosmetyków bez wskazania, skąd pochodzą, więc obie strony to jedno źródło, a nie dwa.",
    },
    { type: "h2", id: "sell-through-20-procent", text: "Czy sell-through 20% to dobry wynik" },
    { type: "p", text: "To zależy od tego, jak długo towar jest w sprzedaży:" },
    {
      type: "list",
      items: [
        "Po dwóch, trzech tygodniach 20% to normalny początek dla modelu sezonowego.",
        "Po ośmiu tygodniach to mało: średnie z tabeli wynoszą już 24% dla odzieży i 36% dla odzieży modowej.",
        "Na koniec sezonu 20% oznacza, że cztery piąte towaru zostało w magazynie.",
        "Jako wynik miesięczny towaru bazowego mówi o pokryciu: jeśli w miesiąc sprzedaje się 20% zapasu, pozostałe 80% wystarczy przy tym tempie na cztery kolejne miesiące.",
      ],
    },
    { type: "h2", id: "sell-through-firm-odziezowych", text: "Sell-through podawany przez firmy odzieżowe" },
    {
      type: "p",
      text: "Sieci handlowe rzadko ujawniają sell-through. Znalazłam dwie spółki giełdowe, które to robią. Cabbeen, chińska marka modowa notowana w Hongkongu, co roku podaje, jaką część ostatnich kolekcji sprzedała do końca stycznia.",
    },
    {
      type: "figure",
      src: "/images/blog/sell-through-cabbeen-pl.svg",
      alt: "Jaką część kolekcji z danego roku Cabbeen sprzedał do 31 stycznia następnego roku: 2016 66,4%, 2018 68%, 2019 71,4%, 2020 66%, 2021 57,1%, 2022 69% (28 lutego), 2023 73,0%, 2024 73,2%, 2025 62,5%.",
      width: 960,
      height: 486,
      caption: "Raporty roczne spółki. To wartości minimalne: w raportach stoi „ponad”. Roku 2017 nie ma, bo nie udało mi się potwierdzić wartości ze stycznia.",
    },
    {
      type: "list",
      items: [
        "Do końca stycznia sprzedawało się od 57% do 73% kolekcji z danego roku.",
        "Sprzedaż trwa dalej. Dla kolekcji 2024 wskaźnik wzrósł z 73,2% w styczniu do 78,3% na koniec czerwca 2025, a dla kolekcji 2025 z 62,5% do 73,8%.",
        "Do 30 czerwca sprzedawała się mniej więcej połowa bieżącej kolekcji wiosna–lato: 55,2% w 2025 i 48,4% w 2026 roku.",
      ],
    },
    {
      type: "p",
      text: "Li Ning, producent odzieży sportowej, pokazał w wynikach za 2019 rok dane dla wybranych nowych linii. Seria odzieży WADE osiągnęła około 52% po trzech i 78% po sześciu miesiącach, seria BAD FIVE około 53% i 77%. To linie, które firma sama wyróżniła, więc są to wyniki mocne, a nie średnie. Żadna z tych spółek nie podaje wzoru.",
    },
    { type: "h2", id: "cel-sell-through", text: "Jak wyznaczyć docelowy sell-through z marży" },
    {
      type: "p",
      text: "Dane rynkowe mówią, co osiągają inni. Potrzebny wynik zależy od własnego kosztu, ceny i obniżki. Pierwszy próg to zwrot kosztu towaru:",
    },
    { type: "formula", text: "Próg zwrotu zakupu = koszt sztuki ÷ pełna cena netto (bez VAT)" },
    {
      type: "p",
      text: "Sukienka kosztuje 80 zł, a jej cena netto to 240 zł. Cały zakup zwraca się, gdy w pełnej cenie sprzeda się 80 ÷ 240 = 33,3% sztuk. To pokrywa tylko towar, bez czynszu, wynagrodzeń i marketingu. Żeby osiągnąć planowaną marżę, przed obniżką musi sprzedać się więcej:",
    },
    {
      type: "formula",
      text: "Potrzebny sell-through w pełnej cenie = (koszt ÷ (cena × (1 − marża docelowa)) − sell-through na koniec sezonu × (1 − obniżka)) ÷ obniżka",
    },
    {
      type: "p",
      text: "Tabela dotyczy tej samej sukienki. Zakłada, że do końca sezonu sprzeda się 80% sztuk, a ostatnie 20% nic nie przyniesie. Jeśli końcówki trafiają do outletu, trzeba policzyć je jako sprzedane i przyjąć głębszą średnią obniżkę.",
    },
    {
      type: "table",
      caption: "Potrzebny sell-through w pełnej cenie · koszt 80 zł, cena netto 240 zł, 80% sprzedane do końca sezonu",
      columns: [
        { label: "Średnia obniżka", kind: "text" },
        { label: "Marża 50%", kind: "number", suffix: "%" },
        { label: "Marża 55%", kind: "number", suffix: "%" },
        { label: "Marża 58%", kind: "number", suffix: "%" },
      ],
      rows: [
        { cells: ["30%", 35.6, 60.2, 77.9] },
        { cells: ["40%", 46.7, 65.2, 78.4] },
        { cells: ["50%", 53.3, 68.1, 78.7] },
      ],
    },
    {
      type: "p",
      text: "Przy obniżce 40% podniesienie celu marży z 50% do 55% zwiększa potrzebny sell-through w pełnej cenie z 47% do 65%. Przy marży 60% wzór daje 88%, więcej niż 80% sprzedane łącznie, więc taki plan jest niewykonalny: trzeba zmienić cenę, koszt albo wielkość zakupu.",
    },
    { type: "h2", id: "plan-tygodniowy", text: "Jak zaplanować sell-through tydzień po tygodniu" },
    {
      type: "p",
      text: "Cel na koniec sezonu przychodzi za późno, żeby na niego reagować, więc rozkłada się go na tygodnie. Bierze się krzywą tej samej kategorii z poprzedniego sezonu i przelicza na nowy cel:",
    },
    { type: "formula", text: "Plan na tydzień n = sell-through z tygodnia n rok temu ÷ końcowy sell-through rok temu × nowy cel" },
    {
      type: "table",
      caption: "Dane ilustracyjne · poprzedni sezon skończył się wynikiem 65%, nowy cel to 70% w 12 tygodni",
      columns: [
        { label: "Tydzień", kind: "text" },
        { label: "Poprzedni sezon", kind: "number", suffix: "%" },
        { label: "Plan", kind: "number", suffix: "%", format: "bars" },
        { label: "Równy podział", kind: "number", suffix: "%" },
      ],
      rows: [
        { cells: ["Tydzień 2", 12, 12.9, 11.7] },
        { cells: ["Tydzień 4", 28, 30.2, 23.3] },
        { cells: ["Tydzień 6", 41, 44.2, 35] },
        { cells: ["Tydzień 8", 52, 56, 46.7] },
        { cells: ["Tydzień 10", 60, 64.6, 58.3] },
        { cells: ["Tydzień 12", 65, 70, 70] },
      ],
    },
    {
      type: "p",
      text: "Równy podział ukrywa opóźnienia. W tym przykładzie 38% w szóstym tygodniu wygląda lepiej niż równy podział, a jest sześć punktów poniżej właściwego planu. Jeśli poprzedni sezon zaburzyła późna dostawa albo wczesna wyprzedaż, lepiej wziąć średnią z dwóch lub trzech sezonów.",
    },
    { type: "h2", id: "sell-through-w-excelu", text: "Jak obliczyć sell-through w Excelu" },
    {
      type: "p",
      text: "Wystarczy jeden wiersz na model i cztery liczby: zapas początkowy, dostawy, sprzedaż i zwroty. Funkcja JEŻELI zostawia pustą komórkę dla modelu, który jeszcze nie dojechał. Wynik 0% wyglądałby w tym miejscu jak porażka sprzedażowa.",
    },
    {
      type: "code",
      caption: "Formuły dla polskiej wersji Excela. Wyniki sformatuj jako procent.",
      code: `Kolumny: A = model, B = zapas początkowy, C = dostawy, D = sprzedaż, E = zwroty, F = kategoria
Sell-through modelu:
=JEŻELI(B2+C2=0;"";(D2-E2)/(B2+C2))

Wynik dla wszystkich modeli w wierszach 2–101 (iloraz sum, nie średnia z procentów):
=(SUMA(D2:D101)-SUMA(E2:E101))/(SUMA(B2:B101)+SUMA(C2:C101))

Wynik jednej kategorii, nazwa w komórce H2:
=(SUMA.JEŻELI(F:F;H2;D:D)-SUMA.JEŻELI(F:F;H2;E:E))/(SUMA.JEŻELI(F:F;H2;B:B)+SUMA.JEŻELI(F:F;H2;C:C))

Potrzebny sell-through w pełnej cenie: J2 = koszt, K2 = cena netto,
L2 = marża docelowa, M2 = sell-through na koniec sezonu, N2 = obniżka
=(J2/(K2*(1-L2))-M2*(1-N2))/N2`,
    },
    { type: "h2", id: "sredni-sell-through", text: "Jak policzyć średni sell-through kilku kategorii" },
    {
      type: "p",
      text: "Nie uśrednia się procentów, tylko dzieli sumy. Przykład: sukienki sprzedały 1200 z 2000 sztuk (60%), a płaszcze 60 z 300 (20%). Zwykła średnia to 40%, a prawdziwy wynik 1260 ÷ 2300 = 54,8%. W tabeli przestawnej ten sam efekt daje pole obliczeniowe, które dzieli sumy.",
    },
    { type: "h2", id: "sell-through-wedlug-rozmiaru", text: "Sell-through według rozmiaru: czego nie widać w sumie" },
    {
      type: "p",
      text: "Model może wyglądać dobrze, choć klientki nie mogą go już kupić. Tutaj suma to 66%, ale M prawie się skończyło, a większość XL nadal leży.",
    },
    {
      type: "table",
      caption: "Dane ilustracyjne · jeden model, sztuki według rozmiaru",
      columns: [
        { label: "Rozmiar", kind: "text" },
        { label: "Dostawy", kind: "number" },
        { label: "Sprzedaż netto", kind: "number" },
        { label: "Sell-through", kind: "number", suffix: "%", format: "scale" },
      ],
      rows: [
        { cells: ["S", 200, 90, 45] },
        { cells: ["M", 300, 282, 94] },
        { cells: ["L", 300, 255, 85] },
        { cells: ["XL", 200, 33, 16.5] },
        { cells: ["Razem", 1000, 660, 66] },
      ],
    },
    {
      type: "p",
      text: "Od tego momentu sprzedaż modelu zwolni, choć popyt się nie zmienił. Tak samo jest ze sklepami: zanim oceni się kategorię, warto sprawdzić model, rozmiar i sklep.",
    },
    { type: "h2", id: "miary-dax-sell-through", text: "Miary DAX dla sell-through w Power BI" },
    {
      type: "p",
      text: "Zapas to stan na jeden dzień, więc nie wolno go sumować w czasie. Miary poniżej biorą zapas z dnia przed startem sezonu lub okresu i dodają do niego dostawy oraz sprzedaż netto. Model potrzebuje tabeli Kalendarz oznaczonej jako tabela dat, z datą startu sezonu i numerem tygodnia sezonu w kolumnach, oraz tabeli Zapasy ze stanem na ostatni dzień każdego tygodnia.",
    },
    {
      type: "code",
      caption: "Miary DAX dla sell-through. Nazwy tabel i kolumn dopasuj do swojego modelu, a w raporcie wybierz jeden sezon.",
      code: `-- Kolumna obliczeniowa w tabeli Kalendarz; [StartSezonu] to poniedziałek
TydzienSezonu = INT ( ( Kalendarz[Data] - Kalendarz[StartSezonu] ) / 7 ) + 1

Sprzedaż netto szt. =
SUM ( Sprzedaz[Sztuki] ) - SUM ( Zwroty[Sztuki] )

-- Sell-through od początku sezonu, do krzywej
Sell-through sezonu % =
VAR OstatniaSprzedaz = CALCULATE ( MAX ( Sprzedaz[Data] ), REMOVEFILTERS () )
VAR StartSezonu = MIN ( Kalendarz[StartSezonu] )
VAR KoniecOkresu = MAX ( Kalendarz[Data] )
VAR SprzedazSezonu =
    CALCULATE ( [Sprzedaż netto szt.], REMOVEFILTERS ( Kalendarz ),
        DATESBETWEEN ( Kalendarz[Data], StartSezonu, KoniecOkresu ) )
VAR DostawySezonu =
    CALCULATE ( SUM ( Dostawy[Sztuki] ), REMOVEFILTERS ( Kalendarz ),
        DATESBETWEEN ( Kalendarz[Data], StartSezonu, KoniecOkresu ) )
VAR ZapasStartowy =
    CALCULATE ( SUM ( Zapasy[Sztuki] ), REMOVEFILTERS ( Kalendarz ),
        Kalendarz[Data] = StartSezonu - 1 )
RETURN
    IF ( MIN ( Kalendarz[Data] ) <= OstatniaSprzedaz,
        DIVIDE ( SprzedazSezonu, ZapasStartowy + DostawySezonu ) )

-- Sell-through jednego tygodnia
Sell-through tygodnia % =
VAR PierwszyDzien = MIN ( Kalendarz[Data] )
VAR ZapasNaStart =
    CALCULATE ( SUM ( Zapasy[Sztuki] ), REMOVEFILTERS ( Kalendarz ),
        Kalendarz[Data] = PierwszyDzien - 1 )
RETURN
    DIVIDE ( [Sprzedaż netto szt.], ZapasNaStart + SUM ( Dostawy[Sztuki] ) )

-- Część sprzedana w pełnej cenie; tabela Zwroty też ma kolumnę TypCeny
Sell-through w pełnej cenie % =
CALCULATE ( [Sell-through sezonu %], Sprzedaz[TypCeny] = "Pełna", Zwroty[TypCeny] = "Pełna" )

-- Nowe modele według tygodnia od ich własnego startu; Tygodnie to osobna tabela z liczbami 1–26
Sell-through od startu modelu % =
VAR NrTygodnia = MAX ( Tygodnie[Tydzien] )
VAR OstatniaSprzedaz = CALCULATE ( MAX ( Sprzedaz[Data] ), REMOVEFILTERS () )
VAR Modele =
    FILTER (
        SUMMARIZE ( Produkty, Produkty[Model], Produkty[DataStartu] ),
        NOT ISBLANK ( Produkty[DataStartu] )
            && Produkty[DataStartu] + 7 * ( NrTygodnia - 1 ) <= OstatniaSprzedaz
    )
VAR Sprzedane =
    SUMX ( Modele,
        VAR DzienStartu = Produkty[DataStartu]
        RETURN CALCULATE ( [Sprzedaż netto szt.], REMOVEFILTERS ( Kalendarz ),
            DATESBETWEEN ( Kalendarz[Data], DzienStartu, DzienStartu + 7 * NrTygodnia - 1 ) ) )
VAR Dostarczone =
    SUMX ( Modele,
        VAR DzienStartu = Produkty[DataStartu]
        RETURN CALCULATE ( SUM ( Dostawy[Sztuki] ), REMOVEFILTERS ( Kalendarz ),
            DATESBETWEEN ( Kalendarz[Data], DzienStartu, DzienStartu + 7 * NrTygodnia - 1 ) ) )
RETURN
    DIVIDE ( Sprzedane, Dostarczone )`,
    },
    {
      type: "p",
      text: "Warunek IF w mierze sezonu kończy linię na ostatnim tygodniu ze sprzedażą. Bez niego krzywa biegnie płasko do końca kalendarza. Ostatnia miara porównuje w tym samym wieku modele, które weszły do sprzedaży w różnych dniach, i pomija te, które są młodsze, więc zestaw modeli zmienia się wzdłuż linii. Logikę miar sprawdziłam na małych danych testowych. Tabela pokazuje wyniki dwóch pierwszych: te same liczby można wpisać do własnego modelu i porównać.",
    },
    {
      type: "table",
      caption: "Sezon testowy: zapas początkowy 200, dostawy 500 i 300 sztuk, cały zakup 1000",
      columns: [
        { label: "Tydzień", kind: "text" },
        { label: "Dostawy", kind: "number" },
        { label: "Sprzedaż netto", kind: "number" },
        { label: "W tygodniu", kind: "number", suffix: "%" },
        { label: "Od startu sezonu", kind: "number", suffix: "%", format: "bars" },
        { label: "Od całego zakupu", kind: "number", suffix: "%" },
      ],
      rows: [
        { cells: ["Tydzień 1", 500, 60, 8.6, 8.6, 6] },
        { cells: ["Tydzień 2", 0, 80, 12.5, 20, 14] },
        { cells: ["Tydzień 3", 0, 100, 17.9, 34.3, 24] },
        { cells: ["Tydzień 4", 300, 110, 14.5, 35, 35] },
        { cells: ["Tydzień 5", 0, 110, 16.9, 46, 46] },
        { cells: ["Tydzień 6", 0, 60, 11.1, 52, 52] },
      ],
    },
    {
      type: "p",
      text: "W czwartym tygodniu sprzedaż wzrosła, a wskaźnik od startu sezonu prawie się nie ruszył: do mianownika weszło 300 nowych sztuk. To efekt dostawy, a nie spadku popytu. Ostatnia kolumna, liczona od całego zakupu, od dostaw nie zależy.",
    },
    { type: "h2", id: "tygodniowa-krzywa-sell-through", text: "Tygodniowa krzywa sell-through w raporcie" },
    {
      type: "p",
      text: "Pojedyncza liczba mówi, gdzie jesteśmy. Krzywa narastająca, tydzień po tygodniu, mówi, dokąd zmierzamy. W raporcie tygodniowym pokazuję ją na tle planu i poprzedniego sezonu. Porównuje się ten sam tydzień sezonu, a nie tę samą datę, bo sezony nie zaczynają się tego samego dnia.",
    },
    {
      type: "figure",
      src: "/images/blog/cumulative-sell-through-pl.svg",
      alt: "Narastający sell-through w dwunastu tygodniach. Ten sezon rośnie od 15% w pierwszym tygodniu do 75,8% w dwunastym, poprzedni dochodzi do 67,5% i od trzeciego tygodnia zostaje w tyle.",
      width: 900,
      height: 480,
      caption: "Dane ilustracyjne. Linia ciągła: ten sezon. Przerywana: poprzedni sezon.",
    },
    {
      type: "table",
      caption: "Narastający sell-through sukienek w pierwszych ośmiu tygodniach sezonu – dane ilustracyjne",
      columns: [
        { label: "Tydzień sezonu", kind: "text" },
        { label: "Plan", kind: "number", suffix: "%" },
        { label: "Rzeczywisty", kind: "number", suffix: "%", format: "bars" },
        { label: "Odchylenie (p.p.)", kind: "number" },
      ],
      rows: [
        { cells: ["Tydzień 1", 4, 5, 1], trend: "up" },
        { cells: ["Tydzień 2", 9, 10, 1], trend: "up" },
        { cells: ["Tydzień 3", 14, 14, 0], trend: "flat" },
        { cells: ["Tydzień 4", 20, 18, -2], trend: "down" },
        { cells: ["Tydzień 5", 26, 22, -4], trend: "down" },
        { cells: ["Tydzień 6", 32, 26, -6], trend: "down" },
        { cells: ["Tydzień 7", 38, 30, -8], trend: "down" },
        { cells: ["Tydzień 8", 44, 34, -10], trend: "down" },
      ],
      trendColumn: 3,
    },
    {
      type: "p",
      text: "Od czwartego tygodnia kategoria traci do planu około dwóch punktów procentowych tygodniowo. Decyzję warto podjąć już wtedy, a nie w ósmym tygodniu, gdy strata wynosi dziesięć punktów.",
    },
    { type: "h2", id: "niski-lub-wysoki-sell-through", text: "Co zrobić, gdy sell-through jest za niski lub za wysoki" },
    {
      type: "p",
      text: "Niski wynik ma kilka możliwych przyczyn, a obniżka rozwiązuje tylko ostatnią. Warto sprawdzić je w tej kolejności:",
    },
    {
      type: "list",
      items: [
        "Rozmiary: popularne są wyprzedane, zostały skrajne. Pokazuje to sell-through według rozmiaru.",
        "Rozmieszczenie: towar leży w sklepach, w których się nie sprzedaje. Przesunięcie kosztuje mniej niż przecena.",
        "Dostawa: towar przyjechał później i miał mniej tygodni sprzedaży, niż zakładał plan.",
        "Widoczność: modelu nie ma w witrynie, na stronie głównej ani w newsletterze.",
        "Cena: model odstaje od podobnych produktów w kategorii.",
      ],
    },
    {
      type: "p",
      text: "Bardzo wysoki wynik na początku sezonu też jest sygnałem ostrzegawczym. Model sprzedany w 95% po sześciu tygodniach nie ma już większości rozmiarów, a utraconej sprzedaży raport nie pokaże. Liczy się tempo w czasie, gdy model był dostępny: 240 sztuk w osiem tygodni to pozornie 30 tygodniowo, ale jeśli główne rozmiary były tylko przez pięć tygodni, prawdziwe tempo wynosiło 48. Tej liczby używam przy następnym zakupie.",
    },
    { type: "h2", id: "sell-through-a-sell-out", text: "Sell-through a sell-in, sell-out i rotacja zapasów" },
    {
      type: "table",
      caption: "Sell-through i pokrewne wskaźniki sprzedaży w handlu",
      columns: [
        { label: "Wskaźnik", kind: "text" },
        { label: "Na jakie pytanie odpowiada", kind: "text" },
        { label: "Wzór", kind: "text" },
      ],
      rows: [
        { cells: ["Sell-through", "Jaka część towaru już się sprzedała?", "sprzedaż netto ÷ dostępny towar"] },
        { cells: ["Sell-in", "Ile marka dostarczyła do sklepów i partnerów?", "sztuki dostarczone"] },
        { cells: ["Sell-out", "Ile kupili klienci końcowi?", "sztuki sprzedane klientom"] },
        { cells: ["Rotacja zapasów", "Ile razy w roku sprzedał się zapas?", "koszt sprzedanych towarów ÷ średni zapas"] },
        { cells: ["Pokrycie zapasu", "Na ile tygodni wystarczy towaru?", "bieżący zapas ÷ sprzedaż tygodniowa"] },
      ],
    },
    {
      type: "p",
      text: "Sell-out to liczba sztuk, a sell-through to procent, choć część firm używa obu słów zamiennie. Sell-through pasuje do kolekcji kupowanych raz na sezon. Rotacja i pokrycie zapasu pasują do towaru, który stale się domawia.",
    },
    { type: "h2", id: "bledy-sell-through", text: "Najczęstsze błędy w liczeniu sell-through" },
    {
      type: "list",
      items: [
        "Podawanie procentu bez okresu lub liczby tygodni od wejścia towaru do sprzedaży.",
        "Porównywanie wyniku od dostaw z zeszłorocznym wynikiem od dostępnego towaru.",
        "Pomijanie zwrotów albo ocena ostatnich tygodni w e-commerce, zanim zwroty przyjdą.",
        "Średnia z procentów zamiast ilorazu sum.",
        "Sumowanie tygodniowych stanów zapasu: mianownik rośnie wtedy kilkukrotnie.",
        "Towar w drodze wliczony do dostaw, zanim można go sprzedać.",
        "Jeden wspólny wynik dla sprzedaży w pełnej cenie i z obniżką.",
      ],
    },
    {
      type: "p",
      text: "Jeśli chcesz, żeby sell-through w Twoim raporcie miał jedną definicję i liczył się tak samo w Excelu i w Power BI, umów konsultację – odpowiadam w ciągu jednego dnia roboczego.",
    },
    { type: "h2", id: "zrodla-sell-through", text: "Źródła danych o sell-through" },
    {
      type: "sources",
      items: [
        { label: "Accelerated Analytics, średni sell-through według kategorii (EN)", url: "https://www.acceleratedanalytics.com/wp-content/uploads/2016/03/Sell-Through-Benchark-Data-Infographic.pdf" },
        { label: "FashionUnited, najważniejsze wskaźniki w branży mody (EN)", url: "https://fashionunited.com/news/background/from-margins-to-sell-through-important-figures-used-in-the-fashion-industry/2023112557035" },
        { label: "Coresight Research i Celect, ankieta wśród 200 menedżerów handlu w USA (EN)", url: "https://coresight.com/research/us-retailer-survey-revealing-the-hidden-costs-of-poor-inventory-management-2/" },
        { label: "Kearney, Produce less and sell more (EN)", url: "https://www.kearney.com/industry/consumer-retail/article/produce-less-and-sell-more" },
        { label: "Shopify, sell-through rate (EN)", url: "https://www.shopify.com/retail/sell-through-rate" },
        { label: "SPS Commerce, wskaźniki w modzie, odzieży i obuwiu (EN)", url: "https://www.spscommerce.com/community/articles/key-metrics-to-track-in-fashion-apparel-and-footwear" },
        { label: "Wall Street Prep, sell-through rate (EN)", url: "https://www.wallstreetprep.com/knowledge/sell-through-rate/" },
        { label: "Toolio, sell-through rate (EN)", url: "https://www.toolio.com/post/sell-through-rate-how-to-calculate-and-5-strategies-to-optimize" },
        { label: "Cabbeen, raport roczny 2016 (EN)", url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2017/0220/ltn20170220142_c.pdf" },
        { label: "Cabbeen, raport roczny 2018 (EN)", url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2019/0304/ltn20190304868_c.pdf" },
        { label: "Cabbeen, raport roczny 2019 (EN)", url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2020/0311/2020031100292_c.pdf" },
        { label: "Cabbeen, raport roczny 2020 (EN)", url: "https://pdf.dfcfw.com/pdf/H2_AN202102081460021514_1.pdf" },
        { label: "Cabbeen, raport roczny 2021 (EN)", url: "https://www.hkexnews.hk/listedco/listconews/sehk/2022/0304/2022030400813.pdf" },
        { label: "Cabbeen, raport roczny 2022 (EN)", url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2023/0317/2023031700270_c.pdf" },
        { label: "Cabbeen, raport roczny 2023 (EN)", url: "https://www.hkexnews.hk/listedco/listconews/sehk/2024/0301/2024030103718_c.pdf" },
        { label: "Cabbeen, raport roczny 2024 (EN)", url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0307/2025030700180_c.pdf" },
        { label: "Cabbeen, raport półroczny 2025 (EN)", url: "https://www.hkexnews.hk/listedco/listconews/sehk/2025/0820/2025082000468.pdf" },
        { label: "Cabbeen, raport roczny 2025 (EN)", url: "https://pdf.dfcfw.com/pdf/H2_AN202603261820767299_1.pdf" },
        { label: "Cabbeen, raport półroczny 2026 (EN)", url: "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0807/2026080700195.pdf" },
        { label: "Li Ning, prezentacja wyników za 2019 rok (EN)", url: "https://ir.lining.com/en/ir/presentations/pre200327.pdf" },
      ],
    },
  ],
  faqTitle: "Sell-through — najczęstsze pytania",
  faq: [
    {
      question: "Co to jest sell-through?",
      answer: "Sell-through to procent dostępnego towaru, który klienci kupili w danym okresie. Liczy się go zwykle w sztukach, na poziomie modelu, koloru lub kategorii. W modzie pokazuje, czy zakup sezonowy był trafiony.",
    },
    {
      question: "Jak obliczyć sell-through?",
      answer: "Sprzedaż w sztukach pomniejszoną o zwroty dzieli się przez zapas początkowy powiększony o dostawy i mnoży przez 100. Przy 600 sztukach sprzedaży netto, 200 sztukach zapasu i 800 sztukach dostaw wynik to 60%. Część firm dzieli tylko przez dostawy, dlatego definicję trzeba zapisać w raporcie.",
    },
    {
      question: "Jaki sell-through jest dobry?",
      answer: "W modzie sezonowej częsty cel to 60–70% zakupu sprzedane w pełnej cenie przed wyprzedażą. Na koniec sezonu poradniki najczęściej podają 60–80% łącznie. Oficjalnej normy nie ma, więc warto też porównać tę samą kategorię w tym samym tygodniu poprzedniego sezonu.",
    },
    {
      question: "Czy sell-through 20% to dobry wynik?",
      answer: "Po dwóch, trzech tygodniach sprzedaży to normalny początek. Po ośmiu tygodniach to mało, bo publikowane średnie wynoszą około 24% dla odzieży i 36% dla odzieży modowej. Na koniec sezonu oznacza, że większość towaru się nie sprzedała.",
    },
    {
      question: "Czym różni się sell-in od sell-through?",
      answer: "Sell-in to towar, który marka dostarczyła do sklepów lub partnerów. Sell-through mówi, jaką część tego towaru kupili klienci końcowi. Wysoki sell-in przy niskim sell-through oznacza, że zapas utknął w sklepach.",
    },
    {
      question: "Jak policzyć sell-through w Excelu?",
      answer: "W kolumnach B–E wpisz zapas początkowy, dostawy, sprzedaż i zwroty, a w wyniku formułę =JEŻELI(B2+C2=0;\"\";(D2-E2)/(B2+C2)) w formacie procentowym. Dla wielu modeli najpierw zsumuj sztuki, a potem podziel sumy.",
    },
  ],
  seo: {
    title: "Sell-through: co to jest, wzór, dobry wynik i kalkulator",
    description: "Wzór na sell-through, średnie wyniki po 8, 13, 26 i 52 tygodniach, kalkulator, wzór na własny cel z marży oraz formuły w Excelu i Power BI.",
  },
};
