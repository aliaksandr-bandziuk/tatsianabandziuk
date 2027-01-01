import type { CalculatorKind } from "./types";

export type Field = { id: string; initial: number; suffix?: string };
export type Result = { id: string; format: "percent" | "number" | "ratio" | "days" | "weeks"; compute: (v: Record<string, number>) => number | null };

const div = (a: number, b: number) => (b ? a / b : null);

const channelStock = (v: Record<string, number>) => {
  const left = v.opening + v.sellIn - v.sellOut;
  return left < 0 ? null : left;
};

/** Inputs and formulas per kind. Labels come from the content block, keyed by id. */
export const CALCULATOR_FIELDS: Record<CalculatorKind, { inputs: Field[]; results: Result[] }> = {
  // Own component (MarginCalculator.tsx): formulas are in solveMargin below, field names in marginCalculatorText.ts.
  marginMarkup: { inputs: [], results: [] },
  // Own component (RetailCalendar.tsx): the dates come from retailCalendar.ts.
  retailCalendar: { inputs: [], results: [] },
  // Own component (LikeForLikeCalculator.tsx): the formula is likeForLike below, the texts are in likeForLikeText.ts.
  likeForLike: { inputs: [], results: [] },
  // Own component (AbcXyzTool.tsx): the classes come from abcXyz below, the texts are in abcXyzText.ts.
  abcXyz: { inputs: [], results: [] },
  // Own component (WssiPlanner.tsx): the grid is computed by wssi below, the texts are in wssiText.ts.
  wssi: { inputs: [], results: [] },
  sellThrough: {
    inputs: [
      { id: "opening", initial: 200 },
      { id: "received", initial: 800 },
      { id: "sold", initial: 640 },
      { id: "returned", initial: 40 },
    ],
    results: [
      { id: "rate", format: "percent", compute: (v) => div(v.sold - v.returned, v.opening + v.received) },
      { id: "rateReceived", format: "percent", compute: (v) => div(v.sold - v.returned, v.received) },
    ],
  },
  gmroi: {
    inputs: [
      { id: "grossMargin", initial: 120000 },
      { id: "avgInventory", initial: 80000 },
    ],
    results: [{ id: "gmroi", format: "ratio", compute: (v) => div(v.grossMargin, v.avgInventory) }],
  },
  stockTurn: {
    inputs: [
      { id: "cogs", initial: 600000 },
      { id: "avgInventory", initial: 150000 },
      { id: "periodDays", initial: 365 },
      { id: "stock", initial: 1200 },
      { id: "weeklySales", initial: 150 },
    ],
    results: [
      { id: "turns", format: "ratio", compute: (v) => div(v.cogs, v.avgInventory) },
      { id: "days", format: "days", compute: (v) => { const t = div(v.cogs, v.avgInventory); return t ? v.periodDays / t : null; } },
      { id: "weeksCover", format: "weeks", compute: (v) => div(v.stock, v.weeklySales) },
    ],
  },
  // Stock left with a partner or in stores. A negative stock means the entered figures cannot be right, so it shows "—".
  channelStock: {
    inputs: [
      { id: "opening", initial: 200 },
      { id: "sellIn", initial: 1000 },
      { id: "sellOut", initial: 720 },
      { id: "weeks", initial: 12 },
    ],
    results: [
      { id: "stock", format: "number", compute: (v) => channelStock(v) },
      { id: "cover", format: "weeks", compute: (v) => { const s = channelStock(v); return s === null || v.weeks <= 0 ? null : div(s, v.sellOut / v.weeks); } },
      { id: "sellThrough", format: "percent", compute: (v) => (channelStock(v) === null ? null : div(v.sellOut, v.opening + v.sellIn)) },
      { id: "ratio", format: "ratio", compute: (v) => div(v.sellOut, v.sellIn) },
    ],
  },
  // Own component (OpenToBuyPlanner.tsx): the plan is computed by openToBuy below, the texts are in openToBuyText.ts.
  openToBuy: { inputs: [], results: [] },
  // Own component (MarkdownPlanner.tsx): computed by markdownPlan below, the texts are in markdownPlanText.ts.
  markdownPlan: { inputs: [], results: [] },
  // Own component (PriceLadderTool.tsx): computed by priceLadder below, the texts are in priceLadderText.ts.
  priceLadder: { inputs: [], results: [] },
  salesReport: { inputs: [], results: [] },
  retailMath: { inputs: [], results: [] },
  sizeReport: { inputs: [], results: [] },
  priceVolumeMix: { inputs: [], results: [] },
  inventoryAge: { inputs: [], results: [] },
  stockPlan: { inputs: [], results: [] },
  storeKpi: { inputs: [], results: [] },
  monthPace: { inputs: [], results: [] },
  skillCheck: { inputs: [], results: [] },
};

/* ---------- margin calculator ---------- */

/** What is unknown: the margin, the price (two ways) or the highest cost that still gives the margin. */
export const MARGIN_MODES = ["margin", "priceFromMargin", "priceFromMarkup", "maxCost"] as const;
export type MarginMode = (typeof MARGIN_MODES)[number];

/** Percentages as typed (60 = 60%). `price` includes VAT when `priceInclVat` is true; cost never does. */
export type MarginInput = {
  mode: MarginMode;
  cost: number;
  price: number;
  priceInclVat: boolean;
  targetMargin: number;
  markup: number;
  vat: number;
  discount: number;
};

export type MarginResult = {
  cost: number;
  priceNet: number;
  priceGross: number;
  profit: number;
  /** Shares: 0.6 = 60%. Null when the base is zero. */
  margin: number | null;
  markup: number | null;
  /** The discount applies to the shelf price, so to the price without VAT in the same proportion. */
  discounted: {
    priceNet: number;
    priceGross: number;
    profit: number;
    margin: number | null;
    /** Extra units for the same total gross profit (0.5 = 50% more). Null when no volume can recover it. */
    extraUnits: number | null;
  };
};

