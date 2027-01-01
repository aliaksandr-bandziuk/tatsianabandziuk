/**
 * Content checks for src/content/fallback (task 02).
 *   npx tsx scripts/check-content.ts
 *
 * - seo.title ≤ 60, seo.description ≤ 155 on every page
 * - the misspelling "Бандзюк" never appears
 * - no empty headings (h1/h2/title fields), no empty FAQ answers
 * - article structure: h2 ids unique, calculator labels complete, full articles ≥ 800 words
 * - every service/case/post/category key has the same slug as the registry
 * - the margin calculator returns the figures the articles quote
 * Exit code 1 on any error. Warnings (placeholders) are listed but do not fail.
 */
import { existsSync, readFileSync } from "node:fs";
import { en } from "../src/content/fallback/en";
import { pl } from "../src/content/fallback/pl";
import { ru } from "../src/content/fallback/ru";
import { CALCULATORS, CASE_SLUGS, CATEGORY_SLUGS, POSTS, SERVICE_SLUGS } from "../src/content/fallback/registry";
import { dayToIso, lastYear, retailWeek, weeksInYear, yearStart } from "../src/content/retailCalendar";
import { abcXyz, averageStock, wssi, CALCULATOR_FIELDS, likeForLike, markdownPlan, median, openToBuy, priceLadder, promotionGrowth, salesReport, salesTotals, type SalesSample, type StoreRow, solveMargin, type MarginInput, SIZE_SAMPLE, sizeReport, PVM_SAMPLE, priceVolumeMix, AGE_SAMPLE, AGE_SAMPLE_DATE, AGE_SAMPLE_PAST, AGE_LIMITS, STOCK_PLAN_SAMPLE, stockPlan, STORE_KPI_SAMPLE, storeKpi, MONTH_PACE_SAMPLE, MONTH_PACE_PLAN, monthPace, inventoryAge, readDays } from "../src/content/calculators";
import { INVENTORY_AGE_TEXT } from "../src/content/inventoryAgeText";
import { SKILL_CHECK_TEXT } from "../src/content/skillCheckText";
import { STORE_KPI_TEXT } from "../src/content/storeKpiText";
import { STOCK_PLAN_TEXT } from "../src/content/stockPlanText";
import { PVM_TEXT } from "../src/content/pvmText";
import { SIZE_REPORT_TEXT } from "../src/content/sizeReportText";
import { formatRetailMath, isRightAnswer, RETAIL_MATH_INPUTS, RETAIL_MATH_METRICS, retailMathQuestions, type RetailMathInput } from "../src/content/retailMath";
import type { AccentHeading, Locale, SiteContent } from "../src/content/types";

const errors: string[] = [];
const warnings: string[] = [];
const err = (m: string) => errors.push(m);
const warn = (m: string) => warnings.push(m);

const CONTENT: Record<Locale, SiteContent> = { en, pl, ru };
const MISSPELLING = /Бандзюк/i;
const PLACEHOLDER = /lorem ipsum|placeholder|tekst zastępczy|заглушк/i;


const accent = (h: AccentHeading) => [h.before, h.accent, h.after].filter(Boolean).join(" ").trim();
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** Walks every string in the content and applies the text rules. */
function walk(value: unknown, where: string, lang: Locale) {
  if (typeof value === "string") {
    if (MISSPELLING.test(value)) err(`${lang} ${where}: contains the misspelling "Бандзюк"`);
    return;
  }
  if (Array.isArray(value)) return value.forEach((v, i) => walk(v, `${where}[${i}]`, lang));
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) walk(v, where ? `${where}.${k}` : k, lang);
  }
}

/** In-text links, [label](post:key): the key must exist in this language. */
function linkCheck(texts: string[], where: string, c: SiteContent) {
  const known: Record<string, { key: string }[]> = { post: c.posts, case: c.caseStudies, service: c.services, tool: c.calculators };
  const pages = ["free-templates", "courses", "about", "contact", "blog", "tools", "services", "case-studies"];
  for (const m of texts.join("\n").matchAll(/\]\(([^)\n]*)\)/g)) {
    const [kind, key] = m[1].split(":");
    const ok = kind === "file" ? existsSync(`public/downloads/${key}`) : kind === "page" ? pages.includes(key) : known[kind]?.some((x) => x.key === key);
    if (!ok) err(`${c.locale} ${where}: in-text link to unknown "${m[1]}"`);
    if (where === `post ${key}`) err(`${c.locale} ${where}: links to itself`);
  }
}

/** Finds every { seo } object and checks lengths. */
function seoCheck(value: unknown, where: string, lang: Locale) {
  if (Array.isArray(value)) return value.forEach((v, i) => seoCheck(v, `${where}[${i}]`, lang));
  if (!value || typeof value !== "object") return;
  const obj = value as Record<string, unknown>;
  if (obj.seo && typeof obj.seo === "object") {
    const seo = obj.seo as { title?: string; description?: string };
    if (!seo.title?.trim()) err(`${lang} ${where}.seo.title is empty`);
    else if (seo.title.length > 60) err(`${lang} ${where}.seo.title is ${seo.title.length} chars (max 60): ${seo.title}`);
    if (!seo.description?.trim()) err(`${lang} ${where}.seo.description is empty`);
    else if (seo.description.length > 155) err(`${lang} ${where}.seo.description is ${seo.description.length} chars (max 155)`);
  }
  for (const [k, v] of Object.entries(obj)) if (k !== "seo") seoCheck(v, where ? `${where}.${k}` : k, lang);
}

