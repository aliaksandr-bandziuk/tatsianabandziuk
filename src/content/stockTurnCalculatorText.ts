/** Interface texts of the stock turn calculator that are not labels of the content block. */
export type StockTurnCalculatorText = {
  modes: string;
  known: string;
  balances: string;
  /** Third way: the cost of goods sold is worked out from net sales and the gross margin. */
  sales: string;
  salesField: string;
  marginField: string;
  cogs: string;
  /** Heading above the balances, and the name of one balance: 0 = opening, 1–12 = month ends. */
  balancesTitle: string;
  opening: string;
  month: (n: number) => string;
  average: string;
  twoPoint: string;
  coverTitle: string;
  invalid: string;
  gap: string;
  /** The balances cover n months, but the days in the period say otherwise. */
  mismatch: (n: number) => string;
  /** Reading of the result against US clothing stores. */
  faster: (range: string) => string;
  within: (range: string) => string;
  slower: (range: string) => string;
};

export const STOCK_TURN_CALCULATOR_TEXT: Record<string, StockTurnCalculatorText> = {
  en: {
    modes: "How to enter the stock",
    known: "I know the average",
    balances: "Average from monthly stock",
    sales: "I only know sales and margin",
    salesField: "Sales in the period, excluding VAT",
    marginField: "Gross margin, % of sales",
    cogs: "Cost of goods sold",
    balancesTitle: "Stock at cost: opening balance and month ends",
    opening: "Opening",
    month: (n) => `Month ${n}`,
    average: "Average stock",
    twoPoint: "Days of stock from the first and last balance only",
    coverTitle: "How long the current stock will last",
    invalid: "Enter numbers of zero or more. Cost of goods sold, average stock and days must be above zero, the margin below 100%.",
    gap: "Fill in the balances without gaps. Leave only the last cells empty if the period is shorter than a year.",
    mismatch: (n) => `The balances cover ${n} months. Enter the days and the cost of goods sold for the same period.`,
    faster: (r) => `Faster than US clothing stores: ${r} days in most years. Check that popular sizes are not selling out.`,
    within: (r) => `In line with US clothing stores: ${r} days in most years.`,
    slower: (r) => `Slower than US clothing stores: ${r} days in most years. Check the age of the stock.`,
  },
  pl: {
    modes: "Sposób podania zapasu",
    known: "Znam przeciętny zapas",
    balances: "Policz ze stanów miesięcznych",
    sales: "Znam tylko sprzedaż i marżę",
    salesField: "Sprzedaż netto w okresie (zł)",
    marginField: "Marża, % ceny sprzedaży netto",
    cogs: "Koszt sprzedanych towarów",
    balancesTitle: "Zapas w cenach zakupu: stan początkowy i końce miesięcy",
    opening: "Początek",
    month: (n) => `Miesiąc ${n}`,
    average: "Przeciętny zapas",
    twoPoint: "Rotacja w dniach tylko z pierwszego i ostatniego stanu",
    coverTitle: "Na ile wystarczy obecny zapas",
    invalid: "Wpisz liczby nie mniejsze niż zero. Koszt sprzedanych towarów, przeciętny zapas i liczba dni muszą być większe od zera, a marża mniejsza niż 100%.",
    gap: "Wpisz stany bez przerw. Puste mogą zostać tylko ostatnie pola, jeśli okres jest krótszy niż rok.",
    mismatch: (n) => `Liczba miesięcy między stanami: ${n}. Liczba dni i koszt sprzedanych towarów muszą dotyczyć tego samego okresu.`,
    faster: (r) => `Szybciej niż w sklepach odzieżowych w USA: tam w większości lat ${r} dni. Sprawdź, czy nie brakuje popularnych rozmiarów.`,
    within: (r) => `Podobnie jak w sklepach odzieżowych w USA: tam w większości lat ${r} dni.`,
    slower: (r) => `Wolniej niż w sklepach odzieżowych w USA: tam w większości lat ${r} dni. Sprawdź wiek zapasu.`,
  },
  ru: {
    modes: "Как ввести запас",
    known: "Средний запас известен",
    balances: "Посчитать по остаткам",
    sales: "Знаю только продажи и маржу",
    salesField: "Продажи за период без НДС",
    marginField: "Маржинальность, % от продаж",
    cogs: "Себестоимость продаж",
    balancesTitle: "Остатки по себестоимости: на начало и на конец каждого месяца",
    opening: "Начало",
    month: (n) => `Месяц ${n}`,
    average: "Средний запас",
    twoPoint: "Оборачиваемость в днях только по первому и последнему остатку",
    coverTitle: "На сколько хватит текущего остатка",
    invalid: "Введите числа не меньше нуля. Себестоимость продаж, средний запас и число дней должны быть больше нуля, маржинальность — меньше 100%.",
    gap: "Заполните остатки без пропусков. Пустыми могут быть только последние ячейки, если период короче года.",
    mismatch: (n) => `Месяцев между первым и последним остатком: ${n}. Число дней и себестоимость продаж должны быть за тот же период.`,
    faster: (r) => `Быстрее, чем в магазинах одежды США: там в большинстве лет ${r} дня. Проверьте, хватает ли ходовых размеров.`,
    within: (r) => `Как в магазинах одежды США: там в большинстве лет ${r} дня.`,
    slower: (r) => `Медленнее, чем в магазинах одежды США: там в большинстве лет ${r} дня. Проверьте возраст остатков.`,
  },
};