/** Null when an input is missing or impossible (margin of 100% or more, negative price, discount above 100%). */
export function solveMargin(v: MarginInput): MarginResult | null {
  const used = {
    margin: [v.cost, v.price],
    priceFromMargin: [v.cost, v.targetMargin],
    priceFromMarkup: [v.cost, v.markup],
    maxCost: [v.price, v.targetMargin],
  }[v.mode];
  if (![...used, v.vat, v.discount].every((n) => Number.isFinite(n) && n >= 0)) return null;
  if (v.discount > 100) return null;
  if ((v.mode === "priceFromMargin" || v.mode === "maxCost") && v.targetMargin >= 100) return null;

  const vat = 1 + v.vat / 100;
  const entered = v.priceInclVat ? v.price / vat : v.price;
  let cost = v.cost;
  let priceNet = entered;
  if (v.mode === "priceFromMargin") priceNet = cost / (1 - v.targetMargin / 100);
  if (v.mode === "priceFromMarkup") priceNet = cost * (1 + v.markup / 100);
  if (v.mode === "maxCost") cost = entered * (1 - v.targetMargin / 100);

  const profit = priceNet - cost;
  const lowNet = priceNet * (1 - v.discount / 100);
  const lowProfit = lowNet - cost;
  return {
    cost,
    priceNet,
    priceGross: priceNet * vat,
    profit,
    margin: div(profit, priceNet),
    markup: div(profit, cost),
    discounted: {
      priceNet: lowNet,
      priceGross: lowNet * vat,
      profit: lowProfit,
      margin: div(lowProfit, lowNet),
      // Rounding noise must not turn "sold at cost" into a huge number of units.
      extraUnits: profit > 0 && lowProfit > priceNet * 1e-9 ? profit / lowProfit - 1 : null,
    },
  };
}

/* ---------- stock turn calculator ---------- */

/**
 * Average stock from balances taken at equal intervals: the first and the last count half,
 * because each of them borders only one interval. Null when there are fewer than two balances
 * or one is missing in the middle. Empty cells at the end are ignored (a period shorter than a year).
 */
export function averageStock(balances: number[]): number | null {
  let end = balances.length;
  while (end > 0 && Number.isNaN(balances[end - 1])) end--;
  const b = balances.slice(0, end);
  if (b.length < 2 || !b.every((n) => Number.isFinite(n) && n >= 0)) return null;
  const sum = b.reduce((s, n) => s + n, 0);
  return (sum - (b[0] + b[b.length - 1]) / 2) / (b.length - 1);
}

/** Days of stock of US clothing and accessories stores by year, 1993–2025 (Census Bureau via FRED), without 2020. */
export const STOCK_DAYS_RANGE: [number, number] = [118, 143];

export type StoreStatus = "comparable" | "resized" | "opened" | "closed";
export type StoreRow = { before: number; now: number; status: StoreStatus };

/**
 * Like-for-like growth of a list of stores (or groups of stores), plus what each group adds to
 * total growth, in points of last year's total. `price` is price growth as a share, 0.02 = 2%.
 * Null when a number is missing or negative, or when there are no comparable sales last year.
 */
export function likeForLike(rows: StoreRow[], resizedCount: boolean, price: number) {
  if (rows.some((r) => !(r.before >= 0) || !(r.now >= 0)) || !(price > -1)) return null;
  const sum = (pick: (r: StoreRow) => boolean) =>
    rows.filter(pick).reduce((t, r) => ({ before: t.before + r.before, now: t.now + r.now }), { before: 0, now: 0 });
  const all = sum(() => true);
  const base = sum((r) => r.status === "comparable" || (resizedCount && r.status === "resized"));
  if (base.before === 0 || all.before === 0) return null;
  const lfl = base.now / base.before - 1;
  const points = (pick: (r: StoreRow) => boolean) => {
    const t = sum(pick);
    return (t.now - t.before) / all.before;
  };
  return {
    lfl,
    total: all.now / all.before - 1,
    real: (1 + lfl) / (1 + price) - 1,
    points: {
      comparable: points((r) => r.status === "comparable"),
      resized: points((r) => r.status === "resized"),
      opened: points((r) => r.status === "opened"),
      closed: points((r) => r.status === "closed"),
    },
  };
}

/* ---------- ABC/XYZ tool ---------- */

/** `units`: sales of each period; NaN = the product was not on sale, so the period is ignored. */
export type AbcXyzRow = { name: string; sales: number; units: number[] };
export type AbcXyzItem = { name: string; sales: number; cumulative: number; abc: "A" | "B" | "C"; cv: number | null; xyz: "X" | "Y" | "Z" | null };
/** Shares and coefficients as fractions: 0.8 = 80%. */
export type AbcXyzLimits = { a: number; b: number; x: number; y: number };

/** Standard deviation of the population ÷ mean, as STDEV.P ÷ AVERAGE in Excel. Null below three periods or without sales. */
export function variation(units: number[]): number | null {
  const list = units.filter((n) => !Number.isNaN(n));
  const mean = list.reduce((s, n) => s + n, 0) / list.length;
  if (list.length < 3 || !(mean > 0)) return null;
  return Math.sqrt(list.reduce((s, n) => s + (n - mean) ** 2, 0) / list.length) / mean;
}

/**
 * ABC by the share of sales reached before the product, so the product that crosses 80% is still A
 * and a single best-seller with 90% of sales is A, not B.
 */
export function abcXyz(rows: AbcXyzRow[], limits: AbcXyzLimits): AbcXyzItem[] {
  const list = rows.filter((r) => r.sales > 0).sort((p, q) => q.sales - p.sales);
  const total = list.reduce((s, r) => s + r.sales, 0);
  let sum = 0;
  return list.map((r) => {
    const before = sum / total;
    sum += r.sales;
    const cv = variation(r.units);
    return {
      name: r.name,
      sales: r.sales,
      cumulative: sum / total,
      abc: before < limits.a - 1e-9 ? "A" : before < limits.b - 1e-9 ? "B" : "C",
      cv,
      xyz: cv === null ? null : cv <= limits.x ? "X" : cv <= limits.y ? "Y" : "Z",
    };
  });
}

/* ---------- WSSI planner ---------- */

/** One week: planned sales (with markdowns if the plan is in value) and intake already on order. */
export type WssiWeek = { sales: number; intake: number };
/**
 * `trend`: 0.9 = trading at 90% of plan. `after`: planned weekly sales once the grid ends, 0 for a range that ends.
 * `first`: the first week (from 1) whose intake can still be changed; earlier deliveries are already on the way.
 */