/** Heading-like fields must not be empty. */
function headingCheck(value: unknown, where: string, lang: Locale) {
  if (Array.isArray(value)) return value.forEach((v, i) => headingCheck(v, `${where}[${i}]`, lang));
  if (!value || typeof value !== "object") return;
  for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
    const here = where ? `${where}.${k}` : k;
    if (/(^h1$|Title$|^title$)/.test(k)) {
      if (typeof v === "string" && !v.trim()) err(`${lang} ${here} is an empty heading`);
      if (k === "h1" && v && typeof v === "object" && !accent(v as AccentHeading)) err(`${lang} ${here} is an empty heading`);
    }
    if (k === "answer" && typeof v === "string" && !v.trim()) err(`${lang} ${here} is an empty FAQ answer`);
    headingCheck(v, here, lang);
  }
}

/** Known answers for the margin calculator: [input, field, expected]. */
const M: MarginInput = { mode: "margin", cost: 20, price: 50, priceInclVat: false, targetMargin: 60, markup: 150, vat: 23, discount: 20 };
const MARGIN_CASES: [Partial<MarginInput>, (r: NonNullable<ReturnType<typeof solveMargin>>) => number | null, number | null][] = [
  [{}, (r) => r.margin, 0.6],
  [{}, (r) => r.markup, 1.5],
  [{}, (r) => r.priceGross, 61.5],
  [{ price: 61.5, priceInclVat: true }, (r) => r.margin, 0.6],
  [{ mode: "priceFromMargin", targetMargin: 65 }, (r) => r.priceNet, 57.142857],
  [{ mode: "priceFromMarkup" }, (r) => r.priceNet, 50],
  [{ mode: "maxCost", price: 61.5, priceInclVat: true }, (r) => r.cost, 20],
  [{}, (r) => r.discounted.margin, 0.5],
  [{}, (r) => r.discounted.extraUnits, 0.5],
  [{ discount: 60 }, (r) => r.discounted.extraUnits, null],
  [{ cost: 0 }, (r) => r.markup, null],
];
for (const [patch, pick, expected] of MARGIN_CASES) {
  const r = solveMargin({ ...M, ...patch });
  const got = r && pick(r);
  if (expected === null ? got !== null : got === null || Math.abs(got - expected) > 1e-6) err(`margin calculator ${JSON.stringify(patch)}: ${got}, expected ${expected}`);
}
for (const patch of [{ mode: "priceFromMargin", targetMargin: 100 }, { cost: NaN }, { price: -1 }, { discount: 101 }] as Partial<MarginInput>[])
  if (solveMargin({ ...M, ...patch })) err(`margin calculator accepts impossible input ${JSON.stringify(patch)}`);

/** Known answers for the average stock: first and last balance count half, trailing empty cells are ignored. */
{
  const b = [110, 120, 155, 170, 160, 145, 135, 140, 165, 180, 170, 145, 120];
  if (averageStock(b) !== 150) err(`average stock: ${averageStock(b)}, expected 150`);
  if (averageStock([400, 520, 460, 600, 420]) !== 497.5) err("average stock: quarterly example should be 497.5");
  if (averageStock([100, 200, NaN, NaN]) !== 150) err("average stock should ignore empty cells at the end");
  if (averageStock([100, NaN, 200]) !== null || averageStock([100]) !== null || averageStock([100, -1]) !== null) err("average stock accepts impossible balances");
}

/** Known answers for the channel stock calculator: 200 + 1000 − 720 over 12 weeks. */
{
  const at = (over: Record<string, number>) => CALCULATOR_FIELDS.channelStock.results.map((r) => r.compute({ opening: 200, sellIn: 1000, sellOut: 720, weeks: 12, ...over }));
  if (at({}).join() !== "480,8,0.6,0.72") err(`channel stock calculator: ${at({}).join()}`);
  if (at({ sellOut: 1300 }).slice(0, 3).some((n) => n !== null)) err("channel stock calculator accepts sell-out above the available stock");
}

