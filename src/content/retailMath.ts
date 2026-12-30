/**
 * Retail math: the figures of one store, the 24 metrics made of them and the practice questions.
 * English only: the article /blog/retail-math-formulas has no PL or RU version.
 */
export const RETAIL_MATH_INPUTS = [
  { group: "Sales", id: "visitors", label: "Visitors", initial: 20000 },
  { group: "Sales", id: "transactions", label: "Transactions", initial: 3000 },
  { group: "Sales", id: "soldUnits", label: "Units sold", initial: 6600 },
  { group: "Sales", id: "returnedUnits", label: "Units returned", initial: 600 },
  { group: "Sales", id: "ticket", label: "Kept units at original ticket price, $", initial: 360000 },
  { group: "Sales", id: "markdowns", label: "Markdowns and discounts on them, $", initial: 60000 },
  { group: "Sales", id: "lastYear", label: "Net sales, same period last year, $", initial: 288000 },
  { group: "Sales", id: "weeks", label: "Weeks in the period", initial: 13 },
  { group: "Space, labor and fixed costs", id: "area", label: "Selling space, sq ft", initial: 2500 },
  { group: "Space, labor and fixed costs", id: "hours", label: "Labor hours", initial: 1500 },
  { group: "Space, labor and fixed costs", id: "fixedCosts", label: "Fixed costs, $", initial: 140000 },
  { group: "Space, labor and fixed costs", id: "shrink", label: "Stock missing at the count, $ at retail", initial: 4500 },
  { group: "Inventory", id: "stock0", label: "Inventory at cost, start, $", initial: 180000 },
  { group: "Inventory", id: "stock1", label: "Inventory at cost, end of month 1, $", initial: 190000 },
  { group: "Inventory", id: "stock2", label: "Inventory at cost, end of month 2, $", initial: 176000 },
  { group: "Inventory", id: "stock3", label: "Inventory at cost, end of month 3, $", initial: 158000 },
  { group: "Inventory", id: "purchases", label: "Purchases at cost, $", initial: 110000 },
  { group: "Inventory", id: "openingUnits", label: "Units in stock at the start", initial: 8000 },
  { group: "Inventory", id: "receivedUnits", label: "Units received", initial: 5000 },
  { group: "Next month at retail prices", id: "planSales", label: "Planned sales, $", initial: 90000 },
  { group: "Next month at retail prices", id: "planMarkdowns", label: "Planned markdowns, $", initial: 20000 },
  { group: "Next month at retail prices", id: "planClosing", label: "Planned closing stock, $", initial: 440000 },
  { group: "Next month at retail prices", id: "planOpening", label: "Opening stock, $", initial: 430000 },
  { group: "Next month at retail prices", id: "onOrder", label: "On order for the month, $", initial: 70000 },
] as const;

export type RetailMathInput = Record<(typeof RETAIL_MATH_INPUTS)[number]["id"], number>;
type Format = "$" | "$0" | "%" | "x";
type Metric = { group: string; name: string; formula: string; format: Format; value: (v: RetailMathInput) => number };

const netSales = (v: RetailMathInput) => v.ticket - v.markdowns;
const netUnits = (v: RetailMathInput) => v.soldUnits - v.returnedUnits;
const cogs = (v: RetailMathInput) => v.stock0 + v.purchases - v.stock3;
const averageStock = (v: RetailMathInput) => (v.stock0 + v.stock1 + v.stock2 + v.stock3) / 4;
const margin = (v: RetailMathInput) => netSales(v) - cogs(v);
const yearly = (v: RetailMathInput) => 52 / v.weeks;