export type WssiInput = { opening: number; trend: number; target: number; after: number; first: number; weeks: WssiWeek[] };
export type WssiRow = {
  sales: number;
  closing: number;
  /** Full and part weeks of coming sales the closing stock lasts. `open`: it outlasts every week with sales. */
  cover: number;
  open: boolean;
  /** What to add to (+) or take out of (−) the intake of the week to end it on target cover. */
  change: number;
  /** Stock above target after all the changes: more than cancelling can remove. */
  excess: number;
};

export function wssi({ opening, trend, target, after, first, weeks }: WssiInput): WssiRow[] {
  const sales = weeks.map((w) => w.sales * trend);
  const at = (i: number) => (i < sales.length ? sales[i] : after * trend);
  let stock = opening;
  let steered = opening;
  return weeks.map((w, i) => {
    stock += w.intake - sales[i];
    let left = Math.max(stock, 0);
    let cover = 0;
    let j = i + 1;
    while (left > 1e-9 && (j < sales.length || after * trend > 0) && cover < 520) {
      const next = at(j++);
      const part = next > 0 ? Math.min(1, left / next) : 1;
      cover += part;
      left -= next * part;
    }
    let wanted = 0;
    for (let k = 0; k < Math.ceil(target); k++) wanted += at(i + 1 + k) * Math.min(1, target - k);
    const intake = i + 1 < first ? w.intake : Math.max(0, wanted + sales[i] - steered);
    // Not below zero: a sale missed for lack of stock does not have to be bought in later.
    steered = Math.max(0, steered + intake - sales[i]);
    return { sales: sales[i], closing: stock, cover, open: left > 1e-9, change: intake - w.intake, excess: Math.max(0, steered - wanted) };
  });
}

/* ---------- open-to-buy planner ---------- */

/** `closing`: used only when the closing stock is typed in, not worked out from cover. */
export type OtbMonth = { sales: number; markdowns: number; onOrder: number; closing: number };
/**
 * `weeks`: cover the closing stock must give, null = typed closing stock. `after`: planned sales of a month after the plan.
 * `trend`: 0.9 = trading at 90% of plan. `margin` and `vat` as fractions, for the budget at cost.
 */
export type OtbInput = { opening: number; weeks: number | null; after: number; trend: number; margin: number; vat: number; months: OtbMonth[] };
export type OtbRow = {
  sales: number;
  opening: number;
  closing: number;
  /** Budget left at retail value; negative = overbought. */
  otb: number;
  /** The same budget at cost; 0 in an overbought month. */
  cost: number;
};

/** Stock ordered above the plan does not vanish: it opens the next month and eats its budget. */
export function openToBuy({ opening, weeks, after, trend, margin, vat, months }: OtbInput): OtbRow[] {
  const sales = months.map((m) => m.sales * trend);
  const at = (i: number) => (i < sales.length ? sales[i] : after * trend);
  const cover = ((weeks ?? 0) * 12) / 52;
  let stock = opening;
  return months.map((m, i) => {
    let closing = m.closing;
    if (weeks !== null) {
      closing = 0;
      for (let k = 0; k < Math.ceil(cover - 1e-9); k++) closing += at(i + 1 + k) * Math.min(1, cover - k);
    }
    const otb = sales[i] + m.markdowns + closing - stock - m.onOrder;
    const row = { sales: sales[i], opening: stock, closing, otb, cost: (Math.max(0, otb) / (1 + vat)) * (1 - margin) };
    stock = closing + Math.max(0, -otb);
    return row;
  });
}

/* ---------- markdown planner ---------- */

/** `markdown`: 0.3 = 30% off. `growth`: units a week after the markdown ÷ units a week now. */
export type MarkdownStep = { markdown: number; growth: number };
/** `price` without VAT. `salvage`: what a unit left at the end brings, without VAT. `wait`: weeks at the current price before a later markdown. */
export type MarkdownInput = { stock: number; weekly: number; weeks: number; price: number; salvage: number; wait: number; steps: MarkdownStep[] };
export type MarkdownRow = {
  sold: number;
  left: number;
  /** Income without VAT: sales plus the value of the units left. */
  income: number;
  /** The same markdown taken `wait` weeks later. */
  later: number;
  /** Growth that brings the income of the current price; null when no growth can. */
  needed: number | null;
};

/** The stock is already paid for, so its cost is the same in every row and plays no part in the choice. */
export function markdownPlan({ stock, weekly, weeks, price, salvage, wait, steps }: MarkdownInput): MarkdownRow[] {
  return steps.map(({ markdown, growth }) => {
    const low = price * (1 - markdown);
    const run = (first: number) => {
      const before = Math.min(stock, weekly * first);
      const after = Math.min(stock - before, weekly * growth * (weeks - first));
      return { sold: before + after, income: before * price + after * low + (stock - before - after) * salvage };
    };
    const now = run(0);
    return { sold: now.sold, left: stock - now.sold, income: now.income, later: run(wait).income, needed: promotionGrowth(price, salvage, markdown) };
  });
}

/**
 * Growth in units that brings the same money after a markdown. `floor` is what a unit costs you to sell:
 * its cost when it can be reordered, its value after the season when it cannot.
 */
export function promotionGrowth(price: number, floor: number, markdown: number): number | null {
  const low = price * (1 - markdown);
  return low - floor > 1e-9 && price > floor ? (price - floor) / (low - floor) : null;
}

/* ---------- price ladder ---------- */

export function median(values: number[]): number {
  const v = [...values].sort((a, b) => a - b);
  const half = v.length >> 1;
  return v.length % 2 ? v[half] : (v[half - 1] + v[half]) / 2;
}

/** Price ÷ market median at which the next brand segment starts: lower middle, upper middle, premium. Our own cut-offs, not a standard. */
export const SEGMENT_LIMITS = [0.6, 1, 2];

export type LadderRow = { price: number; styles: number; units: number };
/** Tier limits as shares of the typical price: up to `entry` is the entry tier, from `top` the top one. */
export type LadderLimits = { entry: number; top: number };