/** Known answers for the like-for-like calculator: the chain used as the example in the three articles. */
{
  const chain: StoreRow[] = [
    { before: 1000, now: 1030, status: "comparable" },
    { before: 200, now: 260, status: "resized" },
    { before: 90, now: 210, status: "opened" },
    { before: 0, now: 180, status: "opened" },
    { before: 110, now: 30, status: "closed" },
  ];
  const pct = (n?: number) => ((n ?? NaN) * 100).toFixed(1);
  const strict = likeForLike(chain, false, 0.02);
  const wide = likeForLike(chain, true, 0);
  const p = strict?.points;
  if ([pct(strict?.lfl), pct(strict?.total), pct(strict?.real), pct(wide?.lfl)].join() !== "3.0,22.1,1.0,7.5") err(`like-for-like calculator: ${pct(strict?.lfl)}, ${pct(strict?.total)}, ${pct(strict?.real)}, ${pct(wide?.lfl)}`);
  if ([p?.comparable, p?.resized, p?.opened, p?.closed].map(pct).join() !== "2.1,4.3,21.4,-5.7") err("like-for-like calculator: contributions differ from the articles");
  if (likeForLike([{ before: 0, now: 5, status: "opened" }], false, 0) || likeForLike([{ before: NaN, now: 5, status: "comparable" }], false, 0)) err("like-for-like calculator accepts impossible input");
}

/** ABC/XYZ: the product that crosses 80% is A, a dominant best-seller is A, and the classes printed in the articles. */
{
  const limits = { a: 0.8, b: 0.95, x: 0.5, y: 1 };
  const classes = (sales: number[], units: number[] = []) => abcXyz(sales.map((n, i) => ({ name: String(i), sales: n, units })), limits).map((r) => r.abc + (r.xyz ?? "")).join();
  if (classes([24, 18, 14, 11, 9, 7, 6, 5, 3.5, 2.5]) !== "A,A,A,A,A,A,B,B,B,C") err(`ABC: ${classes([24, 18, 14, 11, 9, 7, 6, 5, 3.5, 2.5])}`);
  if (classes([90, 4, 3, 2, 1]) !== "A,B,B,C,C") err("ABC: one product with 90% of sales should be A");
  if (classes([50, 30, 15, 5]) !== "A,A,B,C") err("ABC: a cumulative share of exactly 80% or 95% should close the class");
  if (classes([1, 1], [90, 100, 110]) !== "AX,AX" || classes([1, 1], [1, NaN, 2]) !== "A,A" || classes([1, 1], [0, 0, 0]) !== "A,A") err("XYZ: wrong class, or a class from too little data");
}

/** WSSI planner: the closing stock, cover and changes printed in the article (the Excel template gives the same). */
{
  const on = [60, 60, 60, 60, 60, 60, 50, 50, 40, 20, 0, 0];
  const weeks = [40, 42, 45, 48, 52, 58, 64, 70, 78, 90, 84, 60].map((sales, i) => ({ sales, intake: on[i] }));
  const full = wssi({ opening: 250, trend: 1, target: 5, after: 45, first: 1, weeks });
  const less = wssi({ opening: 250, trend: 0.85, target: 5, after: 45, first: 1, weeks });
  const row = (r: (typeof full)[number]) => [r.closing, r.cover, r.change].map((n) => n.toFixed(2)).join();
  if (row(full[0]) !== "270.00,5.39,-25.00" || row(full[11]) !== "39.00,0.87,45.00" || row(less[0]) !== "276.00,6.22,-60.00" || row(less[11]) !== "148.65,3.89,38.25") err("WSSI: figures differ from the article");
  const end = wssi({ opening: 100, trend: 1, target: 2, after: 0, first: 1, weeks: [{ sales: 10, intake: 0 }, { sales: 0, intake: 0 }, { sales: 200, intake: 0 }] });
  if (!end[0].cover || end[0].open || end[2].cover !== 0 || end[2].closing !== -110) err("WSSI: wrong cover at the end of a range or in a week without sales");
  const late = wssi({ opening: 250, trend: 0.85, target: 5, after: 45, first: 7, weeks });
  const sum = (sign: number) => Math.round(late.reduce((n, r) => n + Math.max(0, sign * r.change), 0));
  if (late.slice(0, 6).some((r) => r.change) || sum(1) !== 95 || sum(-1) !== 52) err(`WSSI with a six-week lead time: order ${sum(1)}, cancel ${sum(-1)}`);
  if (wssi({ opening: 2000, trend: 1, target: 5, after: 45, first: 1, weeks })[11].excess !== 1044) err("WSSI: wrong stock above target");
}

/** Open-to-buy planner: the budgets printed in the articles, an overbought start, and the one-month formula. */
{
  const months = [[100, 8, 110], [120, 6, 100], [130, 5, 80], [125, 10, 40], [110, 25, 10], [90, 30, 0]].map(([sales, markdowns, onOrder]) => ({ sales, markdowns, onOrder, closing: 0 }));
  const plan = (trend: number) => openToBuy({ opening: 215, weeks: 8, after: 95, trend, margin: 0.6, vat: 0, months }).map((r) => r.otb.toFixed(1)).join();
  if (plan(1) !== "13.0,31.8,37.3,63.1,109.2,125.0") err(`open-to-buy plan: ${plan(1)}`);
  if (plan(0.85) !== "-36.5,-23.6,-3.1,46.0,95.1,110.8") err(`open-to-buy at 85%: ${plan(0.85)}`);
  const one = openToBuy({ opening: 215, weeks: null, after: 0, trend: 1, margin: 0.6, vat: 0.2, months: [{ sales: 100, markdowns: 8, onOrder: 110, closing: 230 }] })[0];
  if (one.otb !== 13 || Math.abs(one.cost - 13 / 1.2 * 0.4) > 1e-9) err("open-to-buy: the one-month formula or the budget at cost is wrong");
}

