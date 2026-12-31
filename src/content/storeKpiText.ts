/** Interface texts of the store KPI tool. Numbers arrive formatted. */
export type StoreKpiText = {
  data: string;
  format: string;
  /** Same order as STORE_KPI_SAMPLE in calculators.ts. */
  names: string[];
  /** Net sales, visitors, conversion, units per transaction, average unit retail, average transaction value. */
  cards: [string, string, string, string, string, string];
  points: (value: string) => string;
  why: string;
  /** Factor, all stores as one, every store separately. */
  cols: [string, string, string];
  factors: Record<"visitors" | "conversion" | "upt" | "aur", string>;
  opened: string;
  total: string;
  /** Shown when the two calculations disagree about the direction of a factor. */
  flipped: (factors: string) => string;
  byStore: string;
  /** Store, change in sales, visitors, conversion, UPT, AUR, ATV. */
  table: [string, string, string, string, string, string, string];
  chance: (range: string) => string;
  clear: (range: string) => string;
  left: (n: number) => string;
  impossible: string;
  more: (shown: number, all: number) => string;
  copy: string;
  copied: string;
  skipped: (n: number) => string;
  empty: string;
};

export const STORE_KPI_TEXT: Record<string, StoreKpiText> = {
  en: {
    data: "Your stores: copy the columns in Excel and paste them here",
    format: "Columns: store, then visitors, transactions, units and net sales before, then the same four now. One store is enough. Both periods need the same length and the same weekdays.",
    names: ["City centre", "Shopping centre", "Outlet"],
    cards: ["Net sales", "Visitors", "Conversion", "UPT, units per transaction", "AUR, average unit retail", "ATV, average transaction value"],
    points: (v) => `${v} pp`,
    why: "What changed the sales",
    cols: ["Factor", "All stores as one", "Every store separately"],
    factors: { visitors: "Visitors", conversion: "Conversion", upt: "UPT", aur: "AUR" },
    opened: "Stores without one of the periods",
    total: "Change in sales",
    flipped: (f) => `The two columns disagree about: ${f}. The shift of visitors between stores is hidden in the first column, so trust the second.`,
    byStore: "Every store, before and now",
    table: ["Store", "Change in sales", "Visitors", "Conversion", "UPT", "AUR", "ATV"],
    chance: (r) => `conversion: may be chance, ±${r} pp`,
    clear: (r) => `conversion: more than chance, ±${r} pp`,
    left: (n) => `Stores without all four figures in both periods: ${n}. They have their own line and no factors.`,
    impossible: "In at least one store there are more transactions than visitors or fewer units than transactions. Check the counter and the export.",
    more: (n, all) => `Showing ${n} of ${all}. The copy contains all of them.`,
    copy: "Copy the result for Excel",
    copied: "Copied",
    skipped: (n) => `Rows left out: ${n}. A name is missing or a cell is not a number.`,
    empty: "Paste at least one store with visitors, transactions, units and sales in both periods.",
  },
  pl: {
    data: "Twoje sklepy: skopiuj kolumny w Excelu i wklej tutaj",
    format: "Kolumny: sklep, potem wejścia, paragony, sztuki i sprzedaż netto wcześniej, a następnie te same cztery teraz. Wystarczy jeden sklep. Oba okresy muszą mieć tę samą długość i te same dni tygodnia.",
    names: ["Centrum miasta", "Galeria handlowa", "Outlet"],
    cards: ["Sprzedaż netto", "Wejścia", "Konwersja", "UPT, sztuki na paragon", "AUR, średnia cena sztuki", "ATV, średni paragon"],
    points: (v) => `${v} p.p.`,
    why: "Co zmieniło sprzedaż",
    cols: ["Czynnik", "Wszystkie sklepy razem", "Każdy sklep osobno"],
    factors: { visitors: "Wejścia", conversion: "Konwersja", upt: "UPT", aur: "AUR" },
    opened: "Sklepy bez jednego z okresów",
    total: "Zmiana sprzedaży",
    flipped: (f) => `Kolumny różnią się kierunkiem w czynnikach: ${f}. Pierwsza ukrywa przesunięcie klientów między sklepami, więc ważniejsza jest druga.`,
    byStore: "Każdy sklep wcześniej i teraz",
    table: ["Sklep", "Zmiana sprzedaży", "Wejścia", "Konwersja", "UPT", "AUR", "ATV"],
    chance: (r) => `konwersja: może to przypadek, ±${r} p.p.`,
    clear: (r) => `konwersja: więcej niż przypadek, ±${r} p.p.`,
    left: (n) => `Sklepy bez wszystkich czterech liczb w obu okresach: ${n}. Mają osobny wiersz, bez podziału na czynniki.`,
    impossible: "W co najmniej jednym sklepie paragonów jest więcej niż wejść albo sztuk mniej niż paragonów. Trzeba sprawdzić licznik i eksport.",
    more: (n, all) => `Pokazano ${n} z ${all}. Kopia zawiera wszystkie.`,
    copy: "Skopiuj wynik do Excela",
    copied: "Skopiowano",
    skipped: (n) => `Pominięte wiersze: ${n}. Brakuje nazwy albo komórka nie jest liczbą.`,
    empty: "Wklej co najmniej jeden sklep z wejściami, paragonami, sztukami i sprzedażą w obu okresach.",
  },
  ru: {
    data: "Ваши магазины: скопируйте столбцы в Excel и вставьте сюда",
    format: "Столбцы: магазин, затем посетители, чеки, штуки и выручка раньше, затем те же четыре сейчас. Достаточно одного магазина. Оба периода должны быть одной длины и с одинаковыми днями недели.",
    names: ["Центр города", "Торговый центр", "Аутлет"],
    cards: ["Выручка", "Посетители", "Конверсия", "UPT, товаров в чеке", "AUR, средняя цена товара", "ATV, средний чек"],
    points: (v) => `${v} п.п.`,
    why: "Что изменило выручку",
    cols: ["Фактор", "Все магазины как один", "Каждый магазин отдельно"],
    factors: { visitors: "Посетители", conversion: "Конверсия", upt: "Товаров в чеке", aur: "Средняя цена" },
    opened: "Магазины без одного из периодов",
    total: "Изменение выручки",
    flipped: (f) => `Столбцы расходятся в направлении: ${f}. Первый скрывает переход посетителей между магазинами, поэтому верьте второму.`,
    byStore: "Каждый магазин раньше и сейчас",
    table: ["Магазин", "Изменение выручки", "Посетители", "Конверсия", "Товаров в чеке", "Средняя цена", "Средний чек"],
    chance: (r) => `конверсия: может быть случайность, ±${r} п.п.`,
    clear: (r) => `конверсия: больше случайности, ±${r} п.п.`,
    left: (n) => `Магазинов без всех четырёх цифр в обоих периодах: ${n}. Для них отдельная строка, без факторов.`,
    impossible: "Хотя бы в одном магазине чеков больше, чем посетителей, или штук меньше, чем чеков. Проверьте счётчик и выгрузку.",
    more: (n, all) => `Показано ${n} из ${all}. В копии будут все.`,
    copy: "Скопировать результат для Excel",
    copied: "Скопировано",
    skipped: (n) => `Пропущено строк: ${n}. Нет названия или в ячейке не число.`,
    empty: "Вставьте хотя бы один магазин с посетителями, чеками, штуками и выручкой в обоих периодах.",
  },
};