/** Rows come back in the order given. `typical`: median price of the styles. `step`: distance from the next lower price that has styles. */
export function priceLadder(rows: LadderRow[], { entry, top }: LadderLimits) {
  const styles = rows.reduce((n, r) => n + r.styles, 0);
  const units = rows.reduce((n, r) => n + r.units, 0);
  if (!styles) return null;
  const sorted = [...rows].filter((r) => r.styles > 0).sort((a, b) => a.price - b.price);
  const at = (share: number) => {
    let sum = 0;
    for (const r of sorted) if ((sum += r.styles) >= share - 1e-9) return r.price;
    return sorted[sorted.length - 1].price;
  };
  // Middle of the list of styles; with an even number, the mean of the two in the middle.
  const typical = styles % 2 === 0 ? (at(styles / 2) + at(styles / 2 + 1)) / 2 : at((styles + 1) / 2);
  return {
    typical,
    rows: rows.map((r) => {
      const below = sorted.filter((x) => x.price < r.price).pop();
      const styleShare = r.styles / styles;
      const unitShare = units ? r.units / units : null;
      return {
        price: r.price,
        tier: r.price <= typical * entry ? 0 : r.price >= typical * top ? 2 : 1,
        styleShare,
        unitShare,
        index: unitShare !== null && styleShare > 0 ? unitShare / styleShare : null,
        step: below ? r.price / below.price - 1 : null,
      };
    }),
  };
}

/* ---------- sales report example ---------- */

/** One week of one category in one store: week number, category, store, units, net sales, cost of goods, discounts given. */
export type SaleRow = [week: number, category: number, store: number, units: number, sales: number, cost: number, discount: number];
export type SalesSample = { start: string; weeks: number; categories: string[]; stores: string[]; rows: SaleRow[] };
/** `end`: last week of the period, `span`: its length in weeks. `category` and `store` are left out for all of them. */
export type SalesFilter = { end: number; span: number; category?: number; store?: number };

export function salesTotals(rows: SaleRow[]) {
  const [units, sales, cost, discount] = [3, 4, 5, 6].map((i) => rows.reduce((n, r) => n + r[i], 0));
  return {
    units,
    sales,
    price: units ? sales / units : null,
    margin: sales ? 1 - cost / sales : null,
    discount: sales + discount ? discount / (sales + discount) : null,
  };
}
export type SalesTotals = ReturnType<typeof salesTotals>;

/** Last year is the same weeks 364 days earlier. It is null when the data does not cover all of them. */
export function salesReport(rows: SaleRow[], { end, span, category, store }: SalesFilter) {
  const inStore = rows.filter((r) => store === undefined || r[2] === store);
  const inCategory = (list: SaleRow[]) => list.filter((r) => category === undefined || r[1] === category);
  const period = (list: SaleRow[], back: number) => list.filter((r) => r[0] > end - back - span && r[0] <= end - back);
  const covered = end - span - 51 >= 0;
  const compare = (list: SaleRow[]) => ({ now: salesTotals(period(list, 0)), before: covered ? salesTotals(period(list, 52)) : null });
  const chosen = inCategory(inStore);
  const week = (w: number) => (w < 0 ? null : chosen.reduce((n, r) => (r[0] === w ? n + r[4] : n), 0));
  const first = Math.max(0, end - 51);
  return {
    ...compare(chosen),
    /** Every category in the chosen store: the table stays whole when one category is picked. */
    byCategory: (names: string[]) => names.map((name, i) => ({ name, ...compare(inStore.filter((r) => r[1] === i)) })),
    trend: Array.from({ length: end - first + 1 }, (_, i) => ({ week: first + i, now: week(first + i) ?? 0, before: week(first + i - 52) })),
  };
}

/* ---------- style and size report example ---------- */

export const SIZES = ["XS", "S", "M", "L", "XL"];
/** Sizes whose absence calls for a decision in the example: S, M and L. */
const CORE = [1, 2, 3];

/** Units per size: received this season, sold after returns, sold in the last four weeks. */
export type SizeStyle = { received: number[]; sold: number[]; recent: number[] };

/** An invented season, week 8. Style names are in sizeReportText.ts, in the same order. */
export const SIZE_SAMPLE: SizeStyle[] = [
  { received: [12, 30, 42, 24, 12], sold: [5, 20, 42, 16, 4], recent: [2, 8, 10, 8, 2] },
  { received: [15, 40, 55, 35, 15], sold: [8, 24, 40, 35, 9], recent: [4, 11, 18, 9, 5] },
  { received: [10, 25, 35, 20, 10], sold: [5, 14, 20, 11, 5], recent: [2, 5, 8, 4, 2] },
  { received: [10, 25, 35, 20, 10], sold: [5, 13, 18, 10, 5], recent: [3, 7, 9, 5, 3] },
  { received: [8, 20, 28, 16, 8], sold: [8, 13, 9, 4, 2], recent: [3, 5, 4, 2, 1] },
  { received: [10, 25, 35, 20, 10], sold: [2, 6, 8, 5, 2], recent: [1, 3, 3, 2, 1] },
];

const total = (list: number[]) => list.reduce((n, x) => n + x, 0);

/** `cover` is in weeks at the pace of the last four; null when stock is left and nothing sells. */
function sizeFigures(received: number, sold: number, recent: number, plan: number, weeksLeft: number) {
  const stock = received - sold;
  const sellThrough = received ? sold / received : 0;
  const cover = stock <= 0 ? 0 : recent > 0 ? stock / (recent / 4) : null;
  return { stock, sellThrough, cover, out: stock <= 0, slow: stock > 0 && sellThrough < plan && (cover === null || cover > weeksLeft) };
}

/** `plan` is a share (0.5), `weeksLeft` is the time before markdowns. */
export function sizeReport(styles: SizeStyle[], { plan, weeksLeft }: { plan: number; weeksLeft: number }) {
  const rows = styles.map((s) => {
    const sizes = SIZES.map((_, i) => sizeFigures(s.received[i], s.sold[i], s.recent[i], plan, weeksLeft));
    const all = sizeFigures(total(s.received), total(s.sold), total(s.recent), plan, weeksLeft);
    const missing = CORE.filter((i) => sizes[i].out);
    return { sizes, all, missing, decision: all.slow ? ("markdown" as const) : missing.length ? ("size" as const) : ("leave" as const) };
  });
  const sum = (key: keyof SizeStyle, size?: number) => total(styles.map((s) => (size === undefined ? total(s[key]) : s[key][size])));
  const figures = (size?: number) => sizeFigures(sum("received", size), sum("sold", size), sum("recent", size), plan, weeksLeft);
  return { rows, season: figures(), seasonSizes: SIZES.map((_, i) => figures(i)) };
}

