import { SERVICE_SLUGS } from "../registry";
import type { Service } from "../../types";
import { teamTraining as en } from "../en/teamTraining";

export const teamTraining: Service = {
  ...en,
  slug: SERVICE_SLUGS["power-bi-excel-training"].pl,
  cardTitle: "Szkolenie Power BI i Excel dla firm handlowych",
  cardText:
    "Cztery spotkania online po angielsku lub rosyjsku dla zespołów zakupów i sprzedaży, z zadaniami na własnych raportach. Z bezpłatnym testem poziomu.",
  chartCaption: "układ raportu · schemat",
  breadcrumb: "Szkolenie Power BI i Excel",
  h1: { before: "Szkolenie Power BI i Excel dla firm:", accent: "zespoły zakupów i sprzedaży w handlu" },
  intro:
    "Szkolenie online dla zespołów, które mają już raporty i chcą im ufać, umieć je aktualizować i podejmować na ich podstawie decyzje. Pracujemy na sell-through, marży, zapasach i sprzedaży sklepów, a między spotkaniami każdy poprawia raport, którego używa w pracy. Zajęcia odbywają się po angielsku lub po rosyjsku, nie po polsku.",
  factsTitle: "Szkolenie Power BI i Excel w skrócie",
  facts: [
    { label: "Forma", value: "online, na żywo" },
    { label: "Długość", value: "4 spotkania po 2–3 godziny" },
    { label: "Rytm", value: "jedno spotkanie w tygodniu" },
    { label: "Język zajęć", value: "angielski lub rosyjski" },
    { label: "Praktyka", value: "zadania na własnych raportach" },
    { label: "Prowadząca", value: "ponad 10 lat w handlu modą" },
  ],
  factsNote: "Rozmowa wstępna i ustalenie programu mogą odbyć się po polsku. Program, grupę i cenę ustalamy przed pierwszym spotkaniem.",
  problemsTitle: "Dlaczego ogólny kurs Excela lub Power BI nie naprawia raportów w handlu",
  problems: [
    {
      title: "Pliki z kursu nie przypominają danych ze sklepu",
      text: "W przykładowej tabeli zwykle nie ma zwrotów, rozmiarów, tygodni bez towaru ani starych sezonów. W prawdziwym eksporcie jest to wszystko.",
    },
    {
      title: "Wszyscy znają wzór, ale każdy liczy co innego",
      text: "Jedna osoba liczy marżę od ceny z VAT, druga bez VAT. Oba pliki działają, a wyniki się różnią.",
    },
    {
      title: "Raport umie zaktualizować jedna osoba",
      text: "Gdy ma urlop, na poniedziałkowym spotkaniu nie ma liczb albo są zeszłotygodniowe.",
    },
    {
      title: "Raport jest odczytywany, a nie używany",
      text: "Spotkanie przechodzi przez liczby i kończy się bez decyzji, co przecenić, przesunąć albo domówić.",
    },
  ],
  body: [
    { type: "h2", id: "test-excel-power-bi", text: "Test z Excela i Power BI dla zespołów handlowych: osiem pytań" },
    {
      type: "p",
      text: "Po dwa pytania do każdego spotkania. Wyjaśnienie pojawia się od razu, a na końcu widać, które zajęcia są dla Ciebie najważniejsze. Najlepiej, żeby każdy w zespole rozwiązał test osobno, a potem porównaliście wyniki.",
    },
    {
      type: "calculator",
      kind: "skillCheck",
      title: "Test poziomu dla zespołów zakupów i sprzedaży",
      note: "Osiem pytań pokazuje, od czego zacząć. To nie egzamin i nie mierzy wszystkiego, co ktoś potrafi. Odpowiedzi zostają w przeglądarce i nie są nigdzie wysyłane.",
    },
    { type: "h2", id: "program-szkolenia-power-bi-excel", text: "Program szkolenia Power BI i Excel dla handlu: cztery spotkania" },
    {
      type: "table",
      caption: "Tematy każdego spotkania i zadanie na własnym raporcie",
      columns: [
        { label: "Spotkanie", kind: "text" },
        { label: "Tematy", kind: "text" },
        { label: "Zadanie na własnym raporcie", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "1. Dane i definicje",
            "Sprzedaż z VAT i bez VAT, zwroty, marża i narzut, sell-through, zapas w tygodniach. Dlaczego średnia z procentów wprowadza w błąd",
            "Zapisać, jak liczona jest każda liczba w raporcie, i znaleźć jedną, którą dwie osoby liczą inaczej",
          ],
        },
        {
          cells: [
            "2. Excel",
            "Power Query do eksportów, tabele, SUMA.WARUNKÓW i tabele przestawne, kody produktów zapisane jako tekst, kontrole błędnej sumy",
            "Zastąpić jedno ręczne kopiowanie w raporcie tygodniowym",
          ],
        },
        {
          cells: [
            "3. Power BI",
            "Wprowadzenie na przygotowanym modelu danych: tabele sprzedaży, produktów, sklepów i kalendarza, miara sell-through, porównanie z tym samym dniem tygodnia rok wcześniej, sposób liczenia sum",
            "Zmienić jedną stronę raportu albo zbudować prostą, żeby odpowiadała na jedno pytanie z cotygodniowego spotkania",
          ],
        },
        {
          cells: [
            "4. Decyzje",
            "Co przecenić, przesunąć, domówić lub zostawić, ile może pokazać mała próba, jak zapisać wniosek w dwóch zdaniach",
            "Na samym spotkaniu: przedstawić własny raport z jedną propozycją decyzji",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "Program zmienia się po pierwszej rozmowie. Zespół, który pracuje tylko w Excelu, może zamienić zajęcia z Power BI na drugie spotkanie o Excelu. Jedno spotkanie o Power BI to wprowadzenie: ogólne szkolenia podstawowe trwają zwykle dwa dni. Jeśli zespół ma sam budować raporty, na Power BI planuje się dwa lub trzy spotkania.",
    },
    { type: "p", text: "Tematy zajęć opisują bezpłatne artykuły na tej stronie, także po polsku. Artykuł o Power BI idzie dalej niż jedno spotkanie wprowadzające:" },
    {
      type: "list",
      items: [
        "Excel: [dashboard sprzedaży sklepu z bezpłatnym szablonem](post:excel-store-dashboard).",
        "Power BI: [pięć miar DAX do raportu KPI w handlu](post:dax-measures).",
        "Decyzje: [co zmieniło sprzedaż sklepu](post:store-kpis), z podziałem na wejścia, konwersję i koszyk.",
      ],
    },
    { type: "h2", id: "szkolenie-excel-przyklad", text: "Przykład ze szkolenia Excel dla firm: jeden sweter, dwie marże" },
    {
      type: "p",
      text: "Zadanie z pierwszego spotkania. Sweter kosztuje w zakupie 22 zł, a w sklepie 63,96 zł z 23% VAT. Dwa raporty pokazują jego marżę:",
    },
    {
      type: "table",
      caption: "Ten sam sweter w dwóch raportach",
      columns: [
        { label: "Raport", kind: "text" },
        { label: "Obliczenie", kind: "text" },
        { label: "Marża", kind: "text" },
      ],
      rows: [
        { cells: ["Dział sprzedaży", "(63,96 − 22) ÷ 63,96", "65,6%"] },
        { cells: ["Dział zakupów", "(52 − 22) ÷ 52", "57,7%"] },
      ],
    },
    {
      type: "p",
      text: "W żadnym wzorze nie ma literówki. Pierwszy raport wziął cenę z półki, a VAT nie należy do firmy, więc poprawny wynik to 57,7%. Potem zespół szuka tej samej różnicy we własnych plikach i zapisuje jedną definicję. Dopóki jej nie ma, żadna funkcja Excela nie pomoże.",
    },
    { type: "h2", id: "szkolenie-online-cztery-spotkania", text: "Dlaczego szkolenie online z Excela i Power BI jest podzielone na cztery spotkania" },
    {
      type: "p",
      text: "Tydzień między spotkaniami daje czas, żeby wypróbować metodę na prawdziwym raporcie i wrócić z pytaniami. Badania wskazują ten sam kierunek: przegląd 22 badań z 2025 roku wykazał, że nauka rozłożona na kilka dni daje lepsze wyniki niż ten sam materiał za jednym razem (średni efekt 0,54, czyli umiarkowany). Najbardziej równe wyniki dawały przerwy tygodniowe. Badano uczniów i studentów, wyniki mocno się różniły, a małe badania mogły zawyżyć średnią. Badania przemawiają za taką formą, ale nie obiecują wyniku konkretnemu zespołowi.",
    },
    {
      type: "p",
      text: "Na zadanie warto przeznaczyć godzinę lub dwie w tygodniu: razem około 11–18 godzin na osobę w ciągu trzech lub czterech tygodni. Bez tego czasu zajęcia zamieniają się w wykład i lepiej przesunąć terminy.",
    },
    { type: "h2", id: "przygotowanie-do-szkolenia-power-bi", text: "Co przygotować do szkolenia Power BI i Excel" },
    {
      type: "table",
      caption: "Co firma przygotowuje przed pierwszym spotkaniem",
      columns: [
        { label: "Co", kind: "text" },
        { label: "Szczegóły", kind: "text" },
      ],
      rows: [
        { cells: ["Jeden lub dwa raporty używane w zespole", "Takie, jakie są, z błędami i ręcznymi krokami"] },
        { cells: ["Eksporty danych", "Sprzedaż, stany i lista produktów w Excelu lub CSV. Bez imion, adresów i e-maili klientów"] },
        { cells: ["Excel", "Microsoft 365 albo Excel 2016 i nowszy dla Windows. Na Macu Power Query działa tylko w Microsoft 365 i ma mniej źródeł danych"] },
        { cells: ["Power BI Desktop", "Bezpłatny, ale tylko dla Windows. Udostępnianie raportów online zwykle wymaga płatnej licencji Power BI Pro dla autora i dla każdego odbiorcy"] },
        { cells: ["Osoba, która decyduje", "Ktoś, kto może zatwierdzić jedną definicję marży lub sell-through dla całego zespołu"] },
      ],
    },
    {
      type: "p",
      text: "Jeśli prawdziwych danych nie można udostępnić, zajęcia odbywają się na wymyślonych danych handlowych, a zespół robi zadania na własnych plikach i przynosi tylko pytania. Wtedy samych plików nie omawiamy.",
    },
    { type: "h2", id: "efekty-szkolenia-power-bi-excel", text: "Co zespół potrafi po szkoleniu Power BI i Excel" },
    {
      type: "list",
      items: [
        "Wyjaśnić, jak powstaje każda liczba w raporcie tygodniowym.",
        "Zaktualizować raport bez jego autora, według spisanych kroków.",
        "Zauważyć błędną sumę przed spotkaniem.",
        "Czytać raport Power BI, zmienić jego stronę i zbudować prostą na przygotowanym modelu danych.",
        "Zakończyć raport propozycją decyzji: przecenić, przesunąć, domówić lub zostawić.",
      ],
    },
    {
      type: "p",
      text: "Warunkiem są wykonane zadania między spotkaniami. Cztery spotkania nie zrobią z nikogo programisty BI. Złożone modele danych, automatyczne odświeżanie z systemu ERP i uprawnienia dostępu zostają zadaniem dla specjalisty. Jeśli firma potrzebuje gotowego raportu, to osobna usługa: [raportowanie sprzedaży w Power BI](service:power-bi-dashboards) lub [modele planowania w Excelu](service:excel-retail-planning-models).",
    },
    { type: "h2", id: "jak-zmierzyc-efekty-szkolenia", text: "Jak zmierzyć efekty szkolenia z Excela i Power BI" },
    {
      type: "p",
      text: "Przed pierwszym spotkaniem warto zapisać trzy liczby i sprawdzić je ponownie miesiąc po ostatnim:",
    },
    {
      type: "list",
      items: [
        "Ile godzin w tygodniu zajmuje raport.",
        "Ile osób umie go zaktualizować bez pomocy.",
        "Ile liczb w raporcie dwie osoby liczą inaczej.",
      ],
    },
    {
      type: "p",
      text: "Jeśli liczby się nie zmieniły, przyczynę zwykle widać: zadania nie zrobiono, nie zatwierdzono jednej definicji albo zmienił się eksport.",
    },
    { type: "h2", id: "szkolenie-czy-gotowy-raport", text: "Szkolenie Power BI, gotowy raport czy samodzielna nauka: co wybrać" },
    {
      type: "table",
      caption: "Kiedy która opcja ma sens",
      columns: [
        { label: "Sytuacja", kind: "text" },
        { label: "Lepszy wybór", kind: "text" },
      ],
      rows: [
        { cells: ["Zespół co tydzień aktualizuje raporty i dalej będzie to robić", "Szkolenie dla zespołu"] },
        { cells: ["Potrzebny jest jeden raport jednorazowo albo nikt nie ma czasu go utrzymywać", "Zamówienie gotowego raportu"] },
        { cells: ["Jedna osoba chce poznać podstawy", "Bezpłatne lekcje na Microsoft Learn"] },
        { cells: ["Stany lub sprzedaż są błędnie zapisane w systemie", "Najpierw poprawa zapisów: szkolenie ich nie naprawi"] },
      ],
    },
    { type: "h2", id: "czego-nie-obejmuje-szkolenie", text: "Czego nie obejmuje szkolenie Power BI i Excel" },
    {
      type: "list",
      items: [
        "Zajęć po polsku. Program i zasady współpracy można omówić po polsku, ale zajęcia są po angielsku lub po rosyjsku.",
        "Przygotowania do egzaminów Microsoft, na przykład PL-300.",
        "Excela od zera. Uczestnicy powinni już umieć filtrować tabelę i napisać prostą formułę.",
        "Arkuszy Google, Looker Studio i Tableau.",
        "Zajęć stacjonarnych, także w Warszawie: szkolenie jest tylko online.",
        "Kursów dla osób prywatnych. Dla nich jest [lista oczekujących na kursy Power BI i Excel](page:courses).",
      ],
    },
    { type: "h2", id: "kto-prowadzi-szkolenie-power-bi", text: "Kto prowadzi szkolenie Power BI i Excel" },
    {
      type: "p",
      text: "Zajęcia prowadzę ja, Tatsiana Bandziuk, ekspertka analityki handlu i mody. Od ponad dziesięciu lat zajmuję się asortymentem, cenami, zapasami i raportami w handlu modą. Szkoliłam współpracowników i własny zespół, pisałam instrukcje i definicje KPI, prowadziłam też szkolenia zewnętrzne. Więcej jest [na stronie o mnie](page:about).",
    },
    { type: "h2", id: "zrodla-szkolenie-power-bi-excel", text: "Źródła: nauka rozłożona na spotkania, licencje Power BI, Excel i dofinansowanie szkoleń" },
    {
      type: "sources",
      items: [
        {
          label: "The Distributed Practice Effect on Classroom Learning: A Meta-Analytic Review of Applied Research, Behavioral Sciences, 2025, po angielsku",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12189222/",
        },
        {
          label: "Microsoft: funkcje usługi Power BI według typu licencji, po angielsku",
          url: "https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type",
        },
        {
          label: "Microsoft: informacje o dodatku Power Query w programie Excel",
          url: "https://support.microsoft.com/pl-pl/excel/about-power-query-in-excel",
        },
        {
          label: "PARP: Baza Usług Rozwojowych zastępuje Rejestr Instytucji Szkoleniowych od 1 stycznia 2026",
          url: "https://www.parp.gov.pl/component/content/article/88557:prezydent-rp-podpisal-ustawe-o-rynku-pracy-i-sluzbach-zatrudnienia-rejestr-instytucji-szkoleniowych-ris-zostanie-zamkniety-31-grudnia-2025-roku",
        },
      ],
    },
  ],
  includesTitle: "Co obejmuje szkolenie Power BI i Excel dla firmy",
  includesLead: "Pięć kroków: od pierwszego spojrzenia na raport do instrukcji, która zostaje w zespole.",
  includes: [
    { label: "01", title: "Rozmowa i przegląd obecnego raportu", text: "Co zespół robi ręcznie, które liczby budzą spory i w jakiej decyzji raport ma pomagać." },
    { label: "02", title: "Program szkolenia dla konkretnego zespołu", text: "Tematy, terminy, uczestnicy i cena na piśmie przed startem." },
    { label: "03", title: "Cztery spotkania online na żywo", text: "Krótkie wyjaśnienia, potem praca w Excelu i Power BI z pytaniami na bieżąco." },
    { label: "04", title: "Omówienie zadań między spotkaniami", text: "Od drugiego spotkania zaczynamy od plików uczestników: co działa, a co poprawić." },
    { label: "05", title: "Definicje i kroki aktualizacji na piśmie", text: "Jedna strona definicji KPI i lista kroków aktualizacji raportu, żeby nie zależał od jednej osoby." },
  ],
  toolsTitle: "Narzędzia używane na szkoleniu",
  tools: [
    { label: "XL", title: "Excel: tabele, SUMA.WARUNKÓW i tabele przestawne", text: "Część raportu, której większość zespołów już używa, z kontrolą błędnych sum." },
    { label: "PQ", title: "Power Query do cotygodniowych eksportów", text: "Kroki czyszczenia zapisuje się raz i powtarza dla każdego nowego pliku." },
    { label: "BI", title: "Power BI: strony raportu na przygotowanym modelu danych", text: "Sell-through, porównanie z zeszłym rokiem i poprawne sumy." },
  ],
  faqTitle: "Pytania o szkolenie Power BI i Excel dla firm",
  faq: [
    {
      question: "Ile kosztuje szkolenie Power BI dla firmy?",
      answer: "Cena zależy od liczby spotkań, wielkości grupy i tego, ile pracy odbywa się na danych firmy. Ustalamy ją na piśmie przed startem. Do wyceny wystarczy informacja, ile osób weźmie udział i z jakiego raportu dziś korzystają.",
    },
    {
      question: "Czy szkolenie odbywa się po polsku?",
      answer: "Nie, zajęcia są po angielsku lub po rosyjsku, a jedna grupa ma jeden język. Po polsku można omówić program i warunki, a artykuły i szablony na tej stronie są też po polsku. Nazwy funkcji Excela mogę pokazywać tak, jak wyglądają w polskiej wersji programu.",
    },
    {
      question: "Czy szkolenie można sfinansować z KFS lub innych dofinansowań?",
      answer: "Nie. Od 1 stycznia 2026 r. szkolenia z Krajowego Funduszu Szkoleniowego mogą prowadzić tylko podmioty wpisane do Bazy Usług Rozwojowych, a ja takiego wpisu nie mam. Jeśli dofinansowanie jest warunkiem, trzeba wybrać firmę z tej bazy.",
    },
    {
      question: "Ile czasu zajmuje nauka Power BI?",
      answer: "To zależy od celu. Osoby, które swobodnie używają tabel przestawnych, już na pierwszych zajęciach uczą się czytać raport i zmieniać stronę. Budowanie modelu danych i pisanie miar DAX to miesiące regularnej pracy. Standardowy program daje pierwszą część, a nie drugą.",
    },
    {
      question: "Czy Power BI jest trudny dla osób, które pracują w Excelu?",
      answer: "Same przyciski nie są trudne. Nowy jest model danych: osobne tabele sprzedaży, produktów, sklepów i dat zamiast jednego szerokiego arkusza. Dlatego szkolenie zaczyna się od danych i definicji, a Power BI jest trzeci.",
    },
    {
      question: "Czy zespół potrzebuje Power BI, czy wystarczy Excel?",
      answer: "Excel często wystarcza dla jednego sklepu albo dla pliku planowania, który edytują jedna lub dwie osoby. Power BI pomaga, gdy kilka osób potrzebuje tych samych aktualnych liczb albo gdy eksporty są już za ciężkie. Jeśli wystarczy Excel, szkolenie może dotyczyć tylko Excela.",
    },
    {
      question: "Czy szkolenie z Excela i Power BI ma sens, skoro formuły pisze AI?",
      answer: "Tak, ale zmieniają się akcenty. Asystent AI napisze formułę w kilka sekund. Nie wie jednak, której z dwóch marż używa firma, a jego odpowiedź i tak trzeba sprawdzić. Dlatego definicje, kontrole i decyzje zajmują w programie więcej miejsca niż formuły. Dane firmy można wkleić do narzędzia AI tylko wtedy, gdy firma na to pozwala.",
    },
    {
      question: "Czy szkolenie nadaje się dla sklepów spoza branży odzieżowej?",
      answer: "Częściowo. Marża, VAT, zapas, konwersja i Excel działają tak samo w innych sklepach. Przykłady pochodzą z odzieży: sezony, rozmiary, przeceny. Żywność z datą ważności i towar na wagę nie są omawiane.",
    },
    {
      question: "Co zrobić, jeśli uczestnicy mają różny poziom?",
      answer: "Każdy rozwiązuje przed startem test z tej strony. Przy dużej różnicy lepiej sprawdzają się dwie grupy albo osobne spotkanie o Excelu niż jedno wspólne tempo.",
    },
    {
      question: "Co jeśli ktoś opuści spotkanie?",
      answer: "Zostają zadanie i spisane kroki, a także nagranie, jeśli było uzgodnione. Gdy nie może przyjść kilka osób, lepiej zmienić termin.",
    },
    {
      question: "Ile osób może wziąć udział?",
      answer: "Wielkość grupy ustalamy po pierwszej rozmowie. Zasada jest prosta: musi wystarczyć czasu na zadanie każdego uczestnika. Duży dział dzieli się na grupy, na przykład osobno zakupy i osobno sprzedaż w sklepach.",
    },
    {
      question: "Czy zajęcia można nagrać?",
      answer: "Ustalamy to przed startem. Jeśli spotkania odbywają się w firmowym Teams lub Zoom, nagranie zostaje w firmie.",
    },
    {
      question: "Czy praca na własnych danych sprzedaży jest bezpieczna?",
      answer: "Umowę o poufności można podpisać przed przekazaniem plików. Dane klientów nie są potrzebne. Nazwy produktów i ceny można zmienić, bo szkolenie dotyczy metody.",
    },
  ],
  ctaTitle: "Porozmawiajmy o szkoleniu Power BI i Excel dla zespołu",
  ctaText: "Napisz, ile osób jest w zespole, jaki raport aktualizujecie co tydzień i co najbardziej w nim przeszkadza. Odpowiem propozycją programu. Możesz pisać po polsku.",
  seo: {
    title: "Szkolenie Power BI i Excel dla firm handlowych online",
    description:
      "Szkolenie Power BI i Excel online dla zespołów zakupów i sprzedaży: 4 spotkania po angielsku lub rosyjsku, zadania na własnych raportach, test poziomu.",
  },
};