/** Markdown planner: the figures printed in the articles, a sold-out stock and a price below the floor. */
{
  const steps = [[0, 1], [0.2, 1.4], [0.3, 2], [0.4, 2.6], [0.5, 3.2]].map(([markdown, growth]) => ({ markdown, growth }));
  const input = { stock: 400, weekly: 20, weeks: 6, price: 50, salvage: 10, wait: 3, steps };
  const got = markdownPlan(input).map((r) => [r.sold, r.income, r.later].map(Math.round).join("/")).join();
  if (got !== "120/8800/8800,168/9040/8920,240/10000/9400,312/10240/9520,384/9760/9280") err(`markdown plan: ${got}`);
  const need = [0.2, 0.3, 0.4, 0.5].map((m) => [10, 20].map((f) => promotionGrowth(50, f, m)?.toFixed(2)).join("/")).join();
  if (need !== "1.33/1.50,1.60/2.00,2.00/3.00,2.67/6.00") err(`markdown break-even: ${need}`);
  if (markdownPlan({ ...input, stock: 50 })[4].income !== 1250 || promotionGrowth(50, 30, 0.4) !== null) err("markdown plan: sold-out stock or a price at the floor is wrong");
}

/** Price ladder: the figures printed in the articles and the median of an even and an odd list. */
{
  const rows = [[29, 6, 240], [39, 5, 220], [49, 12, 310], [69, 9, 130], [89, 4, 100]].map(([price, styles, units]) => ({ price, styles, units }));
  const l = priceLadder(rows, { entry: 0.8, top: 1.3 });
  const got = l && `${l.typical} ` + l.rows.map((r) => [r.tier, r.index?.toFixed(2), r.step === null ? "-" : Math.round(r.step * 100)].join("/")).join();
  if (got !== "49 0/1.44/-,0/1.58/34,1/0.93/26,2/0.52/41,2/0.90/29") err(`price ladder: ${got}`);
  if (Math.abs(median([69.99, 134.99, 144, 149.99, 209.99, 299, 450, 489]) - 179.99) > 1e-9 || median([3, 1, 2]) !== 2) err("price ladder: wrong median");
  if (priceLadder([{ price: 10, styles: 1, units: 0 }, { price: 20, styles: 1, units: 0 }], { entry: 0.8, top: 1.3 })?.typical !== 15) err("price ladder: wrong typical price for two styles");
}

/** Retail math: every metric is in the article under the same name, formula and result; the practice answers are right. */
{
  const input = Object.fromEntries(RETAIL_MATH_INPUTS.map((i) => [i.id, i.initial])) as RetailMathInput;
  const printed = new Map(
    (en.posts.find((p) => p.key === "retail-math")?.body ?? []).flatMap((b) => (b.type === "table" ? b.rows.map((r): [string, string] => [`${r.cells[0]} = ${r.cells[1]}`, String(r.cells[2])]) : [])),
  );
  for (const m of RETAIL_MATH_METRICS) {
    const got = formatRetailMath(m.value(input), m.format);
    if (printed.get(`${m.name} = ${m.formula}`) !== got) err(`retail math: ${m.name} is ${got}, the article says ${printed.get(`${m.name} = ${m.formula}`)}`);
  }
  for (let seed = 1; seed <= 500; seed++)
    for (const q of retailMathQuestions(seed)) {
      const typed = parseFloat(formatRetailMath(q.answer, q.format).replace("−", "-").replace(/[$,%]/g, ""));
      if (!Number.isFinite(q.answer) || !isRightAnswer(typed, q) || isRightAnswer(typed + 5, q) || (q.answer <= 0 && !/comp/.test(q.text))) err(`retail math question, seed ${seed}: ${q.text} ${q.how}`);
    }
}

/** Sales report example: the figures printed in the articles, from the file the page loads. */
{
  const sample = JSON.parse(readFileSync("public/downloads/sales-report-sample.json", "utf8")) as SalesSample;
  const year = salesReport(sample.rows, { end: 103, span: 52 });
  const show = (t: ReturnType<typeof salesTotals> | null) => t && [t.sales, t.units, t.price?.toFixed(2), ((t.margin ?? 0) * 100).toFixed(1), ((t.discount ?? 0) * 100).toFixed(1)].join("/");
  if (show(year.now) !== "386860/11403/33.93/50.6/4.3" || show(year.before) !== "623464/19465/32.03/50.2/6.6") err(`sales report: ${show(year.now)} ${show(year.before)}`);
  const parts = year.byCategory(sample.categories);
  if (parts.reduce((n, p) => n + p.now.sales, 0) !== year.now.sales || parts[10].now.margin?.toFixed(3) !== "-0.234") err("sales report: categories do not add up");
  if (salesReport(sample.rows, { end: 102, span: 52 }).before !== null || salesReport(sample.rows, { end: 52, span: 1 }).before?.sales !== 5228) err("sales report: wrong last-year period");
  if (year.trend.length !== 52 || year.trend.reduce((n, w) => n + w.now, 0) !== year.now.sales) err("sales report: the chart does not match the card");
}