/* ---------- price, volume, mix ---------- */

/** One product in two periods. Discounts are optional: they split the price effect. */
export type PvmRow = { name: string; units0: number; sales0: number; units1: number; sales1: number; discount0?: number; discount1?: number };

/** Units and sales before, units and sales now. Names are in pvmText.ts, in the same order. */
export const PVM_SAMPLE = [
  [1000, 20000, 1400, 26600],
  [400, 24000, 380, 23940],
  [300, 15000, 310, 15500],
  [100, 13000, 60, 8400],
  [200, 14000, 0, 0],
  [0, 0, 250, 11250],
];

/**
 * Volume, mix and price are taken over the products sold in both periods; the rest are new or dropped.
 * The five parts always add up to the change in sales. Null without a single product in both periods.
 */
export function priceVolumeMix(input: PvmRow[]) {
  const byName = new Map<string, Required<PvmRow>>();
  for (const r of input) {
    const x = byName.get(r.name) ?? { name: r.name, units0: 0, sales0: 0, units1: 0, sales1: 0, discount0: 0, discount1: 0 };
    for (const k of ["units0", "sales0", "units1", "sales1", "discount0", "discount1"] as const) x[k] += r[k] ?? 0;
    byName.set(r.name, x);
  }
  const all = [...byName.values()];
  const kind = (r: PvmRow) => (r.units0 > 0 && r.sales0 > 0 ? (r.units1 > 0 && r.sales1 > 0 ? ("both" as const) : ("dropped" as const)) : ("added" as const));
  const both = all.filter((r) => kind(r) === "both");
  if (!both.length) return null;
  const add = (list: Required<PvmRow>[], f: (r: Required<PvmRow>) => number) => list.reduce((n, r) => n + f(r), 0);
  const change = (list: Required<PvmRow>[]) => add(list, (r) => r.sales1 - r.sales0);

  const [u0, s0, u1, s1] = [add(both, (r) => r.units0), add(both, (r) => r.sales0), add(both, (r) => r.units1), add(both, (r) => r.sales1)];
  const atOldPrices = add(both, (r) => (r.units1 * r.sales0) / r.units0);
  const price = s1 - atOldPrices;
  // The ticket price is what the customer paid plus the discount.
  const ticket = add(both, (r) => r.sales1 + r.discount1 - (r.units1 * (r.sales0 + r.discount0)) / r.units0);
  const split = input.some((r) => r.discount0 || r.discount1);
  const rows = all.map((r) => {
    const quantity = kind(r) === "both" ? ((r.units1 - r.units0) * r.sales0) / r.units0 : 0;
    return { name: r.name, kind: kind(r), change: r.sales1 - r.sales0, quantity, price: kind(r) === "both" ? r.sales1 - r.sales0 - quantity : 0 };
  });
  return {
    before: add(all, (r) => r.sales0),
    after: add(all, (r) => r.sales1),
    units0: add(all, (r) => r.units0),
    units1: add(all, (r) => r.units1),
    volume: ((u1 - u0) * s0) / u0,
    mix: atOldPrices - (u1 * s0) / u0,
    price,
    ticket: split ? ticket : null,
    discount: split ? price - ticket : null,
    added: change(all.filter((r) => kind(r) === "added")),
    dropped: change(all.filter((r) => kind(r) === "dropped")),
    /** Price change of the same products: at this period's quantities, as in `price`, and at the earlier ones. */
    priceChange: price / atOldPrices,
    priceChangeAtOldUnits: add(both, (r) => (r.units0 * r.sales1) / r.units1) / s0 - 1,
    rows: rows.sort((a, b) => Math.abs(b.change) - Math.abs(a.change)),
  };
}

/* ---------- inventory aging ---------- */

/** Days are whole numbers counted from 1 January 1970. `recent` is units sold in the last four weeks. */
export type AgeStock = { name: string; group: string; units: number; cost: number; recent?: number };
export type AgeReceipt = { name: string; day: number; units: number };

/** Season, units, unit cost, units sold in four weeks, receipts. Names are in inventoryAgeText.ts, in the same order. */
export const AGE_SAMPLE: { season: string | null; units: number; cost: number; recent: number; receipts: [string, number][] }[] = [
  { season: null, units: 400, cost: 6, recent: 120, receipts: [["2026-02-10", 600], ["2026-05-08", 600], ["2026-11-05", 300]] },
  { season: null, units: 500, cost: 14, recent: 40, receipts: [["2025-02-01", 800], ["2026-10-12", 100]] },
  { season: "AW26", units: 150, cost: 60, recent: 60, receipts: [["2026-09-10", 240], ["2026-11-05", 60]] },
  { season: "AW26", units: 260, cost: 20, recent: 90, receipts: [["2026-08-20", 350], ["2026-11-01", 120]] },
  { season: "AW25", units: 80, cost: 45, recent: 12, receipts: [["2025-09-05", 400]] },
  { season: "SS26", units: 120, cost: 18, recent: 0, receipts: [["2026-03-05", 500], ["2026-07-10", 100]] },
  { season: "SS26", units: 60, cost: 9, recent: 1, receipts: [["2026-04-20", 300]] },
  { season: "SS25", units: 40, cost: 22, recent: 2, receipts: [["2025-03-14", 260]] },
];
export const AGE_SAMPLE_DATE = "2026-11-30";
/** Seasons that are over on the report date of the example. */
export const AGE_SAMPLE_PAST = ["AW25", "SS26", "SS25"];
export const AGE_LIMITS = [90, 180, 365];

/**
 * Reads a column of dates: 2026-11-05, 05.11.2026, 05/11/2026, 5 Nov 2026 or an Excel serial number.
 * Day and month are told apart by the whole column: the month comes first only if some second part is above 12.
 */