/** The article prints the same names, formulas and results; check:content compares them. */
export const RETAIL_MATH_METRICS: Metric[] = [
  { group: "Sales", name: "Net sales", formula: "original ticket value of kept units − markdowns and discounts", format: "$0", value: netSales },
  { group: "Sales", name: "Conversion rate", formula: "transactions ÷ visitors", format: "%", value: (v) => v.transactions / v.visitors },
  { group: "Sales", name: "Average transaction value (ATV)", formula: "net sales ÷ transactions", format: "$", value: (v) => netSales(v) / v.transactions },
  { group: "Sales", name: "Units per transaction (UPT)", formula: "net units ÷ transactions", format: "x", value: (v) => netUnits(v) / v.transactions },
  { group: "Sales", name: "Average unit retail (AUR)", formula: "net sales ÷ net units", format: "$", value: (v) => netSales(v) / netUnits(v) },
  { group: "Sales", name: "Return rate", formula: "units returned ÷ units sold", format: "%", value: (v) => v.returnedUnits / v.soldUnits },
  { group: "Sales", name: "Comp sales growth", formula: "net sales ÷ same stores’ net sales last year − 1", format: "%", value: (v) => netSales(v) / v.lastYear - 1 },
  { group: "Sales", name: "Sales per square foot", formula: "net sales ÷ selling space", format: "$", value: (v) => netSales(v) / v.area },
  { group: "Sales", name: "Sales per labor hour", formula: "net sales ÷ hours worked", format: "$", value: (v) => netSales(v) / v.hours },
  { group: "Margin", name: "Average unit cost (AUC)", formula: "cost of goods sold ÷ net units", format: "$", value: (v) => cogs(v) / netUnits(v) },
  { group: "Margin", name: "Initial markup (IMU)", formula: "(original ticket − cost) ÷ original ticket", format: "%", value: (v) => 1 - cogs(v) / v.ticket },
  { group: "Margin", name: "Markup on cost", formula: "(original ticket − cost) ÷ cost", format: "%", value: (v) => v.ticket / cogs(v) - 1 },
  { group: "Margin", name: "Markdown rate", formula: "markdown dollars ÷ net sales", format: "%", value: (v) => v.markdowns / netSales(v) },
  { group: "Margin", name: "Gross margin", formula: "(net sales − cost of goods sold) ÷ net sales", format: "%", value: (v) => margin(v) / netSales(v) },
  { group: "Margin", name: "Break-even sales", formula: "fixed costs ÷ gross margin %", format: "$0", value: (v) => v.fixedCosts / (margin(v) / netSales(v)) },
  { group: "Inventory", name: "Cost of goods sold (COGS)", formula: "opening inventory + purchases − closing inventory", format: "$0", value: cogs },
  { group: "Inventory", name: "Average inventory", formula: "sum of the counts ÷ number of counts", format: "$0", value: averageStock },
  { group: "Inventory", name: "Inventory turnover, per year", formula: "COGS ÷ average inventory × 52 ÷ weeks", format: "x", value: (v) => (cogs(v) / averageStock(v)) * yearly(v) },
  { group: "Inventory", name: "GMROI, per year", formula: "gross margin $ ÷ average inventory at cost × 52 ÷ weeks", format: "x", value: (v) => (margin(v) / averageStock(v)) * yearly(v) },
  { group: "Inventory", name: "Sell-through", formula: "net units ÷ (opening units + units received)", format: "%", value: (v) => netUnits(v) / (v.openingUnits + v.receivedUnits) },
  { group: "Inventory", name: "Weeks of supply (WOS)", formula: "units left ÷ average weekly units sold", format: "x", value: (v) => (v.openingUnits + v.receivedUnits - netUnits(v)) / (netUnits(v) / v.weeks) },
  { group: "Inventory", name: "Stock-to-sales ratio", formula: "opening units ÷ units sold in a month", format: "x", value: (v) => v.openingUnits / (netUnits(v) / ((v.weeks * 12) / 52)) },
  { group: "Inventory", name: "Shrink rate", formula: "missing stock ÷ net sales", format: "%", value: (v) => v.shrink / netSales(v) },
  { group: "Inventory", name: "Open-to-buy (OTB)", formula: "planned sales + markdowns + closing stock − opening stock − on order", format: "$0", value: (v) => v.planSales + v.planMarkdowns + v.planClosing - v.planOpening - v.onOrder },
];

export function formatRetailMath(value: number, format: Format): string {
  if (!Number.isFinite(value)) return "—";
  const digits = format === "%" ? 1 : format === "$0" ? 0 : 2;
  const n = new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(Math.abs(format === "%" ? value * 100 : value));
  return `${value < 0 && Number(n.replace(/,/g, "")) ? "−" : ""}${format[0] === "$" ? "$" : ""}${n}${format === "%" ? "%" : ""}`;
}

/* ---------- practice questions ---------- */

export type Question = { text: string; answer: number; format: Format; how: string };

