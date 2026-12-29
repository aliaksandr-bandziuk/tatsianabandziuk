import type { StoreStatus } from "./calculators";

/** Interface texts of the like-for-like calculator. */
export type LikeForLikeText = {
  store: string;
  before: string;
  now: string;
  status: string;
  statuses: Record<StoreStatus, string>;
  /** Names of the rows filled in at the start, in the order of ROWS in LikeForLikeCalculator.tsx. */
  names: string[];
  add: string;
  remove: (name: string) => string;
  newRow: (n: number) => string;
  resizedCount: string;
  price: string;
  lfl: string;
  real: string;
  total: string;
  bridge: string;
  points: string;
  invalid: string;
  /** Reading of the result: total growth against like-for-like growth. */
  openings: string;
  existing: string;
  closures: string;
  decline: string;
};

export const LIKE_FOR_LIKE_TEXT: Record<string, LikeForLikeText> = {
  en: {
    store: "Store or group of stores",
    before: "Sales last year",
    now: "Sales this year",
    status: "Status",
    statuses: { comparable: "Comparable", resized: "Resized", opened: "Opened", closed: "Closed" },
    names: ["Five established stores", "Extended store", "Opened last July", "Opened this year", "Closed in spring"],
    add: "Add a row",
    remove: (n) => `Remove ${n}`,
    newRow: (n) => `Store ${n}`,
    resizedCount: "Count resized stores as comparable",
    price: "Price growth over the year, %",
    lfl: "Like-for-like growth",
    real: "Like-for-like growth without price growth",
    total: "Total sales growth",
    bridge: "What total growth is made of, percentage points",
    points: "pp",
    invalid: "Enter sales of zero or more. At least one comparable store needs sales last year.",
    openings: "Total sales grow while existing stores do not. The growth comes from new or larger stores.",
    existing: "Existing stores grow and add to total growth.",
    closures: "Existing stores grow, but the chain as a whole does not. Look at closures and smaller stores.",
    decline: "Both existing stores and the chain as a whole are not growing.",
  },
  pl: {
    store: "Sklep lub grupa sklepów",
    before: "Sprzedaż rok temu",
    now: "Sprzedaż w tym roku",
    status: "Status",
    statuses: { comparable: "Porównywalny", resized: "Inny metraż", opened: "Otwarty", closed: "Zamknięty" },
    names: ["Pięć stałych sklepów", "Sklep powiększony", "Otwarty w lipcu rok temu", "Otwarty w tym roku", "Zamknięty wiosną"],
    add: "Dodaj wiersz",
    remove: (n) => `Usuń: ${n}`,
    newRow: (n) => `Sklep ${n}`,
    resizedCount: "Licz sklepy ze zmienioną powierzchnią jako porównywalne",
    price: "Wzrost cen w ciągu roku, %",
    lfl: "Wzrost sprzedaży LFL",
    real: "Wzrost LFL bez wzrostu cen",
    total: "Wzrost sprzedaży ogółem",
    bridge: "Z czego składa się wzrost ogółem, punkty procentowe",
    points: "p.p.",
    invalid: "Wpisz sprzedaż równą zero lub większą. Przynajmniej jeden sklep porównywalny musi mieć sprzedaż rok temu.",
    openings: "Sprzedaż ogółem rośnie, a stałe sklepy nie. Wzrost pochodzi z nowych lub większych sklepów.",
    existing: "Stałe sklepy rosną i zwiększają sprzedaż ogółem.",
    closures: "Stałe sklepy rosną, ale sieć jako całość nie. Sprawdź zamknięcia i zmniejszone sklepy.",
    decline: "Nie rosną ani stałe sklepy, ani sieć jako całość.",
  },
  ru: {
    store: "Магазин или группа магазинов",
    before: "Продажи год назад",
    now: "Продажи сейчас",
    status: "Статус",
    statuses: { comparable: "Сопоставимый", resized: "Новая площадь", opened: "Открыт", closed: "Закрыт" },
    names: ["Постоянные магазины", "Расширенный магазин", "Открыт в июле год назад", "Открыт в этом году", "Закрыт весной"],
    add: "Добавить строку",
    remove: (n) => `Удалить: ${n}`,
    newRow: (n) => `Магазин ${n}`,
    resizedCount: "Считать магазины с изменённой площадью сопоставимыми",
    price: "Рост цен за год, %",
    lfl: "Рост продаж LFL",
    real: "Рост LFL без роста цен",
    total: "Общий рост продаж",
    bridge: "Из чего складывается общий рост, процентные пункты",
    points: "п. п.",
    invalid: "Введите продажи не меньше нуля. Хотя бы у одного сопоставимого магазина должны быть продажи год назад.",
    openings: "Общие продажи растут, а постоянные магазины нет. Рост дают новые или расширенные магазины.",
    existing: "Постоянные магазины растут и увеличивают общие продажи.",
    closures: "Постоянные магазины растут, а сеть в целом нет. Проверьте закрытия и уменьшенные магазины.",
    decline: "Не растут ни постоянные магазины, ни сеть в целом.",
  },
};
