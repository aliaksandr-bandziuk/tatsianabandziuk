/** Interface texts of the stock plan example. Numbers arrive formatted. */
export type StockPlanText = {
  measure: string;
  measures: [string, string];
  weeksLeft: string;
  cover: string;
  lead: string;
  change: string;
  /** Stock at cost, above the need, transfers, reorders. */
  cards: [string, string, string, string];
  scope: string;
  share: (percent: string) => string;
  sales: (value: string) => string;
  spend: (value: string) => string;
  pieces: (n: string) => string;
  style: string;
  /** Same order as `places` in STOCK_PLAN_SAMPLE in calculators.ts. */
  places: [string, string, string];
  total: string;
  decision: string;
  /** Same order as STOCK_PLAN_SAMPLE. */
  styles: string[];
  allYear: string;
  move: (n: string) => string;
  markdown: (n: string) => string;
  stop: (n: string) => string;
  reorder: (n: string) => string;
  partly: (n: string, missing: string) => string;
  late: (n: string) => string;
  leave: string;
  /** What the two cell colours mean. */
  out: string;
  extra: string;
};

export const STOCK_PLAN_TEXT: Record<string, StockPlanText> = {
  en: {
    measure: "What the table shows",
    measures: ["Weeks of stock", "Pieces above or below the need"],
    weeksLeft: "Weeks to the end of the season",
    cover: "Normal stock of all-year styles with delivery time, weeks",
    lead: "Delivery time of a reorder, weeks",
    change: "Change in weekly sales, %",
    cards: ["Stock at cost", "Above the need, at cost", "Move between stores", "Reorder"],
    scope: "6 styles, 3 places",
    share: (p) => `${p}% of the stock, after the moves`,
    sales: (v) => `${v} of sales at current prices`,
    spend: (v) => `${v} at cost`,
    pieces: (n) => `${n} pcs`,
    style: "Style",
    places: ["Online", "City centre", "Mall"],
    total: "Total",
    decision: "What to do",
    styles: ["Knit jumper", "Wool coat", "Check shirt", "Party dress", "Slim jeans", "Basic T-shirt"],
    allYear: "all year",
    move: (n) => `move ${n} pcs`,
    markdown: (n) => `${n} pcs left for markdown`,
    stop: (n) => `stop reorders: ${n} pcs too many`,
    reorder: (n) => `reorder ${n} pcs`,
    partly: (n, m) => `reorder at most ${n} pcs of the ${m} missing: the rest would come too late`,
    late: (n) => `${n} pcs missing, too late to reorder`,
    leave: "leave as is",
    out: "Runs out too early",
    extra: "More than needed",
  },
  pl: {
    measure: "Co pokazuje tabela",
    measures: ["Zapas w tygodniach", "Sztuki ponad potrzebę lub poniżej"],
    weeksLeft: "Tygodnie do końca sezonu",
    cover: "Normalny zapas modeli całorocznych razem z czasem dostawy, tygodnie",
    lead: "Czas dostawy domówienia, tygodnie",
    change: "Zmiana sprzedaży tygodniowej, %",
    cards: ["Zapas w cenach zakupu", "Ponad potrzebę, w cenach zakupu", "Przesunięcia między sklepami", "Domówienia"],
    scope: "6 modeli, 3 miejsca",
    share: (p) => `${p}% zapasu, po przesunięciach`,
    sales: (v) => `${v} sprzedaży w obecnych cenach`,
    spend: (v) => `${v} w cenach zakupu`,
    pieces: (n) => `${n} szt.`,
    style: "Model",
    places: ["Online", "Centrum", "Galeria"],
    total: "Razem",
    decision: "Co zrobić",
    styles: ["Sweter z dzianiny", "Płaszcz wełniany", "Koszula w kratę", "Sukienka wieczorowa", "Jeansy slim", "T-shirt basic"],
    allYear: "całoroczny",
    move: (n) => `przesunąć ${n} szt.`,
    markdown: (n) => `${n} szt. zostaje do przeceny`,
    stop: (n) => `wstrzymać domówienia: ${n} szt. za dużo`,
    reorder: (n) => `domówić ${n} szt.`,
    partly: (n, m) => `domówić najwyżej ${n} szt. z ${m} brakujących: reszta przyjdzie za późno`,
    late: (n) => `brakuje ${n} szt., za późno na domówienie`,
    leave: "bez zmian",
    out: "Skończy się za wcześnie",
    extra: "Więcej niż potrzeba",
  },
  ru: {
    measure: "Что показывает таблица",
    measures: ["Запас в неделях", "Штуки сверх нужного или ниже"],
    weeksLeft: "Недель до конца сезона",
    cover: "Обычный запас товара круглого года вместе со сроком доставки, недель",
    lead: "Срок доставки дозаказа, недель",
    change: "Изменение продаж в неделю, %",
    cards: ["Остаток по себестоимости", "Сверх нужного, по себестоимости", "Переместить между магазинами", "Дозаказать"],
    scope: "6 моделей, 3 точки",
    share: (p) => `${p}% остатка, после перемещений`,
    sales: (v) => `${v} выручки по нынешним ценам`,
    spend: (v) => `${v} по себестоимости`,
    pieces: (n) => `${n} шт.`,
    style: "Модель",
    places: ["Онлайн", "Центр", "ТЦ"],
    total: "Всего",
    decision: "Что делать",
    styles: ["Свитер вязаный", "Пальто шерстяное", "Рубашка в клетку", "Платье вечернее", "Джинсы slim", "Футболка базовая"],
    allYear: "круглый год",
    move: (n) => `переместить ${n} шт.`,
    markdown: (n) => `${n} шт. остаётся на уценку`,
    stop: (n) => `остановить дозаказ: ${n} шт. лишние`,
    reorder: (n) => `дозаказать ${n} шт.`,
    partly: (n, m) => `дозаказать не больше ${n} шт. из ${m} недостающих: остальные приедут поздно`,
    late: (n) => `не хватает ${n} шт., дозаказывать поздно`,
    leave: "оставить как есть",
    out: "Закончится слишком рано",
    extra: "Больше, чем нужно",
  },
};
