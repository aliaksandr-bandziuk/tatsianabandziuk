import type { Post } from "../../../types";
import { postPlan } from "../../registry";

export const post: Post = {
  ...postPlan("inventory-turnover", "pl"),
  title: "Wskaźnik rotacji zapasów: wzór w dniach i w razach, norma i interpretacja",
  h1: { before: "Wskaźnik rotacji zapasów: wzór w dniach i w razach,", accent: "norma i interpretacja" },
  excerpt: "Jak obliczyć rotację zapasów w dniach i w razach, kiedy dzieli się przez koszt, a kiedy przez przychód, i jaka rotacja jest typowa w handlu odzieżą.",
  lead:
    "Wskaźnik rotacji zapasów pokazuje, przez ile dni sprzedaje się przeciętny zapas albo ile razy sprzedaje się on w danym okresie. Rotacja w dniach to przeciętny zapas razy liczba dni, podzielone przez koszt sprzedanych towarów. Przy zapasie 150 000 zł i rocznym koszcie sprzedaży 600 000 zł: 150 000 × 365 ÷ 600 000 ≈ 91 dni, czyli 4 razy w roku.",
  date: "2026-08-20",
  readingMinutes: 11,
  body: [
    { type: "h2", id: "wzor-w-dniach", text: "Wskaźnik rotacji zapasów: wzór w dniach, w razach i w sztukach" },
    { type: "formula", text: "Rotacja zapasów w dniach = przeciętny zapas × liczba dni okresu ÷ koszt sprzedanych towarów" },
    { type: "formula", text: "Rotacja zapasów w razach = koszt sprzedanych towarów ÷ przeciętny zapas" },
    { type: "formula", text: "Rotacja w dniach = liczba dni okresu ÷ rotacja w razach" },
    { type: "formula", text: "Rotacja jednego modelu w dniach = przeciętny zapas w sztukach × liczba dni ÷ sprzedane sztuki" },
    {
      type: "table",
      caption: "Rotacja zapasów w dniach i w razach: różnice",
      columns: [
        { label: "Cecha", kind: "text" },
        { label: "W dniach", kind: "text" },
        { label: "W razach", kind: "text" },
      ],
      rows: [
        { cells: ["Inne nazwy", "Cykl rotacji zapasów, okres rotacji, wskaźnik cyklu zapasów, DIO", "Wskaźnik obrotu zapasami, wskaźnik obrotowości zapasów"] },
        { cells: ["Co pokazuje", "Przez ile dni sprzedaje się przeciętny zapas", "Ile razy sprzedano przeciętny zapas"] },
        { cells: ["Towar sprzedaje się szybciej", "Liczba spada", "Liczba rośnie"] },
        { cells: ["Okresy o różnej długości", "Można porównywać", "Nie można: 4 razy w roku to 1 raz w kwartale"] },
      ],
    },
    {
      type: "p",
      text: "Dlatego zdanie „rotacja wzrosła” jest niejasne: w razach to dobrze, w dniach źle. W raporcie zawsze podaje się jednostkę.",
    },
    {
      type: "p",
      text: "Zapas i sprzedaż wycenia się tak samo, zwykle w cenach zakupu, a od sprzedaży odejmuje zwroty. Wzór w sztukach służy do jednego modelu. Dla kategorii się nie nadaje, bo pasek i płaszcz liczą się w nim tak samo.",
    },
    { type: "h2", id: "koszt-czy-przychod", text: "Rotacja zapasów od kosztu czy od przychodów: egzamin EKA.04, GUS i praktyka" },
    {
      type: "p",
      text: "Pod tą samą nazwą funkcjonują trzy wzory. Dają różne wyniki, więc przed porównaniem trzeba sprawdzić, który zastosowano.",
    },
    {
      type: "table",
      caption: "Trzy wzory na rotację zapasów w dniach",
      columns: [
        { label: "Gdzie", kind: "text" },
        { label: "Wzór", kind: "text" },
        { label: "Uwagi", kind: "text" },
      ],
      rows: [
        { cells: ["Analiza handlu, raport LPP", "przeciętny zapas × dni ÷ koszt sprzedanych towarów", "Zapas i sprzedaż w tych samych cenach"] },
        { cells: ["Egzamin EKA.04 (CKE)", "przeciętny stan zapasów × 365 ÷ przychody ze sprzedaży", "Wynik krótszy o udział marży"] },
        { cells: ["Słownik GUS", "zapas na koniec okresu × 360 ÷ zużycie w okresie", "Dotyczy materiałów w produkcji, nie handlu"] },
      ],
    },
    {
      type: "p",
      text: "Na egzaminie stosuje się wzór z arkusza, czyli od przychodów. W firmie lepszy jest wzór od kosztu, bo zapas też jest wyceniony w cenach zakupu. Jeden wynik można przeliczyć na drugi:",
    },
    { type: "formula", text: "Dni od przychodu = dni od kosztu × (1 − marża brutto)" },
    {
      type: "p",
      text: "Przy marży 50% sklep, w którym zapas sprzedaje się przez 120 dni, dostanie ze wzoru egzaminacyjnego 60 dni. Towar nie sprzedaje się szybciej, zmienił się tylko mianownik.",
    },
    { type: "h2", id: "przecietny-zapas", text: "Przeciętny stan zapasów: wzór i przykład z miesiącami" },
    {
      type: "p",
      text: "Najprościej dodać stan początkowy i końcowy i podzielić przez dwa. W odzieży to za mało, bo szczyt sezonu wypada w środku okresu. Dokładniejsza jest średnia chronologiczna, w której pierwszy i ostatni stan liczą się w połowie:",
    },
    { type: "formula", text: "Przeciętny zapas = (pierwszy stan ÷ 2 + wszystkie pośrednie + ostatni stan ÷ 2) ÷ (liczba stanów − 1)" },
    {
      type: "p",
      text: "Przykład w tysiącach złotych: na początku roku 110, na koniec kolejnych miesięcy 120, 155, 170, 160, 145, 135, 140, 165, 180, 170, 145 i 120. Koszt sprzedanych towarów w roku to 600.",
    },
    {
      type: "table",
      caption: "Te same stany, trzy sposoby liczenia",
      columns: [
        { label: "Sposób", kind: "text" },
        { label: "Przeciętny zapas, tys. zł", kind: "number" },
        { label: "Rotacja w dniach", kind: "number", format: "bars" },
      ],
      rows: [
        { cells: ["Początek i koniec roku", 115, 70] },
        { cells: ["Średnia z 13 stanów", 147.3, 89.6] },
        { cells: ["Średnia chronologiczna", 150, 91.3] },
      ],
    },
    {
      type: "p",
      text: "Dwa stany pokazują, że towar sprzedaje się o trzy tygodnie szybciej niż w rzeczywistości. W danych sklepów w USA, z których niżej wynika norma, liczenie z dwóch grudniowych stanów zaniża wynik o 4–13 dni.",
    },
    { type: "h2", id: "kalkulator", text: "Kalkulator rotacji zapasów w dniach i przeciętnego zapasu" },
    {
      type: "calculator",
      kind: "stockTurn",
      title: "Kalkulator rotacji zapasów i pokrycia zapasu",
      labels: {
        cogs: "Koszt sprzedanych towarów w okresie (zł)",
        avgInventory: "Przeciętny zapas w cenach zakupu (zł)",
        periodDays: "Liczba dni okresu",
        stock: "Zapas w sztukach",
        weeklySales: "Średnia sprzedaż tygodniowa w sztukach",
        turns: "Rotacja zapasów w razach",
        days: "Rotacja zapasów w dniach",
        weeksCover: "Pokrycie zapasu w tygodniach",
      },
      note: "Druga zakładka liczy przeciętny zapas ze stanu początkowego i stanów na koniec każdego miesiąca.",
    },
    { type: "h2", id: "rotacja-w-excelu", text: "Jak obliczyć rotację zapasów w Excelu" },
    {
      type: "p",
      text: "Jeden wiersz to jedna kategoria. W kolumnie B jest roczny koszt sprzedanych towarów, w C stan na początku roku, a w D–O stany na koniec kolejnych miesięcy.",
    },
    {
      type: "code",
      caption: "Formuły dla polskiej wersji Excela.",
      code: `P2  =(SUMA(C2:O2)-(C2+O2)/2)/(ILE.LICZB(C2:O2)-1)    przeciętny zapas
Q2  =P2*365/B2                                       rotacja w dniach
R2  =B2/P2                                           rotacja w razach

Wynik dla wszystkich kategorii:
Q20 =SUMA(P2:P19)*365/SUMA(B2:B19)`,
    },
    {
      type: "p",
      text: "Wynik łączny liczy się z sum, a nie jako średnią z kolumny Q. Inaczej mała kategoria waży tyle samo co największa.",
    },
    {
      type: "table",
      caption: "Dane ilustracyjne: rotacja według kategorii w ciągu roku",
      columns: [
        { label: "Kategoria", kind: "text" },
        { label: "Koszt sprzedanych towarów, zł", kind: "number" },
        { label: "Przeciętny zapas, zł", kind: "number" },
        { label: "W razach", kind: "number" },
        { label: "W dniach", kind: "number", format: "scale" },
      ],
      rows: [
        { cells: ["Koszulki", 480000, 80000, 6, 60.8] },
        { cells: ["Swetry", 300000, 100000, 3, 121.7] },
        { cells: ["Kurtki", 360000, 180000, 2, 182.5] },
        { cells: ["Akcesoria", 90000, 60000, 1.5, 243.3] },
        { cells: ["Razem", 1230000, 420000, 2.93, 124.6] },
      ],
    },
    {
      type: "p",
      text: "Łączne 125 dni ukrywa czterokrotną różnicę: koszulki sprzedają się przez dwa miesiące, a akcesoria przez osiem.",
    },
    { type: "h2", id: "norma-odziez", text: "Jaki powinien być wskaźnik rotacji zapasów w handlu odzieżą" },
    {
      type: "p",
      text: "Oficjalnej normy nie ma, ale można ją policzyć ze statystyki. Census Bureau publikuje sprzedaż, zapasy i marżę brutto sklepów z odzieżą i dodatkami w USA. Przez 33 lata, od 1993 do 2025 roku, rotacja mieściła się w przedziale 118–143 dni, czyli 2,6–3,1 raza w roku. Wyjątkiem był 2020 rok ze 153 dniami. W 2025 roku było to 121 dni.",
    },
    {
      type: "figure",
      src: "/images/blog/stock-days-clothing-stores-pl.svg",
      alt: "Rotacja zapasów w sklepach odzieżowych w USA w dniach. Przy dzieleniu przez koszt: 137 w 1993 roku, 143 w 2005, 153 w 2020, 118 w 2021, 121 w 2025. Przy dzieleniu przez przychód: 81 w 1993, 78 w 2005, 88 w 2020, 58 w 2021, 64 w 2025. Druga linia prawie cały czas mieści się w normie z poradników, 60–90 dni.",
      width: 760,
      height: 460,
      caption: "Rotacja w dniach w latach 1993–2025, przeciętny zapas z 13 stanów.",
    },
    {
      type: "p",
      text: "Polskie poradniki podają dla odzieży szybszą rotację i nie wskazują źródła: 73–120 dni (Logistiq), 50–90 dni i 4–7 razy w roku (Lamanuel), 4–10 razy (Isberg). Podobne liczby, 4–6 razy i 60–90 dni, wychodzą, gdy zapas podzieli się przez przychód. W tych samych sklepach w USA daje to 58–88 dni. Tak powstaje też popularny benchmark Aswatha Damodarana: zapasy producentów odzieży to 19,25% przychodów, czyli 70 dni i 5,2 raza.",
    },
    { type: "h2", id: "rotacja-lpp", text: "Rotacja zapasów LPP, Zary, H&M, Gap i Abercrombie & Fitch w dniach" },
    {
      type: "table",
      caption: "Z raportów za rok obrotowy 2025, przeciętny zapas z początku i końca roku",
      columns: [
        { label: "Firma", kind: "text" },
        { label: "Koszt sprzedaży", kind: "text" },
        { label: "Przeciętny zapas", kind: "text" },
        { label: "W razach", kind: "number" },
        { label: "W dniach", kind: "number", format: "bars" },
      ],
      rows: [
        { cells: ["Inditex (Zara)", "16 642 mln €", "3 285 mln €", 5.07, 72] },
        { cells: ["Gap", "9 098 mln $", "2 137 mln $", 4.26, 86] },
        { cells: ["Abercrombie & Fitch", "2 029 mln $", "588 mln $", 3.45, 106] },
        { cells: ["H&M", "106 464 mln SEK", "37 888 mln SEK", 2.81, 130] },
        { cells: ["LPP (Sinsay, Reserved)", "10 267 mln zł", "4 628 mln zł", 2.22, 165] },
      ],
    },
    {
      type: "p",
      text: "LPP sama podaje ten wskaźnik w raporcie: 165 dni w 2025 roku i 148 w 2024. Pozostałe wyniki policzono tym samym wzorem. Gap wlicza do kosztu sprzedaży koszty lokali, więc jego 86 dni jest zaniżone. Nawet Inditex, którego model opiera się na szybkiej rotacji, sprzedaje przeciętny zapas przez 72 dni.",
    },
    { type: "h2", id: "interpretacja", text: "Wskaźnik rotacji zapasów: interpretacja wyniku i własna norma" },
    {
      type: "list",
      items: [
        "Mniej dni niż rok wcześniej: ta sama sprzedaż potrzebuje mniej pieniędzy w zapasie.",
        "Więcej dni przy stabilnej sprzedaży: zakupy rosną szybciej niż popyt.",
        "Bardzo mało dni: możliwe braki rozmiarów. Jeśli kategoria sprzedaje się przez 40 dni, a dostawa jedzie 60, przez część czasu brakuje towaru.",
        "Kolekcja sezonowa: rotację liczy się w sezonie i porównuje z tym samym sezonem rok wcześniej. Wynik roczny miesza szczyt z miesiącami bez sprzedaży.",
      ],
    },
    {
      type: "p",
      text: "Własna norma zależy od marży: im jest niższa, tym szybciej musi się sprzedawać towar. Potrzebne tempo wynika z GMROI, czyli marży brutto na złotówkę zapasu. Docelowy GMROI to suma kosztów operacyjnych i planowanego zysku podzielona przez przeciętny zapas.",
    },
    { type: "formula", text: "Potrzebna rotacja w dniach = 365 × marża ÷ (docelowy GMROI × (1 − marża))" },
    {
      type: "table",
      caption: "Ile dni może leżeć zapas przy docelowym GMROI 2,5",
      columns: [
        { label: "Marża brutto", kind: "text" },
        { label: "Razy w roku", kind: "number" },
        { label: "Najwyżej dni", kind: "number", format: "scale" },
      ],
      rows: [
        { cells: ["60%", 1.67, 219] },
        { cells: ["50%", 2.5, 146] },
        { cells: ["40%", 3.75, 97] },
        { cells: ["30%", 5.83, 63] },
      ],
    },
    { type: "h2", id: "jak-poprawic", text: "Jak poprawić rotację zapasów i ile gotówki to uwolni" },
    { type: "formula", text: "Uwolniona gotówka = roczny koszt sprzedanych towarów ÷ 365 × liczba dni, o którą skrócono rotację" },
    {
      type: "p",
      text: "Przy koszcie sprzedaży 600 000 zł rocznie każde dziesięć dni to 600 000 ÷ 365 × 10 ≈ 16 400 zł. Gdzie szukać tych dni:",
    },
    {
      type: "list",
      items: [
        "Głębokość zakupu: porównać zamówione sztuki na model ze sprzedażą podobnych modeli w poprzednim sezonie.",
        "Rozmiary: zapas najczęściej zostaje w skrajnych rozmiarach kupionych według starych proporcji.",
        "Alokacja: towar leży w jednym sklepie, a popyt jest w innym.",
        "Terminy dostaw: kolekcja spóźniona o trzy tygodnie traci trzy tygodnie sprzedaży w pełnej cenie.",
        "Obniżki: gdy zaczynają się za późno, zapas przechodzi na kolejny sezon.",
        "Stary towar: zapas starszy niż sześć miesięcy warto pokazać osobno w [raporcie wiekowania zapasów](post:inventory-aging), bo nowości ukrywają jego tempo.",
      ],
    },
    { type: "h2", id: "rotacja-a-sell-through", text: "Rotacja zapasów, pokrycie zapasu i sell-through: różnice" },
    {
      type: "table",
      caption: "Trzy wskaźniki tempa sprzedaży",
      columns: [
        { label: "Wskaźnik", kind: "text" },
        { label: "Na jakie pytanie odpowiada", kind: "text" },
        { label: "Jak się go liczy", kind: "text" },
        { label: "Do czego służy", kind: "text" },
      ],
      rows: [
        { cells: ["Rotacja zapasów", "Przez ile dni sprzedawał się przeciętny zapas", "W cenach zakupu, za miniony okres", "Budżet zakupów, kategorie"] },
        { cells: ["Pokrycie zapasu", "Na ile tygodni wystarczy obecny towar", "Zapas ÷ średnia sprzedaż tygodniowa, sztuki", "Domówienia i przesunięcia co tydzień"] },
        { cells: ["Sell-through", "Jaka część dostawy już się sprzedała", "Sprzedane ÷ dostępne sztuki", "Obniżki kolekcji"] },
      ],
    },
    { type: "h2", id: "power-bi", text: "Miara DAX dla rotacji zapasów w dniach w Power BI" },
    {
      type: "p",
      text: "Potrzebne są dwie tabele: sprzedaż z kosztem i stany na koniec każdego miesiąca. Miara bierze stan z dnia przed początkiem okresu i wszystkie stany w jego trakcie.",
    },
    {
      type: "code",
      caption: "Nazwy tabel i kolumn są przykładowe. Pierwszy stan ma datę ostatniego dnia przed początkiem danych.",
      code: `COGS =
SUMX ( Sales, Sales[NetUnits] * Sales[UnitCost] )

Average Stock =
VAR FirstDay = MIN ( 'Date'[Date] )
VAR LastDay = MAX ( 'Date'[Date] )
VAR Days =
    CALCULATETABLE (
        VALUES ( Stock[Date] ),
        REMOVEFILTERS ( 'Date' ),
        REMOVEFILTERS ( 'Product' ),
        Stock[Date] >= FirstDay - 1,
        Stock[Date] <= LastDay
    )
VAR Balances =
    ADDCOLUMNS (
        Days,
        "@Value", CALCULATE ( SUM ( Stock[Value] ), REMOVEFILTERS ( 'Date' ) )
    )
VAR OpeningDate = MINX ( Days, Stock[Date] )
VAR ClosingDate = MAXX ( Days, Stock[Date] )
VAR Ends =
    SUMX (
        FILTER ( Balances, Stock[Date] = OpeningDate || Stock[Date] = ClosingDate ),
        [@Value]
    )
VAR N = COUNTROWS ( Days )
RETURN
    IF ( N > 1, DIVIDE ( SUMX ( Balances, [@Value] ) - Ends / 2, N - 1 ) )

Days of Stock =
DIVIDE ( [Average Stock] * COUNTROWS ( 'Date' ), [COGS] )`,
    },
    { type: "h2", id: "zrodla", text: "Źródła wzorów, norm i danych firm" },
    {
      type: "sources",
      items: [
        { label: "Grupa LPP, skonsolidowany raport roczny za 2025", url: "https://www.lpp.com/wp-content/uploads/2026/03/GK_LPP-Skonsolidowany-roczny-raport-za-2025.pdf" },
        { label: "CKE, arkusz egzaminu EKA.04, 2023: wzór od przychodów", url: "https://zstia.lesko.pl/zst_wp/wp-content/uploads/2022/04/eka_04_2023_01_02_SG_kolor.pdf" },
        { label: "GUS, słownik pojęć: wskaźnik rotacji zapasów w dniach", url: "https://stat.gov.pl/metainformacje/slownik-pojec/pojecia-stosowane-w-statystyce-publicznej/589,pojecie.html" },
        { label: "FRED, miesięczne zapasy sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/data/MRTSIM448USN" },
        { label: "FRED, miesięczna sprzedaż sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/data/MRTSSM448USN" },
        { label: "FRED, marża brutto sklepów z odzieżą i dodatkami w USA w dolarach (EN)", url: "https://fred.stlouisfed.org/series/AIES448GMAUS" },
        { label: "FRED, roczna sprzedaż sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/series/AIES448RCTUS" },
        { label: "Aswath Damodaran, kapitał obrotowy według branż, styczeń 2026 (EN)", url: "https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/wcdata.html" },
        { label: "Inditex, wyniki za rok 2025 (EN)", url: "https://www.inditex.com/itxcomweb/api/media/1da2c9d1-dbca-49fb-9563-982a8a27fae6/INDITEXFullYear2025.pdf" },
        { label: "H&M Group, raport za cały rok 2025 (EN)", url: "https://hmgroup.com/wp-content/uploads/2026/01/H-M-Hennes-Mauritz-AB-Full-year-report-2025.pdf" },
        { label: "Gap Inc., wyniki za rok 2025 (EN)", url: "https://www.sec.gov/Archives/edgar/data/39911/000162828026015208/q42025eprexhibit991.htm" },
        { label: "Abercrombie & Fitch Co., wyniki za rok 2025 (EN)", url: "https://www.sec.gov/Archives/edgar/data/1018840/000101884026000006/q42025pressrelease.htm" },
        { label: "Logistiq, rotacja według branż", url: "https://logistiq.pl/jak-liczyc-rotacje-zapasow/" },
        { label: "Lamanuel, rotacja towaru w butiku", url: "https://lamanueltrade.pl/rotacja-towaru-w-butiku-jak-ja-liczyc-i-zwiekszyc-zyski/" },
        { label: "Isberg, rotacja zapasów", url: "https://isberg.pl/czym-jest-rotacja-zapasow/" },
      ],
    },
  ],
  faqTitle: "Wskaźnik rotacji zapasów – najczęstsze pytania",
  faq: [
    {
      question: "Jak obliczyć wskaźnik rotacji zapasów w dniach?",
      answer:
        "Przeciętny zapas mnoży się przez liczbę dni okresu i dzieli przez koszt sprzedanych towarów. Przy zapasie 150 000 zł i koszcie 600 000 zł rocznie wychodzi 150 000 × 365 ÷ 600 000 ≈ 91 dni.",
    },
    {
      question: "Jak obliczyć wskaźnik rotacji zapasów w razach?",
      answer:
        "Koszt sprzedanych towarów dzieli się przez przeciętny zapas: 600 000 ÷ 150 000 = 4. Zapas sprzedano więc cztery razy w roku. Na dni przelicza się to tak: 365 ÷ 4 ≈ 91.",
    },
    {
      question: "Jak interpretować wskaźnik rotacji zapasów?",
      answer:
        "Mniej dni lub więcej razy oznacza szybszą sprzedaż i mniej pieniędzy zamrożonych w towarze. Wynik porównuje się z tą samą kategorią rok wcześniej. Bardzo szybka rotacja może oznaczać braki popularnych rozmiarów.",
    },
    {
      question: "Jaki powinien być wskaźnik rotacji zapasów w sklepie odzieżowym?",
      answer:
        "W sklepach odzieżowych w USA przez 33 lata było to 118–143 dni, czyli 2,6–3,1 raza w roku, licząc od kosztu. LPP podała za 2025 rok 165 dni. Normy 60–90 dni z poradników odpowiadają liczeniu od przychodu.",
    },
    {
      question: "Rotację zapasów liczy się od przychodów czy od kosztu?",
      answer:
        "Na egzaminie EKA.04 od przychodów, zgodnie z wzorem w arkuszu. W analizie firmy lepiej od kosztu sprzedanych towarów, bo zapas też jest w cenach zakupu. Wynik od przychodów jest krótszy: przy marży 50% o połowę.",
    },
    {
      question: "Jak obliczyć przeciętny stan zapasów?",
      answer:
        "Dodaje się połowę pierwszego stanu, wszystkie stany pośrednie i połowę ostatniego, a sumę dzieli przez liczbę stanów pomniejszoną o jeden. Na egzaminie wystarcza średnia ze stanu na początek i na koniec roku.",
    },
    {
      question: "Co to jest cykl rotacji zapasów?",
      answer:
        "Inna nazwa rotacji w dniach: liczba dni, przez które sprzedaje się przeciętny zapas. Krótszy cykl oznacza, że pieniądze szybciej wracają do firmy.",
    },
  ],
  seo: {
    title: "Wskaźnik rotacji zapasów: wzór w dniach i razach, norma",
    description:
      "Wzór na rotację zapasów w dniach i w razach, od kosztu i od przychodu (EKA.04), kalkulator i Excel. Norma dla odzieży z danych z 33 lat i wynik LPP.",
  },
};