export function readDays(column: string[]): number[] {
  const parts = column.map((v) => v.trim().match(/^(\d{1,4})[./-](\d{1,2})[./-](\d{1,4})(?!\d)/));
  const monthFirst = parts.some((p) => p && p[1].length < 3 && +p[2] > 12);
  return column.map((raw, i) => {
    const v = raw.trim();
    const p = parts[i];
    if (p) {
      const [y, m, d] = (p[1].length === 4 ? [p[1], p[2], p[3]] : monthFirst ? [p[3], p[1], p[2]] : [p[3], p[2], p[1]]).map(Number);
      const date = new Date(Date.UTC(y < 100 ? y + 2000 : y, m - 1, d));
      return date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? date.getTime() / 864e5 : NaN;
    }
    if (/^\d{5}$/.test(v)) return +v - 25569;
    return /^\d{1,2}[\s-][A-Za-z]{3}/.test(v) ? Math.floor(Date.parse(`${v.replace(/-/g, " ")} UTC`) / 864e5) : NaN;
  });
}

/**
 * The oldest goods are taken to be sold first, so what is left belongs to the latest receipts.
 * Units above everything received stay in `unknown`. Null without stock.
 */
export function inventoryAge(stock: AgeStock[], receipts: AgeReceipt[], asOf: number, limits = AGE_LIMITS, past: string[] = []) {
  const items = new Map<string, AgeStock>();
  for (const r of stock) {
    if (r.units <= 0) continue;
    const x = items.get(r.name);
    if (!x) items.set(r.name, { ...r });
    else {
      x.cost = (x.cost * x.units + r.cost * r.units) / (x.units + r.units);
      x.units += r.units;
      if (r.recent !== undefined) x.recent = (x.recent ?? 0) + r.recent;
    }
  }
  if (!items.size) return null;
  const received = new Map<string, AgeReceipt[]>();
  for (const r of receipts) if (r.units > 0 && r.day <= asOf && items.has(r.name)) received.set(r.name, [...(received.get(r.name) ?? []), r]);

  const rows = [...items.values()].map((r) => {
    const list = (received.get(r.name) ?? []).sort((a, b) => b.day - a.day);
    const bands = [...limits, 0].map(() => 0);
    let left = r.units;
    let days = 0;
    for (const x of list) {
      const take = Math.min(left, x.units);
      const age = asOf - x.day;
      const band = limits.findIndex((n) => age <= n);
      bands[band < 0 ? limits.length : band] += take;
      days += take * age;
      left -= take;
    }
    const old = bands.slice(2).reduce((n, u) => n + u, 0);
    const cover = r.recent === undefined ? null : r.recent > 0 ? r.units / (r.recent / 4) : Infinity;
    return {
      ...r,
      value: r.units * r.cost,
      bands: bands.map((u) => u * r.cost),
      unknown: left * r.cost,
      old: old * r.cost,
      age: r.units > left ? days / (r.units - left) : null,
      lastAge: list.length ? asOf - list[0].day : null,
      firstAge: list.length ? asOf - list[list.length - 1].day : null,
      cover,
      signal: !list.length ? ("undated" as const) : cover === Infinity ? ("stuck" as const) : !old ? ("fresh" as const) : cover === null ? ("old" as const) : cover > 26 ? ("much" as const) : ("selling" as const),
    };
  });
  type Row = (typeof rows)[number];
  const add = (list: Row[], f: (r: Row) => number) => list.reduce((n, r) => n + f(r), 0);
  const summary = (list: Row[]) => ({
    value: add(list, (r) => r.value),
    bands: [...limits, 0].map((_, i) => add(list, (r) => r.bands[i])),
    unknown: add(list, (r) => r.unknown),
  });
  const total = summary(rows);
  const dated = total.value - total.unknown;
  return {
    ...total,
    old: add(rows, (r) => r.old),
    /** Goods of past seasons at any age and everything else older than the second limit. */
    problem: add(rows, (r) => (past.includes(r.group) ? r.value : r.old)),
    age: dated > 0 ? add(rows, (r) => (r.age ?? 0) * (r.value - r.unknown)) / dated : null,
    groups: [...new Set(rows.map((r) => r.group))].map((name) => ({ name, ...summary(rows.filter((r) => r.group === name)) })),
    /** Value older than the second limit if all units got the age of the latest or of the first receipt. */
    byLast: add(rows, (r) => (r.lastAge !== null && r.lastAge > limits[1] ? r.value : 0)),
    byFirst: add(rows, (r) => (r.firstAge !== null && r.firstAge > limits[1] ? r.value : 0)),
    rows: rows.sort((a, b) => b.old - a.old || b.value - a.value),
  };
}

/* ---------- stock plan: transfers, markdowns, reorders ---------- */

/** One style in several places. Season goods have to sell out by the end of the season, the rest need a normal cover. */
export type StockPlanStyle = { seasonal: boolean; cost: number; price: number; places: { stock: number; weekly: number }[] };

/** Online shop, city centre store, shopping centre store. Names are in stockPlanText.ts, in the same order. */
export const STOCK_PLAN_SAMPLE: StockPlanStyle[] = [
  { seasonal: true, cost: 20, price: 55, places: [{ stock: 30, weekly: 10 }, { stock: 90, weekly: 5 }, { stock: 60, weekly: 4 }] },
  { seasonal: true, cost: 60, price: 150, places: [{ stock: 20, weekly: 4 }, { stock: 15, weekly: 3 }, { stock: 45, weekly: 1 }] },
  { seasonal: true, cost: 14, price: 40, places: [{ stock: 160, weekly: 6 }, { stock: 70, weekly: 2 }, { stock: 80, weekly: 2 }] },
  { seasonal: true, cost: 22, price: 65, places: [{ stock: 10, weekly: 6 }, { stock: 8, weekly: 4 }, { stock: 4, weekly: 3 }] },
  { seasonal: false, cost: 14, price: 45, places: [{ stock: 60, weekly: 12 }, { stock: 40, weekly: 6 }, { stock: 30, weekly: 5 }] },
  { seasonal: false, cost: 6, price: 18, places: [{ stock: 900, weekly: 25 }, { stock: 300, weekly: 10 }, { stock: 240, weekly: 8 }] },
];

/**
 * What each place needs until the end of the season, or for a normal cover, against what it has. Surplus first covers
 * the gaps of the same style elsewhere. A reorder of season goods counts only the weeks left after it arrives.
 */
