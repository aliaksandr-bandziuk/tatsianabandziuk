/** Interface texts of the style and size report example. Numbers arrive formatted. */
export type SizeReportText = {
  measure: string;
  measures: [string, string, string];
  plan: string;
  weeks: string;
  /** Season sell-through, stock, core size out, markdown candidates. */
  cards: [string, string, string, string];
  toPlan: (points: string) => string;
  pace: (weeks: string) => string;
  of: (n: number, all: number) => string;
  share: (percent: string) => string;
  style: string;
  total: string;
  decision: string;
  all: string;
  /** Same order as SIZE_SAMPLE in calculators.ts. */
  styles: string[];
  size: (sizes: string) => string;
  markdown: string;
  leave: string;
  /** What the two cell colours mean. */
  out: string;
  slow: string;
};

export const SIZE_REPORT_TEXT: Record<string, SizeReportText> = {
  en: {
    measure: "Measure in the table",
    measures: ["Sell-through, %", "Stock, units", "Weeks of cover"],
    plan: "Planned sell-through by now, %",
    weeks: "Weeks left before markdowns",
    cards: ["Season sell-through", "Season stock, units", "Styles with a core size sold out", "Markdown candidates"],
    toPlan: (p) => `${p} pts to plan`,
    pace: (w) => `${w} weeks at the current pace`,
    of: (n, all) => `${n} of ${all}`,
    share: (p) => `${p}% of the stock`,
    style: "Style",
    total: "Total",
    decision: "Decision",
    all: "Whole season",
    styles: ["Ribbed jumper, black", "Linen shirt, white", "Midi dress, print", "Wide trousers, navy", "Denim jacket, blue", "Satin skirt, green"],
    size: (s) => `Size ${s} sold out: check transfers and a reorder`,
    markdown: "Markdown candidate",
    leave: "Leave as is",
    out: "size sold out",
    slow: "below plan, stock for longer than the weeks left",
  },
  pl: {
    measure: "Miara w tabeli",
    measures: ["Sell-through, %", "Zapas, szt.", "Tygodnie zapasu"],
    plan: "Planowany sell-through na dziś, %",
    weeks: "Tygodnie do przecen",
    cards: ["Sell-through sezonu", "Zapas sezonu, szt.", "Modele bez głównego rozmiaru", "Kandydaci do przeceny"],
    toPlan: (p) => `${p} p.p. względem planu`,
    pace: (w) => `${w} tyg. przy obecnym tempie`,
    of: (n, all) => `${n} z ${all}`,
    share: (p) => `${p}% zapasu`,
    style: "Model",
    total: "Razem",
    decision: "Decyzja",
    all: "Cały sezon",
    styles: ["Sweter prążkowany, czarny", "Koszula lniana, biała", "Sukienka midi, wzór", "Szerokie spodnie, granat", "Kurtka dżinsowa, niebieska", "Spódnica satynowa, zielona"],
    size: (s) => `Brak rozmiaru ${s}: sprawdzić przesunięcia i domówienie`,
    markdown: "Kandydat do przeceny",
    leave: "Bez zmian",
    out: "rozmiar wyprzedany",
    slow: "poniżej planu, zapas na dłużej, niż zostało tygodni",
  },
  ru: {
    measure: "Показатель в таблице",
    measures: ["Sell-through, %", "Остаток, шт.", "Недели запаса"],
    plan: "План sell-through на сегодня, %",
    weeks: "Недель до уценки",
    cards: ["Sell-through сезона", "Остаток сезона, шт.", "Модели без основного размера", "Кандидаты на уценку"],
    toPlan: (p) => `${p} п. п. к плану`,
    pace: (w) => `${w} нед. при текущем темпе`,
    of: (n, all) => `${n} из ${all}`,
    share: (p) => `${p}% остатка`,
    style: "Модель",
    total: "Всего",
    decision: "Решение",
    all: "Весь сезон",
    styles: ["Свитер в рубчик, чёрный", "Рубашка льняная, белая", "Платье миди, принт", "Брюки широкие, синие", "Куртка джинсовая, голубая", "Юбка атласная, зелёная"],
    size: (s) => `Нет размера ${s}: проверить перемещения и дозаказ`,
    markdown: "Кандидат на уценку",
    leave: "Оставить как есть",
    out: "размер распродан",
    slow: "ниже плана, запаса больше, чем осталось недель",
  },
};
