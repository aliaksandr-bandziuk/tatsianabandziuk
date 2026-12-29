/** Interface texts of the ABC/XYZ tool. */
export type AbcXyzText = {
  data: string;
  /** What to paste, one line under the field. */
  format: string;
  names: string[];
  limits: string;
  aLimit: string;
  bLimit: string;
  xLimit: string;
  yLimit: string;
  thirds: string;
  matrix: string;
  /** One matrix cell: number of products and their share of sales. */
  cell: (count: number, share: string) => string;
  total: string;
  result: string;
  product: string;
  sales: string;
  cumulative: string;
  cv: string;
  code: string;
  copy: string;
  copied: string;
  more: (shown: number, all: number) => string;
  /** Rows that were left out, and why. */
  skipped: (n: number) => string;
  noXyz: string;
  empty: string;
  badLimits: string;
};

export const ABC_XYZ_TEXT: Record<string, AbcXyzText> = {
  en: {
    data: "Your data: copy the columns in Excel and paste them here",
    format: "Column 1: product. Column 2: sales or margin for the period. Column 3 and on: units sold in each week or month, if you want XYZ. An empty cell means the product was not on sale and is ignored, a zero counts.",
    names: ["Slim jeans", "Crew T-shirt", "Knit jumper", "Chino trousers", "Oxford shirt", "Hoodie", "Denim jacket", "Linen shirt", "Leather belt", "Party dress"],
    limits: "Class limits, %",
    aLimit: "A: up to this share of sales",
    bLimit: "B: up to this share of sales",
    xLimit: "X: variation up to",
    yLimit: "Y: variation up to",
    thirds: "Set X and Y limits so that each class gets a third of the products",
    matrix: "ABC-XYZ matrix: number of products and share of sales",
    cell: (n, share) => `${n} · ${share}`,
    total: "Total",
    result: "Class of each product",
    product: "Product",
    sales: "Sales",
    cumulative: "Cumulative share",
    cv: "Variation",
    code: "Class",
    copy: "Copy the result for Excel",
    copied: "Copied",
    more: (shown, all) => `Showing ${shown} of ${all} products. The copy contains all of them.`,
    skipped: (n) => `Rows left out: ${n}. They have no name or no sales above zero.`,
    noXyz: "To get XYZ classes, add at least three columns with units sold.",
    empty: "Paste at least two products with sales above zero.",
    badLimits: "Check the limits: A must be below B, B up to 100, and X below Y.",
  },
  pl: {
    data: "Dane: skopiuj kolumny w Excelu i wklej tutaj",
    format: "Kolumna 1: produkt. Kolumna 2: sprzedaż lub marża za okres. Od kolumny 3: sztuki sprzedane w kolejnych tygodniach lub miesiącach, jeśli potrzebna jest analiza XYZ. Pusta komórka oznacza, że produktu nie było w sprzedaży, i jest pomijana, a zero się liczy.",
    names: ["Jeansy slim", "T-shirt basic", "Sweter z wełną", "Spodnie chino", "Koszula oxford", "Bluza z kapturem", "Kurtka jeansowa", "Koszula lniana", "Pasek skórzany", "Sukienka wieczorowa"],
    limits: "Progi klas, %",
    aLimit: "A: do tego udziału w sprzedaży",
    bLimit: "B: do tego udziału w sprzedaży",
    xLimit: "X: zmienność do",
    yLimit: "Y: zmienność do",
    thirds: "Dobierz progi X i Y tak, by w każdej klasie była jedna trzecia produktów",
    matrix: "Macierz ABC XYZ: liczba produktów i udział w sprzedaży",
    cell: (n, share) => `${n} · ${share}`,
    total: "Razem",
    result: "Klasa każdego produktu",
    product: "Produkt",
    sales: "Sprzedaż",
    cumulative: "Udział narastająco",
    cv: "Zmienność",
    code: "Klasa",
    copy: "Kopiuj wynik do Excela",
    copied: "Skopiowano",
    more: (shown, all) => `Widoczne produkty: ${shown} z ${all}. Kopia zawiera wszystkie.`,
    skipped: (n) => `Pominięte wiersze: ${n}. Brakuje w nich nazwy albo sprzedaży większej od zera.`,
    noXyz: "Aby otrzymać klasy XYZ, dodaj co najmniej trzy kolumny ze sprzedażą w sztukach.",
    empty: "Wklej co najmniej dwa produkty ze sprzedażą większą od zera.",
    badLimits: "Sprawdź progi: A musi być mniejsze od B, B najwyżej 100, a X mniejsze od Y.",
  },
  ru: {
    data: "Данные: скопируйте столбцы в Excel и вставьте сюда",
    format: "Столбец 1: товар. Столбец 2: выручка или маржа за период. Начиная со столбца 3: продажи в штуках по неделям или месяцам, если нужен XYZ-анализ. Пустая ячейка значит, что товара не было в продаже, она не учитывается, а ноль учитывается.",
    names: ["Джинсы прямые", "Футболка базовая", "Джемпер вязаный", "Брюки чинос", "Рубашка оксфорд", "Худи", "Куртка джинсовая", "Рубашка льняная", "Ремень кожаный", "Платье вечернее"],
    limits: "Границы групп, %",
    aLimit: "A: до этой доли продаж",
    bLimit: "B: до этой доли продаж",
    xLimit: "X: вариация до",
    yLimit: "Y: вариация до",
    thirds: "Подобрать границы X и Y так, чтобы в каждой группе была треть товаров",
    matrix: "Матрица ABC-XYZ: число товаров и доля продаж",
    cell: (n, share) => `${n} · ${share}`,
    total: "Всего",
    result: "Группа каждого товара",
    product: "Товар",
    sales: "Продажи",
    cumulative: "Накопленная доля",
    cv: "Вариация",
    code: "Группа",
    copy: "Скопировать результат для Excel",
    copied: "Скопировано",
    more: (shown, all) => `Показано товаров: ${shown} из ${all}. В копии будут все.`,
    skipped: (n) => `Пропущено строк: ${n}. В них нет названия или продаж больше нуля.`,
    noXyz: "Чтобы получить группы XYZ, добавьте хотя бы три столбца с продажами в штуках.",
    empty: "Вставьте хотя бы два товара с продажами больше нуля.",
    badLimits: "Проверьте границы: A должна быть меньше B, B не больше 100, X меньше Y.",
  },
};
