/** Interface texts of the markdown planner. Numbers arrive formatted. */
export type MarkdownPlanText = {
  modes: string;
  season: string;
  reorder: string;
  fields: Record<"stock" | "weekly" | "weeks" | "price" | "vat" | "salvage" | "wait" | "cost", string>;
  /** Markdown, sales growth, new price, units sold, units left, income now, income after waiting, growth needed. */
  cols: [string, string, string, string, string, string, string, string];
  /** Markdown, new price, profit per unit, gross margin, growth needed. */
  reorderCols: [string, string, string, string, string];
  cell: (row: number, column: string) => string;
  best: (depth: string, income: string, more: string) => string;
  waitWorse: (weeks: string, income: string, less: string) => string;
  waitBetter: (weeks: string, income: string, more: string) => string;
  none: (income: string) => string;
  soldOut: (weeks: string) => string;
  reorderReading: (depth: string, growth: string) => string;
  reorderLoss: (depth: string) => string;
  error: string;
  add: string;
  remove: string;
  copy: string;
  copied: string;
};

export const MARKDOWN_PLAN_TEXT: Record<string, MarkdownPlanText> = {
  en: {
    modes: "Which stock is marked down",
    season: "Season stock, no reorders",
    reorder: "Stock you can reorder",
    fields: {
      stock: "Units in stock",
      weekly: "Units sold per week now",
      weeks: "Weeks left to sell",
      price: "Current price",
      vat: "VAT included in the price, %",
      salvage: "Value of a unit left at the end, excl. VAT",
      wait: "Compare with waiting, weeks",
      cost: "Cost per unit, excl. VAT",
    },
    cols: ["Markdown, %", "Sales growth, ×", "New price", "Units sold", "Units left", "Income now", "If you wait", "Growth needed, ×"],
    reorderCols: ["Markdown, %", "New price", "Profit per unit", "Gross margin", "Growth needed, ×"],
    cell: (r, c) => `Row ${r}, ${c.toLowerCase()}`,
    best: (d, a, m) => `The best plan here is ${d}% now. It brings ${a}, which is ${m} more than at the current price.`,
    waitWorse: (w, a, l) => `The best result after waiting (weeks: ${w}) is ${a}, or ${l} less.`,
    waitBetter: (w, a, m) => `Waiting first (weeks: ${w}) brings ${a}, or ${m} more, so with these figures it pays to wait.`,
    none: (a) => `With these figures no markdown pays off. The current price brings ${a}.`,
    soldOut: (w) => `At the current price the stock sells out in time (weeks needed: ${w}). A markdown would only lower the income.`,
    reorderReading: (d, g) => `With a ${d}% markdown you must sell ${g} times as many units to earn the same gross profit.`,
    reorderLoss: (d) => `With a ${d}% markdown the price no longer covers the cost, so no sales volume brings the same gross profit.`,
    error: "Enter numbers of zero or more. Markdowns go up to 100%, the plan covers up to 52 weeks, and waiting cannot be longer than the weeks left.",
    add: "Add a markdown",
    remove: "Remove the last one",
    copy: "Copy the table for Excel",
    copied: "Copied",
  },
  pl: {
    modes: "Jaki towar jest przeceniany",
    season: "Towar sezonowy, bez domówień",
    reorder: "Towar, który można domówić",
    fields: {
      stock: "Zapas, sztuki",
      weekly: "Sprzedaż tygodniowa teraz, sztuki",
      weeks: "Tygodnie do końca sprzedaży",
      price: "Obecna cena",
      vat: "VAT zawarty w cenie, %",
      salvage: "Wartość sztuki po sezonie, netto",
      wait: "Porównaj z czekaniem, tygodnie",
      cost: "Koszt zakupu sztuki, netto",
    },
    cols: ["Obniżka, %", "Wzrost, ×", "Nowa cena", "Sprzedane", "Zostanie", "Wpływy teraz", "Po czekaniu", "Potrzebny wzrost, ×"],
    reorderCols: ["Obniżka, %", "Nowa cena", "Zysk na sztuce", "Marża", "Potrzebny wzrost, ×"],
    cell: (r, c) => `Wiersz ${r}, ${c.toLowerCase()}`,
    best: (d, a, m) => `Najlepszy wariant to obniżka o ${d}% teraz. Daje ${a}, czyli o ${m} więcej niż przy obecnej cenie.`,
    waitWorse: (w, a, l) => `Najlepszy wynik po czekaniu (tygodnie: ${w}) to ${a}, czyli o ${l} mniej.`,
    waitBetter: (w, a, m) => `Obniżka po czekaniu (tygodnie: ${w}) daje ${a}, czyli o ${m} więcej, więc przy tych liczbach warto poczekać.`,
    none: (a) => `Przy tych liczbach żadna obniżka się nie opłaca. Obecna cena daje ${a}.`,
    soldOut: (w) => `Przy obecnej cenie zapas sprzeda się na czas (potrzebne tygodnie: ${w}). Obniżka tylko zmniejszy wpływy.`,
    reorderReading: (d, g) => `Żeby zarobić tyle samo przy obniżce o ${d}%, sprzedaż w sztukach musi wzrosnąć ×${g}.`,
    reorderLoss: (d) => `Przy obniżce o ${d}% cena nie pokrywa kosztu zakupu, więc żadna liczba sztuk nie da tego samego zysku.`,
    error: "Wpisz liczby od zera wzwyż. Obniżka może wynosić do 100%, plan do 52 tygodni, a czekanie nie może trwać dłużej niż pozostałe tygodnie.",
    add: "Dodaj obniżkę",
    remove: "Usuń ostatnią",
    copy: "Skopiuj tabelę do Excela",
    copied: "Skopiowano",
  },
  ru: {
    modes: "Какой товар продаётся со скидкой",
    season: "Сезонный остаток, без дозаказа",
    reorder: "Товар можно дозаказать",
    fields: {
      stock: "Остаток, штук",
      weekly: "Продажи в неделю сейчас, штук",
      weeks: "Недель до конца продаж",
      price: "Текущая цена",
      vat: "НДС в цене, %",
      salvage: "Цена штуки после сезона, без НДС",
      wait: "Сравнить с ожиданием, недель",
      cost: "Закупочная цена штуки, без НДС",
    },
    cols: ["Скидка, %", "Рост продаж, ×", "Новая цена", "Продано", "Останется", "Выручка сейчас", "Если ждать", "Нужен рост, ×"],
    reorderCols: ["Скидка, %", "Новая цена", "Прибыль со штуки", "Маржинальность", "Нужен рост, ×"],
    cell: (r, c) => `Строка ${r}, ${c.toLowerCase()}`,
    best: (d, a, m) => `Лучший вариант — скидка ${d}% сейчас. Она даёт ${a}, это на ${m} больше, чем по текущей цене.`,
    waitWorse: (w, a, l) => `Лучший результат после ожидания (недель: ${w}) — ${a}, на ${l} меньше.`,
    waitBetter: (w, a, m) => `Скидка после ожидания (недель: ${w}) даёт ${a}, на ${m} больше. С такими цифрами выгоднее подождать.`,
    none: (a) => `С такими цифрами скидка не окупается. Текущая цена даёт ${a}.`,
    soldOut: (w) => `По текущей цене остаток продастся вовремя (нужно недель: ${w}). Скидка только уменьшит выручку.`,
    reorderReading: (d, g) => `Чтобы заработать столько же при скидке ${d}%, нужен рост продаж в штуках ×${g}.`,
    reorderLoss: (d) => `При скидке ${d}% цена не покрывает закупочную, поэтому никакой объём не даст прежней прибыли.`,
    error: "Введите числа от нуля. Скидка — до 100%, план — до 52 недель, ожидание не может быть дольше оставшихся недель.",
    add: "Добавить скидку",
    remove: "Убрать последнюю",
    copy: "Скопировать таблицу для Excel",
    copied: "Скопировано",
  },
};