/** Price-volume-mix tool: the figures printed in the articles, and the parts add up. */
{
  const rows = PVM_SAMPLE.map(([units0, sales0, units1, sales1], i) => ({ name: PVM_TEXT.en.names[i][0], group: PVM_TEXT.en.names[i][1], units0, sales0, units1, sales1 }));
  const show = (r: ReturnType<typeof priceVolumeMix>) => r && [r.before, r.volume, r.mix, r.price, r.added, r.dropped, r.after].map(Math.round).join("/");
  if (show(priceVolumeMix(rows)) !== "86000/14000/-11900/340/11250/-14000/85690") err(`pvm by product: ${show(priceVolumeMix(rows))}`);
  const groups = show(priceVolumeMix(rows.map((r) => ({ ...r, name: r.group }))));
  if (groups !== "86000/24000/-16900/6590/0/-14000/85690") err(`pvm by group: ${groups}`);
  if (Math.round((priceVolumeMix(rows)?.priceChangeAtOldUnits ?? 0) * 72000) !== 1200) err("pvm: price effect at the units sold before");
  const split = priceVolumeMix([{ name: "a", units0: 10, sales0: 90, units1: 10, sales1: 80, discount0: 10, discount1: 30 }]);
  if (split?.ticket !== 10 || split.discount !== -20 || priceVolumeMix(rows.slice(4)) !== null) err("pvm: ticket price and discount");
}

/** Inventory aging tool: the figures printed in the articles, the bands add up to the stock, dates are read right. */
{
  const names = INVENTORY_AGE_TEXT.en.names;
  const receipts = AGE_SAMPLE.flatMap((r, i) => r.receipts.map(([day, units]) => ({ name: names[i], day: readDays([day])[0], units })));
  const stock = AGE_SAMPLE.map((r, i) => ({ ...r, name: names[i], group: r.season ?? "All year" }));
  const asOf = readDays([AGE_SAMPLE_DATE])[0];
  const r = inventoryAge(stock, receipts, asOf, AGE_LIMITS, AGE_SAMPLE_PAST);
  const show = r && [r.value, ...r.bands, r.old, r.problem, r.byLast, r.byFirst, Math.round(r.age ?? 0)].join("/");
  if (show !== "30780/14600/4600/1500/10080/11580/13380/5020/16580/244") err(`inventory aging: ${show}`);
  const missing = inventoryAge([{ name: "a", group: "", units: 10, cost: 2 }], [{ name: "a", day: asOf - 91, units: 4 }], asOf);
  if (missing?.unknown !== 12 || missing.bands.join() !== "0,8,0,0" || missing.rows[0].signal !== "fresh" || inventoryAge([{ name: "a", group: "", units: 1, cost: 1 }], [], asOf)?.rows[0].signal !== "undated") err("inventory aging: stock without a receipt");
  const days = (...list: string[]) => readDays(list).map((n) => (Number.isNaN(n) ? "-" : new Date(n * 864e5).toISOString().slice(0, 10))).join();
  if (days("05/11/2026", "5.11.26", "46331", "5 Nov 2026", "Date") !== "2026-11-05,2026-11-05,2026-11-05,2026-11-05,-") err(`inventory aging: dates ${days("05/11/2026", "5.11.26", "46331", "5 Nov 2026", "Date")}`);
  if (days("11/05/2026", "11/25/2026") !== "2026-11-05,2026-11-25") err("inventory aging: month first");
  if (Object.values(INVENTORY_AGE_TEXT).some((t) => t.names.length !== AGE_SAMPLE.length)) err("inventory aging: names of the example");
}

/** Level check: the same right answers in every language, and the arithmetic behind them. */
{
  const key = (lang: string) => SKILL_CHECK_TEXT[lang].questions.map((q) => `${q.session}${q.right}`).join();
  if (key("pl") !== key("en") || key("ru") !== key("en") || key("en") !== "12,11,20,22,32,30,40,41") err(`skill check: answers ${key("en")}`);
  if (Math.round((30 / (52 * 0.9 - 22)) * 100) !== 121 || Math.round((910 / 1100) * 100) !== 83) err("skill check: arithmetic");
  if (new Date(Date.UTC(2026, 9, 10) - 364 * 864e5).toISOString().slice(0, 10) !== "2025-10-11" || new Date(Date.UTC(2025, 9, 11)).getUTCDay() !== 6) err("skill check: dates");
}

