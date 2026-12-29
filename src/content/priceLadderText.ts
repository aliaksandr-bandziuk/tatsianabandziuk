/** Interface texts of the price ladder tool. Numbers arrive formatted. */
export type PriceLadderText = {
  modes: string;
  ladder: string;
  market: string;
  fields: Record<"entry" | "top" | "gap" | "own", string>;
  /** Price, styles, units sold, tier, share of styles, share of units, index, step from the price below. */
  cols: [string, string, string, string, string, string, string, string];
  /** Brand, typical price, index against the market, segment. */
  marketCols: [string, string, string, string];
  tiers: [string, string, string];
  segments: [string, string, string, string];
  cell: (row: number, column: string) => string;
  typical: (price: string) => string;
  gaps: (list: string) => string;
  under: (list: string) => string;
  over: (list: string) => string;
  fine: string;
  position: (median: string, index: string, segment: string) => string;
  below: (name: string, price: string) => string;
  above: (name: string, price: string) => string;
  error: string;
  add: string;
  remove: string;
  copy: string;
  copied: string;
};

export const PRICE_LADDER_TEXT: Record<string, PriceLadderText> = {
  en: {
    modes: "What to check",
    ladder: "My price ladder",
    market: "My brand against the market",
    fields: {
      entry: "Entry tier up to, % of the typical price",
      top: "Top tier from, % of the typical price",
      gap: "Show a gap when the step is above, %",
      own: "Your typical price for this product",
    },
    cols: ["Price", "Styles", "Units sold", "Tier", "Styles, %", "Units, %", "Index", "Step, %"],
    marketCols: ["Brand", "Typical price", "Index", "Segment"],
    tiers: ["Entry", "Core", "Top"],
    segments: ["Low", "Lower middle", "Upper middle", "Premium"],
    cell: (r, c) => `Row ${r}, ${c.toLowerCase()}`,
    typical: (p) => `Typical price: ${p}.`,
    gaps: (l) => `Gaps to check: ${l}.`,
    under: (l) => `Customers buy more than the range offers at ${l}.`,
    over: (l) => `Too many styles for the sales at ${l}.`,
    fine: "No large gaps, and styles match sales.",
    position: (m, i, s) => `The market median is ${m}. Your index is ${i}, segment: ${s.toLowerCase()}.`,
    below: (n, p) => `Closest brand below: ${n}, ${p}.`,
    above: (n, p) => `Closest brand above: ${n}, ${p}.`,
    error: "Enter prices above zero and other numbers of zero or more. At least one row needs styles.",
    add: "Add a row",
    remove: "Remove the last row",
    copy: "Copy the table for Excel",
    copied: "Copied",
  },
  pl: {
    modes: "Co sprawdzić",
    ladder: "Moje progi cenowe",
    market: "Moja marka na tle rynku",
    fields: {
      entry: "Próg wejścia do, % typowej ceny",
      top: "Najwyższa półka od, % typowej ceny",
      gap: "Pokaż lukę, gdy odstęp przekracza, %",
      own: "Twoja typowa cena tego produktu",
    },
    cols: ["Cena", "Modele", "Sprzedane", "Próg", "Modele, %", "Sztuki, %", "Indeks", "Odstęp, %"],
    marketCols: ["Marka", "Typowa cena", "Indeks", "Segment"],
    tiers: ["Wejście", "Środek", "Najwyższa półka"],
    segments: ["Niski", "Średni niższy", "Średni wyższy", "Premium"],
    cell: (r, c) => `Wiersz ${r}, ${c.toLowerCase()}`,
    typical: (p) => `Typowa cena: ${p}.`,
    gaps: (l) => `Luki do sprawdzenia: ${l}.`,
    under: (l) => `Klienci kupują więcej, niż oferuje kolekcja, przy cenie: ${l}.`,
    over: (l) => `Za dużo modeli w stosunku do sprzedaży przy cenie: ${l}.`,
    fine: "Nie ma dużych luk, a liczba modeli odpowiada sprzedaży.",
    position: (m, i, s) => `Mediana rynku to ${m}. Twój indeks: ${i}, segment: ${s.toLowerCase()}.`,
    below: (n, p) => `Najbliższa tańsza marka: ${n}, ${p}.`,
    above: (n, p) => `Najbliższa droższa marka: ${n}, ${p}.`,
    error: "Wpisz ceny większe od zera, a pozostałe liczby od zera wzwyż. Co najmniej jeden wiersz musi mieć modele.",
    add: "Dodaj wiersz",
    remove: "Usuń ostatni wiersz",
    copy: "Skopiuj tabelę do Excela",
    copied: "Skopiowano",
  },
  ru: {
    modes: "Что проверить",
    ladder: "Моя ценовая линейка",
    market: "Мой бренд на рынке",
    fields: {
      entry: "Входной сегмент до, % типичной цены",
      top: "Верхний сегмент от, % типичной цены",
      gap: "Показать пробел, если шаг больше, %",
      own: "Ваша типичная цена на этот товар",
    },
    cols: ["Цена", "Моделей", "Продано", "Сегмент", "Модели, %", "Штуки, %", "Индекс", "Шаг, %"],
    marketCols: ["Бренд", "Типичная цена", "Индекс", "Сегмент"],
    tiers: ["Входной", "Средний", "Верхний"],
    segments: ["Низкий", "Средний нижний", "Средний верхний", "Премиум"],
    cell: (r, c) => `Строка ${r}, ${c.toLowerCase()}`,
    typical: (p) => `Типичная цена: ${p}.`,
    gaps: (l) => `Пробелы, которые стоит проверить: ${l}.`,
    under: (l) => `Покупают больше, чем предлагает ассортимент, по цене: ${l}.`,
    over: (l) => `Моделей слишком много для таких продаж по цене: ${l}.`,
    fine: "Больших пробелов нет, число моделей соответствует продажам.",
    position: (m, i, s) => `Медиана рынка — ${m}. Ваш индекс ${i}, сегмент: ${s.toLowerCase()}.`,
    below: (n, p) => `Ближайший бренд дешевле: ${n}, ${p}.`,
    above: (n, p) => `Ближайший бренд дороже: ${n}, ${p}.`,
    error: "Введите цены больше нуля, остальные числа от нуля. Хотя бы в одной строке должны быть модели.",
    add: "Добавить строку",
    remove: "Убрать последнюю строку",
    copy: "Скопировать таблицу для Excel",
    copied: "Скопировано",
  },
};
