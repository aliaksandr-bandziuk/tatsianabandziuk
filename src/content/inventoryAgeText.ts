/** Interface texts of the inventory aging tool. Numbers arrive formatted. */
export type InventoryAgeText = {
  stock: string;
  stockFormat: string;
  receipts: string;
  receiptsFormat: string;
  /** Example products, in the order of AGE_SAMPLE in calculators.ts, and the season of goods sold all year. */
  names: string[];
  allYear: string;
  date: string;
  limit: (n: number) => string;
  /** Marks seasons that are over; their goods count as a problem at any age. */
  past: string;
  pastMark: string;
  /** Stock at cost, older than the second limit, the same together with past seasons, average age. */
  cards: { value: string; older: (days: string) => string; problem: string; age: string; products: (n: string) => string; ofStock: (value: string) => string; days: (n: string) => string; fifo: string };
  bySeason: string;
  season: string;
  band: (from: string, to: string) => string;
  over: (days: string) => string;
  unknown: string;
  total: string;
  byMethod: (days: string) => string;
  methods: { cols: [string, string, string]; last: string; fifo: string; first: string };
  byProduct: string;
  /** Product, stock at cost, older than the second limit, average age, last receipt, weeks of cover, signal. */
  table: (days: string) => string[];
  signals: Record<"undated" | "fresh" | "stuck" | "old" | "much" | "selling", string>;
  more: (shown: number, all: number) => string;
  copy: string;
  copied: string;
  skipped: (n: number) => string;
  later: (n: number) => string;
  unmatched: (n: number) => string;
  empty: string;
};