export function stockPlan(styles: StockPlanStyle[], { weeksLeft, cover, lead, change = 0 }: { weeksLeft: number; cover: number; lead: number; change?: number }) {
  const rows = styles.map((style) => {
    // `change`: how much the weekly sales differ from the average so far, 0.2 is 20% more.
    const x = { ...style, places: style.places.map((p) => ({ ...p, weekly: p.weekly * (1 + change) })) };
    const weeks = x.seasonal ? weeksLeft : cover;
    const places = x.places.map((p) => ({ ...p, weeks: p.weekly > 0 ? p.stock / p.weekly : null, balance: Math.round(p.stock - p.weekly * weeks) }));
    const sum = (f: (p: (typeof places)[number]) => number) => places.reduce((n, p) => n + f(p), 0);
    const surplus = sum((p) => Math.max(0, p.balance));
    const gap = sum((p) => Math.max(0, -p.balance));
    const move = Math.min(surplus, gap);
    const weekly = sum((p) => p.weekly);
    return {
      seasonal: x.seasonal,
      cost: x.cost,
      price: x.price,
      places,
      stock: sum((p) => p.stock),
      weeks: weekly > 0 ? sum((p) => p.stock) / weekly : null,
      move,
      /** Above the need after the transfers: a markdown for season goods, no reorders for the rest. */
      extra: surplus - move,
      reorder: Math.round(x.seasonal ? Math.min(gap - move, weekly * Math.max(0, weeksLeft - lead)) : gap - move),
      missing: gap - move,
    };
  });
  const total = (f: (r: (typeof rows)[number]) => number) => rows.reduce((n, r) => n + f(r), 0);
  return {
    rows,
    value: total((r) => r.stock * r.cost),
    extraValue: total((r) => r.extra * r.cost),
    move: total((r) => r.move),
    moveSales: total((r) => r.move * r.price),
    reorder: total((r) => r.reorder),
    reorderCost: total((r) => r.reorder * r.cost),
  };
}

/* ---------- store KPIs: visitors, conversion, UPT, AUR ---------- */

/** One store in two periods: visitors, receipts, units and net sales, each before and now. */
export type StoreKpiRow = { name: string; before: StoreCounts; now: StoreCounts };
export type StoreCounts = { visitors: number; receipts: number; units: number; sales: number };

const counts = ([visitors, receipts, units, sales]: number[]): StoreCounts => ({ visitors, receipts, units, sales });
/** Names are in storeKpiText.ts, in the same order. */
export const STORE_KPI_SAMPLE = [
  { before: counts([6000, 1200, 2400, 120000]), now: counts([4500, 945, 1890, 98280]) },
  { before: counts([6000, 600, 900, 36000]), now: counts([9500, 1000, 1600, 62400]) },
  { before: counts([3000, 750, 1800, 45000]), now: counts([3200, 832, 2080, 49920]) },
];

export function storeFigures(x: StoreCounts) {
  const conversion = x.receipts / x.visitors;
  const upt = x.units / x.receipts;
  const aur = x.sales / x.units;
  return { ...x, conversion, upt, aur, atv: x.sales / x.receipts };
}

/**
 * Splits the change in sales between the four factors with logarithms: the parts add up exactly and do not depend
 * on the order of the factors (the LMDI method). Each part is the logarithmic mean of sales × ln(now ÷ before).
 */
function salesFactors(before: StoreCounts, now: StoreCounts) {
  const [a, b] = [storeFigures(before), storeFigures(now)];
  const mean = a.sales === b.sales ? a.sales : (b.sales - a.sales) / Math.log(b.sales / a.sales);
  const part = (k: "visitors" | "conversion" | "upt" | "aur") => mean * Math.log(b[k] / a[k]);
  return { visitors: part("visitors"), conversion: part("conversion"), upt: part("upt"), aur: part("aur") };
}

const open = (x: StoreCounts) => x.visitors > 0 && x.receipts > 0 && x.units > 0 && x.sales > 0;

/** Null without a single store that has all four figures in both periods. */
export function storeKpi(input: StoreKpiRow[]) {
  const same = input.filter((r) => open(r.before) && open(r.now));
  if (!same.length) return null;
  const other = input.filter((r) => !same.includes(r));
  const add = (list: StoreKpiRow[], k: "before" | "now") =>
    list.reduce((n, r) => ({ visitors: n.visitors + r[k].visitors, receipts: n.receipts + r[k].receipts, units: n.units + r[k].units, sales: n.sales + r[k].sales }), { visitors: 0, receipts: 0, units: 0, sales: 0 });
  const view = (name: string, before: StoreCounts, now: StoreCounts) => {
    const [a, b] = [storeFigures(before), storeFigures(now)];
    // 95% range for the difference of two shares: a smaller change can be chance.
    const noise = 1.96 * Math.sqrt((a.conversion * Math.max(0, 1 - a.conversion)) / a.visitors + (b.conversion * Math.max(0, 1 - b.conversion)) / b.visitors);
    return { name, before: a, now: b, factors: salesFactors(before, now), noise, clear: Math.abs(b.conversion - a.conversion) > noise };
  };
  const stores = same.map((r) => view(r.name, r.before, r.now));
  const sum = (k: "visitors" | "conversion" | "upt" | "aur") => stores.reduce((n, x) => n + x.factors[k], 0);
  return {
    stores,
    total: view("", add(same, "before"), add(same, "now")),
    /** Factors calculated in every store and added up: a shift between stores does not look like conversion or price. */
    byStore: { visitors: sum("visitors"), conversion: sum("conversion"), upt: sum("upt"), aur: sum("aur") },
    /** Stores without one of the periods: opened, closed or without a visitor count. */
    left: { count: other.length, before: add(other, "before").sales, now: add(other, "now").sales },
    impossible: same.some((r) => r.before.receipts > r.before.visitors || r.now.receipts > r.now.visitors || r.before.units < r.before.receipts || r.now.units < r.now.receipts),
  };
}

/* ---------- month pace: will the sales plan be met ---------- */

