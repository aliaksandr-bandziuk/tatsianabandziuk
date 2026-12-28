import type { MarginMode } from "./calculators";

/** Interface texts of the margin calculator. Kept in code: the same calculator is embedded in several articles. */
export type MarginCalculatorText = {
  /** Legend of the mode switch. */
  modes: string;
  mode: Record<MarginMode, string>;
  cost: string;
  price: string;
  basis: string;
  exclVat: string;
  inclVat: string;
  targetMargin: string;
  markupInput: string;
  vat: string;
  maxCost: string;
  margin: string;
  markup: string;
  profit: string;
  priceNet: string;
  priceGross: string;
  discountTitle: string;
  discount: string;
  discountPriceGross: string;
  discountMargin: string;
  discountProfit: string;
  extraUnits: string;
  /** Plain-language reading of the extra units. */
  unitsExample: (units: string) => string;
  /** Messages under the results. */
  invalid: string;
  marginTooHigh: string;
  loss: string;
  noVolume: string;
};

/** VAT rate filled in at the start: PL 23%, UK 20%, Russia 22% (from 2026). The visitor can change it. */
export const DEFAULT_VAT: Record<string, number> = { en: 20, pl: 23, ru: 22 };

export const MARGIN_CALCULATOR_TEXT: Record<string, MarginCalculatorText> = {
  en: {
    modes: "What to calculate",
    mode: {
      margin: "Margin from price",
      priceFromMargin: "Price from margin",
      priceFromMarkup: "Price from markup",
      maxCost: "Maximum cost",
    },
    cost: "Cost per unit excl. VAT",
    price: "Selling price",
    basis: "Price entered",
    exclVat: "excl. VAT",
    inclVat: "incl. VAT",
    targetMargin: "Target gross margin",
    markupInput: "Markup on cost",
    vat: "VAT rate",
    maxCost: "Maximum cost per unit excl. VAT",
    margin: "Gross margin",
    markup: "Markup",
    profit: "Gross profit per unit",
    priceNet: "Selling price excl. VAT",
    priceGross: "Selling price incl. VAT",
    discountTitle: "Margin after a discount",
    discount: "Discount",
    discountPriceGross: "Reduced price incl. VAT",
    discountMargin: "Gross margin after the discount",
    discountProfit: "Gross profit per unit after the discount",
    extraUnits: "Extra units needed for the same gross profit",
    unitsExample: (n) => `Instead of 100 units at full price you have to sell ${n} at the reduced price.`,
    invalid: "Fill in every field with a number of zero or more.",
    marginTooHigh: "Gross margin has to be below 100%.",
    loss: "The price is below cost: each unit sells at a loss.",
    noVolume: "With this discount the price no longer exceeds the cost, so no sales volume brings the same gross profit.",
  },
  pl: {
    modes: "Co obliczyć",
    mode: {
      margin: "Marża z ceny",
      priceFromMargin: "Cena z marży",
      priceFromMarkup: "Cena z narzutu",
      maxCost: "Maksymalny koszt",
    },
    cost: "Koszt zakupu netto (zł)",
    price: "Cena sprzedaży (zł)",
    basis: "Wpisana cena",
    exclVat: "netto",
    inclVat: "brutto",
    targetMargin: "Docelowa marża",
    markupInput: "Narzut na koszt zakupu",
    vat: "Stawka VAT",
    maxCost: "Maksymalny koszt zakupu netto (zł)",
    margin: "Marża procentowa",
    markup: "Narzut procentowy",
    profit: "Marża kwotowa na sztuce (zł)",
    priceNet: "Cena sprzedaży netto (zł)",
    priceGross: "Cena sprzedaży brutto (zł)",
    discountTitle: "Marża po rabacie",
    discount: "Rabat",
    discountPriceGross: "Cena brutto po rabacie (zł)",
    discountMargin: "Marża procentowa po rabacie",
    discountProfit: "Marża kwotowa po rabacie (zł)",
    extraUnits: "O ile więcej sztuk dla tej samej marży kwotowej",
    unitsExample: (n) => `Zamiast 100 sztuk w pełnej cenie trzeba sprzedać ${n} szt. po rabacie.`,
    invalid: "W każdym polu potrzebna jest liczba równa zeru lub większa.",
    marginTooHigh: "Marża musi być niższa niż 100%.",
    loss: "Cena jest niższa od kosztu zakupu: każda sztuka przynosi stratę.",
    noVolume: "Przy tym rabacie cena nie przekracza kosztu zakupu, więc żadna liczba sztuk nie da tej samej marży kwotowej.",
  },
  ru: {
    modes: "Что рассчитать",
    mode: {
      margin: "Маржа по цене",
      priceFromMargin: "Цена по марже",
      priceFromMarkup: "Цена по наценке",
      maxCost: "Предельная закупка",
    },
    cost: "Себестоимость единицы",
    price: "Цена продажи",
    basis: "Цена введена",
    exclVat: "без НДС",
    inclVat: "с НДС",
    targetMargin: "Целевая маржинальность",
    markupInput: "Наценка",
    vat: "Ставка НДС",
    maxCost: "Предельная себестоимость единицы",
    margin: "Маржинальность",
    markup: "Наценка",
    profit: "Маржа с единицы",
    priceNet: "Цена продажи без НДС",
    priceGross: "Цена продажи с НДС",
    discountTitle: "Маржа после скидки",
    discount: "Скидка",
    discountPriceGross: "Цена со скидкой, с НДС",
    discountMargin: "Маржинальность после скидки",
    discountProfit: "Маржа с единицы после скидки",
    extraUnits: "На сколько больше единиц продать ради той же маржи",
    unitsExample: (n) => `Вместо 100 единиц по полной цене нужно продать ${n} со скидкой.`,
    invalid: "В каждом поле нужно число, равное нулю или больше.",
    marginTooHigh: "Маржинальность должна быть ниже 100%.",
    loss: "Цена ниже себестоимости: каждая продажа приносит убыток.",
    noVolume: "При такой скидке цена не превышает себестоимость, поэтому никакой объём продаж не вернёт прежнюю маржу.",
  },
};
