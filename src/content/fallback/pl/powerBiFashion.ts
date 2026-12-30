import { SERVICE_SLUGS } from "../registry";
import type { Service } from "../../types";
import { powerBiFashion as en } from "../en/powerBiFashion";

export const powerBiFashion: Service = {
  ...en,
  slug: SERVICE_SLUGS["power-bi-for-fashion"].pl,
  cardTitle: "Power BI dla marek odzieżowych",
  cardText:
    "Raporty według modelu, koloru, rozmiaru i sezonu: które rozmiary się wyprzedały, jak wypada nowa kolekcja i co przecenić. Z interaktywnym przykładem.",
  chartCaption: "układ dashboardu · schemat",
  breadcrumb: "Power BI dla branży modowej",
  h1: { before: "Power BI dla branży modowej:", accent: "raporty według modelu, rozmiaru i sezonu" },
  intro:
    "Raport Power BI dla marki odzieżowej powinien pokazać to, czego nie widać w zwykłym raporcie sprzedaży: które rozmiary już się wyprzedały, jak radzi sobie nowa kolekcja, dla której nie ma danych z zeszłego roku, i co warto przecenić. Taki raport powstaje na jednym modelu danych dla sklepów, sklepu internetowego i hurtu. Niżej jest interaktywny przykład.",
  factsTitle: "Typowy projekt Power BI dla marki odzieżowej",
  facts: [
    { label: "Czas trwania", value: "4–8 tygodni" },
    { label: "Forma pracy", value: "online / na miejscu" },
    { label: "Języki", value: "PL / EN / RU" },
    { label: "Rezultat", value: "model danych i raport" },
    { label: "Doświadczenie", value: "10+ lat w analityce handlu" },
  ],
  factsNote: "Na start wystarczą eksporty do Excela i CSV.",
  problemsTitle: "Czego nie pokazuje zwykły raport Power BI w branży modowej",
  problems: [
    {
      title: "Sell-through modelu ukrywa wyprzedane rozmiary",
      text: "Model z wynikiem 73% wygląda na sukces. Jeśli rozmiar M już się wyprzedał, klienci, którzy go noszą, nie mają czego kupić.",
    },
    {
      title: "Nowe modele nie mają zeszłego roku",
      text: "Porównanie po kodzie produktu jest puste. Porównywać można kategorię, próg cenowy i tydzień sezonu.",
    },
    {
      title: "Zwroty ze sklepu internetowego przychodzą po sprzedaży",
      text: "Dopóki paczki nie wrócą, ostatnie tygodnie wyglądają lepiej niż w rzeczywistości. Raport potrzebuje dwóch dat: zakupu i zwrotu.",
    },
    {
      title: "Sklepy, internet i hurt inaczej liczą sprzedaż",
      text: "Towar wysłany do partnera hurtowego nie jest jeszcze sprzedany klientowi. Sell-in i sell-out to dwie osobne miary.",
    },
  ],
  body: [
    { type: "h2", id: "raport-odziez-przyklad", text: "Raport Power BI dla marki odzieżowej: przykład według modelu i rozmiaru" },
    {
      type: "p",
      text: "Sześć modeli w ósmym tygodniu sezonu. Można przełączać sell-through, zapas i tygodnie zapasu albo zmienić plan i czas do przecen: oznaczenia i decyzje przeliczą się od razu.",
    },
    {
      type: "calculator",
      kind: "sizeReport",
      title: "Raport modeli i rozmiarów, przykład",
      note: "Modele i liczby są wymyślone. To makieta wbudowana w stronę, a nie plik Power BI. Sell-through to sztuki sprzedane po odjęciu zwrotów ÷ sztuki przyjęte. Tygodnie zapasu to zapas ÷ średnia tygodniowa sprzedaż z ostatnich czterech tygodni. Reguły przyjęte w tym przykładzie: brak rozmiaru S, M lub L oznacza sprawdzenie przesunięć i domówienia; model poniżej planu, z zapasem na dłużej, niż zostało tygodni, jest kandydatem do przeceny.",
    },
    {
      type: "list",
      items: [
        "Wynik całego sezonu wygląda dobrze: sell-through wynosi 55,8% przy planie 50%, a zapasu wystarczy na 7,8 tygodnia, gdy zostało ich 8.",
        "Mimo to cztery z sześciu modeli wymagają decyzji.",
        "Sweter i koszula sprzedają się najlepiej, po 73%, i w obu brakuje już głównego rozmiaru: M i L. Dalsza sprzedaż zależy od tego, czy te rozmiary da się przesunąć między sklepami albo domówić.",
        "Spódnica ma zapas na 31 tygodni, a kurtka na 12. Razem to 41% pozostałych sztuk.",
      ],
    },
    {
      type: "p",
      text: "W prawdziwym raporcie tę samą tabelę można rozwinąć według koloru, sklepu i rynku. Jak oczyścić sprzedaż z tygodni bez towaru przed zamówieniem na kolejny sezon, wyjaśnia artykuł o [krzywej rozmiarów](post:size-curve).",
    },
    { type: "h2", id: "raporty-odziez", text: "Raporty Power BI dla sklepów i marek odzieżowych: strony i decyzje" },
    {
      type: "table",
      caption: "Strony raportu dla marki odzieżowej",
      columns: [
        { label: "Strona", kind: "text" },
        { label: "Kto ją otwiera", kind: "text" },
        { label: "Co pokazuje", kind: "text" },
        { label: "Decyzja", kind: "text" },
      ],
      rows: [
        { cells: ["Wyniki tygodnia", "Zespół handlowy, przed cotygodniowym spotkaniem", "Sprzedaż względem planu i zeszłego roku według kanału i kategorii", "Czym zająć się najpierw"] },
        { cells: ["Modele i rozmiary", "Kupcy i planiści, co tydzień", "Sell-through, zapas i tygodnie zapasu według koloru i rozmiaru", "Przesunąć, domówić czy zostawić"] },
        { cells: ["Przeceny", "Zakupy i dział cen, przed każdą obniżką", "Wolno sprzedające się modele, ich zapas i marża po obniżce", "Co przecenić i o ile"] },
        { cells: ["Zwroty", "Sklep internetowy, co miesiąc", "Odsetek zwrotów według modelu i rozmiaru, z przyczynami", "Poprawić tabelę rozmiarów, zdjęcia lub opis"] },
        { cells: ["Hurt", "Opiekunowie klientów, co tydzień", "Dostawy do partnerów, ich sprzedaż i zapas", "Uzupełnić czy wstrzymać kolejną dostawę"] },
        { cells: ["Koniec sezonu", "Zakupy i finanse, raz na sezon", "Krzywa sell-through, koszt przecen, pozostały zapas", "Budżet i podział rozmiarów na kolejny sezon"] },
      ],
    },
    {
      type: "p",
      text: "Na początek wystarczą jedna lub dwie strony. Plan sprzedaży i dostaw, z którym porównuje się wyniki tygodnia, opisuje artykuł o [WSSI](post:wssi). Strona sprzedaży na otwartych danych sieci odzieżowej jest w [przykładach dashboardów Power BI](post:dashboard-examples).",
    },
    { type: "h2", id: "dane-odziez", text: "Dane marki odzieżowej do Power BI: źródła i co w nich sprawdzić" },
    {
      type: "table",
      caption: "Dane do raportu i pierwsza rzecz do sprawdzenia w każdym źródle",
      columns: [
        { label: "Źródło", kind: "text" },
        { label: "Co daje", kind: "text" },
        { label: "Poziom szczegółów", kind: "text" },
        { label: "Co sprawdzić", kind: "text" },
      ],
      rows: [
        { cells: ["Kasy w sklepach", "Sprzedaż, zwroty, rabaty", "Kod EAN, sklep, dzień", "Czy kwoty są z VAT, czy bez"] },
        { cells: ["Sklep internetowy", "Zamówienia i zwroty z przyczynami", "SKU z rozmiarem, data zamówienia", "Czy pominięto anulowane zamówienia"] },
        { cells: ["ERP lub magazyn", "Zapas, dostawy, koszt", "Kod EAN, lokalizacja, tydzień", "Czy system pamięta dawny zapas, czy tylko dzisiejszy stan"] },
        { cells: ["PLM lub kartoteka produktów", "Kategoria, kolor, sezon, próg cenowy", "Model i kolor", "Czy każdy kolor i sezon ma jeden zapis"] },
        { cells: ["Partnerzy hurtowi", "Ich sprzedaż i zapas", "Model, najlepiej rozmiar; tydzień", "Czy ich kody pasują do Twoich"] },
        { cells: ["Plan", "Cele sprzedaży i sell-through", "Kategoria, tydzień", "Która wersja jest zatwierdzona"] },
      ],
    },
    {
      type: "p",
      text: "Najpierw warto zapytać o historię zapasu. Jeśli system trzyma tylko dzisiejszy stan, warto od razu zacząć zapisywać kopię co tydzień: bez niej dawny zapas i tygodnie bez towaru da się odtworzyć tylko z ruchów magazynowych.",
    },
  ],
  postKeys: ["dashboard-examples", "size-curve", "sell-through-rate"],
  includesTitle: "Co obejmuje wdrożenie Power BI dla marki odzieżowej",
  includesLead: "Pięć etapów, od obecnego raportu do przekazania nowego zespołowi.",
  includes: [
    {
      label: "01",
      title: "Przegląd obecnych raportów i danych",
      text: "Jakie decyzje zespół podejmuje co tydzień, z jakich plików korzysta i czy dane zawierają rozmiary oraz historię zapasu.",
    },
    {
      label: "02",
      title: "Definicje KPI dla handlu odzieżą",
      text: "Sell-through, sprzedaż netto, zwroty, udział pełnej ceny, tydzień sezonu: jeden wzór i jeden właściciel każdego wskaźnika.",
    },
    {
      label: "03",
      title: "Model danych według kodu EAN, modelu i koloru",
      text: "Sprzedaż, zapas, dostawy, zwroty i plan korzystają z jednej listy produktów i jednego kalendarza.",
    },
    {
      label: "04",
      title: "Strony raportu sprawdzone z Twoimi liczbami",
      text: "Zwykle najpierw powstają wyniki tygodnia oraz modele i rozmiary. Każda strona jest porównywana z zamkniętym tygodniem z obecnego raportu.",
    },
    {
      label: "05",
      title: "Odświeżanie, dostęp według rynków i przekazanie raportu",
      text: "Każdy rynek lub partner widzi tylko swoje dane. Zespół dostaje opis każdej miary i może sam zmieniać raport.",
    },
  ],
  toolsTitle: "Narzędzia do raportów w branży modowej: Power BI, Power Query i Excel",
  tools: [
    { label: "BI", title: "Power BI: model danych i strony raportu", text: "Miary DAX, filtry sezonu i kategorii, dostęp według rynków." },
    { label: "PQ", title: "Power Query: eksporty z kas, ERP i sklepu internetowego", text: "Te same kroki czyszczenia przy każdym odświeżeniu." },
    { label: "fx", title: "Excel: open-to-buy i plan rozmiarów", text: "Plany mogą zostać w Excelu. Power BI odczytuje je i porównuje z wykonaniem." },
  ],
  faqTitle: "Power BI dla branży modowej: pytania i odpowiedzi",
  faq: [
    {
      question: "Co powinien wiedzieć ekspert Power BI dla branży modowej?",
      answer:
        "Poza modelem danych i językiem DAX: jak przebiega sezon, jak liczy się sell-through, tygodnie zapasu i open-to-buy oraz czym sell-in różni się od sell-out. Szybki test: zapytać, jak raport potraktuje najlepiej sprzedający się model, w którym zabrakło rozmiaru M.",
    },
    {
      question: "Czy Power BI pokaże sell-through według rozmiaru i koloru?",
      answer:
        "Tak, jeśli sprzedaż, dostawy i zapas są eksportowane według kodu EAN albo SKU z rozmiarem. Przy danych na poziomie modelu raport pokaże tylko sumę, a wyprzedanego rozmiaru nie będzie widać.",
    },
    {
      question: "Czy Power BI połączy się z Shopify i systemem ERP?",
      answer:
        "Shopify nie ma na liście łączników Microsoftu, więc dane pobiera się przez łącznik innej firmy, API Shopify albo regularne eksporty. Business Central, SAP HANA i SQL Server mają łączniki Microsoftu. Przy innym systemie ERP wystarczą eksporty zapisywane w jednym folderze: Power BI wczyta nowe pliki przy każdym odświeżeniu.",
    },
    {
      question: "Jak porównać nową kolekcję z zeszłym rokiem?",
      answer:
        "Według tego, co się powtarza: kategorii, progu cenowego, kanału i tygodnia sezonu. Nową sukienkę porównuje się z sukienkami w podobnej cenie w tym samym tygodniu od premiery, a nie z kodem produktu, którego wtedy nie było.",
    },
    {
      question: "Ile kosztuje Power BI dla marki odzieżowej?",
      answer:
        "Licencja Power BI Pro kosztuje 14 USD miesięcznie za użytkownika, a Premium Per User 24 USD, przy płatności rocznej (ceny Microsoftu dla USA, 2026 rok). Potrzebuje jej każdy, kto publikuje lub otwiera udostępnione raporty, a przy pojemności Fabric F64 lub większej tylko ten, kto publikuje. Cena projektu powstaje po krótkiej rozmowie i zależy od liczby źródeł danych, stron raportu i rynków.",
    },
    {
      question: "Power BI czy gotowe narzędzie do analityki mody?",
      answer:
        "Gotowe narzędzie uruchamia się szybciej i ma wbudowane wskaźniki dla mody, czasem także zamówienia. Power BI sprawdza się lepiej, gdy dane są w kilku systemach, gdy z tych samych liczb korzystają finanse i inne zespoły albo gdy firma chce mieć własne definicje. Power BI raportuje i liczy, a planowanie i zamówienia zostają w Excelu lub innym systemie.",
    },
  ],
  ctaTitle: "Porozmawiaj o raportach Power BI dla marki odzieżowej",
  ctaText:
    "Prześlij raport, z którego zespół korzysta teraz; liczby można usunąć. W odpowiedzi dostaniesz listę: co zmienić najpierw i jakich danych brakuje.",
  seo: {
    title: "Power BI dla branży modowej: raporty i przykład",
    description:
      "Raporty Power BI dla marek i sklepów odzieżowych: sell-through według modelu i rozmiaru, zapas, zwroty, przeceny. Przykład i zakres wdrożenia.",
  },
};
