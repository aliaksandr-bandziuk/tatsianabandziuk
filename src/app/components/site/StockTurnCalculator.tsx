"use client";

import { useId, useMemo, useState } from "react";
import { averageStock, STOCK_DAYS_RANGE } from "@/content/calculators";
import { STOCK_TURN_CALCULATOR_TEXT } from "@/content/stockTurnCalculatorText";
import { LOCALE, parse } from "./Calculator";
import ResultValue from "./ResultValue";
import s from "./calculator.module.scss";

const MODES = ["known", "balances", "sales"] as const;
type Mode = (typeof MODES)[number];
type FieldId = "cogs" | "sales" | "margin" | "avgInventory" | "periodDays" | "stock" | "weeklySales";

/** Example year with a season: the average is 150,000, the opening and closing balances alone give 115,000. */
const BALANCES = [110, 120, 155, 170, 160, 145, 135, 140, 165, 180, 170, 145, 120].map((n) => n * 1000);
const START: Record<FieldId, number> = { cogs: 600000, sales: 1200000, margin: 50, avgInventory: 150000, periodDays: 365, stock: 1200, weeklySales: 150 };

type Props = { title: string; labels: Record<string, string>; note?: string; hint: string; lang: string };

export default function StockTurnCalculator({ title, labels, note, hint, lang }: Props) {
  const t = STOCK_TURN_CALCULATOR_TEXT[lang] ?? STOCK_TURN_CALCULATOR_TEXT.en;
  const uid = useId();
  const [nf, nf1] = useMemo(
    () => [2, 1].map((d) => new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { maximumFractionDigits: d })),
    [lang],
  );
  const [mode, setMode] = useState<Mode>("known");
  const [raw, setRaw] = useState(() => Object.fromEntries(Object.entries(START).map(([k, n]) => [k, nf.format(n)])) as Record<FieldId, string>);
  const [stocks, setStocks] = useState<string[]>(() => BALANCES.map((n) => nf.format(n)));

  const num = (id: FieldId) => parse(raw[id], lang);
  const list = stocks.map((x) => parse(x, lang));
  const cogs = mode === "sales" ? (num("margin") < 100 ? num("sales") * (1 - num("margin") / 100) : NaN) : num("cogs");
  const days = num("periodDays");
  const avg = mode === "balances" ? averageStock(list) : num("avgInventory");

  const daysOf = (stock: number | null) => (stock !== null && stock > 0 && cogs > 0 && days > 0 ? (stock * days) / cogs : null);
  const result = daysOf(avg);
  const turns = result !== null && avg !== null ? cogs / avg : null;
  const filled = list.filter((n) => !Number.isNaN(n));
  const months = filled.length - 1;
  const last = filled.at(-1);
  const twoPoint = mode === "balances" && avg !== null && last !== undefined ? daysOf((list[0] + last) / 2) : null;
  const weekly = num("weeklySales");
  const cover = num("stock") >= 0 && weekly > 0 ? num("stock") / weekly : null;

  const show = (n: number | null, f = nf) => (n === null || !Number.isFinite(n) ? "—" : f.format(n));
  const range = STOCK_DAYS_RANGE.join("–");
  let message = "";
  let reading = "";
  if (mode === "balances" && avg === null) message = t.gap;
  else if (result === null) message = t.invalid;
  else if (mode === "balances" && Math.abs(days - months * 30.4) > 20) message = t.mismatch(months);
  else reading = (result < STOCK_DAYS_RANGE[0] ? t.faster : result > STOCK_DAYS_RANGE[1] ? t.slower : t.within)(range);

  const field = (id: FieldId, n: number) => (
    <label key={id} className={s.cell} htmlFor={`${uid}-${id}`}>
      <span className={s.addr}>A{n}</span>
      <span className={s.label}>{id === "sales" ? t.salesField : id === "margin" ? t.marginField : (labels[id] ?? id)}</span>
      <input
        id={`${uid}-${id}`}
        inputMode="decimal"
        autoComplete="off"
        value={raw[id]}
        aria-invalid={!(num(id) >= 0)}
        onChange={(e) => setRaw((prev) => ({ ...prev, [id]: e.target.value }))}
      />
    </label>
  );
  const output = (rows: [string, string][], from: number) => (
    <output className={s.results} aria-live="polite">
      {rows.map(([label, value], i) => (
        <span key={label} className={s.result}>
          <span className={s.addr}>B{from + i}</span>
          <span className={s.label}>{label}</span>
          <ResultValue value={value} lang={lang} />
        </span>
      ))}
    </output>
  );

  const fields: FieldId[] = {
    known: ["cogs", "avgInventory", "periodDays"] as FieldId[],
    balances: ["cogs", "periodDays"] as FieldId[],
    sales: ["sales", "margin", "avgInventory", "periodDays"] as FieldId[],
  }[mode];
  const main: [string, string][] = [
    ...(mode === "sales" ? ([[t.cogs, show(cogs)]] as [string, string][]) : []),
    ...(mode === "balances" ? ([[t.average, show(avg)]] as [string, string][]) : []),
    [labels.days ?? "days", show(result, nf1)],
    [labels.turns ?? "turns", turns === null ? "—" : `${nf.format(turns)}×`],
    ...(mode === "balances" ? ([[t.twoPoint, show(twoPoint, nf1)]] as [string, string][]) : []),
  ];

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={`${s.tabs} ${s.three}`}>
        <legend className={s.srOnly}>{t.modes}</legend>
        {MODES.map((m) => (
          <label key={m} className={s.tab}>
            <input type="radio" name={`${uid}-mode`} value={m} checked={mode === m} onChange={() => setMode(m)} />
            <span>{t[m]}</span>
          </label>
        ))}
      </fieldset>
      {mode === "balances" && (
        <>
          <p className={s.subhead} id={`${uid}-balances`}>
            {t.balancesTitle}
          </p>
          <div className={s.balances} role="group" aria-labelledby={`${uid}-balances`}>
            {stocks.map((v, i) => (
              <label key={i}>
                <span>{i ? t.month(i) : t.opening}</span>
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  value={v}
                  aria-invalid={v.trim() !== "" && !(list[i] >= 0)}
                  onChange={(e) => setStocks((prev) => prev.map((x, j) => (j === i ? e.target.value : x)))}
                />
              </label>
            ))}
          </div>
        </>
      )}
      <div className={s.grid}>
        <div className={s.inputs}>{fields.map((id, i) => field(id, i + 1))}</div>
        {output(main, 1)}
      </div>
      {reading && (
        <p className={s.reading} role="status">
          {reading}
        </p>
      )}
      <p className={s.message} role="status">
        {message}
      </p>
      <p className={s.subhead}>{t.coverTitle}</p>
      <div className={s.grid}>
        <div className={s.inputs}>
          {field("stock", fields.length + 1)}
          {field("weeklySales", fields.length + 2)}
        </div>
        {output([[labels.weeksCover ?? "weeks", show(cover, nf1)]], main.length + 1)}
      </div>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