export const INVENTORY_AGE_TEXT: Record<string, InventoryAgeText> = {
  en: {
    stock: "Stock today: copy the columns in Excel and paste them here",
    stockFormat: "Columns: product, season, units in stock, unit cost, units sold in the last 4 weeks. The season and the last column can be left out.",
    receipts: "Receipts from suppliers: one row for each delivery",
    receiptsFormat: "Columns: product, date, units received. Go back far enough to cover everything still in stock. Dates like 05/11/2026 are read as day and month, unless another date in the column shows the opposite.",
    names: ["Crew T-shirt", "Slim jeans", "Wool coat", "Knit jumper", "Down jacket", "Linen dress", "Swimsuit", "Leather sandals"],
    allYear: "All year",
    date: "Report date",
    limit: (n) => `Age limit ${n}, days`,
    past: "Tick the seasons that are over",
    pastMark: "past season",
    cards: { value: "Stock at cost", older: (d) => `Older than ${d} days`, problem: "Old or past season", age: "Average age", products: (n) => `products: ${n}`, ofStock: (v) => `${v} at cost`, days: (n) => `${n} days`, fifo: "FIFO" },
    bySeason: "Stock at cost by season and age",
    season: "Season",
    band: (a, b) => `${a}–${b} days`,
    over: (d) => `Over ${d} days`,
    unknown: "No receipt found",
    total: "Total",
    byMethod: (d) => `Stock older than ${d} days: three ways to count`,
    methods: { cols: ["Age is counted from", "Older stock", "% of stock"], last: "The last receipt", fifo: "The receipts still in stock (FIFO)", first: "The first receipt" },
    byProduct: "Age of stock by product",
    table: (d) => ["Product", "Stock at cost", `Older than ${d} days`, "Average age, days", "Last receipt", "Weeks of cover", "What it means"],
    signals: { undated: "no receipt found", fresh: "nothing old", old: "old", stuck: "no sales in 4 weeks", much: "old, over 26 weeks of cover", selling: "old, but selling" },
    more: (n, all) => `Showing ${n} of ${all}. The copy contains all of them.`,
    copy: "Copy the result for Excel",
    copied: "Copied",
    skipped: (n) => `Rows left out: ${n}. A name or a date is missing, or a cell is not a number.`,
    later: (n) => `Receipts after the report date, left out: ${n}.`,
    unmatched: (n) => `Receipts of products that are not in stock, left out: ${n}.`,
    empty: "Paste at least one product with units in stock.",
  },
  pl: {
    stock: "Zapas na dziś: skopiuj kolumny w Excelu i wklej tutaj",
    stockFormat: "Kolumny: produkt, sezon, sztuki na stanie, cena zakupu sztuki, sztuki sprzedane w ostatnich 4 tygodniach. Sezon i ostatnią kolumnę można pominąć.",
    receipts: "Dostawy od dostawców: jeden wiersz na każdą dostawę",
    receiptsFormat: "Kolumny: produkt, data, przyjęte sztuki. Lista musi sięgać tak daleko, by objąć wszystko, co jeszcze leży na stanie. Datę 05/11/2026 kalkulator czyta jako dzień i miesiąc, chyba że inna data w kolumnie wskazuje odwrotnie.",
    names: ["T-shirt basic", "Jeansy slim", "Płaszcz wełniany", "Sweter z dzianiny", "Kurtka puchowa", "Sukienka lniana", "Kostium kąpielowy", "Sandały skórzane"],
    allYear: "Całoroczne",
    date: "Data raportu",
    limit: (n) => `Granica wieku ${n}, dni`,
    past: "Zaznacz sezony, które się skończyły",
    pastMark: "miniony sezon",
    cards: { value: "Zapas w cenach zakupu", older: (d) => `Starszy niż ${d} dni`, problem: "Stary lub z minionych sezonów", age: "Średni wiek", products: (n) => `produkty: ${n}`, ofStock: (v) => `${v} w cenach zakupu`, days: (n) => `${n} dni`, fifo: "FIFO" },
    bySeason: "Zapas w cenach zakupu: sezon i wiek",
    season: "Sezon",
    band: (a, b) => `${a}–${b} dni`,
    over: (d) => `Ponad ${d} dni`,
    unknown: "Brak dostawy",
    total: "Razem",
    byMethod: (d) => `Zapas starszy niż ${d} dni: trzy sposoby liczenia`,
    methods: { cols: ["Wiek liczony od", "Starszy zapas", "% zapasu"], last: "Ostatniej dostawy", fifo: "Dostaw, które jeszcze leżą (FIFO)", first: "Pierwszej dostawy" },
    byProduct: "Wiek zapasu według produktu",
    table: (d) => ["Produkt", "Zapas w cenach zakupu", `Starszy niż ${d} dni`, "Średni wiek, dni", "Ostatnia dostawa", "Zapas w tygodniach sprzedaży", "Co to znaczy"],
    signals: { undated: "brak dostawy", fresh: "nic starego", old: "stary", stuck: "brak sprzedaży od 4 tygodni", much: "stary, zapas na ponad 26 tygodni", selling: "stary, ale się sprzedaje" },
    more: (n, all) => `Pokazano ${n} z ${all}. Kopia zawiera wszystkie.`,
    copy: "Skopiuj wynik do Excela",
    copied: "Skopiowano",
    skipped: (n) => `Pominięte wiersze: ${n}. Brakuje nazwy lub daty albo komórka nie jest liczbą.`,
    later: (n) => `Pominięte dostawy po dacie raportu: ${n}.`,
    unmatched: (n) => `Pominięte dostawy produktów, których nie ma na stanie: ${n}.`,
    empty: "Wklej co najmniej jeden produkt, który jest na stanie.",
  },
  ru: {
    stock: "Остатки на сегодня: скопируйте столбцы в Excel и вставьте сюда",
    stockFormat: "Столбцы: товар, сезон, штуки на остатке, себестоимость штуки, продано за последние 4 недели. Сезон и последний столбец можно не указывать.",
    receipts: "Поставки: одна строка на каждый приход",
    receiptsFormat: "Столбцы: товар, дата, принято штук. Список должен начинаться достаточно рано, чтобы охватить всё, что ещё лежит на складе. Дату 05/11/2026 калькулятор читает как день и месяц, если другая дата в столбце не показывает обратный порядок.",
    names: ["Футболка базовая", "Джинсы slim", "Пальто шерстяное", "Свитер вязаный", "Пуховик", "Платье льняное", "Купальник", "Сандалии кожаные"],
    allYear: "Круглый год",
    date: "Дата отчёта",
    limit: (n) => `Граница возраста ${n}, дней`,
    past: "Отметьте сезоны, которые закончились",
    pastMark: "прошлый сезон",
    cards: { value: "Остаток по себестоимости", older: (d) => `Старше ${d} дней`, problem: "Старый или прошлых сезонов", age: "Средний возраст", products: (n) => `товаров: ${n}`, ofStock: (v) => `${v} по себестоимости`, days: (n) => `${n} дн.`, fifo: "ФИФО" },
    bySeason: "Остаток по себестоимости: сезон и возраст",
    season: "Сезон",
    band: (a, b) => `${a}–${b} дней`,
    over: (d) => `Больше ${d} дней`,
    unknown: "Нет поставки",
    total: "Всего",
    byMethod: (d) => `Остаток старше ${d} дней: три способа расчёта`,
    methods: { cols: ["От чего считается возраст", "Старый остаток", "% остатка"], last: "От последней поставки", fifo: "От поставок, которые ещё лежат (ФИФО)", first: "От первой поставки" },
    byProduct: "Возраст остатка по товарам",
    table: (d) => ["Товар", "Остаток по себестоимости", `Старше ${d} дней`, "Средний возраст, дней", "Последняя поставка", "Запас в неделях продаж", "Что это значит"],
    signals: { undated: "нет поставки", fresh: "старого нет", old: "старый", stuck: "4 недели без продаж", much: "старый, запас больше 26 недель", selling: "старый, но продаётся" },
    more: (n, all) => `Показано ${n} из ${all}. В копии будут все.`,
    copy: "Скопировать результат для Excel",
    copied: "Скопировано",
    skipped: (n) => `Пропущено строк: ${n}. Нет названия или даты либо в ячейке не число.`,
    later: (n) => `Пропущено поставок после даты отчёта: ${n}.`,
    unmatched: (n) => `Пропущено поставок товаров, которых нет на остатке: ${n}.`,
    empty: "Вставьте хотя бы один товар, который есть на остатке.",
  },
};
