import type { CalculatorPage, ListingPage } from "../../types";
import { calculatorPlan } from "../registry";

export const calculatorsPage: ListingPage = {
  seo: {
    title: "Darmowe kalkulatory dla handlu: marża, rotacja, sell-through",
    description:
      "Darmowe kalkulatory online dla handlu i mody: marża i narzut, sell-through, rotacja zapasów, GMROI i budżet open to buy. Wzory i przykłady.",
  },
  eyebrow: "Kalkulatory",
  h1: "Darmowe kalkulatory dla handlu: marża, narzut, rotacja zapasów",
  intro:
    "Pięć darmowych kalkulatorów dla zespołów w handlu i modzie: marża i narzut, sell-through, rotacja zapasów, GMROI oraz budżet open to buy. Każdy kalkulator liczy wynik od razu w przeglądarce, a pod nim znajdują się wzory, przykład i najczęstsze błędy.",
  ctaTitle: "Potrzebujesz tych wskaźników w raporcie Power BI lub modelu Excel?",
  ctaText:
    "Kalkulator pokazuje jedną pozycję. Jeśli chcesz liczyć marżę, sell-through i rotację dla całego asortymentu co tydzień, opisz swoje dane — odpowiem w ciągu jednego dnia roboczego.",
  faqTitle: "Kalkulatory dla handlu — najczęstsze pytania",
  faq: [
    {
      question: "Czy kalkulatory są darmowe?",
      answer:
        "Tak. Wszystkie kalkulatory są darmowe i nie wymagają rejestracji ani podawania adresu e-mail. Można z nich korzystać dowolnie często, także w pracy z klientami.",
    },
    {
      question: "Czy wpisane liczby są gdzieś zapisywane?",
      answer:
        "Nie. Obliczenia wykonuje przeglądarka, a wpisane wartości nie są wysyłane na serwer ani zapisywane. Po odświeżeniu strony kalkulator wraca do wartości przykładowych.",
    },
    {
      question: "Jak policzyć te wskaźniki dla całego asortymentu?",
      answer:
        "Dla wielu produktów te same wzory wpisuje się w Excelu jako kolumny obliczeniowe albo w Power BI jako miary DAX. Przy każdym kalkulatorze jest link do artykułu z przykładem w Excelu, a przy większej skali warto zbudować jeden model danych dla całego raportu.",
    },
  ],
};