/** Month pace: the same figures as in the workbook; a month without its last days, a store without sales. */
{
  const days = readDays(MONTH_PACE_SAMPLE.map(([d]) => d));
  const rows = MONTH_PACE_SAMPLE.map(([, sales], i) => ({ day: days[i], sales }));
  const r = monthPace(rows, MONTH_PACE_PLAN, "large");
  if (!r || [r.done, r.planned, r.forecast, r.low, r.high, r.simple, r.perDay].map(Math.round).join() !== "14758,15991,41530,36752,47735,45749,1680" || r.verdict !== "early") err(`month pace: ${JSON.stringify(r)}`);
  if (r && Math.abs(r.weekdays.reduce((n, d) => n + d.target * d.left, 0) - (MONTH_PACE_PLAN - r.done)) > 0.01) err("month pace: targets of the days left do not add up to the plan");
  // Trading Sunday: 1,000 more in the month, not 1,000 multiplied. A holiday without a row does not lower the forecast.
  const sunday = monthPace([...rows, { day: readDays(["2026-10-04"])[0], sales: 1000 }], MONTH_PACE_PLAN, "large");
  if (!sunday || !r || Math.abs(sunday.forecast - r.forecast - 1000) > 0.01) err("month pace: sales on a closed weekday");
  const holiday = monthPace(rows.filter((x) => x.day !== readDays(["2026-10-03"])[0]), MONTH_PACE_PLAN, "large");
  if (!holiday || holiday.forecast < 36000) err(`month pace: a holiday, ${holiday?.forecast}`);
  if (monthPace([], 1, "small") !== null || monthPace(rows, 14000, "large")?.verdict !== "done" || monthPace(rows, 60000, "large")?.verdict !== "unlikely") err("month pace: verdicts");
}

/** Store KPIs: the figures printed in the articles; both calculations add up to the change in sales. */
{
  const r = storeKpi(STORE_KPI_SAMPLE.map((x, i) => ({ name: String(i), ...x })));
  const list = (f: Record<string, number>) => Object.values(f).map(Math.round).join("/");
  if (!r || list(r.total.factors) !== "28161/-10614/592/-8539") err(`store kpi, stores as one: ${r && list(r.total.factors)}`);
  if (!r || list(r.byStore) !== "-6178/9629/5033/1116") err(`store kpi, every store: ${r && list(r.byStore)}`);
  if (r?.stores.map((x) => `${(x.noise * 100).toFixed(1)}${x.clear}`).join() !== "1.6false,1.0false,2.2false" || !r.total.clear) err("store kpi: chance");
  const zero = { visitors: 0, receipts: 0, units: 0, sales: 0 };
  const open = storeKpi([{ name: "a", ...STORE_KPI_SAMPLE[0] }, { name: "new", before: zero, now: STORE_KPI_SAMPLE[1].now }]);
  if (open?.left.count !== 1 || open.left.now !== 62400 || storeKpi([{ name: "b", before: zero, now: zero }]) !== null) err("store kpi: a store that opened");
  if (Object.values(STORE_KPI_TEXT).some((t) => t.names.length !== STORE_KPI_SAMPLE.length)) err("store kpi: names of the example");
}

/** Stock plan: the figures printed on the inventory service pages. */
{
  const show = (o: Parameters<typeof stockPlan>[1]) => {
    const r = stockPlan(STOCK_PLAN_SAMPLE, o);
    return [r.value, r.extraValue, r.move, r.moveSales, r.reorder, r.reorderCost, ...r.rows.map((x) => `${x.move}-${x.extra}-${x.reorder}-${x.missing}`)].join("/");
  };
  const base = show({ weeksLeft: 8, cover: 12, lead: 6 });
  if (base !== "23684/10284/71/5900/172/2616/50-28-0-0/21-16-0-0/0-230-0-0/0-0-26-82/0-0-146-146/0-924-0-0") err(`stock plan: ${base}`);
  const jumper = [-0.2, 0.2].map((change) => stockPlan(STOCK_PLAN_SAMPLE, { weeksLeft: 8, cover: 12, lead: 6, change }).rows[0].move).join("/");
  if (jumper !== "34/64") err(`stock plan: jumper at 20% less and more sales ${jumper}`);
  if (stockPlan(STOCK_PLAN_SAMPLE, { weeksLeft: 4, cover: 12, lead: 6 }).rows[3].reorder !== 0) err("stock plan: a reorder that arrives after the season");
  if (Object.values(STOCK_PLAN_TEXT).some((t) => t.styles.length !== STOCK_PLAN_SAMPLE.length)) err("stock plan: names of the example");
}

/** Style and size report: the figures printed on the Power BI for fashion pages. */
{
  const r = sizeReport(SIZE_SAMPLE, { plan: 0.5, weeksLeft: 8 });
  const show = [r.season, ...r.rows.map((x) => x.all)].map((x) => `${(x.sellThrough * 100).toFixed(1)}/${x.stock}/${x.cover?.toFixed(1)}`).join(" ");
  if (show !== "55.8/292/7.8 72.5/33/4.4 72.5/44/3.7 55.0/45/8.6 51.0/49/7.3 45.0/44/11.7 23.0/77/30.8") err(`size report: ${show}`);
  if (r.rows.map((x) => x.decision).join() !== "size,size,leave,leave,markdown,markdown" || r.rows.map((x) => x.missing.join()).join("|") !== "2|3||||") err("size report: wrong decisions");
  for (const s of SIZE_SAMPLE) if (s.sold.some((n, i) => n > s.received[i] || s.recent[i] > n)) err("size report: more sold than received");
  for (const t of Object.values(SIZE_REPORT_TEXT)) if (t.styles.length !== SIZE_SAMPLE.length) err("size report: a style name is missing");
}

