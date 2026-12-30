/** Interface texts of the price-volume-mix tool. Numbers arrive formatted. */
export type PvmText = {
  data: string;
  format: string;
  /** Product and group of each example row, in the order of PVM_SAMPLE in calculators.ts. */
  names: [string, string][];
  level: string;
  levels: [string, string];
  /** Net sales, units, average price, prices of the same products. */
  cards: [string, string, string, string];
  /** The same price change at the quantities of the earlier period. */
  oldUnits: (value: string) => string;
  bridge: string;
  cols: [string, string, string, string];
  steps: Record<"before" | "volume" | "mix" | "price" | "ticket" | "discount" | "added" | "dropped" | "after", string>;
  result: string;
  /** Product, change in sales, from units and mix, from price. */
  table: [string, string, string, string];
  added: string;
  dropped: string;
  more: (shown: number, all: number) => string;
  copy: string;
  copied: string;
  skipped: (n: number) => string;
  empty: string;
};

export const PVM_TEXT: Record<string, PvmText> = {
  en: {
    data: "Your data: copy the columns in Excel and paste them here",
    format: "Columns: product, group, units before, sales before, units now, sales now. The group can be left out. Two more columns, discounts before and now, split the price effect into ticket prices and discounts. Leave the cells empty where a product was not sold. Rows with the same product are added up.",
    names: [["Crew T-shirt", "Tops"], ["Slim jeans", "Bottoms"], ["Knit jumper", "Knitwear"], ["Wool coat", "Outerwear"], ["Print dress", "Dresses"], ["Linen blouse", "Tops"]],
    level: "Level of the calculation",
    levels: ["By product", "By group"],
    cards: ["Net sales", "Units sold", "Average price", "Prices of the same products"],
    oldUnits: (v) => `at the units sold before: ${v}`,
    bridge: "What changed the sales",
    cols: ["Step", "Amount", "% of sales before", "Bridge"],
    steps: { before: "Sales before", volume: "Volume", mix: "Mix", price: "Price", ticket: "of which ticket prices", discount: "of which discounts", added: "New products", dropped: "Dropped products", after: "Sales now" },
    result: "Change by product",
    table: ["Product", "Change in sales", "From units", "From price"],
    added: "new",
    dropped: "dropped",
    more: (n, all) => `Showing ${n} of ${all}. The copy contains all of them.`,
    copy: "Copy the result for Excel",
    copied: "Copied",
    skipped: (n) => `Rows left out: ${n}. A name is missing or a cell is not a number.`,
    empty: "Paste at least one product sold in both periods.",
  },
  pl: {
    data: "Dane: skopiuj kolumny w Excelu i wklej tutaj",
    format: "Kolumny: produkt, grupa, sztuki wcześniej, sprzedaż wcześniej, sztuki teraz, sprzedaż teraz. Grupę można pominąć. Dwie dodatkowe kolumny, rabaty wcześniej i teraz, dzielą wpływ ceny na ceny regularne i rabaty. Gdy produktu nie było w sprzedaży, zostaw puste komórki. Wiersze z tym samym produktem są sumowane.",
    names: [["T-shirt basic", "Koszulki i bluzki"], ["Jeansy slim", "Spodnie"], ["Sweter z dzianiny", "Swetry"], ["Płaszcz wełniany", "Okrycia"], ["Sukienka we wzór", "Sukienki"], ["Bluzka lniana", "Koszulki i bluzki"]],
    level: "Poziom obliczeń",
    levels: ["Według produktu", "Według grupy"],
    cards: ["Sprzedaż netto", "Sprzedane sztuki", "Średnia cena", "Ceny tych samych produktów"],
    oldUnits: (v) => `na wcześniejszych sztukach: ${v}`,
    bridge: "Co zmieniło sprzedaż",
    cols: ["Krok", "Kwota", "% wcześniejszej sprzedaży", "Wykres"],
    steps: { before: "Sprzedaż wcześniej", volume: "Ilość", mix: "Struktura (mix)", price: "Cena", ticket: "w tym ceny regularne", discount: "w tym rabaty", added: "Nowe produkty", dropped: "Produkty wycofane", after: "Sprzedaż teraz" },
    result: "Zmiana według produktu",
    table: ["Produkt", "Zmiana sprzedaży", "Przez sztuki", "Przez cenę"],
    added: "nowy",
    dropped: "wycofany",
    more: (n, all) => `Pokazano ${n} z ${all}. Kopia zawiera wszystkie.`,
    copy: "Skopiuj wynik do Excela",
    copied: "Skopiowano",
    skipped: (n) => `Pominięte wiersze: ${n}. Brakuje nazwy albo komórka nie jest liczbą.`,
    empty: "Wklej co najmniej jeden produkt sprzedawany w obu okresach.",
  },
  ru: {
    data: "Ваши данные: скопируйте столбцы в Excel и вставьте сюда",
    format: "Столбцы: товар, группа, штуки раньше, выручка раньше, штуки сейчас, выручка сейчас. Группу можно не указывать. Ещё два столбца, скидки раньше и сейчас, разделят влияние цены на обычные цены и скидки. Если товар не продавался, оставьте ячейки пустыми. Строки с одинаковым товаром складываются.",
    names: [["Футболка базовая", "Верх"], ["Джинсы slim", "Низ"], ["Свитер вязаный", "Трикотаж"], ["Пальто шерстяное", "Верхняя одежда"], ["Платье с принтом", "Платья"], ["Блузка льняная", "Верх"]],
    level: "Уровень расчёта",
    levels: ["По товарам", "По группам"],
    cards: ["Выручка", "Продано штук", "Средняя цена", "Цены тех же товаров"],
    oldUnits: (v) => `на прежних штуках: ${v}`,
    bridge: "Что изменило выручку",
    cols: ["Шаг", "Сумма", "% прежней выручки", "График"],
    steps: { before: "Выручка раньше", volume: "Объём", mix: "Структура (микс)", price: "Цена", ticket: "в том числе обычные цены", discount: "в том числе скидки", added: "Новые товары", dropped: "Выведенные товары", after: "Выручка сейчас" },
    result: "Изменение по товарам",
    table: ["Товар", "Изменение выручки", "За счёт штук", "За счёт цены"],
    added: "новый",
    dropped: "выведен",
    more: (n, all) => `Показано ${n} из ${all}. В копии будут все.`,
    copy: "Скопировать результат для Excel",
    copied: "Скопировано",
    skipped: (n) => `Пропущено строк: ${n}. Нет названия или в ячейке не число.`,
    empty: "Вставьте хотя бы один товар, который продавался в обоих периодах.",
  },
};