export const calculators: CalculatorPage[] = [
  {
    ...calculatorPlan("margin-calculator", "pl"),
    cardTitle: "Kalkulator marży i narzutu",
    cardText: "Marża, narzut, cena sprzedaży i maksymalny koszt zakupu, netto i brutto, oraz marża po rabacie.",
    breadcrumb: "Kalkulator marży",
    h1: { before: "Kalkulator marży i narzutu online —", accent: "marża brutto i cena sprzedaży" },
    lead:
      "Kalkulator marży liczy cztery rzeczy: marżę i narzut przy podanej cenie, cenę dla docelowej marży, cenę z narzutu oraz najwyższy koszt zakupu, przy którym marża jest jeszcze zachowana. Przyjmuje ceny netto i brutto, a osobno pokazuje marżę po rabacie. Towar kupiony za 20 zł i sprzedany za 50 zł netto daje marżę 60% i narzut 150%.",
    body: [
      {
        type: "calculator",
        kind: "marginMarkup",
        title: "Kalkulator marży i narzutu",
        note: "Wzory: marża = (cena − koszt) ÷ cena × 100%; narzut = (cena − koszt) ÷ koszt × 100%. W obu wzorach cena jest ceną netto.",
      },
      { type: "h2", id: "jak-korzystac", text: "Jak korzystać z kalkulatora marży i narzutu" },
      {
        type: "list",
        items: [
          "Marża z ceny: po wpisaniu kosztu zakupu i ceny sprzedaży widać marżę procentową, narzut i marżę kwotową na sztuce.",
          "Cena z marży: z kosztu zakupu i docelowej marży kalkulator wylicza cenę netto i brutto.",
          "Cena z narzutu: z kosztu zakupu i narzutu powstaje cena sprzedaży.",
          "Maksymalny koszt: z ceny sprzedaży i docelowej marży wynika najwyższa cena zakupu, jaką można zaakceptować w rozmowie z dostawcą.",
          "Koszt zakupu wpisuje się netto, razem z transportem i cłem, jeśli firma wlicza je do kosztu towaru.",
          "Opcja „brutto” służy do wpisania ceny z metki. Kalkulator sam odejmuje VAT według podanej stawki.",
          "Po wpisaniu rabatu widać marżę po obniżce i liczbę dodatkowych sztuk potrzebnych do zarobienia tej samej kwoty.",
        ],
      },
      { type: "h2", id: "wzory-marza-narzut", text: "Wzory na marżę, narzut i cenę sprzedaży" },
      { type: "formula", text: "Marża % = (cena sprzedaży netto − koszt zakupu netto) ÷ cena sprzedaży netto × 100%" },
      { type: "formula", text: "Narzut % = (cena sprzedaży netto − koszt zakupu netto) ÷ koszt zakupu netto × 100%" },
      { type: "formula", text: "Cena netto dla docelowej marży = koszt zakupu netto ÷ (1 − docelowa marża)" },
      { type: "formula", text: "Cena netto z narzutu = koszt zakupu netto × (1 + narzut)" },
      { type: "formula", text: "Maksymalny koszt zakupu netto = cena sprzedaży netto × (1 − docelowa marża)" },
      {
        type: "p",
        text: "Marża i narzut opisują tę samą kwotę, ale odnoszą ją do innej podstawy: marża do ceny, narzut do kosztu. Gdy towar sprzedaje się powyżej kosztu, narzut jest wyższy od marży. Przy sprzedaży poniżej kosztu oba wskaźniki są ujemne. Narzut nie ma górnej granicy, a marża pozostaje niższa niż 100%, dopóki towar cokolwiek kosztuje.",
      },
      { type: "h2", id: "marza-w-stu-od-stu", text: "Marża w stu i marża od stu: czym różnią się te metody" },
      {
        type: "p",
        text: "W programach magazynowych marżę można liczyć dwiema metodami. Marża w stu odnosi zysk do ceny sprzedaży, czyli jest marżą w ścisłym znaczeniu. Marża od stu odnosi zysk do ceny zakupu, czyli jest narzutem. Tak opisuje obie metody pomoc programu Comarch ERP Optima, w którym wybiera się jedną z nich w konfiguracji.",
      },
      {
        type: "table",
        caption: "Marża w stu i od stu · zakup 20 zł, sprzedaż 50 zł netto",
        columns: [
          { label: "Metoda", kind: "text" },
          { label: "Wzór", kind: "text" },
          { label: "Wynik", kind: "text" },
          { label: "Inna nazwa", kind: "text" },
        ],
        rows: [
          { cells: ["W stu", "(cena − koszt) ÷ cena", "60%", "Marża"] },
          { cells: ["Od stu", "(cena − koszt) ÷ koszt", "150%", "Narzut"] },
        ],
      },
      {
        type: "p",
        text: "Przed porównaniem marż z dwóch programów trzeba sprawdzić, którą metodę ma ustawioną każdy z nich. Określenie „metoda w stu” ma też drugie znaczenie: na fakturach oznacza obliczenie VAT z kwoty brutto według wzoru z art. 106e ust. 7 ustawy o VAT. Dla ceny 61,50 zł i stawki 23% podatek wynosi 61,50 × 23 ÷ 123 = 11,50 zł.",
      },
      { type: "h2", id: "cena-z-marza", text: "Jak obliczyć cenę z marżą 20%, 30%, 50% lub 60%" },
      {
        type: "p",
        text: "Koszt zakupu netto mnoży się przez liczbę z drugiej kolumny. Wynik to cena netto. Cenę brutto przy stawce 23% daje kolejne mnożenie przez 1,23.",
      },
      {
        type: "table",
        caption: "Mnożniki ceny dla najczęstszych marż",
        columns: [
          { label: "Marża", kind: "text" },
          { label: "Mnożnik kosztu", kind: "number" },
          { label: "Odpowiada narzutowi", kind: "text" },
          { label: "Cena netto przy koszcie 20 zł", kind: "number" },
        ],
        rows: [
          { cells: ["20%", 1.25, "25%", 25] },
          { cells: ["30%", 1.43, "42,9%", 28.57] },
          { cells: ["40%", 1.67, "66,7%", 33.33] },
          { cells: ["50%", 2, "100%", 40] },
          { cells: ["60%", 2.5, "150%", 50] },
          { cells: ["65%", 2.86, "185,7%", 57.14] },
          { cells: ["70%", 3.33, "233,3%", 66.67] },
        ],
      },
      { type: "h2", id: "marza-brutto-netto-vat", text: "Marża brutto a ceny netto i brutto z VAT" },
      {
        type: "p",
        text: "Marża brutto w handlu to marża przed odjęciem kosztów działalności: różnica między ceną sprzedaży a kosztem zakupu towaru. Słowo „brutto” nie oznacza tu ceny z VAT. Marżę liczy się z cen netto, ponieważ VAT nie jest przychodem sklepu. Przy koszcie 20 zł i cenie na metce 61,50 zł marża wynosi 60%. Liczona od ceny z VAT wyszłaby 67,5%, czyli o 7,5 punktu za dużo.",
      },
      {
        type: "list",
        items: [
          "Odzież, także dziecięca, jest w Polsce opodatkowana stawką podstawową 23%, dlatego cenę z metki dzieli się przez 1,23.",
          "Sprzedawca zwolniony z VAT wpisuje stawkę 0%, a koszt zakupu podaje razem z VAT od dostawcy, bo nie może go odliczyć.",
          "Procedura VAT marża, stosowana m.in. przy towarach używanych, działa inaczej: podatek nalicza się od samej marży. Kalkulator jej nie obsługuje.",
        ],
      },
      { type: "h2", id: "marza-po-rabacie", text: "Marża po rabacie: ile sztuk więcej trzeba sprzedać" },
      {
        type: "p",
        text: "Rabat obniża cenę, a koszt zakupu się nie zmienia, więc cała obniżka zmniejsza marżę kwotową. Przy marży 60% rabat 20% obniża marżę kwotową z 30 zł do 20 zł na sztuce. Marża procentowa spada do 50%, a sklep musi sprzedać o 50% więcej sztuk, żeby zarobić tyle samo.",
      },
      { type: "formula", text: "Dodatkowe sztuki = rabat ÷ (marża przed rabatem − rabat)" },
      {
        type: "table",
        caption: "O ile więcej sztuk trzeba sprzedać, żeby zachować tę samą marżę kwotową",
        columns: [
          { label: "Marża przed rabatem", kind: "text" },
          { label: "Rabat 10%", kind: "text" },
          { label: "Rabat 20%", kind: "text" },
          { label: "Rabat 30%", kind: "text" },
          { label: "Rabat 50%", kind: "text" },
        ],
        rows: [
          { cells: ["70%", "+16,7%", "+40%", "+75%", "+250%"] },
          { cells: ["60%", "+20%", "+50%", "+100%", "+500%"] },
          { cells: ["50%", "+25%", "+66,7%", "+150%", "niemożliwe"] },
          { cells: ["40%", "+33,3%", "+100%", "+300%", "niemożliwe"] },
        ],
      },
      {
        type: "p",
        text: "„Niemożliwe” oznacza, że cena po rabacie najwyżej pokrywa koszt zakupu. Tabela dotyczy promocji na towar, który można domówić. Wyprzedaż końcówki sezonu porównuje się nie z pełną ceną, lecz z kwotą, którą da się później uzyskać za niesprzedane sztuki.",
      },
      { type: "h2", id: "dobra-marza", text: "Jaka marża jest dobra w sklepie odzieżowym: dane za 2025 rok" },
      {
        type: "p",
        text: "Grupa LPP, właściciel marek Reserved, Sinsay, Cropp, House i Mohito, miała w 2025 roku marżę brutto 55,6%, a po odjęciu kosztów działalności zostało jej 10,8% przychodów. Marże brutto pięciu dużych firm odzieżowych mieściły się między 40,8% a 61,5%. To wyniki po obniżkach, a nie marże planowane przy pełnej cenie.",
      },
      {
        type: "figure",
        src: "/images/blog/gross-margin-fashion-companies-pl.svg",
        alt: "Co zostaje z każdych 100 jednostek przychodu w pięciu firmach odzieżowych, rok finansowy 2025. Marża brutto: Abercrombie & Fitch 61,5, Inditex 58,3, LPP 55,6, H&M 53,4, Gap 40,8. Zysk operacyjny po kosztach działalności: Inditex 20,1, Abercrombie & Fitch 13,3, LPP 10,8, H&M 8,1, Gap 7,3. Firma z najwyższą marżą brutto nie ma najwyższego zysku operacyjnego.",
        width: 960,
        height: 452,
        caption: "Rok finansowy 2025. Rok H&M kończy się w listopadzie, pozostałych firm w styczniu 2026.",
      },
      {
        type: "table",
        caption: "Marża brutto i marża operacyjna · rok finansowy 2025",
        columns: [
          { label: "Firma", kind: "text" },
          { label: "Przychody ze sprzedaży", kind: "text" },
          { label: "Marża brutto", kind: "number", format: "bars", suffix: "%" },
          { label: "Marża operacyjna", kind: "number", suffix: "%" },
        ],
        rows: [
          { cells: ["Abercrombie & Fitch", "5266 mln USD", 61.5, 13.3] },
          { cells: ["Inditex", "39 864 mln EUR", 58.3, 20.1] },
          { cells: ["LPP", "23 109 mln PLN", 55.6, 10.8] },
          { cells: ["H&M", "228 285 mln SEK", 53.4, 8.1] },
          { cells: ["Gap", "15 366 mln USD", 40.8, 7.3] },
        ],
      },
      {
        type: "p",
        text: "Marże brutto tych firm nie są w pełni porównywalne. Gap wlicza do kosztu sprzedaży koszty najmu sklepów, co obniża jego wynik. Abercrombie & Fitch nie wlicza amortyzacji i nie podaje zysku brutto, więc jego marża jest obliczona z przychodów i kosztu sprzedaży. Wynik operacyjny LPP obciążył odpis 823 mln zł po wyjściu z Rosji. Bez niego marża operacyjna wyniosłaby 14,3%.",
      },
      {
        type: "p",
        text: "Dla własnego sklepu dobra jest marża, która pokrywa koszty działalności i planowany zysk. Jeśli koszty zajmują 45% przychodów netto, a zysk ma wynieść 8%, po wszystkich obniżkach musi zostać 53% marży. Marża przy pełnej cenie musi być wyższa, bo ma też pokryć obniżki:",
      },
      { type: "formula", text: "Marża początkowa % = (koszty + zysk + obniżki) ÷ (przychody netto + obniżki) × 100%" },
      {
        type: "p",
        text: "Przy obniżkach równych 15% przychodów netto marża początkowa wynosi (45 + 8 + 15) ÷ (100 + 15) = 59,1%. Taką wartość wpisuje się w kalkulatorze jako docelową marżę.",
      },
      { type: "h2", id: "przyklad-marzy", text: "Przykład obliczenia marży i narzutu dla koszulki" },
      {
        type: "p",
        text: "Koszulka kosztuje w zakupie 20 zł netto i sprzedaje się za 50 zł netto, czyli 61,50 zł brutto. Marża kwotowa wynosi 30 zł, marża procentowa 30 ÷ 50 = 60%, a narzut 30 ÷ 20 = 150%. Przy marży 65% cena netto musiałaby wynosić 20 ÷ 0,35 = 57,14 zł, czyli 70,29 zł brutto. Po zaokrągleniu metki do 69,99 zł marża wynosi 64,9%.",
      },
      { type: "h2", id: "marza-excel", text: "Wzór na marżę i narzut w Excelu" },
      {
        type: "p",
        text: "W kolumnie A jest koszt zakupu netto, w B cena brutto, w C docelowa marża, w D rabat, a w komórce $M$1 stawka VAT. Stawka, marże i rabat mają format procentowy.",
      },
      {
        type: "code",
        caption: "Formuły dla polskiej wersji Excela.",
        code: "E2  =B2/(1+$M$1)                        cena netto\nF2  =(E2-A2)/E2                         marża\nG2  =(E2-A2)/A2                         narzut\nH2  =A2/(1-C2)*(1+$M$1)                 cena brutto dla docelowej marży\nI2  =E2*(1-C2)                          maksymalny koszt zakupu\nJ2  =(E2*(1-D2)-A2)/(E2*(1-D2))         marża po rabacie\nK2  =JEŻELI(F2>D2;D2/(F2-D2);\"niemożliwe\")  dodatkowe sztuki\n\nMarża całej kategorii (liczba sprzedanych sztuk w kolumnie L):\n=SUMA.ILOCZYNÓW(E2:E200-A2:A200;L2:L200)/SUMA.ILOCZYNÓW(E2:E200;L2:L200)",
      },
      {
        type: "p",
        text: "Marżę kategorii lub sezonu liczy ostatnia formuła. Zwykła średnia z kolumny F traktuje jednakowo model sprzedany w dziesięciu sztukach i model sprzedany w tysiącu.",
      },
      { type: "h2", id: "czym-sie-rozni", text: "Czym ten kalkulator marży różni się od innych kalkulatorów online" },
      {
        type: "p",
        text: "Porównanie z grudnia 2026 objęło siedem darmowych kalkulatorów marży po polsku, angielsku i rosyjsku. Każdą z opisanych niżej funkcji ma co najmniej jeden z nich. Żaden nie miał ich wszystkich w jednym formularzu.",
      },
      {
        type: "list",
        items: [
          "Cztery obliczenia w jednym miejscu, w tym maksymalny koszt zakupu dla docelowej marży.",
          "Cena wpisywana netto lub brutto, przy dowolnej stawce VAT.",
          "Po wpisaniu rabatu od razu widać nową marżę i liczbę dodatkowych sztuk potrzebnych do zarobienia tej samej kwoty.",
          "Wszystkie wzory są podane na stronie, rejestracja nie jest potrzebna, a wpisane liczby zostają w przeglądarce.",
        ],
      },
      {
        type: "p",
        text: "Kalkulator nie uwzględnia prowizji platform sprzedażowych, opłat za płatności, wysyłki, zwrotów, reklamy ani kosztów stałych i nie liczy progu rentowności. Przy sprzedaży głównie na platformach potrzebny jest dodatkowo kalkulator z takimi polami.",
      },
      { type: "h2", id: "bledy-kalkulator-marzy", text: "Najczęstsze błędy przy liczeniu marży i narzutu" },
      {
        type: "list",
        items: [
          "Dodanie docelowej marży do kosztu jak narzutu: koszt 20 zł plus 60% daje 32 zł, a to tylko 37,5% marży.",
          "Mieszanie cen brutto i netto w jednym obliczeniu.",
          "Pomijanie transportu, cła i rabatów od dostawcy w koszcie zakupu.",
          "Porównywanie marż z dwóch programów, z których jeden liczy metodą w stu, a drugi od stu.",
          "Liczenie marży z ceny katalogowej zamiast z ceny po obniżce, gdy produkt sprzedaje się w promocji.",
        ],
      },
      { type: "h2", id: "zrodla", text: "Źródła danych o marżach, metodach liczenia i stawkach VAT" },
      {
        type: "sources",
        items: [
          { label: "Grupa LPP, skonsolidowany raport roczny za 2025", url: "https://www.lpp.com/wp-content/uploads/2026/03/GK_LPP-Skonsolidowany-roczny-raport-za-2025.pdf" },
          { label: "Inditex, wyniki za rok 2025 (EN)", url: "https://www.inditex.com/itxcomweb/api/media/1da2c9d1-dbca-49fb-9563-982a8a27fae6/INDITEXFullYear2025.pdf" },
          { label: "H&M Group, raport za cały rok 2025 (EN)", url: "https://hmgroup.com/wp-content/uploads/2026/01/H-M-Hennes-Mauritz-AB-Full-year-report-2025.pdf" },
          { label: "Gap Inc., wyniki za rok 2025 (EN)", url: "https://www.sec.gov/Archives/edgar/data/39911/000162828026015208/q42025eprexhibit991.htm" },
          { label: "Abercrombie & Fitch Co., wyniki za rok 2025 (EN)", url: "https://www.sec.gov/Archives/edgar/data/1018840/000101884026000006/q42025pressrelease.htm" },
          { label: "Comarch ERP Optima, marża liczona metodą w stu i od stu", url: "https://pomoc.comarch.pl/optima/pl/2018/?p=8178" },
          { label: "Fakturownia, VAT liczony metodą w stu według art. 106e ust. 7 ustawy o VAT", url: "https://fakturownia.pl/prowadzeniefirmy/metody-przeliczania-kwot-na-fakturach-vat" },
          { label: "LexLege, art. 146ef ustawy o VAT: stawki 23% i 8%", url: "https://lexlege.pl/ustawa-o-podatku-od-towarow-i-uslug/art-146ef/" },
          { label: "Firmainfo, stawka VAT na odzież i obuwie dziecięce w 2026 roku", url: "https://firmainfo.pl/2026/01/28/stawka-vat-na-odziez-i-obuwie-dzieciece-ile-wynosi-podatek-i-jak-placic-mniej-za-ubranka/" },
          { label: "Illinois State Board of Education, wzór na marżę początkową (EN)", url: "https://www.isbe.net/CTEDocuments/FCS-L720030.pdf" },
        ],
      },
    ],
    faqTitle: "Kalkulator marży i narzutu — najczęstsze pytania",
    faq: [
      {
        question: "Jak obliczyć marżę 30%?",
        answer:
          "Koszt zakupu netto dzieli się przez 0,7. Przy koszcie 20 zł cena netto wynosi 20 ÷ 0,7 = 28,57 zł, a brutto przy stawce 23% to 35,14 zł. Dodanie 30% do kosztu daje 26 zł, a to tylko 23,1% marży.",
      },
      {
        question: "Jak obliczyć marżę 20%?",
        answer:
          "Koszt zakupu netto dzieli się przez 0,8 albo mnoży przez 1,25. Przy koszcie 20 zł cena netto wynosi 25 zł. Marża 20% odpowiada narzutowi 25%.",
      },
      {
        question: "Ile to jest 100% marży?",
        answer:
          "Marża 100% oznaczałaby, że towar nic nie kosztował, dlatego w praktyce się nie zdarza. Kto mówi o 100% marży, zwykle ma na myśli narzut 100%, czyli cenę dwa razy wyższą od kosztu. To odpowiada marży 50%.",
      },
      {
        question: "Czym różni się marża od narzutu?",
        answer:
          "Marża to zysk liczony jako procent ceny sprzedaży, a narzut to ten sam zysk liczony jako procent kosztu zakupu. Przy koszcie 20 zł i cenie 50 zł netto marża wynosi 60%, a narzut 150%.",
      },
      {
        question: "Czy marżę liczy się od ceny netto czy brutto?",
        answer:
          "Od ceny netto i kosztu netto, bo VAT nie jest przychodem sklepu. Jeśli znana jest tylko cena z metki, w kalkulatorze wybiera się opcję „brutto”. Wyjątkiem jest sprzedawca zwolniony z VAT: wpisuje stawkę 0% i koszt razem z VAT od dostawcy.",
      },
      {
        question: "Jaka marża jest dobra w sklepie odzieżowym?",
        answer:
          "Taka, która pokrywa koszty działalności i planowany zysk. Dla porównania: w 2025 roku marża brutto LPP wyniosła 55,6%, H&M 53,4%, a Inditex 58,3%. To wyniki po obniżkach, więc marża przy pełnej cenie musi być wyższa.",
      },
      {
        question: "Czym różni się marża brutto od marży netto?",
        answer:
          "Marża brutto to przychód minus koszt zakupu towaru. Marża netto to zysk po odjęciu wszystkich kosztów i podatku dochodowego. LPP miało w 2025 roku marżę brutto 55,6%, a samą marżę operacyjną 10,8%, jeszcze przed podatkiem i kosztami finansowymi.",
      },
    ],
    relatedPostKey: "markup-vs-margin",
    seo: {
      title: "Kalkulator marży i narzutu: VAT, rabat, cena sprzedaży",
      description:
        "Kalkulator marży i narzutu: cena netto i brutto, maksymalny koszt zakupu, marża po rabacie. Wzory, marża w stu i od stu, Excel, dane za 2025 rok.",
    },
  },
  {
    ...calculatorPlan("sell-through-calculator", "pl"),
    cardTitle: "Kalkulator sell-through",
    cardText: "Wskaźnik sell-through od całej dostępności towaru i od samych dostaw, z uwzględnieniem zwrotów.",
    breadcrumb: "Kalkulator sell-through",
    h1: { before: "Kalkulator sell-through —", accent: "wskaźnik sprzedaży towaru w sezonie" },
    lead:
      "Kalkulator sell-through pokazuje, jaki procent dostępnego towaru został sprzedany w danym okresie, po odliczeniu zwrotów. Wynik liczy w dwóch wariantach: od zapasu początkowego i dostaw oraz od samych dostaw.",
    body: [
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
        note: "Sell-through = (sprzedaż − zwroty) ÷ (zapas początkowy + dostawy). Wariant od dostaw dzieli sprzedaż netto tylko przez dostawy z okresu.",
      },
      { type: "h2", id: "jak-korzystac-sell-through", text: "Jak korzystać z kalkulatora sell-through" },
      {
        type: "list",
        items: [
          "Zapas początkowy to liczba sztuk w sklepach i magazynie na początku okresu, np. sezonu lub tygodnia.",
          "Dostawy to sztuki przyjęte w tym samym okresie.",
          "Sprzedaż i zwroty wpisuje się w sztukach za ten sam okres; kalkulator odejmuje zwroty od sprzedaży.",
          "Wszystkie wartości powinny dotyczyć tego samego zakresu: jednego modelu, kategorii albo całej kolekcji.",
        ],
      },
      { type: "h2", id: "wzor-sell-through", text: "Wskaźnik sell-through: wzór w dwóch wariantach" },
      { type: "formula", text: "Sell-through % = (sprzedaż − zwroty) ÷ (zapas początkowy + dostawy) × 100%" },
      { type: "formula", text: "Sell-through od dostaw % = (sprzedaż − zwroty) ÷ dostawy × 100%" },
      {
        type: "p",
        text: "Pierwszy wariant jest bezpieczniejszy, bo obejmuje cały towar, który można było sprzedać, także resztki z poprzedniego sezonu. Wariant od dostaw stosuje się dla nowej kolekcji, która nie miała zapasu początkowego. Ważne, żeby w jednym raporcie używać jednej, spisanej definicji.",
      },
      { type: "h2", id: "przyklad-sell-through", text: "Przykład obliczenia wskaźnika sell-through dla kolekcji" },
      {
        type: "p",
        text: "Na początku sezonu w sklepach było 200 sztuk kurtek z poprzedniej dostawy, a w sezonie przyszło kolejne 800. Sprzedano 640 sztuk, z czego 40 wróciło jako zwroty. Sprzedaż netto wynosi 600 sztuk, więc sell-through od całej dostępności to 600 ÷ 1000 = 60%, a od dostaw 600 ÷ 800 = 75%. Różnica 15 punktów procentowych pokazuje, jak mocno wybór definicji zmienia ocenę tego samego sezonu.",
      },
      {
        type: "p",
        text: "Sam wynik warto porównać z planem na ten sam tydzień sezonu, a nie z wynikiem końcowym. Sell-through 60% w szóstym tygodniu to dobry wynik, a w ostatnim tygodniu przed obniżkami może oznaczać zbyt duży zapas.",
      },
      { type: "h2", id: "bledy-sell-through", text: "Najczęstsze błędy przy liczeniu sell-through" },
      {
        type: "list",
        items: [
          "Liczenie sprzedaży bez odejmowania zwrotów, co w sklepach internetowych z modą mocno zawyża wynik.",
          "Pomijanie zapasu początkowego przy towarze przechodzącym z poprzedniego sezonu.",
          "Porównywanie sell-through liczonego w sztukach z wynikiem liczonym w wartości.",
          "Ocena wyniku bez odniesienia do tygodnia sezonu i planu.",
        ],
      },
      {
        type: "p",
        text: "Kalkulator sprawdza się przy pojedynczym modelu lub kategorii. Przy całej kolekcji ten sam wzór wpisuje się w Excelu jako kolumnę obliczeniową albo w Power BI jako miarę DAX, tak aby sell-through był liczony co tydzień według jednej definicji dla wszystkich zespołów. Przykłady formuł i miar zawiera artykuł o [wskaźniku sell-through](post:sell-through-rate).",
      },
    ],
    faqTitle: "Kalkulator sell-through — najczęstsze pytania",
    faq: [
      {
        question: "Co to jest wskaźnik sell-through?",
        answer:
          "Sell-through to procent dostępnego towaru, który został sprzedany w danym okresie. W handlu modowym jest podstawowym wskaźnikiem oceny kolekcji i decyzji o dokupieniu lub obniżce. Liczy się go zwykle w sztukach, po odjęciu zwrotów.",
      },
      {
        question: "Jak obliczyć sell-through?",
        answer:
          "Sprzedaż netto, czyli sprzedaż minus zwroty, dzieli się przez sumę zapasu początkowego i dostaw z okresu, a wynik mnoży przez 100%. Przy 600 sztukach sprzedaży netto i 1000 sztukach dostępnego towaru sell-through wynosi 60%.",
      },
      {
        question: "Jaki sell-through jest dobry?",
        answer:
          "Nie ma jednej dobrej wartości, bo wynik zależy od kategorii, długości sezonu i tygodnia, w którym się go mierzy. W modzie porównuje się go z planowaną krzywą sell-through dla danego tygodnia. Wynik powyżej planu sugeruje dokupienie, a wyraźnie poniżej — przesunięcie towaru lub obniżkę.",
      },
      {
        question: "Czy zwroty trzeba odejmować od sprzedaży?",
        answer:
          "Tak. Zwrócony towar wraca do zapasu, więc liczenie sprzedaży brutto zawyża sell-through. W sklepach internetowych z modą różnica bywa bardzo duża, dlatego kalkulator odejmuje zwroty automatycznie.",
      },
    ],
    relatedPostKey: "sell-through-rate",
    seo: {
      title: "Kalkulator sell-through — wskaźnik sell-through online",
      description:
        "Darmowy kalkulator sell-through: procent sprzedanego towaru od całej dostępności i od dostaw, ze zwrotami. Wzór, przykład i najczęstsze błędy.",
    },
  },
  {
    ...calculatorPlan("stock-turn-calculator", "pl"),
    cardTitle: "Kalkulator rotacji zapasów",
    cardText: "Rotacja zapasów w razach i w dniach oraz pokrycie zapasu w tygodniach.",
    breadcrumb: "Kalkulator rotacji zapasów",
    h1: { before: "Kalkulator rotacji zapasów —", accent: "w razach, w dniach i w tygodniach pokrycia" },
    lead:
      "Kalkulator rotacji zapasów pokazuje, ile razy w okresie sprzedaje się przeciętny zapas i ile dni trwa jeden cykl. Dodatkowo liczy pokrycie zapasu, czyli na ile tygodni sprzedaży wystarczy obecny towar.",
    body: [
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
        note: "Wzory: rotacja w razach = koszt sprzedanych towarów ÷ przeciętny zapas; rotacja w dniach = liczba dni okresu ÷ rotacja w razach; pokrycie zapasu = zapas w sztukach ÷ średnia sprzedaż tygodniowa.",
      },
      { type: "h2", id: "jak-korzystac-rotacja", text: "Jak korzystać z kalkulatora rotacji zapasów" },
      {
        type: "list",
        items: [
          "Koszt sprzedanych towarów i przeciętny zapas wpisuje się w tych samych cenach, najczęściej w cenach zakupu.",
          "Przeciętny zapas wpisuje się w cenach zakupu. Jeśli nie jest znany, zakładka „Policz ze stanów miesięcznych” obliczy go ze stanu początkowego i stanów na koniec każdego miesiąca.",
          "Jeśli znane są tylko sprzedaż i marża, zakładka „Znam tylko sprzedaż i marżę” obliczy koszt sprzedanych towarów ze sprzedaży netto i marży.",
          "Liczba dni okresu to 365 dla roku, 90 dla kwartału lub długość sezonu.",
          "Pokrycie zapasu liczy się osobno, w sztukach: obecny zapas i średnia sprzedaż z ostatnich tygodni.",
        ],
      },
      { type: "h2", id: "wskaznik-rotacji-zapasow-wzor", text: "Wskaźnik rotacji zapasów: wzór w razach i w dniach" },
      { type: "formula", text: "Rotacja zapasów w razach = koszt sprzedanych towarów ÷ przeciętny zapas" },
      { type: "formula", text: "Rotacja zapasów w dniach = liczba dni okresu ÷ rotacja zapasów w razach" },
      { type: "formula", text: "Pokrycie zapasu w tygodniach = zapas w sztukach ÷ średnia sprzedaż tygodniowa w sztukach" },
      {
        type: "p",
        text: "Rotacja w razach mówi, ile razy zapas „obrócił się” w okresie. Rotacja w dniach przekłada ten wynik na liczbę dni, przez które towar leży w firmie, zanim zostanie sprzedany. Im wyższa rotacja w razach i krótsza w dniach, tym mniej kapitału jest zamrożone w zapasie. Pełne omówienie wskaźnika i przykład w Excelu zawiera artykuł o [rotacji zapasów](post:inventory-turnover).",
      },
      { type: "h2", id: "przyklad-rotacji-zapasow", text: "Przykład obliczenia rotacji zapasów w dniach" },
      {
        type: "p",
        text: "Sklep sprzedał w ciągu roku towar o koszcie zakupu 600 000 zł, a przeciętny zapas wynosił 150 000 zł. Rotacja w razach to 600 000 ÷ 150 000 = 4, czyli zapas sprzedaje się cztery razy w roku. Rotacja w dniach to 365 ÷ 4 ≈ 91 dni. Jeśli w danej kategorii zostało 1200 sztuk, a sprzedaż wynosi średnio 150 sztuk tygodniowo, pokrycie zapasu to 8 tygodni.",
      },
      { type: "h2", id: "norma-rotacji", text: "Typowa rotacja zapasów w odzieży: z czym porównać wynik" },
      {
        type: "p",
        text: "W sklepach z odzieżą i dodatkami w USA zapas sprzedawał się w latach 1993–2025 przeciętnie przez 118–143 dni, czyli 2,6–3,1 raza w roku. Wyjątkiem był 2020 rok ze 153 dniami. Z raportów za rok obrotowy 2025 wychodzi 165 dni w LPP, 130 w H&M i 72 w Inditex (Zara).",
      },
      {
        type: "p",
        text: "Wszystkie te wyniki liczono od kosztu, tak jak w kalkulatorze. Normy 60–90 dni z poradników odpowiadają zwykle dzieleniu przez przychód, więc nie należy z nimi porównywać tego wyniku.",
      },
      { type: "h2", id: "bledy-rotacja-zapasow", text: "Najczęstsze błędy przy liczeniu rotacji zapasów" },
      {
        type: "list",
        items: [
          "Dzielenie przychodu w cenach sprzedaży przez zapas w cenach zakupu, co zawyża rotację o wartość marży.",
          "Użycie stanu z jednego dnia zamiast przeciętnego zapasu w sezonowym handlu modowym.",
          "Porównywanie rotacji rocznej z kwartalną bez przeliczenia liczby dni.",
          "Ocena całego asortymentu jedną liczbą, która ukrywa wolno rotujące kategorie.",
        ],
      },
      {
        type: "p",
        text: "Rotację zapasów najlepiej śledzić osobno dla każdej kategorii i porównywać z tym samym okresem poprzedniego roku. Wzrost liczby dni przy stałej sprzedaży zwykle oznacza, że zakupy rosną szybciej niż popyt, i jest sygnałem do przeglądu budżetu zakupowego przed kolejnym sezonem.",
      },
      { type: "h2", id: "zrodla-rotacja", text: "Źródła danych o rotacji zapasów" },
      {
        type: "sources",
        items: [
          { label: "FRED, miesięczne zapasy sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/data/MRTSIM448USN" },
          { label: "FRED, miesięczna sprzedaż sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/data/MRTSSM448USN" },
          { label: "FRED, marża brutto sklepów z odzieżą i dodatkami w USA (EN)", url: "https://fred.stlouisfed.org/series/AIES448GMAUS" },
          { label: "Grupa LPP, raport roczny za 2025 (EN)", url: "https://www.lpp.com/wp-content/uploads/2026/03/Consolidated-annual-report-of-LPP-SA-Group-for-2025.pdf" },
          { label: "Inditex, wyniki za rok 2025 (EN)", url: "https://www.inditex.com/itxcomweb/api/media/1da2c9d1-dbca-49fb-9563-982a8a27fae6/INDITEXFullYear2025.pdf" },
          { label: "H&M Group, raport za cały rok 2025 (EN)", url: "https://hmgroup.com/wp-content/uploads/2026/01/H-M-Hennes-Mauritz-AB-Full-year-report-2025.pdf" },
        ],
      },
    ],
    faqTitle: "Kalkulator rotacji zapasów — najczęstsze pytania",
    faq: [
      {
        question: "Jak obliczyć rotację zapasów w dniach?",
        answer:
          "Najpierw dzieli się koszt sprzedanych towarów przez przeciętny zapas, co daje rotację w razach. Następnie liczbę dni okresu dzieli się przez ten wynik. Przy rotacji 4 w skali roku zapas rotuje co około 91 dni.",
      },
      {
        question: "Co oznacza wysoka rotacja zapasów?",
        answer:
          "Wysoka rotacja w razach oznacza, że towar szybko się sprzedaje i firma zamraża w zapasie mniej pieniędzy. Zbyt wysoka rotacja może jednak oznaczać braki towaru i utraconą sprzedaż. Wynik ocenia się zawsze na tle kategorii i sezonu.",
      },
      {
        question: "Czym różni się rotacja zapasów od pokrycia zapasu?",
        answer:
          "Rotacja opisuje przeszły okres i liczy się ją w wartości, zwykle w cenach zakupu. Pokrycie zapasu patrzy w przyszłość: pokazuje, na ile tygodni sprzedaży wystarczy obecny zapas w sztukach. W handlu modowym oba wskaźniki czyta się razem.",
      },
      {
        question: "Jak obliczyć przeciętny zapas?",
        answer:
          "Najprostsza metoda to średnia z początku i końca okresu, ale pomija ona szczyt sezonu. Dokładniej: połowa pierwszego stanu, wszystkie pośrednie i połowa ostatniego, podzielone przez liczbę stanów minus jeden. Tak liczy zakładka „Policz ze stanów miesięcznych”.",
      },
    ],
    relatedPostKey: "inventory-turnover",
    seo: {
      title: "Kalkulator rotacji zapasów — w razach i w dniach",
      description:
        "Kalkulator liczy rotację zapasów w dniach i w razach, przeciętny zapas ze stanów miesięcznych i porównuje wynik ze sklepami odzieżowymi.",
    },
  },
  {
    ...calculatorPlan("gmroi-calculator", "pl"),
    cardTitle: "Kalkulator GMROI",
    cardText: "Zwrot z inwestycji w zapas: ile złotych marży brutto przynosi każda złotówka zapasu.",
    breadcrumb: "Kalkulator GMROI",
    h1: { before: "Kalkulator GMROI —", accent: "zwrot z inwestycji w zapasy" },
    lead:
      "Kalkulator GMROI pokazuje, ile złotych marży brutto przynosi każda złotówka zainwestowana w zapas. Wystarczy wpisać marżę brutto z okresu i przeciętny zapas w cenach zakupu.",
    body: [
      {
        type: "calculator",
        kind: "gmroi",
        title: "Kalkulator GMROI",
        labels: {
          grossMargin: "Marża brutto w okresie (zł)",
          avgInventory: "Przeciętny zapas w cenach zakupu (zł)",
          gmroi: "GMROI (zł marży na 1 zł zapasu)",
        },
        note: "GMROI = marża brutto ÷ przeciętny zapas w cenach zakupu.",
      },
      { type: "h2", id: "jak-korzystac-gmroi", text: "Jak korzystać z kalkulatora GMROI" },
      {
        type: "list",
        items: [
          "Wybierz okres. Pełny rok pozwala porównać wynik z rocznym celem, a sezon z tym samym sezonem rok wcześniej.",
          "Wpisz marżę brutto w złotych: przychód ze sprzedaży bez VAT minus koszt zakupu sprzedanego towaru.",
          "Wpisz przeciętny zapas w cenach zakupu za ten sam okres.",
          "Porównaj wynik z celem policzonym z własnych kosztów i z innymi kategoriami liczonymi tą samą metodą.",
        ],
      },
      { type: "h2", id: "gmroi-wzor", text: "GMROI: co to jest i jaki jest wzór" },
      {
        type: "p",
        text: "GMROI (gross margin return on inventory investment) to zwrot marży brutto z inwestycji w zapasy. Mówi, ile złotych marży brutto przyniosła w danym okresie każda złotówka zamrożona w towarze.",
      },
      { type: "formula", text: "GMROI = marża brutto ÷ przeciętny zapas w cenach zakupu" },
      { type: "formula", text: "GMROI = marża brutto % × rotacja zapasów ÷ (1 − marża brutto %)" },
      {
        type: "p",
        text: "Druga postać wzoru pokazuje, że ten sam wynik można osiągnąć wysoką marżą przy wolnej rotacji albo niższą marżą przy szybkiej rotacji. Dzięki temu GMROI pozwala porównywać kategorie o zupełnie innym modelu sprzedaży, np. płaszcze i podstawowe koszulki. Wynik zapisuje się jako liczbę albo procent: 2,5 i 250% to ten sam GMROI.",
      },
      {
        type: "p",
        text: "Roczny GMROI poniżej 1 oznacza, że zapas przyniósł mniej marży brutto, niż wynosi jego wartość. To nie jest próg rentowności firmy. Czynsze, wynagrodzenia i koszty utrzymania zapasów nie wchodzą do wzoru, więc rzeczywisty próg jest zwykle wyższy.",
      },
      { type: "h2", id: "przyklad-gmroi", text: "Przykład obliczenia GMROI dla kategorii" },
      {
        type: "p",
        text: "Dwie przykładowe kategorie, ten sam rok. Dzianina przyniosła 120 000 zł marży brutto przy przeciętnym zapasie 80 000 zł, więc jej GMROI to 1,5. Okrycia wierzchnie przyniosły 150 000 zł marży, ale przeciętny zapas wynosił 150 000 zł, więc GMROI to 1,0. Okrycia zarobiły więcej w złotych, ale dzianina lepiej wykorzystała pieniądze zamrożone w towarze.",
      },
      {
        type: "table",
        caption: "Przykładowy GMROI według kategorii · jeden rok",
        columns: [
          { label: "Kategoria", kind: "text" },
          { label: "Marża brutto (zł)", kind: "number" },
          { label: "Przeciętny zapas (zł)", kind: "number" },
          { label: "GMROI", kind: "number", format: "scale" },
        ],
        rows: [{ cells: ["Dzianina", 120000, 80000, 1.5] }, { cells: ["Okrycia wierzchnie", 150000, 150000, 1] }],
      },
      { type: "h2", id: "przecietny-zapas", text: "Przeciętny stan zapasów: wzór i GMROI w Excelu" },
      {
        type: "p",
        text: "Sposób liczenia przeciętnego zapasu potrafi zmienić wynik bardziej niż sama sprzedaż. Przykład: marża brutto za rok wynosi 960 tys. zł, a stany zapasu na początek kolejnych kwartałów i na koniec roku to 400, 520, 460, 600 i 420 tys. zł.",
      },
      {
        type: "table",
        caption: "Ten sam zapas, trzy wzory na przeciętny stan",
        columns: [
          { label: "Metoda", kind: "text" },
          { label: "Obliczenie (tys. zł)", kind: "text" },
          { label: "Przeciętny zapas", kind: "number" },
          { label: "GMROI", kind: "number", format: "scale" },
        ],
        rows: [
          { cells: ["Początek i koniec okresu", "(400 + 420) ÷ 2", 410, 2.34] },
          { cells: ["Średnia ze wszystkich stanów", "(400 + 520 + 460 + 600 + 420) ÷ 5", 480, 2] },
          { cells: ["Średnia chronologiczna", "(200 + 520 + 460 + 600 + 210) ÷ 4", 497.5, 1.93] },
        ],
      },
      {
        type: "p",
        text: "Średnia z początku i końca roku pomija szczyt sezonu i zawyża GMROI. W modzie lepiej liczyć średnią z trzynastu stanów: bilansu otwarcia i dwunastu końców miesięcy. W Excelu marża brutto trafia do B2, a stany zapasu do C2:C14.",
      },
      { type: "code", caption: "GMROI w Excelu z trzynastu stanów zapasu.", code: "=B2/ŚREDNIA(C2:C14)" },
      { type: "h2", id: "dobry-gmroi", text: "Jaki GMROI jest dobry: porównanie publikowanych wartości" },
      {
        type: "p",
        text: "Oficjalnej normy nie ma. Dla handlu ogółem poradniki podają cele od 2,0 do 3,2, a dla odzieży od 1,5 do 15. Żaden z pięciu poradników w tabeli nie wskazuje źródła swoich wartości.",
      },
      {
        type: "table",
        caption: "Publikowane wartości GMROI · stan na grudzień 2026",
        columns: [
          { label: "Poradnik", kind: "text" },
          { label: "Handel ogółem", kind: "text" },
          { label: "Odzież", kind: "text" },
        ],
        rows: [
          { cells: ["Toolio", "od 2,0", "nie podano"] },
          { cells: ["Leafio", "powyżej 2,0 dobry, cel 3,0", "może przekraczać 3,5"] },
          { cells: ["Lightspeed", "3,0", "2,5–3,5 razem z obuwiem"] },
          { cells: ["Modanomics", "powyżej 3,0", "2,5–4 luksus, 4–7 środek rynku, 8–15 fast fashion"] },
          { cells: ["Iris Finance", "od 3,2", "1,5–3,0"] },
        ],
      },
      { type: "h2", id: "gmroi-lpp", text: "GMROI LPP, Inditex, H&M, Gap i Abercrombie & Fitch" },
      {
        type: "p",
        text: "Zamiast powtarzać cudze normy, policzyłam GMROI z opublikowanych wyników pięciu grup odzieżowych za rok obrotowy 2025. Metoda jest wszędzie ta sama: zysk brutto ze sprzedaży za rok podzielony przez średnią z zapasu na początek i na koniec roku.",
      },
      {
        type: "figure",
        src: "/images/blog/gmroi-fashion-retailers-pl.svg",
        alt: "GMROI pięciu grup odzieżowych za rok obrotowy 2025, policzony jako zysk brutto ze sprzedaży podzielony przez średnią z zapasu na początek i koniec roku. Inditex 7,07, Abercrombie & Fitch 5,50, H&M 3,22, Gap 2,93, LPP 2,77. Zaznaczony pas to cele z poradników dla handlu ogółem, od 2,0 do 3,2: LPP i Gap mieszczą się w nim, H&M jest tuż powyżej.",
        width: 960,
        height: 462,
        caption: "Rok obrotowy 2025. W H&M kończy się w listopadzie, w pozostałych spółkach w styczniu 2026.",
      },
      {
        type: "table",
        caption: "GMROI z opublikowanych wyników · rok obrotowy 2025",
        columns: [
          { label: "Grupa", kind: "text" },
          { label: "Zysk brutto ze sprzedaży", kind: "text" },
          { label: "Średnia z zapasu na początek i koniec roku", kind: "text" },
          { label: "GMROI", kind: "number", format: "scale" },
        ],
        rows: [
          { cells: ["Inditex (Zara)", "23 222 mln €", "3 285 mln €", 7.07] },
          { cells: ["Abercrombie & Fitch", "3 237 mln $", "588 mln $", 5.5] },
          { cells: ["H&M", "121 821 mln SEK", "37 888 mln SEK", 3.22] },
          { cells: ["Gap", "6 268 mln $", "2 137 mln $", 2.93] },
          { cells: ["LPP (Sinsay, Reserved)", "12 842 mln zł", "4 628 mln zł", 2.77] },
        ],
      },
      {
        type: "p",
        text: "To punkt odniesienia, nie cel. Dane obejmują całe grupy, razem z e-commerce i wyprzedażami, a spółki nie zaliczają tych samych kosztów do kosztu sprzedaży. Abercrombie & Fitch nie podaje zysku brutto, więc to przychody minus koszt sprzedaży.",
      },
      { type: "h2", id: "cel-gmroi", text: "Jak obliczyć docelowy GMROI z własnych kosztów" },
      {
        type: "p",
        text: "Cel, który coś znaczy dla firmy, wynika z kosztów, które marża ma pokryć, i z budżetu na zapas.",
      },
      { type: "formula", text: "Docelowy GMROI = (koszty operacyjne + planowany zysk operacyjny) ÷ przeciętny zapas w cenach zakupu" },
      {
        type: "p",
        text: "Przykładowa marka ma rocznie 6 000 000 zł sprzedaży netto, 2 700 000 zł kosztów operacyjnych, planuje 300 000 zł zysku operacyjnego i utrzymuje przeciętnie 1 200 000 zł zapasu. Próg rentowności to 2 700 000 ÷ 1 200 000 = 2,25, a cel to 3 000 000 ÷ 1 200 000 = 2,5. Wynik 2,0 spełniałby popularną regułę z poradników, a marka i tak miałaby stratę operacyjną.",
      },
      {
        type: "p",
        text: "Każdy koszt liczy się raz. Jeśli czynsz lub logistyka są już w koszcie sprzedaży, nie dodawaj ich do kosztów operacyjnych. Z celu wynika rotacja zapasów, której kategoria potrzebuje przy swojej marży:",
      },
      { type: "formula", text: "Potrzebna rotacja = docelowy GMROI × (1 − marża brutto %) ÷ marża brutto %" },
      {
        type: "table",
        caption: "Rotacja i tygodnie zapasu potrzebne do GMROI 2,5",
        columns: [
          { label: "Marża brutto", kind: "text" },
          { label: "Potrzebna rotacja w roku", kind: "number" },
          { label: "Średnio tygodni zapasu", kind: "number" },
        ],
        rows: [{ cells: ["60%", 1.67, 31] }, { cells: ["50%", 2.5, 21] }, { cells: ["40%", 3.75, 14] }, { cells: ["30%", 5.83, 9] }],
      },
      {
        type: "p",
        text: "Cel dotyczy średniej dla całej firmy, a nie każdej kategorii z osobna. Kategoria tania w obsłudze może mieć wynik niższy, a ta, która wymaga więcej miejsca, ludzi lub obsługi zwrotów, musi mieć wyższy. Gdy zmienia się planowany zapas, cel trzeba policzyć od nowa.",
      },
      { type: "h2", id: "zastosowanie-gmroi", text: "Do czego kupiec i category manager używają GMROI" },
      {
        type: "list",
        items: [
          "Podział budżetu zakupowego: kategoria z wyższym GMROI zarabia więcej na tej samej kwocie zapasu, więc jako pierwsza może dostać większy udział.",
          "Wybór między głębokością a szerokością oferty: dodatkową marżę porównuje się z dodatkowym zapasem, a nie ze średnią kategorii.",
          "Przegląd wolno rotujących modeli: dobra marża procentowa może ukrywać towar, który leży przez większość roku.",
          "Rozmowa z finansami: GMROI łączy w jednym wzorze marżę kupca i kapitał zamrożony w zapasach.",
        ],
      },
      { type: "h2", id: "jak-poprawic-gmroi", text: "Jak poprawić GMROI: marża, zapas i sprzedaż" },
      {
        type: "p",
        text: "GMROI rośnie, gdy ten sam zapas przynosi więcej marży albo gdy ta sama marża wymaga mniejszego zapasu. Przykładowa kategoria zaczyna od 1 000 000 zł sprzedaży netto, marży 50% i przeciętnego zapasu 250 000 zł.",
      },
      {
        type: "table",
        caption: "Wpływ pojedynczej zmiany na GMROI · przykładowa kategoria",
        columns: [
          { label: "Zmiana", kind: "text" },
          { label: "Marża brutto (zł)", kind: "number" },
          { label: "Przeciętny zapas (zł)", kind: "number" },
          { label: "GMROI", kind: "number", format: "scale" },
        ],
        rows: [
          { cells: ["Punkt wyjścia", 500000, 250000, 2] },
          { cells: ["Zapas −10%, sprzedaż bez zmian", 500000, 225000, 2.22] },
          { cells: ["Zapas −10%, sprzedaż −5%", 475000, 225000, 2.11] },
          { cells: ["Marża +2 p.p., sprzedaż i zapas bez zmian", 520000, 250000, 2.08] },
          { cells: ["Zapas +10%, sprzedaż +5%", 525000, 275000, 1.91] },
        ],
      },
      {
        type: "p",
        text: "Dwa wiersze ze zmianą sprzedaży pokazują pułapkę. Cięcie zapasu podnosi GMROI do 2,11, choć kategoria traci 25 000 zł marży. Dołożenie zapasu obniża go do 1,91, choć marża rośnie o 25 000 zł. Dlatego dodatkowy zapas warto ocenić osobno: tutaj 25 000 zł marży z 25 000 zł zapasu daje GMROI 1,0, czyli mniej niż średnia kategorii.",
      },
      { type: "h2", id: "gmroi-sezon", text: "GMROI za sezon, kwartał lub miesiąc: jak przeliczyć na rok" },
      {
        type: "p",
        text: "Marża narasta z każdym tygodniem, a przeciętny zapas nie. Wynik za 13 tygodni jest więc mniej więcej cztery razy niższy niż roczny i trzeba go przeliczyć, zanim porówna się go z rocznym celem.",
      },
      { type: "formula", text: "GMROI w skali roku = GMROI za okres × 52 ÷ liczba tygodni w okresie" },
      {
        type: "p",
        text: "Sezon z marżą brutto 75 000 zł i przeciętnym zapasem 120 000 zł ma GMROI 0,625 za 13 tygodni, czyli 2,5 w skali roku. Takie przeliczenie zakłada, że reszta roku będzie podobna, a w modzie rzadko tak jest. Dla kategorii sezonowych lepsze są ostatnie 52 tygodnie albo ten sam sezon rok wcześniej, zawsze razem z tygodniami wyprzedaży.",
      },
      { type: "h2", id: "roznice-gmroi", text: "Dlaczego GMROI różnych firm trudno porównać" },
      {
        type: "list",
        items: [
          "Koszt sprzedaży zawiera różne pozycje. LPP pokazuje czynsze sklepów i koszty dystrybucji w kosztach operacyjnych, poniżej zysku brutto. Gap łączy koszt towaru z kosztami lokali w jednej pozycji, co obniża zysk brutto i GMROI. Abercrombie & Fitch podaje koszt sprzedaży bez amortyzacji.",
          "Przeciętny zapas liczy się inaczej. W raporcie wewnętrznym można użyć trzynastu stanów, a w tabeli powyżej są tylko dwa. Jeśli oba przypadają na sezonowy dołek, GMROI wygląda lepiej.",
          "Modele biznesowe są różne. Firma, która projektuje i sprzedaje własną markę, zatrzymuje marżę, którą sklep wielomarkowy dzieli z dostawcami.",
        ],
      },
      { type: "h2", id: "ograniczenia-gmroi", text: "Ograniczenia wskaźnika GMROI" },
      {
        type: "list",
        items: [
          "Utracona sprzedaż. Puste półki obniżają przeciętny zapas, więc GMROI może rosnąć, gdy klienci nie znajdują swojego rozmiaru.",
          "Koszty utrzymania zapasów. Magazyn, ubezpieczenie, finansowanie i ubytki nie wchodzą do wzoru, chyba że są w koszcie sprzedaży.",
          "Odpisy na zapasy. Obniżenie wartości starego towaru poprawia późniejszy GMROI, choć zakupy nie są lepsze.",
          "Towar w komisie. Nie należy do firmy i nie ma go w jej zapasie, więc takiego GMROI nie da się porównać z towarem własnym.",
          "Zwroty w drodze. Dopóki nie są zaksięgowane, sprzedaż i marża są zawyżone, co najmocniej widać w e-commerce.",
        ],
      },
      { type: "h2", id: "gmroi-power-bi", text: "GMROI w Power BI: miary DAX" },
      {
        type: "p",
        text: "Zapas to stan na dany dzień, więc po czasie się go uśrednia, a nie sumuje. Miary zakładają tygodniowe stany zapasu z wartością w cenach zakupu, oznaczoną tabelę dat i gotową miarę [Marża brutto]. Nazwy tabel i kolumn trzeba zamienić na własne.",
      },
      {
        type: "code",
        caption: "Zapas na koniec tygodnia i jego średnia z wybranego okresu.",
        code: "Zapas na koniec =\nVAR OstatniStan =\n    CALCULATE (\n        MAX ( Zapas[Data] ),\n        ALLEXCEPT ( Zapas, Kalendarz )\n    )\nRETURN\n    CALCULATE (\n        SUM ( Zapas[WartoscZakupu] ),\n        Kalendarz[Data] = OstatniStan\n    )\n\nPrzeciętny zapas =\nAVERAGEX (\n    VALUES ( Kalendarz[KoniecTygodnia] ),\n    [Zapas na koniec]\n)",
      },
      {
        type: "code",
        caption: "GMROI z ostatnich 52 tygodni, porównywalny z rocznym celem.",
        code: "GMROI 52T =\nVAR OstatniStan =\n    CALCULATE (\n        MAX ( Zapas[Data] ),\n        ALLEXCEPT ( Zapas, Kalendarz )\n    )\nVAR Okno =\n    DATESINPERIOD ( Kalendarz[Data], OstatniStan, -364, DAY )\nRETURN\n    CALCULATE (\n        DIVIDE ( [Marża brutto], [Przeciętny zapas] ),\n        Okno\n    )",
      },
      {
        type: "p",
        text: "AVERAGEX pomija tygodnie bez wartości. Jeśli w danych nie ma wierszy z zerowym stanem, kategoria wyprzedana przez dziesięć tygodni zostanie uśredniona tylko z pozostałych 42 i jej GMROI wyjdzie za niski. Pomaga zapisywanie zer albo dzielenie sumy przez liczbę tygodni.",
      },
      { type: "h2", id: "gmroii-gmros-gmrol", text: "GMROII, GMROS i GMROL: co oznaczają te skróty" },
      {
        type: "list",
        items: [
          "GMROII: gross margin return on inventory investment. To ten sam wskaźnik co GMROI, tylko z drugim „I” od słowa investment.",
          "GMROS lub GMROF: marża brutto w przeliczeniu na powierzchnię sprzedaży.",
          "GMROL: marża brutto w przeliczeniu na koszt pracy lub liczbę godzin.",
        ],
      },
      { type: "h2", id: "bledy-gmroi", text: "Najczęstsze błędy przy liczeniu GMROI" },
      {
        type: "list",
        items: [
          "Wpisanie zapasu w cenach detalicznych zamiast w cenach zakupu.",
          "Użycie przychodu albo marży procentowej zamiast marży brutto w złotych.",
          "Liczenie marży od przychodu z VAT.",
          "Porównywanie wyniku za sezon z rocznym celem.",
          "Pomijanie obniżek w marży, co zawyża wynik kategorii sprzedawanych w promocji.",
          "Mnożenie marży procentowej przez rotację bez dzielenia przez (1 − marża). Przy marży 40% i rotacji 3,0 daje to 1,20 zamiast poprawnego 2,00.",
        ],
      },
      { type: "h2", id: "zrodla-gmroi", text: "Źródła danych o GMROI i wynikach spółek" },
      {
        type: "sources",
        items: [
          { label: "Grupa LPP, skonsolidowany raport roczny za 2025", url: "https://www.lpp.com/wp-content/uploads/2026/03/GK_LPP-Skonsolidowany-roczny-raport-za-2025.pdf" },
          { label: "Inditex, wyniki za rok 2025 (EN)", url: "https://www.inditex.com/itxcomweb/api/media/1da2c9d1-dbca-49fb-9563-982a8a27fae6/INDITEXFullYear2025.pdf" },
          { label: "H&M Group, raport za cały rok 2025 (EN)", url: "https://hmgroup.com/wp-content/uploads/2026/01/H-M-Hennes-Mauritz-AB-Full-year-report-2025.pdf" },
          { label: "Gap Inc., wyniki za rok 2025 (EN)", url: "https://www.sec.gov/Archives/edgar/data/39911/000162828026015208/q42025eprexhibit991.htm" },
          { label: "Abercrombie & Fitch Co., wyniki za rok 2025 (EN)", url: "https://www.sec.gov/Archives/edgar/data/1018840/000101884026000006/q42025pressrelease.htm" },
          { label: "Toolio, poradnik o GMROI (EN)", url: "https://www.toolio.com/post/the-complete-guide-to-gmroi-for-retail-brands" },
          { label: "Leafio, analiza GMROI (EN)", url: "https://www.leafio.ai/blog/gross-margin-return-on-investment-analysis/" },
          { label: "Lightspeed, GMROI w handlu (EN)", url: "https://www.lightspeedhq.com/blog/gmroi-in-retail/" },
          { label: "Modanomics, wzór na GMROI (EN)", url: "https://modanomics.com/2026/06/15/gmroi-formula/" },
          { label: "Iris Finance, GMROI i wartości odniesienia (EN)", url: "https://www.irisfinance.co/blog/gmroi-formula-and-benchmarks" },
        ],
      },
    ],
    faqTitle: "Kalkulator GMROI — najczęstsze pytania",
    faq: [
      {
        question: "Co to jest GMROI?",
        answer:
          "GMROI to wskaźnik zwrotu marży brutto z inwestycji w zapasy. Pokazuje, ile złotych marży brutto przynosi każda złotówka zapasu w cenach zakupu. Łączy w jednej liczbie marżę i rotację zapasów.",
      },
      {
        question: "Jak obliczyć GMROI?",
        answer:
          "Marżę brutto z okresu dzieli się przez przeciętny zapas w cenach zakupu z tego samego okresu. Przy marży 120 000 zł i zapasie 80 000 zł GMROI wynosi 1,5. Obie wartości muszą dotyczyć tego samego zakresu asortymentu.",
      },
      {
        question: "Jaki GMROI jest dobry?",
        answer:
          "Taki, który pokrywa koszty operacyjne i planowany zysk: ich sumę dzieli się przez przeciętny zapas w cenach zakupu. Oficjalnej normy nie ma, a poradniki podają dla handlu od 2,0 do 3,2. Z wyników za rok 2025 wychodzi 2,77 dla LPP, 3,22 dla H&M i 7,07 dla Inditex.",
      },
      {
        question: "Czy GMROI liczy się w procentach?",
        answer:
          "Można go zapisać na oba sposoby. GMROI 2,5 to to samo co 250%. Nie należy go mylić z marżą procentową, która jest udziałem w cenie sprzedaży.",
      },
      {
        question: "Czym GMROI różni się od rotacji zapasów?",
        answer:
          "Rotacja zapasów mówi tylko, jak szybko sprzedaje się towar. GMROI dodaje do tego marżę, więc pokazuje, czy szybka sprzedaż przynosi też pieniądze. Kategoria z wysoką rotacją i niską marżą może mieć niższy GMROI niż wolniej rotująca kategoria z wysoką marżą.",
      },
      {
        question: "Czy GMROI poniżej 1 oznacza stratę?",
        answer:
          "Nie musi. Oznacza, że zapas przyniósł w okresie mniej marży brutto, niż wynosi jego wartość. Za kwartał to normalny wynik, bo 0,625 za 13 tygodni odpowiada 2,5 w skali roku. O stracie decyduje porównanie z progiem policzonym z kosztów firmy.",
      },
    ],
    relatedPostKey: "retail-kpis",
    seo: {
      title: "Kalkulator GMROI: co to jest, wzór i dobry wynik",
      description:
        "Kalkulator GMROI z wzorem i przykładem, cel z własnych kosztów, Excel i Power BI oraz GMROI policzony dla LPP, Inditex, H&M i Gap.",
    },
  },
  {
    ...calculatorPlan("open-to-buy-calculator", "pl"),
    cardTitle: "Kalkulator open to buy",
    cardText: "Budżet zakupowy na każdy miesiąc sezonu, w cenach detalicznych i w cenach zakupu.",
    breadcrumb: "Kalkulator open to buy",
    h1: { before: "Kalkulator open to buy —", accent: "budżet zakupowy na sezon" },
    lead: "Kalkulator open to buy pokazuje, za ile można jeszcze zamówić towar w każdym miesiącu sezonu, do 12 miesięcy. Sumuje planowaną sprzedaż, obniżki i zapas końcowy, a potem odejmuje zapas początkowy i zamówione dostawy. Wynik podaje w cenach detalicznych i w cenach zakupu.",
    body: [
      {
        type: "calculator",
        kind: "openToBuy",
        title: "Kalkulator budżetu open to buy",
        note: "Wszystkie kwoty w cenach detalicznych i w tej samej walucie. Liczby są przykładem w tysiącach. Towar zamówiony ponad plan przechodzi na kolejny miesiąc i zmniejsza jego budżet.",
      },
      { type: "h2", id: "jak-korzystac-otb", text: "Jak korzystać z kalkulatora open to buy" },
      {
        type: "list",
        items: [
          "Wpisz zapas na początek miesiąca 1 i liczbę tygodni pokrycia na koniec każdego miesiąca. Jeśli zapas końcowy jest już ustalony, wybierz drugą zakładkę i wpisz go samodzielnie.",
          "Uzupełnij plan sprzedaży, obniżki i zamówienia w każdym miesiącu albo skopiuj kolumny w Excelu i wklej je w pierwszą komórkę. Zamówienie wpisuje się w miesiącu, w którym towar przyjdzie.",
          "Podaj miesięczną sprzedaż po końcu planu. Jest potrzebna do zapasu na koniec ostatnich miesięcy.",
          "Ustaw planowaną marżę początkową. Jeśli ceny zawierają VAT, wpisz stawkę, np. 23. Jeśli plan jest w cenach netto, zostaw zero.",
          "Zmień sprzedaż względem planu na 85 albo 110, żeby zobaczyć reakcję budżetu, zanim złożysz zamówienie.",
        ],
      },
      { type: "h2", id: "jak-czytac-budzet", text: "Jak czytać budżet zakupowy według miesięcy" },
      { type: "p", text: "Wynik dodatni to wartość towaru, który można jeszcze zamówić z dostawą w danym miesiącu. Wynik ujemny oznacza, że zamówiono za dużo. Nadwyżka przechodzi na następny miesiąc i zmniejsza jego budżet, dlatego poprawki zaczyna się od pierwszego ujemnego miesiąca." },
      { type: "p", text: "Suma obejmuje tylko miesiące dodatnie. Nie jest to jedna pula pieniędzy: duży budżet w miesiącu 6 nie pozwala na więcej dostaw w miesiącu 1. Każdą kategorię i każdy rynek liczy się osobno, bo wolny budżet na sukienki nie pokryje nadmiaru płaszczy." },
      { type: "h2", id: "budzet-zakupowy-wzor", text: "Budżet zakupowy open to buy: wzór" },
      { type: "formula", text: "OTB = planowana sprzedaż + planowane obniżki + planowany zapas końcowy − zapas początkowy − zamówione dostawy" },
      { type: "p", text: "W miesiącu 1 przykładu to 100 + 8 + 230 − 215 − 110 = 13. Zapas końcowy 230 to 8 tygodni pokrycia: cała sprzedaż miesiąca 2 i 85% sprzedaży miesiąca 3. Niektóre strony pomijają we wzorze zamówione dostawy i otrzymują 123. To cały towar, który musi przyjść, a nie budżet na nowe zamówienia." },
      { type: "p", text: "Budżet w cenach zakupu to kwota detaliczna bez VAT pomnożona przez 1 minus marża początkowa. W miesiącu 4 budżet wynosi 63 w cenach detalicznych. Przy marży 60% to 25 w cenach zakupu." },
      { type: "h2", id: "przyklad-open-to-buy", text: "Przykład open to buy: co zmienia spadek sprzedaży o 15%" },
      { type: "p", text: "W przykładzie na sześć miesięcy budżet wynosi 379 w cenach detalicznych, czyli 152 w cenach zakupu. Po zmianie sprzedaży na 85% planu spada do 252. Sprzedaż jest niższa o 15%, a budżet o 34%, i w pierwszych trzech miesiącach towaru jest za dużo. Zamówienia się nie zmieniły, a mniej towaru się sprzedaje i mniejszy zapas jest potrzebny na kolejne miesiące." },
      { type: "p", text: "Co zrobić z ujemnym miesiącem, jak ustalić zapas końcowy i jak zbudować taki plan w Excelu, wyjaśnia artykuł o [open to buy](post:open-to-buy). Gotowy skoroszyt jest wśród [darmowych szablonów Excel](page:free-templates)." },
      { type: "h2", id: "bledy-open-to-buy", text: "Najczęstsze błędy w budżecie open to buy" },
      {
        type: "list",
        items: [
          "Mieszanie cen detalicznych i cen zakupu w jednym obliczeniu.",
          "Pomijanie planowanych obniżek, przez co budżet jest zbyt niski.",
          "Wpisywanie zamówienia w miesiącu złożenia, a nie w miesiącu dostawy.",
          "Pomijanie dostaw, które jeszcze nie przyszły, co prowadzi do podwójnych zakupów.",
          "Liczenie budżetu raz przed sezonem, bez aktualizacji o rzeczywistą sprzedaż.",
        ],
      },
    ],
    faqTitle: "Kalkulator open to buy — najczęstsze pytania",
    faq: [
      {
        question: "Co to jest open to buy?",
        answer: "Open to buy (OTB) to budżet zakupowy: wartość towaru, który firma może jeszcze zamówić na dany okres bez przekroczenia planu zapasu. Stosuje się go w handlu modowym do kontroli zakupów w sezonie.",
      },
      {
        question: "Jak obliczyć budżet zakupowy?",
        answer: "Do planowanej sprzedaży dodaje się obniżki i planowany zapas końcowy. Od sumy odejmuje się zapas początkowy i zamówione dostawy. W przykładzie dla miesiąca 1 wychodzi 13 tys. zł.",
      },
      {
        question: "Czy open to buy liczy się w cenach detalicznych czy w cenach zakupu?",
        answer: "Najpierw w cenach detalicznych, bo tak planuje się sprzedaż i obniżki. Potem odejmuje się VAT, jeśli jest w cenach, i mnoży przez 1 minus planowana marża. Przy marży 60% kwota 100 w cenach detalicznych netto to 40 w cenach zakupu.",
      },
      {
        question: "Czy można policzyć budżet na jeden miesiąc?",
        answer: "Tak. Wystarczy usunąć pozostałe miesiące, wybrać drugą zakładkę i wpisać potrzebny zapas końcowy. Kalkulator pokaże budżet tego jednego miesiąca.",
      },
      {
        question: "Co oznacza ujemny wynik open to buy?",
        answer: "Zapas i zamówienia przekraczają potrzeby miesiąca. Najpierw sprawdza się dane, potem przesuwa, zmniejsza lub anuluje dostawy, a dopiero na końcu planuje obniżki. Nadwyżka zmniejsza też budżet kolejnych miesięcy.",
      },
    ],
    relatedPostKey: "open-to-buy",
    seo: {
      title: "Kalkulator open to buy — budżet zakupowy na sezon",
      description: "Darmowy kalkulator open to buy na 12 miesięcy: wklej plan z Excela i sprawdź budżet zakupowy według miesięcy, w cenach detalicznych i w cenach zakupu.",
    },
  },
];