/** The 4-5-4 calendar: dates printed in the article, 53-week years, and both ways to pick last year's week. */
{
  const span = (y: number) => `${dayToIso(yearStart(y))} ${dayToIso(yearStart(y + 1) - 1)} ${weeksInYear(y)}`;
  if (span(2026) !== "2026-02-01 2027-01-30 52") err(`retail calendar 2026: ${span(2026)}`);
  if (span(2027) !== "2027-01-31 2028-01-29 52") err(`retail calendar 2027: ${span(2027)}`);
  if (span(2028) !== "2028-01-30 2029-02-03 53") err(`retail calendar 2028: ${span(2028)}`);
  const long = Array.from({ length: 40 }, (_, i) => 2000 + i).filter((y) => weeksInYear(y) === 53).join();
  if (long !== "2000,2006,2012,2017,2023,2028,2034") err(`retail calendar 53-week years: ${long}`);
  const w = lastYear(retailWeek(2024, 43));
  if (w?.restated.week !== 44 || w.sameNumber.week !== 43) err("retail calendar: week 43 of 2024 should pair with week 44 (NRF) or 43");
  if (lastYear(retailWeek(2023, 53)) !== null) err("retail calendar: week 53 has no pair last year");
}

for (const lang of Object.keys(CONTENT) as Locale[]) {
  const c = CONTENT[lang];
  walk(c, "", lang);
  seoCheck(c, "", lang);
  headingCheck(c, "", lang);

  // Registry consistency
  for (const s of c.services) if (SERVICE_SLUGS[s.key]?.[lang] !== s.slug) err(`${lang} service ${s.key}: slug "${s.slug}" differs from registry`);
  for (const s of c.services) {
    linkCheck((s.body ?? []).flatMap((b) => (b.type === "p" ? [b.text] : b.type === "list" ? b.items : [])), `service ${s.key}`, c);
    if (s.parentKey && !c.services.some((x) => x.key === s.parentKey && !x.parentKey)) err(`${lang} service ${s.key}: unknown main service "${s.parentKey}"`);
    for (const key of s.postKeys ?? []) if (!c.posts.some((p) => p.key === key)) err(`${lang} service ${s.key}: unknown article "${key}"`);
  }
  for (const s of c.caseStudies) if (CASE_SLUGS[s.key]?.[lang] !== s.slug) err(`${lang} case ${s.key}: slug "${s.slug}" differs from registry`);
  for (const s of c.categories) if (CATEGORY_SLUGS[s.key]?.[lang] !== s.slug) err(`${lang} category ${s.key}: slug "${s.slug}" differs from registry`);
  const planned = POSTS.filter((p) => p.slugs[lang]);
  for (const t of c.calculators) linkCheck(t.body.flatMap((b) => (b.type === "p" ? [b.text] : b.type === "list" ? b.items : [])), `tool ${t.key}`, c);
  for (const p of planned) if (!c.posts.some((x) => x.key === p.key)) err(`${lang}: planned article "${p.key}" is missing`);
  for (const p of c.posts) {
    const plan = POSTS.find((x) => x.key === p.key);
    if (!plan || plan.slugs[lang] !== p.slug) err(`${lang} post ${p.key}: slug "${p.slug}" differs from registry`);
    if (!c.categories.some((x) => x.key === p.category)) err(`${lang} post ${p.key}: unknown category "${p.category}"`);
    if (!c.services.some((x) => x.key === p.serviceKey)) err(`${lang} post ${p.key}: unknown service "${p.serviceKey}"`);
    if (!p.excerpt.trim() || !p.lead.trim()) err(`${lang} post ${p.key}: empty excerpt or lead`);

    linkCheck(p.body.flatMap((b) => (b.type === "p" ? [b.text] : b.type === "list" ? b.items : [])), `post ${p.key}`, c);
    // Links work in paragraphs and lists only; anywhere else the brackets would be printed.
    const plain = JSON.stringify({ ...p, body: p.body.filter((b) => b.type !== "p" && b.type !== "list") });
    if (/\]\((post|case|service|tool|page|file):/.test(plain)) err(`${lang} post ${p.key}: in-text link outside a paragraph or list`);
    const ids = new Set<string>();
    let count = words(p.lead);
    for (const b of p.body) {
      if (b.type === "h2") {
        if (ids.has(b.id)) err(`${lang} post ${p.key}: duplicate h2 id "${b.id}"`);
        ids.add(b.id);
        count += words(b.text);
      } else if (b.type === "p") count += words(b.text);
      else if (b.type === "list") count += b.items.reduce((n, it) => n + words(it), 0);
      else if (b.type === "calculator") {
        const spec = CALCULATOR_FIELDS[b.kind];
        for (const f of [...spec.inputs, ...spec.results]) if (!b.labels?.[f.id]?.trim()) err(`${lang} post ${p.key}: calculator ${b.kind} has no label for "${f.id}"`);
      } else if (b.type === "sources") {
        for (const it of b.items) if (!it.label.trim() || !/^https:\/\//.test(it.url)) err(`${lang} post ${p.key}: bad source "${it.label}" ${it.url}`);
      } else if (b.type === "video" && !/^[\w-]{11}$/.test(b.youtubeId)) err(`${lang} post ${p.key}: invalid YouTube id "${b.youtubeId}"`);
    }
    if (p.placeholder) warn(`${lang} post ${p.key}: body is a stand-in (placeholder: true)`);
    else if (count < 800) err(`${lang} post ${p.key}: ${count} words, a full article needs at least 800`);
    else if (count > 1800) warn(`${lang} post ${p.key}: ${count} words`);
  }
  // Calculator pages
  for (const plan of CALCULATORS) {
    const page = c.calculators.find((x) => x.key === plan.key);
    if (!page) {
      err(`${lang}: calculator page "${plan.key}" is missing`);
      continue;
    }
    if (page.slug !== plan.slugs[lang]) err(`${lang} calculator ${plan.key}: slug "${page.slug}" differs from registry`);
    const block = page.body.find((b) => b.type === "calculator");
    if (!block || block.type !== "calculator" || block.kind !== plan.kind) err(`${lang} calculator ${plan.key}: body has no "${plan.kind}" calculator block`);
    if (!page.lead.trim() || !page.cardText.trim()) err(`${lang} calculator ${plan.key}: empty lead or card text`);
    if (page.faq.length < 3) err(`${lang} calculator ${plan.key}: needs at least 3 FAQ items`);
    if (page.relatedPostKey && !c.posts.some((x) => x.key === page.relatedPostKey)) err(`${lang} calculator ${plan.key}: unknown article "${page.relatedPostKey}"`);
    const text = page.body.reduce((n, b) => n + (b.type === "p" || b.type === "h2" ? words(b.text) : b.type === "list" ? words(b.items.join(" ")) : 0), words(page.lead));
    if (text < 300) err(`${lang} calculator ${plan.key}: ${text} words of explanation, needs at least 300`);
    for (const b of page.body) {
      if (b.type === "sources") for (const it of b.items) if (!it.label.trim() || !/^https:\/\//.test(it.url)) err(`${lang} calculator ${plan.key}: bad source "${it.label}" ${it.url}`);
      if (b.type !== "calculator") continue;
      const spec = CALCULATOR_FIELDS[b.kind];
      for (const f of [...spec.inputs, ...spec.results]) if (!b.labels?.[f.id]?.trim()) err(`${lang} calculator ${plan.key}: no label for "${f.id}"`);
    }
  }

  // FAQ blocks on pages (owner decision 2026-09-17)
  const faqPages: [string, { faq?: unknown[] }][] = [
    ["servicesPage", c.servicesPage],
    ["caseStudiesPage", c.caseStudiesPage],
    ["blogPage", c.blogPage],
    ["calculatorsPage", c.calculatorsPage],
    ["about", c.about],
    ["courses", c.courses],
    ["templates", c.templates],
    ...c.caseStudies.map((x) => [`case ${x.key}`, x] as [string, { faq?: unknown[] }]),
    ...c.categories.map((x) => [`category ${x.key}`, x] as [string, { faq?: unknown[] }]),
    ...c.posts.map((x) => [`post ${x.key}`, x] as [string, { faq?: unknown[] }]),
  ];
  for (const [name, page] of faqPages) if (!page.faq || page.faq.length < 3) err(`${lang} ${name}: needs a FAQ block with at least 3 items`);

  for (const d of c.templates.downloads ?? []) {
    if (!c.posts.some((x) => x.key === d.postKey)) err(`${lang} template "${d.title}": unknown post "${d.postKey}"`);
    for (const f of d.files) if (!existsSync(`public/downloads/${f}`)) err(`${lang} template "${d.title}": no file "${f}"`);
  }
  for (const s of c.services) if (s.caseStudyKey && !c.caseStudies.some((x) => x.key === s.caseStudyKey)) err(`${lang} service ${s.key}: unknown case "${s.caseStudyKey}"`);
  for (const s of c.caseStudies) if (!c.services.some((x) => x.key === s.serviceKey)) err(`${lang} case ${s.key}: unknown service "${s.serviceKey}"`);

  // Remaining stand-in text outside fields that are expected to be placeholders.
  const stand: string[] = [];
  const scan = (v: unknown, where: string) => {
    if (typeof v === "string") {
      if (PLACEHOLDER.test(v) && !/recommendation|factsNote|placeholderFigures|recommendationPlaceholder|portraitPlaceholder/.test(where)) stand.push(where);
    } else if (Array.isArray(v)) v.forEach((x, i) => scan(x, `${where}[${i}]`));
    else if (v && typeof v === "object") {
      if ((v as { placeholder?: boolean }).placeholder) return;
      for (const [k, x] of Object.entries(v)) scan(x, where ? `${where}.${k}` : k);
    }
  };
  scan(c, "");
  for (const w of stand) warn(`${lang} ${w}: stand-in text`);
}

for (const w of warnings) console.log(`warn  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
console.log(`\n${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
