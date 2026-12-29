/** Interface texts of the open-to-buy planner. Numbers arrive formatted. */
export type OpenToBuyText = {
  modes: string;
  cover: string;
  typed: string;
  fields: Record<"opening" | "weeks" | "after" | "trend" | "margin" | "vat", string>;
  /** Month, planned sales, markdowns, on order, closing stock, open-to-buy, open-to-buy at cost. */
  cols: [string, string, string, string, string, string, string];
  cell: (month: number, column: string) => string;
  total: string;
  budget: (retail: string, cost: string) => string;
  /** First overbought month, its size, and the month in which the plan is back to a positive budget (0 = not before the end). */
  over: (month: number, n: string, back: number) => string;
  error: string;
  add: string;
  remove: string;
  copy: string;
  copied: string;
};

export const OPEN_TO_BUY_TEXT: Record<string, OpenToBuyText> = {
  en: {
    modes: "How to set the closing stock",
    cover: "Closing stock from weeks of cover",
    typed: "I enter the closing stock",
    fields: {
      opening: "Opening stock, month 1",
      weeks: "Cover at month end, weeks",
      after: "Monthly sales after the last month",
      trend: "Sales against plan, %",
      margin: "Planned intake margin, %",
      vat: "VAT included in these prices, %",
    },
    cols: ["Month", "Planned sales", "Markdowns", "On order", "Closing stock", "Open-to-buy", "At cost"],
    cell: (m, c) => `Month ${m}, ${c.toLowerCase()}`,
    total: "Total",
    budget: (r, c) => `You can still order ${r} at retail value, which is ${c} at cost.`,
    over: (m, n, back) =>
      `Month ${m} is overbought by ${n}. ${back ? `If nothing changes, the excess runs on until month ${back}.` : "If nothing changes, the excess stays to the end of the plan."}`,
    error: "Enter numbers of zero or more. Cover goes up to 52 weeks, and the margin must be below 100%.",
    add: "Add a month",
    remove: "Remove the last month",
    copy: "Copy the table for Excel",
    copied: "Copied",
  },
  pl: {
    modes: "Jak ustalić zapas końcowy",
    cover: "Zapas końcowy z tygodni pokrycia",
    typed: "Wpisuję zapas końcowy",
    fields: {
      opening: "Zapas początkowy, miesiąc 1",
      weeks: "Pokrycie na koniec miesiąca, tygodnie",
      after: "Miesięczna sprzedaż po końcu planu",
      trend: "Sprzedaż względem planu, %",
      margin: "Planowana marża początkowa, %",
      vat: "VAT zawarty w tych cenach, %",
    },
    cols: ["Miesiąc", "Plan sprzedaży", "Obniżki", "Zamówione", "Zapas końcowy", "Open to buy", "W cenach zakupu"],
    cell: (m, c) => `Miesiąc ${m}, ${c.toLowerCase()}`,
    total: "Razem",
    budget: (r, c) => `Można jeszcze zamówić towar za ${r} w cenach detalicznych, czyli ${c} w cenach zakupu.`,
    over: (m, n, back) =>
      `W miesiącu ${m} zamówiono o ${n} za dużo. ${back ? `Jeśli nic się nie zmieni, nadwyżka utrzyma się do miesiąca ${back}.` : "Jeśli nic się nie zmieni, nadwyżka zostanie do końca planu."}`,
    error: "Wpisz liczby od zera wzwyż. Pokrycie może wynosić do 52 tygodni, a marża musi być niższa niż 100%.",
    add: "Dodaj miesiąc",
    remove: "Usuń ostatni miesiąc",
    copy: "Skopiuj tabelę do Excela",
    copied: "Skopiowano",
  },
  ru: {
    modes: "Как задать остаток на конец",
    cover: "Остаток по неделям покрытия",
    typed: "Ввожу остаток сам",
    fields: {
      opening: "Остаток на начало, месяц 1",
      weeks: "Покрытие на конец месяца, недель",
      after: "Продажи в месяц после конца плана",
      trend: "Продажи к плану, %",
      margin: "Плановая маржинальность, %",
      vat: "НДС в этих ценах, %",
    },
    cols: ["Месяц", "План продаж", "Уценки", "Заказано", "Остаток на конец", "Open to buy", "В закупочных ценах"],
    cell: (m, c) => `Месяц ${m}, ${c.toLowerCase()}`,
    total: "Итого",
    budget: (r, c) => `Ещё можно заказать товар на ${r} в розничных ценах, это ${c} в закупочных.`,
    over: (m, n, back) =>
      `В месяце ${m} заказано на ${n} больше, чем нужно. ${back ? `Если ничего не менять, излишек будет тянуться до месяца ${back}.` : "Если ничего не менять, излишек останется до конца плана."}`,
    error: "Введите числа от нуля. Покрытие — до 52 недель, маржинальность — меньше 100%.",
    add: "Добавить месяц",
    remove: "Убрать последний месяц",
    copy: "Скопировать таблицу для Excel",
    copied: "Скопировано",
  },
};
