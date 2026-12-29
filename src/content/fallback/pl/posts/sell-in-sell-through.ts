import type { Post } from "../../../types";
import { postPlan } from "../../registry";

export const post: Post = {
  ...postPlan("sell-in-sell-through", "pl"),
  title: "Sell-in, sell-out i sell-through: co to znaczy i czym się różnią",
  h1: { before: "Sell-in, sell-out i sell-through:", accent: "co to znaczy i czym się różnią" },
  excerpt: "Co to jest sell-in, sell-out i sell-through, jak je obliczyć i jak sprawdzić, ile towaru zalega u partnera. Schemat, wzory, kalkulator i typowy poziom zapasu.",
  lead:
    "Sell-in to sprzedaż marki do sklepu lub partnera handlowego. Sell-out to sprzedaż sklepu klientom. Sell-through to część dostępnego towaru, którą klienci już kupili. Marka wysłała partnerowi 1000 sukienek, 200 leżało u niego wcześniej, a przez 12 tygodni klienci kupili 720. Sell-in wynosi 1000, sell-out 720, a sell-through 720 ÷ 1200 = 60%.",
  date: "2026-05-12",
  readingMinutes: 15,
  body: [
    { type: "h2", id: "definicje-sell-in-sell-through-sell-out", text: "Sell-in, sell-out i sell-through: definicje i tabela różnic" },
    {
      type: "table",
      caption: "Czym różnią się sell-in, sell-out i sell-through",
      columns: [
        { label: "Cecha", kind: "text" },
        { label: "Sell-in", kind: "text" },
        { label: "Sell-out", kind: "text" },
        { label: "Sell-through", kind: "text" },
      ],
      rows: [
        { cells: ["Kto komu sprzedaje", "Marka sklepowi, sieci lub dystrybutorowi", "Sklep klientowi", "To nie sprzedaż, tylko udział w zapasie"] },
        { cells: ["Jednostka", "Sztuki lub wartość w cenach hurtowych", "Sztuki lub wartość w cenach detalicznych", "Procent"] },
        { cells: ["Skąd dane", "Faktury i wysyłki marki", "Kasy sklepu, raport partnera, panel marketplace’u", "Obliczenie z sell-out i zapasu"] },
        { cells: ["Co pokazuje", "Ile towaru weszło do kanału", "Ile towaru kupili klienci", "Jaka część zapasu się sprzedała"] },
        { cells: ["Przykład", "1000 sukienek", "720 sukienek", "60%"] },
      ],
    },
    {
      type: "p",
      text: "W marce hurtowej sell-in zwykle jest przychodem: według MSSF ujmuje się go, gdy kontrola nad towarem przejdzie na partnera. Przy sprzedaży komisowej przychód powstaje dopiero po sprzedaży klientowi. W marce z własnymi sklepami sell-in to przesunięcie towaru z magazynu do sklepu, więc na tym etapie przychodu też nie ma.",
    },
    {
      type: "figure",
      src: "/images/blog/sell-in-sell-out-path-pl.svg",
      alt: "Dwie drogi towaru. Bezpośrednio: marka sprzedaje sklepowi, to sell-in, a sklep sprzedaje klientowi, to sell-out. Przez dystrybutora: marka sprzedaje dystrybutorowi, to sell-in; dystrybutor sprzedaje sklepowi, co w dystrybucji też bywa nazywane sell-out; sklep sprzedaje klientowi, to offtake, czyli sell-out w znaczeniu detalicznym.",
      width: 760,
      height: 452,
      caption: "Droga towaru od marki do klienta: bezpośrednio i przez dystrybutora.",
    },
    { type: "h2", id: "sell-out-dystrybutor", text: "Sell-out w dystrybucji i w handlu detalicznym: dwa znaczenia" },
    {
      type: "p",
      text: "Gdy między marką a sklepem działa dystrybutor, towar jest sprzedawany trzy razy: marka sprzedaje go dystrybutorowi, dystrybutor sklepom, a sklep klientom. W dystrybucji sell-out oznacza czasem drugi z tych etapów, a w handlu detalicznym ostatni, nazywany też offtake.",
    },
    {
      type: "p",
      text: "To dwie różne liczby, bo towar może opuścić magazyn dystrybutora i zostać na półce sklepu. Przed porównaniem raportów trzeba więc sprawdzić, co obejmuje sell-out: faktury dystrybutora czy paragony. W tym artykule sell-out to zawsze sprzedaż klientom.",
    },
    {
      type: "p",
      text: "W takim łańcuchu zapas liczy się na dwóch poziomach. Inaczej nie widać, gdzie zatrzymał się towar:",
    },
    { type: "formula", text: "Zapas dystrybutora = zapas początkowy + zakupy od marki − sprzedaż do sklepów" },
    { type: "formula", text: "Zapas w sklepach = zapas początkowy + zakupy od dystrybutora − sprzedaż klientom" },
    { type: "h2", id: "co-wchodzi-w-sell-in", text: "Co wlicza się do sell-in: zamówienia, wysyłki, towar w drodze i zwroty" },
    {
      type: "list",
      items: [
        "Zamówienie partnera to jeszcze nie sell-in. Liczy się dopiero wysyłka, bo zamówienie można zmienić lub anulować.",
        "Towar w drodze marka już wysłała, a partner jeszcze nie przyjął. Wysyłki i zapas trzeba liczyć na ten sam dzień i według tego samego zdarzenia, inaczej część towaru zniknie albo policzy się podwójnie.",
        "Zwroty partnera do marki odejmuje się od sell-in, a zwroty klientów od sell-out.",
        "Dostawa do magazynu marketplace’u jest sell-in tylko wtedy, gdy platforma kupuje towar. Jeśli towar pozostaje własnością sprzedawcy, jest to zwykłe przesunięcie.",
        "Wartość sell-in podaje się zwykle w cenach hurtowych, a sell-out w detalicznych, często z VAT. Takich kwot nie można od siebie odejmować. Liczy się w sztukach albo wycenia obie wielkości w tej samej cenie.",
      ],
    },
    { type: "h2", id: "wzory-sell-in-sell-out", text: "Wzory na sell-in, sell-out i sell-through" },
    { type: "formula", text: "Sell-in = wysyłki do partnera − zwroty partnera" },
    { type: "formula", text: "Sell-out = sprzedaż klientom − zwroty klientów" },
    { type: "formula", text: "Zapas w kanale na koniec = zapas początkowy + sell-in − sell-out" },
    { type: "formula", text: "Sell-through = sell-out ÷ (zapas początkowy + sell-in) × 100%" },
    { type: "formula", text: "Stosunek sell-out do sell-in = sell-out ÷ sell-in" },
    { type: "formula", text: "Zapas w tygodniach = zapas w kanale ÷ średni tygodniowy sell-out" },
    {
      type: "p",
      text: "Wszystkie wielkości dotyczą tego samego okresu i tych samych jednostek. W przykładzie z sukienkami zapas wynosi 200 + 1000 − 720 = 480 sztuk. Stosunek sell-out do sell-in to 0,72: na każde 100 wysłanych sukienek klienci kupili 72. Wynik poniżej 1 oznacza, że zapas partnera rośnie. Powyżej 1 partner wyprzedaje to, co wcześniej zgromadził. Zwrot towaru do marki zmniejsza sell-in, więc sell-through rośnie, choć klienci nie kupili ani jednej sztuki więcej. Dlatego duże zwroty warto pokazywać w raporcie w osobnym wierszu.",
    },
    {
      type: "p",
      text: "Jeśli partner podaje tylko stany zapasu, sell-out wynika ze wzoru na zapas w kanale: zapas początkowy + sell-in − zapas końcowy. Do takiego wyniku trafią też straty, kradzieże i przesunięcia do innych sklepów, dlatego jest mniej dokładny niż dane z kas.",
    },
    { type: "h2", id: "kalkulator-sell-in-sell-out", text: "Kalkulator sell-in i sell-out: zapas w kanale i sell-through" },
    {
      type: "calculator",
      kind: "channelStock",
      title: "Kalkulator sell-in, sell-out i zapasu w kanale",
      labels: {
        opening: "Zapas początkowy (szt.)",
        sellIn: "Sell-in po zwrotach (szt.)",
        sellOut: "Sell-out po zwrotach (szt.)",
        weeks: "Liczba tygodni w okresie",
        stock: "Zapas w kanale na koniec (szt.)",
        cover: "Zapas w tygodniach",
        sellThrough: "Sell-through",
        ratio: "Stosunek sell-out do sell-in",
      },
      note: "Kreska zamiast zapasu oznacza, że sell-out jest większy niż dostępny towar: trzeba sprawdzić zapas początkowy i zwroty.",
    },
    {
      type: "p",
      text: "Czy osiem tygodni zapasu to dużo? Dla jednej kolekcji odpowiada na to liczba tygodni do końca sezonu. Jeśli do wyprzedaży zostały cztery tygodnie, około połowy z 480 sukienek nie zdąży się sprzedać w pełnej cenie. Obliczenie zakłada stałe tempo sprzedaży. Pod koniec sezonu tempo zwykle się zmienia, dlatego średnią lepiej liczyć z ostatnich trzech lub czterech tygodni niż z całego sezonu.",
    },
    {
      type: "p",
      text: "Łączny zapas ukrywa rozmiary. Wśród 480 sukienek może prawie nie być tych najczęściej kupowanych, a wtedy rzeczywisty zapas wystarczy na mniej niż osiem tygodni. Duży zapas trzeba więc sprawdzić także w podziale na rozmiary.",
    },
    { type: "h2", id: "sell-in-a-sell-out-zapas-w-kanale", text: "Różnica między sell-in a sell-out: co pokazuje w kolejnych miesiącach" },
    {
      type: "table",
      caption: "Dane ilustracyjne: jedna kolekcja u partnera hurtowego, sztuki",
      columns: [
        { label: "Miesiąc", kind: "text" },
        { label: "Sell-in", kind: "number" },
        { label: "Sell-out", kind: "number" },
        { label: "Zapas na koniec", kind: "number", format: "scale" },
        { label: "Sell-through od początku sezonu", kind: "number", format: "bars", suffix: "%" },
      ],
      rows: [
        { cells: ["Miesiąc 1", 4000, 900, 3100, 22.5] },
        { cells: ["Miesiąc 2", 2000, 1500, 3600, 40] },
        { cells: ["Miesiąc 3", 1000, 1300, 3300, 52.9] },
        { cells: ["Miesiąc 4", 0, 1100, 2200, 68.6] },
      ],
    },
    {
      type: "p",
      text: "Sam sell-in pokazuje mocny początek i spadek. Sell-out pokazuje równą sprzedaż i 2200 z 7000 sztuk, które po czterech miesiącach nadal leżą u partnera. To prawie jedna trzecia dostaw. Różnica w pierwszym miesiącu jest normalna, bo sklepy trzeba zatowarować. Ostrzeżeniem jest zapas, który rośnie wtedy, gdy dostawy sezonu powinny się już kończyć.",
    },
    {
      type: "p",
      text: "Dlatego kolejnego sezonu nie planuje się na podstawie samego sell-in. Zawyża on popyt na modele, których partner kupił za dużo, i zaniża go tam, gdzie zamówił ostrożnie, a klienci szybko wykupili towar.",
    },
    { type: "h2", id: "jak-czytac", text: "Jak czytać sell-in i sell-out razem: cztery sytuacje" },
    {
      type: "table",
      caption: "Co oznacza połączenie sell-in i sell-out i co z nim zrobić",
      columns: [
        { label: "Sell-in i sell-out", kind: "text" },
        { label: "Co się dzieje", kind: "text" },
        { label: "Co zrobić", kind: "text" },
      ],
      rows: [
        { cells: ["Oba rosną", "Sprzedaż potwierdza popyt", "Sprawdzić, czy wystarczy towaru na uzupełnienia"] },
        { cells: ["Sell-in rośnie, sell-out spada", "U partnera gromadzi się zapas", "Wstrzymać wysyłki, uzgodnić przesunięcia lub obniżki"] },
        { cells: ["Sell-in spada, sell-out rośnie", "Partner wyprzedaje zapas", "Zaproponować domówienie, zanim zabraknie rozmiarów"] },
        { cells: ["Oba spadają", "Popyt słabnie albo kończy się sezon", "Porównać z planem sezonu, zmniejszyć kolejne zamówienie"] },
      ],
    },
    { type: "h2", id: "norma-zapasu", text: "Jaki zapas w kanale jest prawidłowy: ile miesięcy sprzedaży mają marki i sklepy odzieżowe" },
    {
      type: "p",
      text: "Oficjalnej normy nie ma, są za to jawne dane, z którymi można porównać własny zapas. Chińskie marki sportowe Li Ning i Xtep podają zapas w kanale w miesiącach sprzedaży. Urząd statystyczny USA (Census Bureau) liczy podobny wskaźnik dla wszystkich sklepów odzieżowych w kraju.",
    },
    {
      type: "table",
      caption: "Zapas w miesiącach sprzedaży: marki i sklepy odzieżowe",
      columns: [
        { label: "Kto", kind: "text" },
        { label: "Kiedy", kind: "text" },
        { label: "Co obejmuje", kind: "text" },
        { label: "Zapas", kind: "text" },
      ],
      rows: [
        { cells: ["Li Ning", "Grudzień 2025", "Sklepy, sprzedaż internetowa i magazyny, w cenach z metki", "4,0 miesiąca"] },
        { cells: ["Xtep, główna marka", "Wrzesień 2026", "Zapas w kanale, metoda nieujawniona", "4,5–5 miesięcy"] },
        { cells: ["Sklepy z odzieżą i dodatkami w USA", "Średnia z okresu listopad 2025 – październik 2026", "Zapas w cenach zakupu, sprzedaż w cenach detalicznych", "2,1 miesiąca"] },
      ],
    },
    {
      type: "p",
      text: "Wynik amerykański nie oznacza, że towaru jest tam o połowę mniej. Zapas wyceniono w cenach zakupu, a sprzedaż w detalicznych. Przy marży brutto 47,4% (dane Census Bureau za 2024 rok) w tych samych cenach wychodzi 2,1 ÷ (1 − 0,474) ≈ 4 miesiące. Li Ning i sklepy w USA mają więc niemal taki sam zapas: około czterech miesięcy, czyli 17 tygodni. Li Ning nazywa taki poziom zdrowym.",
    },
    {
      type: "p",
      text: "Prawidłowy poziom zależy od miesiąca. W amerykańskich sklepach odzieżowych wskaźnik wahał się w ciągu roku od 1,25 w grudniu, gdy sprzedaż jest najwyższa, do 2,59 w styczniu. Dlatego zapas porównuje się z tym samym miesiącem poprzedniego roku, a nie z miesiącem wcześniejszym.",
    },
    {
      type: "p",
      text: "Cztery miesiące dotyczą całego asortymentu: modeli podstawowych, nowej kolekcji i towaru w magazynach. Dla jednej kolekcji sezonowej punkt odniesienia jest inny: zapas w tygodniach nie powinien przekraczać liczby tygodni do końca sezonu.",
    },
    { type: "h2", id: "prawidlowy-stosunek-sell-out-do-sell-in", text: "Prawidłowy stosunek sell-out do sell-in w odzieży: w skali roku i według miesięcy" },
    {
      type: "p",
      text: "Poradniki podają normę bez danych: jeden do jednego, z odchyleniem do 5–10% w ciągu czterech tygodni. Ta zasada dotyczy produktów codziennego użytku (FMCG). Odzież zamawia się i sprzedaje sezonowo, dlatego tutaj normę obliczono ze statystyki: sprzedaży i zapasów sklepów z odzieżą i dodatkami w USA w latach 1993–2025.",
    },
    {
      type: "p",
      text: "Statystyka nie podaje sell-in sklepów, ale można go wyliczyć. Sell-out to sprzedaż w cenach zakupu, a sell-in to ta sama sprzedaż powiększona o zmianę zapasu:",
    },
    { type: "formula", text: "Sell-in = sprzedaż w cenach zakupu + zapas końcowy − zapas początkowy" },
    {
      type: "p",
      text: "W skali roku prawidłowy stosunek sell-out do sell-in wynosi od 0,96 do 1,02. W tym przedziale mieści się 31 z 33 lat. Wyjątki to kryzysowe lata 2009 i 2020, z wynikiem 1,04 i 1,08: sklepy kupowały wtedy mniej, niż sprzedawały, i wyprzedawały zapas.",
    },
    {
      type: "p",
      text: "Według miesięcy stosunek zmienia się znacznie mocniej. W lutym, wrześniu i październiku przychodzi nowa kolekcja i typowy wynik to 0,84–0,87. W grudniu sprzedaż jest dużo wyższa niż dostawy i typowy wynik to około 1,6. Dlatego 0,85 we wrześniu oznacza zwykłe zatowarowanie, a 0,85 w maju to powód, by sprawdzić zapas.",
    },
    {
      type: "figure",
      src: "/images/blog/sell-out-sell-in-ratio-pl.svg",
      alt: "Typowy stosunek sell-out do sell-in w sklepach odzieżowych w USA według miesięcy, mediana: styczeń 0,93, luty 0,85, marzec 0,95, kwiecień 1,05, maj 1,03, czerwiec 0,98, lipiec 0,96, sierpień 0,94, wrzesień 0,84, październik 0,87, listopad 1,03, grudzień 1,60.",
      width: 600,
      height: 560,
      caption: "Stosunek sell-out do sell-in według miesięcy, bez pandemicznych lat 2020 i 2021.",
    },
    {
      type: "p",
      text: "To wartości typowe, a nie idealne, i dotyczą USA. Marża jest znana tylko w skali roku, a dla 2025 roku przyjęto marżę z 2024. Jeśli w danym miesiącu różniła się o pięć punktów, wynik grudnia wyniesie 1,5–1,7, a pozostałe zmienią się najwyżej o 0,02.",
    },
    { type: "h2", id: "wlasna-norma-sell-out-do-sell-in", text: "Jak obliczyć własną normę sell-out do sell-in i nadwyżkę zapasu u partnera" },
    {
      type: "p",
      text: "Gdy sprzedaż rośnie, zapas też musi wzrosnąć. Do rosnącego partnera można więc wysyłać nieco więcej, niż sprzedaje. Roczna norma zależy od wzrostu sprzedaży i od tego, na ile miesięcy partner utrzymuje zapas:",
    },
    { type: "formula", text: "Norma roczna = 1 ÷ (1 + zapas w miesiącach ÷ 12 × wzrost ÷ (1 + wzrost))" },
    { type: "formula", text: "Nadwyżka zapasu = sell-in − sell-out ÷ norma" },
    {
      type: "table",
      caption: "Roczna norma sell-out do sell-in, gdy partner utrzymuje cztery miesiące zapasu",
      columns: [
        { label: "Zmiana sprzedaży w ciągu roku", kind: "text" },
        { label: "Norma", kind: "text" },
      ],
      rows: [
        { cells: ["+20%", "0,95"] },
        { cells: ["+10%", "0,97"] },
        { cells: ["+5%", "0,98"] },
        { cells: ["0%", "1,00"] },
        { cells: ["−5%", "1,02"] },
        { cells: ["−10%", "1,04"] },
        { cells: ["−20%", "1,09"] },
      ],
    },
    {
      type: "p",
      text: "Przykład: w ciągu roku partner dostał 10 000 sztuk i sprzedał 9000, a jego sprzedaż wzrosła o 10%. Stosunek wynosi 0,90 przy normie 0,97. Nadwyżka to 10 000 − 9000 ÷ 0,97 ≈ 720 sztuk, a nie cała różnica 1000. Pozostałe 280 sztuk jest potrzebne, żeby zapas wystarczał przy wyższej sprzedaży. Obliczenie jest poprawne, jeśli na początku roku partner nie miał nadwyżki.",
    },
    {
      type: "p",
      text: "Dla jednej nowej kolekcji ta norma się nie nadaje. Kolekcja nie ma zapasu początkowego, więc stosunek sell-out do sell-in jest równy sell-through. Typowy cel to 0,6–0,7 przed wyprzedażą, a na koniec sezonu 0,6–0,8.",
    },
    { type: "h2", id: "zapas-w-kanale-li-ning-xtep", text: "Zapas w kanale Li Ning i Xtep: co się dzieje, gdy sell-in przewyższa sell-out" },
    {
      type: "p",
      text: "W prezentacji wyników za 2012 rok firma Li Ning sama nazwała problem: sell-in większy niż sell-through, czyli w jej języku sprzedaż klientom. Zapas w kanale przekraczał osiem miesięcy. Li Ning ograniczyła wysyłki, odkupiła część towaru od dystrybutorów, a słabe sklepy zamknięto. W ciągu roku sieć zmniejszyła się z 8255 do 6434 sklepów. Przychody zmniejszyły się w 2012 roku o 24,5%. Jako cel firma podała od pięciu do sześciu miesięcy zapasu.",
    },
    {
      type: "table",
      caption: "Zapas w kanale Li Ning, miesiące sprzedaży",
      columns: [
        { label: "Data", kind: "text" },
        { label: "Zapas", kind: "text" },
        { label: "Struktura zapasu", kind: "text" },
      ],
      rows: [
        { cells: ["Luty 2012", "Ponad 8", "55% to towar starszy niż z poprzedniego sezonu"] },
        { cells: ["Luty 2013", "Ponad 7", "73% to towar starszy niż z poprzedniego sezonu"] },
        { cells: ["Luty 2014", "Poniżej 7", "51% to towar starszy niż z poprzedniego sezonu, a kolejne 11% leży u słabych subdystrybutorów"] },
        { cells: ["Grudzień 2021", "3,9", "92% to nowości, do 6 miesięcy"] },
        { cells: ["Grudzień 2022", "4,2", "88% to nowości"] },
        { cells: ["Grudzień 2023", "3,6", "87% to nowości"] },
        { cells: ["Grudzień 2024", "4,0", "85% to nowości"] },
        { cells: ["Grudzień 2025", "4,0", "85% to nowości"] },
      ],
    },
    {
      type: "p",
      text: "Dane z lat 2012–2014 to średnia z 12 miesięcy, a wiek towaru firma dzieliła wtedy inaczej, więc obie części tabeli można porównywać tylko w przybliżeniu. Najważniejsze jednak widać: w kryzysie na półkach leżał głównie stary towar. Dlatego oprócz wielkości zapasu sprawdza się jego wiek.",
    },
    {
      type: "p",
      text: "Dane Xtep pokazują, jak zapas podąża za sell-out. Pod koniec 2022 roku sprzedaż klientom spadała, a zapas wynosił 5,5 miesiąca. Rok później sprzedaż wzrosła o ponad 30% i zapas zmalał do 4–4,5 miesiąca. W 2026 roku sprzedaż znów spada, a zapas rośnie.",
    },
    {
      type: "figure",
      src: "/images/blog/channel-stock-xtep-pl.svg",
      alt: "Zapas w kanale Xtep w miesiącach sprzedaży i zmiana sell-out w ostatnim kwartale: grudzień 2022 – 5,5 miesiąca przy spadku o 7–9%; grudzień 2023 – 4–4,5 przy wzroście o ponad 30%; grudzień 2024 – 4 przy wzroście o 7–9%; grudzień 2025 – 4,5 bez zmian; wrzesień 2026 – 4,5–5 przy spadku o 4–6%.",
      width: 760,
      height: 388,
      caption: "Zapas w kanale Xtep i zmiana sprzedaży klientom.",
    },
    {
      type: "p",
      text: "Zapas w miesiącach rośnie nie tylko przez nadmierne wysyłki. Gdy sell-out spada, ta sama liczba sztuk sprzedaje się dłużej. W raporcie potrzebne są więc obie wielkości: zapas w sztukach i zapas w tygodniach.",
    },
    { type: "h2", id: "przyklad-puma", text: "Przykład PUMA: odbiór nadwyżek od partnerów hurtowych w 2025 roku" },
    {
      type: "p",
      text: "Nowszy przykład to wyniki firmy PUMA. W 2025 roku odbierała ona towar od partnerów hurtowych, żeby usunąć nadwyżki, i ograniczała sprzedaż przez sieci masowe. Obie przyczyny spadku podaje wprost.",
    },
    {
      type: "table",
      caption: "Sprzedaż hurtowa PUMA, mln EUR",
      columns: [
        { label: "Okres", kind: "text" },
        { label: "2024", kind: "text" },
        { label: "2025", kind: "text" },
        { label: "Zmiana bez wpływu kursów", kind: "text" },
      ],
      rows: [
        { cells: ["Cały rok", "5972,6", "4935,0", "−12,8%"] },
        { cells: ["Czwarty kwartał", "1387,0", "921,4", "−27,7%"] },
      ],
    },
    {
      type: "p",
      text: "Zapasy samej firmy wzrosły przy tym o 2,3%, do 2060 mln EUR, częściowo z powodu odebranego towaru. Marża brutto spadła w ciągu roku z 47,6% do 45,0%. PUMA nie ujawnia ilości odebranego towaru ani sell-out partnerów, więc inaczej niż w przypadku Li Ning i Xtep zapasu w kanale nie da się odczytać z jej raportu.",
    },
    { type: "h2", id: "dane-sell-out", text: "Skąd wziąć dane sell-out od partnerów i z marketplace’ów" },
    {
      type: "list",
      items: [
        "Cotygodniowy plik od partnera: sprzedaż, zwroty i stany według modelu i sklepu. Format i dzień wysyłki warto zapisać w umowie.",
        "Raport z panelu marketplace’u: sprzedaż po zwrotach i stany w magazynach platformy.",
        "Wymiana: partner udostępnia dane, a marka pomaga w uzupełnieniach, przesunięciach lub obniżkach.",
        "Gdy danych o sprzedaży nie ma, potrzebne są przynajmniej stany na początek i koniec miesiąca. Sell-out da się z nich wyliczyć.",
      ],
    },
    {
      type: "p",
      text: "Obok wskaźnika w raporcie powinna być data ostatniego pliku od partnera. Bez niej brakujący tydzień danych wygląda jak spadek popytu.",
    },
    { type: "h2", id: "rozbieznosci-sell-through", text: "Dlaczego dział handlowy i finanse mają różny sell-through" },
    {
      type: "p",
      text: "Partner miał na początku sezonu 200 sztuk modelu, a marka dostarczyła 1000. Klienci kupili 720 sztuk i zwrócili 40. Z 680 sztuk po zwrotach 480 sprzedano w pełnej cenie 250 zł, a 200 po obniżce o 30%, za 175 zł. Ten sam model daje cztery wyniki:",
    },
    {
      type: "table",
      caption: "Sell-through jednego modelu liczony na cztery sposoby (dane ilustracyjne)",
      columns: [
        { label: "Wariant", kind: "text" },
        { label: "Licznik", kind: "text" },
        { label: "Mianownik", kind: "text" },
        { label: "Sell-through", kind: "number", suffix: "%", format: "bars" },
      ],
      rows: [
        { cells: ["Sztuki, po zwrotach, od całej dostępności", "680 szt.", "1200 szt.", 56.7] },
        { cells: ["Sztuki, bez odejmowania zwrotów", "720 szt.", "1200 szt.", 60] },
        { cells: ["Sztuki, po zwrotach, tylko od dostaw", "680 szt.", "1000 szt.", 68] },
        { cells: ["Wartość po obniżkach, od zapasu w cenach pełnych", "155 000 zł", "300 000 zł", 51.7] },
      ],
    },
    {
      type: "p",
      text: "Żaden wynik nie jest błędny, ale nie mogą mieć tej samej nazwy. Dla jednego modelu obniżki zawsze zmniejszają sell-through wartościowy. W całej kategorii działa też struktura sprzedaży: jeśli lepiej sprzedają się drogie modele, wynik wartościowy może być wyższy niż sztukowy. Różnice dają również daty, na przykład zwrot przypisany do dnia zakupu albo do dnia, w którym towar wrócił.",
    },
    { type: "h2", id: "wspolna-definicja-sell-through", text: "Jak uzgodnić jedną definicję sell-through z finansami" },
    {
      type: "p",
      text: "Definicję zapisuje się na jednej stronie, zanim powstanie raport. Powinna odpowiadać na pięć pytań:",
    },
    {
      type: "list",
      items: [
        "Mianownik: zapas początkowy i dostawy czy tylko dostawy.",
        "Jednostka: sztuki, wartość w cenach zakupu czy w pełnych cenach detalicznych.",
        "Zwroty: dzień zakupu czy dzień zwrotu.",
        "Kalendarz: tygodnie handlowe czy miesiące.",
        "Kanały: własne sklepy, sklep internetowy, partnerzy, marketplace’y.",
      ],
    },
    {
      type: "p",
      text: "Jeśli potrzebne są oba warianty, dostają różne nazwy, na przykład „sell-through od dostępności” i „sell-through od dostaw”.",
    },
    { type: "h2", id: "excel-sell-in-sell-out", text: "Jak obliczyć zapas w kanale i sell-through w Excelu" },
    {
      type: "p",
      text: "Jeden wiersz to jeden tydzień: w kolumnie B jest sell-in, w C sell-out, a w komórce $H$1 zapas na początku sezonu. Formuły z D i E przeciąga się w dół. Zapas w tygodniach liczy się od czwartego tygodnia, ze średniej z ostatnich czterech.",
    },
    {
      type: "code",
      caption: "Formuły dla polskiej wersji Excela.",
      code: `D2  =$H$1+SUMA(B$2:B2)-SUMA(C$2:C2)      zapas na koniec tygodnia
E2  =SUMA(C$2:C2)/($H$1+SUMA(B$2:B2))    sell-through od początku sezonu
F5  =D5/ŚREDNIA(C2:C5)                   zapas w tygodniach`,
    },
    { type: "h2", id: "power-bi-sell-out", text: "Miary DAX dla sell-in, sell-out i zapasu w kanale w Power BI" },
    {
      type: "p",
      text: "Wysyłki i sprzedaż to dwie tabele połączone ze wspólnym kalendarzem, produktem i partnerem. Zapasu nie trzeba wczytywać osobno, jeśli historia obu tabel zaczyna się od pierwszej wysyłki.",
    },
    {
      type: "code",
      caption: "Nazwy tabel i kolumn są przykładowe. Tabela 'Date' musi być oznaczona jako tabela dat.",
      code: `Sell-In Units =
SUM ( Shipments[Units] ) - SUM ( Shipments[ReturnUnits] )

Sell-Out Units =
SUM ( Sales[Units] ) - SUM ( Sales[ReturnUnits] )

Channel Stock Units =
VAR LastDay = MAX ( 'Date'[Date] )
RETURN
    CALCULATE (
        [Sell-In Units] - [Sell-Out Units],
        REMOVEFILTERS ( 'Date' ),
        'Date'[Date] <= LastDay
    )

Sell-Through % =
VAR FirstDay = MIN ( 'Date'[Date] )
VAR OpeningStock =
    CALCULATE (
        [Sell-In Units] - [Sell-Out Units],
        REMOVEFILTERS ( 'Date' ),
        'Date'[Date] < FirstDay
    )
RETURN
    DIVIDE ( [Sell-Out Units], OpeningStock + [Sell-In Units] )

Last Partner File =
CALCULATE (
    MAX ( Sales[Date] ),
    REMOVEFILTERS ( 'Date' ),
    REMOVEFILTERS ( 'Product' )
)`,
    },
    {
      type: "p",
      text: "Plik partnera zwykle przychodzi później niż dane o wysyłkach. Jeśli okres kończy się po dacie z miary Last Partner File, zapas wychodzi za wysoki, a sell-through za niski: wysyłki są już policzone, a sprzedaż jeszcze nie. Koniec okresu nie powinien więc przypadać po tej dacie.",
    },
    {
      type: "p",
      text: "Dobry poziom sell-through, plan tygodniowy i cel dla kategorii opisuje osobny artykuł o [wskaźniku sell-through](post:sell-through-rate).",
    },
    { type: "h2", id: "zrodla", text: "Źródła definicji, zasad rachunkowości i danych firm" },
    {
      type: "sources",
      items: [
        { label: "PUMA, wyniki za czwarty kwartał i cały rok 2025 (EN)", url: "https://about.puma.com/sites/default/files/media/media-download/files/puma-q4-fy-2025-release-english.pdf" },
        { label: "Li Ning, wyniki za 2025 rok, slajd 14: zapas w kanale (EN)", url: "https://ir.lining.com/en/ir/presentations/pre260319.pdf" },
        { label: "Li Ning, wyniki za 2013 rok, slajd 19: zapas w kanale w latach 2012–2014 (EN)", url: "https://ir.lining.com/en/ir/presentations/pre140324.pdf" },
        { label: "Li Ning, wyniki za 2012 rok, slajdy 5, 24 i 25 (EN)", url: "https://ir.lining.com/en/ir/presentations/pre130326.pdf" },
        { label: "Li Ning, raport roczny 2012 (EN)", url: "https://doc.irasia.com/listco/hk/lining/annual/2012/ar2012.pdf" },
        { label: "Xtep, trzeci kwartał 2026 (EN)", url: "https://doc.irasia.com/listco/hk/xtep/announcement/a261023.pdf" },
        { label: "Xtep, czwarty kwartał 2025 (EN)", url: "https://doc.irasia.com/listco/hk/xtep/announcement/a260123.pdf" },
        { label: "Xtep, czwarty kwartał 2024 (EN)", url: "https://doc.irasia.com/listco/hk/xtep/announcement/a250109.pdf" },
        { label: "Xtep, czwarty kwartał 2023 (EN)", url: "https://www.xtep.com.hk/en/media/pdf/p240110.pdf" },
        { label: "Xtep, czwarty kwartał 2022 (EN)", url: "https://www.xtep.com.hk/en/media/pdf/p230203.pdf" },
        { label: "FRED, stosunek zapasów do sprzedaży w sklepach odzieżowych w USA według miesięcy (EN)", url: "https://fred.stlouisfed.org/data/MRTSIR448USN" },
        { label: "Census Bureau, definicje zapasów i ich stosunku do sprzedaży (EN)", url: "https://www.census.gov/retail/definitions.html" },
        { label: "FRED, marża brutto sklepów z odzieżą i dodatkami w USA w dolarach, na jej podstawie obliczono udział w sprzedaży (EN)", url: "https://fred.stlouisfed.org/series/AIES448GMAUS" },
        { label: "FRED, miesięczna sprzedaż sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/data/MRTSSM448USN" },
        { label: "FRED, miesięczne zapasy sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/data/MRTSIM448USN" },
        { label: "FRED, roczna sprzedaż sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/series/AIES448RCTUS" },
        { label: "Rework, zasada 5–10% dla FMCG (EN)", url: "https://resources.rework.com/libraries/fmcg-distribution-growth/fmcg-sales-kpis-metrics" },
        { label: "BeatRoute, trzy etapy sprzedaży w dystrybucji: sell-in, sell-out i offtake (EN)", url: "https://beatroute.io/africa/resources/blog/what-are-primary-secondary-and-tertiary-sales/" },
        { label: "Icomseo, definicja sell-out", url: "https://icomseo.pl/sell-out-definicja-pojecia/" },
        { label: "PwC, MSSF w branży konsumenckiej: przejście kontroli i sprzedaż komisowa (EN)", url: "https://www.pwc.ch/en/images/2021/ch-ifrs-issues-and-solutions-for-the-consumer-markets-industry.pdf" },
        { label: "Aton, sell-in, sell-out i sell-through w modzie (EN)", url: "https://aton.com/en/atonews/sell-out-fashion-luxury-2027/" },
      ],
    },
  ],
  faqTitle: "Sell-in, sell-out i sell-through — najczęstsze pytania",
  faq: [
    {
      question: "Co to znaczy sell-in i sell-out?",
      answer: "Sell-in to sprzedaż marki lub producenta do sklepu, sieci albo dystrybutora. Sell-out to sprzedaż ze sklepu do klienta końcowego. Pierwszy pokazuje, ile towaru weszło do kanału, drugi, ile z niego wyszło.",
    },
    {
      question: "Co oznacza sell-out po polsku?",
      answer: "W handlu to sprzedaż klientom końcowym, choć w branży zwykle zostaje angielskie słowo. W potocznym angielskim sell-out oznacza też komplet sprzedanych biletów albo zdradę ideałów, dlatego słowniki podają inne tłumaczenia.",
    },
    {
      question: "Czym różni się sell-out od sell-through?",
      answer: "Sell-out to liczba lub wartość sprzedanego towaru, a sell-through to jego udział w dostępnym zapasie. 720 sprzedanych sukienek to sell-out. 720 z 1200 dostępnych, czyli 60%, to sell-through.",
    },
    {
      question: "Jak obliczyć sell-out bez danych z kas?",
      answer: "Do zapasu początkowego dodaje się sell-in i odejmuje zapas końcowy. Wynik zawiera też straty, kradzieże i przesunięcia towaru, więc jest przybliżony.",
    },
    {
      question: "Co oznacza sell-in wyższy niż sell-out?",
      answer: "Zapas u partnera rośnie. Na początku sezonu to normalne, bo sklepy muszą się zatowarować. Jeśli trwa to dalej, partner zwykle zamówi mniej, poprosi o wsparcie obniżek albo zwróci część towaru.",
    },
    {
      question: "Jaki stosunek sell-out do sell-in jest prawidłowy?",
      answer: "Dla całego asortymentu odzieży w skali roku od 0,96 do 1,02: tak wynika ze statystyki sklepów odzieżowych w USA z 33 lat. Według miesięcy norma jest inna: około 0,85 w lutym i wrześniu, gdy przychodzi nowa kolekcja, i około 1,6 w grudniu. Dla jednej nowej kolekcji stosunek jest równy sell-through.",
    },
    {
      question: "Ile tygodni zapasu w kanale to norma?",
      answer: "Dla całego asortymentu odzieży około 17 tygodni, czyli cztery miesiące: tyle ma Li Ning, a po przeliczeniu na te same ceny także sklepy odzieżowe w USA. Zapas jednej kolekcji sezonowej nie powinien przekraczać liczby tygodni do końca sezonu.",
    },
    {
      question: "Dlaczego finanse pokazują inny sell-through?",
      answer: "Najczęściej różni się mianownik, jednostka albo sposób ujęcia zwrotów. Jeden raport dzieli sprzedaż przez cały dostępny towar, drugi tylko przez dostawy. Rozwiązaniem jest jedna spisana definicja i osobna nazwa dla każdego wariantu.",
    },
  ],
  seo: {
    title: "Sell-in i sell-out: co to znaczy, wzory i kalkulator",
    description:
      "Sell-in to sprzedaż do sklepu, sell-out do klienta, sell-through to sprzedana część zapasu. Wzory, kalkulator i normy: zapas w kanale, sell-out do sell-in.",
  },
};
