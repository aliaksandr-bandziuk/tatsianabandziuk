import { SERVICE_SLUGS } from "../registry";
import type { Service } from "../../types";
import { inventoryConsulting as en } from "../en/inventoryConsulting";

export const inventoryConsulting: Service = {
  ...en,
  slug: SERVICE_SLUGS["retail-inventory-consulting"].pl,
  cardTitle: "Analiza i optymalizacja zapasów w handlu odzieżą",
  cardText: "Ile towaru jest za dużo, w których sklepach go brakuje i co zrobić z każdym modelem: przecenić, przesunąć, wstrzymać domówienia czy zostawić. Z interaktywnym przykładem.",
  chartCaption: "zapas a potrzeba · według sklepów",
  breadcrumb: "Optymalizacja zapasów",
  h1: { before: "Analiza i optymalizacja zapasów", accent: "dla sklepów i marek odzieżowych" },
  intro: "Optymalizacja zapasów dotyczy towaru, który firma już kupiła: ile jest go za dużo, gdzie brakuje modeli i co zrobić z każdym z nich. Pracuję na danych o stanach i sprzedaży marek odzieżowych, sklepów i dystrybutorów. Wynikiem jest lista decyzji ze sztukami i kwotami oraz zasady, które zespół powtarza co tydzień.",
  factsTitle: "Typowy projekt analizy zapasów",
  facts: [
    { label: "Diagnoza", value: "2 tygodnie" },
    { label: "Pełny projekt", value: "4–8 tygodni" },
    { label: "Forma", value: "zdalnie lub na miejscu" },
    { label: "Języki", value: "PL / EN / RU" },
    { label: "Efekt", value: "mapa zapasów i lista działań" },
    { label: "Doświadczenie", value: "ponad 10 lat w handlu modą" },
  ],
  factsNote: "Na początek wystarczą eksporty stanów, sprzedaży i dostaw.",
  problemsTitle: "Problemy z zapasami w sklepach odzieżowych, których nie widać w sumie",
  problems: [
    {
      title: "W sumie zapas jest normalny, a w jednym sklepie brakuje towaru",
      text: "Dziewięć tygodni zapasu w całej firmie może oznaczać trzy tygodnie w sklepie internetowym i osiemnaście w centrum miasta.",
    },
    {
      title: "Stare kolekcje zabierają pieniądze nowej",
      text: "Towar minionych sezonów wchodzi do wartości zapasu, więc budżet następnych zakupów maleje i nikt nie widzi dlaczego.",
    },
    {
      title: "Domawia się towar, który już leży",
      text: "Automatyczne domówienia patrzą na jeden rozmiar albo jeden magazyn, a nie na wszystko, co ma firma.",
    },
    {
      title: "Każdy sklep decyduje sam",
      text: "Jeden sklep przecenia model, który w drugim sprzedaje się w cenie regularnej. Nikt nie porównuje przesunięcia z przeceną.",
    },
  ],
  body: [
    { type: "h2", id: "analiza-zapasow-przyklad", text: "Analiza zapasów na przykładzie: co przesunąć, przecenić i domówić" },
    {
      type: "p",
      text: "Sześć modeli w trzech miejscach, osiem tygodni przed końcem sezonu. Po zmianie liczby tygodni lub czasu dostawy decyzje przeliczają się od razu.",
    },
    {
      type: "calculator",
      kind: "stockPlan",
      title: "Plan zapasów według sklepów, przykład",
      note: "Modele i liczby są wymyślone. Ceny są bez VAT. Potrzeba to średnia sprzedaż tygodniowa, bez tygodni, w których towaru brakowało, × tygodnie do końca sezonu, a dla modeli całorocznych × normalny zapas. Miejsca: sklep internetowy, sklep w centrum miasta i sklep w galerii handlowej. Nadwyżka trafia najpierw tam, gdzie brakuje tego samego modelu. Obliczenie zakłada, że sprzedaż tygodniowa się nie zmieni; ostatnie pole pokazuje, co będzie, jeśli się zmieni. „Zostaje do przeceny” to liczba sztuk, które muszą sprzedać się ponad to tempo; cenę obniża się dla całego modelu.",
    },
    {
      type: "list",
      items: [
        "Sweter w całej firmie wygląda dobrze: 9,5 tygodnia zapasu, a do końca zostało 8. Tymczasem w sklepie internetowym skończy się za 3 tygodnie, a w centrum miasta wystarczy go na 18. Przesunięcie 50 sztuk pomoże bardziej niż jakiekolwiek zamówienie. Decyzja nie zmienia się przy sprzedaży o 20% niższej lub wyższej: przesuwa się wtedy 34 albo 64 sztuki.",
        "Sukienki wieczorowej brakuje 82 sztuk, ale przy dostawie trwającej 6 tygodni warto domówić najwyżej 26, i to tylko wtedy, gdy w ostatnich dwóch tygodniach nadal sprzedaje się w dobrej cenie. Reszta przyszłaby po sezonie.",
        "Jeansów slim wystarczy na 5,7 tygodnia, a domówienie trwa 6. Zamówienie jest już spóźnione, choć półki są jeszcze pełne.",
        "T-shirtów basic nie trzeba przeceniać. Sprzedają się cały rok, więc wystarczy wstrzymać domówienia, aż zapas wróci do normy.",
        "Po przesunięciach 43% pieniędzy nadal tkwi w towarze ponad potrzebę. Ponad połowa tej kwoty to T-shirty, a reszta to głównie jedna koszula.",
      ],
    },
    {
      type: "p",
      text: "W prawdziwym projekcie ta sama tabela schodzi do rozmiarów i kolorów. Każdy sklep zachowuje też minimum: tyle sztuk, ile trzeba na pełną ekspozycję i główne rozmiary, więc nie całą nadwyżkę można zabrać. Wiek zapasu oraz to, czy stary towar sprzedać teraz, czy przechować do następnego sezonu, można sprawdzić samodzielnie w artykule z darmowym [kalkulatorem wiekowania zapasów](post:inventory-aging).",
    },
    { type: "h2", id: "przesuniecie-czy-przecena", text: "Przesunięcie towaru między sklepami czy przecena: jak porównać" },
    { type: "p", text: "Przesunięcie kosztuje pieniądze, a przecena marżę. Granica jest prosta:" },
    { type: "formula", text: "Najwyższy opłacalny koszt przesunięcia sztuki = cena w drugim sklepie − cena, którą da się uzyskać na miejscu" },
    {
      type: "p",
      text: "Sweter kosztuje w internecie 55. Jeśli sklep w centrum sprzeda nadwyżkę dopiero 40% taniej, dostanie 33. Przesunięcie jednej sztuki opłaca się więc, dopóki kosztuje mniej niż 22 razem z pakowaniem i pracą. Jest też drugi powód: przecena w centrum obniża cenę wszystkich 90 swetrów, a nie tylko 50 zbędnych.",
    },
    {
      type: "p",
      text: "Zasada działa tylko wtedy, gdy drugi sklep naprawdę sprzedaje model w cenie regularnej. Przesunięcie towaru tam, gdzie sprzedaje się wolno, ukrywa problem na kilka tygodni.",
    },
    { type: "h2", id: "ile-gotowki-uwolni-optymalizacja-zapasow", text: "Ile gotówki może uwolnić optymalizacja zapasów" },
    { type: "p", text: "Pieniądze wracają na dwa sposoby i nie należy ich mieszać:" },
    {
      type: "table",
      caption: "Dwa sposoby uwolnienia gotówki na przykładzie",
      columns: [
        { label: "Towar", kind: "text" },
        { label: "Ponad potrzebę, w cenach zakupu", kind: "text" },
        { label: "Jak wracają pieniądze", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "Modele sezonowe",
            "4740",
            "Przez sprzedaż po obniżonej cenie. Kwota zależy od przeceny i może być niższa niż cena zakupu",
          ],
        },
        {
          cells: [
            "Modele całoroczne",
            "5544",
            "Przez zamówienia, których nie składa się przez około 21 tygodni. Zwykle bez przeceny, o ile da się wstrzymać zamówienia w drodze",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "Pierwsze pytanie nie brzmi więc „o ile procent da się zmniejszyć zapas”, tylko jaka jego część jest sezonowa. Bez danych firmy każdy obiecany procent byłby zgadywaniem, dlatego na tej stronie go nie ma. Dwutygodniowa diagnoza kończy się taką tabelą dla własnego zapasu firmy.",
    },
    {
      type: "p",
      text: "Udokumentowany jest za to efekt lepszego podziału towaru. W kontrolowanym eksperymencie Zara rozsyłała towar do sklepów według modelu obliczeniowego zamiast dawnej procedury i sprzedaż wzrosła o 3–4%. Chodziło o nowe dostawy i dane samej Zary, więc liczy się kierunek, a nie sama liczba.",
    },
    { type: "h2", id: "efekty-analizy-zapasow", text: "Co firma dostaje po analizie zapasów" },
    {
      type: "table",
      caption: "Dokumenty i pytania, na które odpowiadają",
      columns: [
        { label: "Dokument", kind: "text" },
        { label: "Pytanie", kind: "text" },
        { label: "Kto korzysta", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "Kontrola danych",
            "Czy stanom można ufać i który towar nie ma dostaw ani sprzedaży",
            "IT, logistyka",
          ],
        },
        {
          cells: [
            "Mapa zapasów w Power BI lub Excelu",
            "Ile towaru gdzie leży: według sezonu, wieku, sklepu i rozmiaru",
            "Zakupy, planowanie",
          ],
        },
        {
          cells: [
            "Lista działań",
            "Co przecenić, przesunąć, czego nie domawiać, co przechować, w sztukach i kwotach",
            "Zakupy, sklepy, e-commerce",
          ],
        },
        {
          cells: [
            "Zasady na każdy tydzień",
            "Przy jakim zapasie potrzebna jest decyzja i kto ją podejmuje",
            "Cały zespół handlowy",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "Diagnoza obejmuje trzy pierwsze dokumenty dla jednej kategorii lub jednego rynku. Pełny projekt dodaje zasady, cotygodniowy raport i pozostałe kategorie.",
    },
    { type: "h2", id: "dane-do-analizy-zapasow", text: "Dane do analizy stanów magazynowych: co przygotować" },
    {
      type: "table",
      caption: "Potrzebne eksporty i to, co sprawdza się najpierw",
      columns: [
        { label: "Eksport", kind: "text" },
        { label: "Szczegółowość", kind: "text" },
        { label: "Co się sprawdza", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "Stan na dziś, najlepiej z historią tygodniową",
            "Kod kreskowy lub rozmiar, sklep",
            "Stany ujemne, towar bez sprzedaży od miesięcy",
          ],
        },
        {
          cells: [
            "Sprzedaż i zwroty",
            "Kod kreskowy lub rozmiar, sklep, tydzień",
            "Tygodnie, w których towaru nie było: zaniżają średnią",
          ],
        },
        {
          cells: [
            "Dostawy od dostawców",
            "Kod kreskowy, data",
            "Przesunięcia zapisane jako nowe dostawy",
          ],
        },
        {
          cells: [
            "Lista produktów",
            "Model, kolor, sezon, cena zakupu, cena sprzedaży",
            "Jeden sezon zapisany na kilka sposobów",
          ],
        },
        {
          cells: [
            "Zamówienia w drodze",
            "Model, liczba sztuk, data",
            "Zamówienia, które można jeszcze zmienić",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "Na pierwsze spojrzenie wystarczy pół roku sprzedaży, lepszy jest pełny rok: bez niego towaru sezonowego nie da się porównać z poprzednim sezonem. Jeśli system przechowuje tylko dzisiejszy stan, od pierwszego dnia trzeba raz w tygodniu zapisywać jego kopię.",
    },
    {
      type: "p",
      text: "Kontrola danych jest na początku nie bez powodu. Badacze porównali prawie 370 000 zapisów o stanach z półkami w 37 sklepach jednej sieci i 65% z nich się nie zgadzało.",
    },
    {
      type: "p",
      text: "Po stronie firmy potrzebna jest jedna osoba, która zna eksporty, i jedna, która może decydować o cenach, przesunięciach i zamówieniach.",
    },
    { type: "h2", id: "czego-nie-obejmuje-optymalizacja-zapasow", text: "Czego nie obejmuje ta usługa optymalizacji zapasów" },
    {
      type: "list",
      items: [
        "Liczenia towaru w sklepach i magazynach. Jeśli stany są błędne, najpierw potrzebna jest inwentaryzacja.",
        "Przewożenia towaru i zmiany metek. Robią to sklepy według listy.",
        "Układu magazynu, kompletacji i transportu.",
        "Sprzedaży i wdrażania systemu ERP lub magazynowego. Praca odbywa się na eksportach z obecnego systemu.",
        "Tego, ile kupić na następny sezon: to [planowanie asortymentu](service:assortment-planning). Obie usługi spotykają się pod koniec sezonu, gdy resztki zmieniają następny zakup.",
      ],
    },
    { type: "h2", id: "badania-o-zapasach", text: "Badania o dokładności stanów i podziale towaru między sklepy" },
    {
      type: "sources",
      items: [
        {
          label: "DeHoratius i Raman: Inventory Record Inaccuracy, Management Science, 2008, po angielsku",
          url: "https://ideas.repec.org/a/inm/ormnsc/v54y2008i4p627-641.html",
        },
        {
          label: "Caro i Gallien: Inventory Management of a Fast-Fashion Retail Network, eksperyment w Zarze, 2007, po angielsku",
          url: "https://web.mit.edu/jgallien/www/InvMgtRetailNetworkCaroGallien2007.pdf",
        },
      ],
    },
  ],
  postKeys: [
    "inventory-aging",
    "inventory-turnover",
    "markdown-strategy",
  ],
  includesTitle: "Co obejmuje analiza i optymalizacja zapasów",
  includesLead: "Pięć kroków: od kontroli danych do cotygodniowej pracy, którą zespół prowadzi sam.",
  includes: [
    {
      label: "01",
      title: "Kontrola danych o stanach, sprzedaży i dostawach",
      text: "Stany porównuje się z dostawami, sprzedażą i zwrotami. Towar, który istnieje tylko w systemie, trafia na osobną listę.",
    },
    {
      label: "02",
      title: "Mapa zapasów według sezonu, wieku, sklepu i rozmiaru",
      text: "Zapas w tygodniach, udział minionych sezonów i brakujące rozmiary w każdej kategorii.",
    },
    {
      label: "03",
      title: "Nadmiar i braki w pieniądzach",
      text: "Ile leży ponad potrzebę w cenach zakupu i która sprzedaż jest zagrożona, bo brakuje rozmiarów.",
    },
    {
      label: "04",
      title: "Lista działań: przecenić, przesunąć, nie domawiać, przechować",
      text: "Każda grupa towaru ma jedną decyzję, liczbę sztuk i datę, po której decyzja traci sens.",
    },
    {
      label: "05",
      title: "Cotygodniowe zasady i raport zapasów dla zespołu",
      text: "Granice, osoba odpowiedzialna za każdą decyzję i raport w Power BI lub Excelu, który zespół prowadzi sam.",
    },
  ],
  toolsTitle: "Narzędzia do analizy zapasów",
  tools: [
    {
      label: "BI",
      title: "Raport zapasów w Power BI według sklepu i rozmiaru",
      text: "Zapas w tygodniach, wiek i brakujące rozmiary, odświeżane co tydzień.",
    },
    {
      label: "fx",
      title: "Model Excel: przesunięcia, przeceny i domówienia",
      text: "Obliczenia z przykładu na danych firmy, z granicami, które można zmieniać.",
    },
    { label: "PQ", title: "Power Query do eksportów z ERP i kas", text: "Te same kroki czyszczenia przy każdym nowym eksporcie." },
  ],
  faqTitle: "Optymalizacja zapasów w sklepie odzieżowym: pytania",
  faq: [
    {
      question: "Na czym polega optymalizacja zapasów?",
      answer: "Optymalizacja zapasów to dopasowanie ilości towaru w każdym miejscu do tego, co się tam sprzeda. W sklepie odzieżowym składa się z czterech decyzji: co przecenić, co przesunąć, co domówić i czego nie zamawiać. Nie zawsze oznacza zmniejszenie zapasu.",
    },
    {
      question: "Czym analiza zapasów różni się od programu magazynowego?",
      answer: "Program prowadzi ewidencję i może podpowiadać domówienia według ustawionych zasad. Analiza sprawdza, czy te zasady i dane pasują do towaru i co zrobić z tym, co już leży. Wynik można potem ustawić w używanym programie.",
    },
    {
      question: "Ile trwa analiza zapasów?",
      answer: "Diagnoza trwa dwa tygodnie dla jednej kategorii lub jednego rynku, licząc od otrzymania eksportów. Pełny projekt trwa 4–8 tygodni, zależnie od liczby sklepów i stanu danych.",
    },
    {
      question: "Czy taka usługa ma sens dla jednego sklepu?",
      answer: "Często wystarczy darmowy kalkulator. Przy jednym sklepie nie ma czego przesuwać, a wiek zapasu, rotację i przeceny można policzyć narzędziami z tej strony. Projekt ma sens przy kilku sklepach, rynkach lub magazynach albo gdy nikt nie ma czasu na obliczenia.",
    },
    {
      question: "Jak zoptymalizować stany magazynowe w kilku sklepach?",
      answer: "Najpierw porównuje się zapas każdego sklepu z jego własną sprzedażą, a nie ze średnią firmy. Nadwyżka jednego sklepu pokrywa braki drugiego, dopiero potem podejmuje się decyzje o przecenie i domówieniach. Kolejność jest ważna, bo inaczej firma domawia towar, który już ma.",
    },
    {
      question: "Z jakich systemów pochodzą dane?",
      answer: "Z każdego, który eksportuje stany, sprzedaż i dostawy do Excela lub CSV: ERP, systemu kasowego, Shopify albo programu magazynowego. Do diagnozy nie jest potrzebny dostęp do samego systemu.",
    },
    {
      question: "Ile kosztuje analiza zapasów?",
      answer: "Cena zależy od liczby kategorii, sklepów i rynków oraz od stanu danych. Ustala się ją przed rozpoczęciem pracy. Najmniejszym krokiem jest dwutygodniowa diagnoza: po niej można skończyć, działać dalej samodzielnie albo zamówić pełny projekt.",
    },
    {
      question: "Czy dane o stanach i cenach zakupu są bezpieczne?",
      answer: "Umowę o zachowaniu poufności można podpisać przed przekazaniem jakichkolwiek danych. Analiza nie wymaga danych klientów: imion, adresów e-mail ani numerów kart nie należy umieszczać w eksportach.",
    },
  ],
  ctaTitle: "Porozmawiaj o analizie zapasów w swoich sklepach",
  ctaText: "Napisz, ile masz sklepów i który towar niepokoi Cię najbardziej. W odpowiedzi wskażę, które eksporty obejrzę najpierw i co powinny pokazać.",
  seo: {
    title: "Optymalizacja zapasów dla sklepów i marek odzieżowych",
    description: "Analiza i optymalizacja zapasów w handlu odzieżą: co przecenić, przesunąć, domówić i czego nie zamawiać. Przykład, efekty pracy i potrzebne dane.",
  },
};