/** Daily sales of the invented store in the dashboard workbook (scripts/templates/build_store_dashboard.py --days). */
export const MONTH_PACE_SAMPLE: [string, number][] = [
  ["2026-08-17", 701.2],
  ["2026-08-18", 641.8],
  ["2026-08-19", 1082.7],
  ["2026-08-20", 969.4],
  ["2026-08-21", 2238.9],
  ["2026-08-22", 2895.4],
  ["2026-08-24", 1145.4],
  ["2026-08-25", 1053.8],
  ["2026-08-26", 961.4],
  ["2026-08-27", 1536],
  ["2026-08-28", 1697.6],
  ["2026-08-29", 2891],
  ["2026-08-31", 1325.1],
  ["2026-09-01", 790.7],
  ["2026-09-02", 921],
  ["2026-09-03", 727.8],
  ["2026-09-04", 1651.7],
  ["2026-09-05", 2697.7],
  ["2026-09-07", 985.4],
  ["2026-09-08", 1253.9],
  ["2026-09-09", 1454.8],
  ["2026-09-10", 1444.7],
  ["2026-09-11", 1402.5],
  ["2026-09-12", 2893.2],
  ["2026-09-14", 782.2],
  ["2026-09-15", 728.5],
  ["2026-09-16", 1196.2],
  ["2026-09-17", 910.4],
  ["2026-09-18", 1346.7],
  ["2026-09-19", 2903.8],
  ["2026-09-21", 771.6],
  ["2026-09-22", 1155.2],
  ["2026-09-23", 779.5],
  ["2026-09-24", 1348.8],
  ["2026-09-25", 1593],
  ["2026-09-26", 2932.7],
  ["2026-09-28", 868.5],
  ["2026-09-29", 1587.5],
  ["2026-09-30", 1064.2],
  ["2026-10-01", 1250],
  ["2026-10-02", 1621.5],
  ["2026-10-03", 2895.7],
  ["2026-10-05", 823.3],
  ["2026-10-06", 657.1],
  ["2026-10-07", 1539.2],
  ["2026-10-08", 1613.2],
  ["2026-10-09", 1625],
  ["2026-10-10", 2732.8],
];
export const MONTH_PACE_PLAN = 45000;

/**
 * How far four month forecasts out of five were from the result at most, by day of the month. Measured on sales of
 * 29 real clothing and shoe stores (Zenodo 19784493): `small` is one store with 100–300 items a month, `large` all
 * stores together, about 1,000 items a month.
 */
export const FORECAST_MISS: { day: number; small: number; large: number }[] = [
  { day: 1, small: 0.6, large: 0.4 },
  { day: 3, small: 0.52, large: 0.33 },
  { day: 5, small: 0.44, large: 0.26 },
  { day: 7, small: 0.34, large: 0.19 },
  { day: 10, small: 0.26, large: 0.13 },
  { day: 15, small: 0.23, large: 0.12 },
  { day: 20, small: 0.13, large: 0.09 },
  { day: 25, small: 0.09, large: 0.04 },
  { day: 28, small: 0.06, large: 0.03 },
];

export function forecastMiss(day: number, size: "small" | "large") {
  const i = FORECAST_MISS.findLastIndex((x) => x.day <= day);
  const [a, b] = [FORECAST_MISS[Math.max(0, i)], FORECAST_MISS[Math.min(FORECAST_MISS.length - 1, i + 1)]];
  return b.day > a.day ? a[size] + ((b[size] - a[size]) * (day - a.day)) / (b.day - a.day) : a[size];
}

/** 0 is Monday. Day numbers are days since 1 January 1970, a Thursday. */
const weekday = (day: number) => (((day + 3) % 7) + 7) % 7;

/**
 * Forecast of the month from sales by day. Every weekday weighs as much as it sold on average in the last 8 weeks; a
 * weekday with sales in fewer than half of the weeks is closed, and so is a past day of the month that is not in the
 * list (a day without sales is in it with 0). Sales on a closed weekday are added as they are and not multiplied.
 * The last day with sales is today. Null without sales.
 */
export function monthPace(rows: { day: number; sales: number }[], plan: number, size: "small" | "large") {
  const byDay = new Map<number, number>();
  for (const r of rows) byDay.set(r.day, (byDay.get(r.day) ?? 0) + r.sales);
  const sold = [...byDay].filter(([, v]) => v > 0).map(([d]) => d);
  if (!sold.length) return null;
  const [first, today] = [Math.min(...sold), Math.max(...sold)];
  const weekdays = Array.from({ length: 7 }, (_, w) => {
    const all = Array.from({ length: 56 }, (_, i) => today - i).filter((d) => d >= first && weekday(d) === w);
    const open = all.map((d) => byDay.get(d) ?? 0).filter((v) => v > 0);
    return open.length && open.length >= all.length / 2 ? open.reduce((a, b) => a + b, 0) / open.length : 0;
  });
  const date = new Date(today * 864e5);
  const start = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1) / 864e5;
  const length = Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 1) / 864e5 - start;
  const month = Array.from({ length }, (_, i) => start + i);
  const passed = today - start + 1;
  const weigh = (d: number) => (d <= today && !byDay.has(d) ? 0 : weekdays[weekday(d)]);
  const weight = (list: number[]) => list.reduce((n, d) => n + weigh(d), 0);
  const [before, after, left] = [weight(month.slice(0, passed)), weight(month), month.slice(passed)];
  const done = month.slice(0, passed).reduce((n, d) => n + (byDay.get(d) ?? 0), 0);
  const share = after ? before / after : 0;
  const extra = month.slice(0, passed).reduce((n, d) => n + (weigh(d) ? 0 : (byDay.get(d) ?? 0)), 0);
  const forecast = share ? (done - extra) / share + extra : 0;
  const miss = forecastMiss(passed, size);
  const [low, high] = [forecast / (1 + miss), forecast / (1 - miss)];
  const openLeft = left.filter((d) => weekdays[weekday(d)] > 0).length;
  const missing = Math.max(0, plan - done);
  return {
    today,
    history: today - first + 1,
    passed,
    done,
    planned: plan * share,
    share,
    forecast,
    low,
    high,
    miss,
    /** Sales so far ÷ days passed × days in the month. */
    simple: (done / passed) * length,
    openLeft,
    perDay: openLeft ? missing / openLeft : 0,
    weekdays: weekdays.map((average, w) => ({ average, left: left.filter((d) => weekday(d) === w).length, target: after > before ? (missing * average) / (after - before) : 0 })),
    verdict: plan <= 0 ? ("none" as const) : done >= plan ? ("done" as const) : low >= plan ? ("likely" as const) : high < plan ? ("unlikely" as const) : ("early" as const),
  };
}
