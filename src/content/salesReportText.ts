/** Interface texts of the sales report example. Numbers arrive formatted. */
export type SalesReportText = {
  span: string;
  spans: [string, string, string];
  period: string;
  category: string;
  store: string;
  allCategories: string;
  allStores: string;
  otherStores: string;
  /** Net sales, units, average price, gross margin, share of discounts. */
  cards: [string, string, string, string, string];
  before: (value: string) => string;
  points: (value: string) => string;
  nothing: string;
  reading: (units: string, price: string) => string;
  drivers: (list: string) => string;
  negative: (list: string) => string;
  few: string;
  noYear: string;
  chart: string;
  now: string;
  last: string;
  point: (week: string, now: string, before: string) => string;
  hover: string;
  table: string;
  /** Category, sales, change, units, margin, share of discounts. */
  cols: [string, string, string, string, string, string];
  copy: string;
  copied: string;
  loading: string;
  failed: string;
};

export const SALES_REPORT_TEXT: Record<string, SalesReportText> = {
  en: {
    span: "Length of the period",
    spans: ["1 week", "4 weeks", "52 weeks"],
    period: "Period",
    category: "Category",
    store: "Store",
    allCategories: "All categories",
    allStores: "All stores",
    otherStores: "Other stores",
    cards: ["Net sales", "Units sold", "Average price", "Gross margin", "Discount share"],
    before: (v) => `year before: ${v}`,
    points: (v) => `${v} pts`,
    nothing: "No sales in this period.",
    reading: (u, p) => `What moved sales: units ${u}, average price ${p}.`,
    drivers: (l) => `Largest contribution to the change: ${l}.`,
    negative: (l) => `Check: negative margin in ${l}.`,
    few: "Fewer than 30 units: the percentages say little.",
    noYear: "No comparison with the year before: the data starts on 1 January 2024.",
    chart: "Net sales by week",
    now: "this year",
    last: "a year earlier",
    point: (w, n, b) => `${w}: ${n}, a year earlier ${b}`,
    hover: "Point at the chart to see a week.",
    table: "Categories in the chosen period",
    cols: ["Category", "Net sales", "Change", "Units", "Margin", "Discounts"],
    copy: "Copy the table for Excel",
    copied: "Copied",
    loading: "Loading the data…",
    failed: "The data did not load. Refresh the page.",
  },
  pl: {
    span: "Długość okresu",
    spans: ["1 tydzień", "4 tygodnie", "52 tygodnie"],
    period: "Okres",
    category: "Kategoria",
    store: "Sklep",
    allCategories: "Wszystkie kategorie",
    allStores: "Wszystkie sklepy",
    otherStores: "Pozostałe sklepy",
    cards: ["Sprzedaż netto", "Sprzedane sztuki", "Średnia cena", "Marża", "Udział rabatów"],
    before: (v) => `rok wcześniej: ${v}`,
    points: (v) => `${v} p.p.`,
    nothing: "Brak sprzedaży w tym okresie.",
    reading: (u, p) => `Co zmieniło sprzedaż: sztuki ${u}, średnia cena ${p}.`,
    drivers: (l) => `Największy udział w zmianie: ${l}.`,
    negative: (l) => `Do sprawdzenia: ujemna marża w ${l}.`,
    few: "Mniej niż 30 sztuk: procenty niewiele tu znaczą.",
    noYear: "Brak porównania rok do roku: dane zaczynają się 1 stycznia 2024.",
    chart: "Sprzedaż netto według tygodni",
    now: "ten rok",
    last: "rok wcześniej",
    point: (w, n, b) => `${w}: ${n}, rok wcześniej ${b}`,
    hover: "Wskaż punkt na wykresie, aby zobaczyć tydzień.",
    table: "Kategorie w wybranym okresie",
    cols: ["Kategoria", "Sprzedaż netto", "Zmiana", "Sztuki", "Marża", "Rabaty"],
    copy: "Skopiuj tabelę do Excela",
    copied: "Skopiowano",
    loading: "Wczytywanie danych…",
    failed: "Nie udało się wczytać danych. Odśwież stronę.",
  },
  ru: {
    span: "Длина периода",
    spans: ["1 неделя", "4 недели", "52 недели"],
    period: "Период",
    category: "Категория",
    store: "Магазин",
    allCategories: "Все категории",
    allStores: "Все магазины",
    otherStores: "Остальные магазины",
    cards: ["Выручка", "Продано штук", "Средняя цена", "Валовая маржа", "Доля скидок"],
    before: (v) => `год назад: ${v}`,
    points: (v) => `${v} п.п.`,
    nothing: "В этом периоде нет продаж.",
    reading: (u, p) => `Что изменило выручку: штуки ${u}, средняя цена ${p}.`,
    drivers: (l) => `Больше всего на изменение повлияли: ${l}.`,
    negative: (l) => `Проверить: отрицательная маржа в ${l}.`,
    few: "Меньше 30 штук: проценты здесь мало что значат.",
    noYear: "Сравнения с прошлым годом нет: данные начинаются с 1 января 2024 года.",
    chart: "Выручка по неделям",
    now: "этот год",
    last: "год назад",
    point: (w, n, b) => `${w}: ${n}, год назад ${b}`,
    hover: "Наведите на график, чтобы увидеть неделю.",
    table: "Категории за выбранный период",
    cols: ["Категория", "Выручка", "Изменение", "Штуки", "Маржа", "Скидки"],
    copy: "Скопировать таблицу для Excel",
    copied: "Скопировано",
    loading: "Данные загружаются…",
    failed: "Данные не загрузились. Обновите страницу.",
  },
};