/** The same seed gives the same questions, so the server and the browser draw the same page. */
export function retailMathQuestions(seed: number): Question[] {
  let s = seed >>> 0;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = (from: number, to: number, step: number) => from + step * Math.floor(rnd() * ((to - from) / step + 1));
  const n = (v: number, digits = 0) => new Intl.NumberFormat("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
  const q = (text: string, answer: number, format: Format, how: string): Question => ({ text, answer, format, how: `${how} = ${formatRetailMath(answer, format)}` });

  const units = pick(300, 900, 20), perBasket = pick(15, 32, 1) / 10, aur = pick(30, 70, 1);
  const baskets = 10 * Math.round(units / perBasket / 10);
  const cost = pick(12, 30, 1), ticket = pick(60, 100, 5);
  const imu = pick(55, 70, 1), price = pick(40, 120, 10);
  const cost2 = pick(20, 30, 1), ticket2 = pick(70, 100, 10), off = pick(20, 40, 5);
  const first = pick(20, 40, 10), second = pick(10, 30, 10);
  const opening = pick(200, 600, 50), received = pick(200, 800, 50), sold = pick(150, 380, 10);
  const stock = pick(600, 2400, 100), weekly = pick(60, 200, 10);
  const ps = pick(80, 160, 10), pm = pick(10, 30, 5), close = pick(220, 300, 10), open = pick(180, 240, 10), order = pick(20, 45, 5);
  const gm = pick(120, 300, 10), inv = pick(60, 140, 10);
  const last = pick(200, 400, 10), change = pick(-12, 18, 1), thisYear = Math.round(last * (100 + change)) / 100;
  return [
    q(`A store sold ${n(units)} units for $${n(units * aur)} after returns. What is the AUR?`, aur, "$", `$${n(units * aur)} ÷ ${n(units)}`),
    q(`The same ${n(units)} units went through ${n(baskets)} transactions. What is the UPT?`, units / baskets, "x", `${n(units)} ÷ ${n(baskets)}`),
    q(`A jacket costs $${cost} and has a $${ticket} ticket. What is the IMU?`, 1 - cost / ticket, "%", `(${ticket} − ${cost}) ÷ ${ticket}`),
    q(`You need an IMU of ${imu}%. The ticket will be $${price}. What is the most you can pay?`, (price * (100 - imu)) / 100, "$", `$${price} × (100% − ${imu}%)`),
    q(`An item costs $${cost2}, has a $${ticket2} ticket and sells at ${off}% off. What is the gross margin?`, 1 - cost2 / (ticket2 * (1 - off / 100)), "%", `Price $${n(ticket2 * (1 - off / 100), 2)}; (${n(ticket2 * (1 - off / 100), 2)} − ${cost2}) ÷ ${n(ticket2 * (1 - off / 100), 2)}`),
    q(`A style is ${first}% off, then another ${second}% off the reduced price. What is the total discount?`, 1 - (1 - first / 100) * (1 - second / 100), "%", `1 − ${n(1 - first / 100, 2)} × ${n(1 - second / 100, 2)}`),
    q(`Opening stock ${n(opening)} units, received ${n(received)}, sold ${n(sold)}. What is the sell-through?`, sold / (opening + received), "%", `${n(sold)} ÷ (${n(opening)} + ${n(received)})`),
    q(`There are ${n(stock)} units in stock, and ${n(weekly)} sell in an average week. How many weeks of supply is that?`, stock / weekly, "x", `${n(stock)} ÷ ${n(weekly)}`),
    q(`Planned sales $${ps}K, markdowns $${pm}K, closing stock $${close}K, opening stock $${open}K, on order $${order}K. What is the open-to-buy, in dollars?`, (ps + pm + close - open - order) * 1000, "$0", `${ps} + ${pm} + ${close} − ${open} − ${order}, in thousands`),
    q(`Net sales are $${n(thisYear, 1)}K against $${last}K in the same stores last year. What is the comp?`, thisYear / last - 1, "%", `${n(thisYear, 1)} ÷ ${last} − 1`),
    q(`Gross margin for the year is $${gm}K, average inventory at cost is $${inv}K. What is the GMROI?`, gm / inv, "x", `${gm} ÷ ${inv}`),
  ];
}

/** Accepts the printed answer and small rounding differences. */
export function isRightAnswer(typed: number, { answer, format }: Question): boolean {
  const target = format === "%" ? answer * 100 : answer;
  const tolerance = format === "$0" ? 0.5 : format === "%" ? 0.1 : 0.01;
  return Math.abs(typed - target) <= tolerance + 1e-9;
}
