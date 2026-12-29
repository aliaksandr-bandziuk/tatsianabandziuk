"use client";

import { useId, useMemo, useState, type ClipboardEvent } from "react";
import { median, priceLadder, SEGMENT_LIMITS } from "@/content/calculators";
import { PRICE_LADDER_TEXT } from "@/content/priceLadderText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

/** Example ladder: the articles quote its figures. Price, styles, units sold. */
const LADDER = [
  [29, 6, 240],
  [39, 5, 220],
  [49, 12, 310],
  [69, 9, 130],
  [89, 4, 100],
];
/** Median regular price of women's jeans in Polish online shops, PLN, 29 December 2026 (own count, see the articles). */
const MARKET: [string, number][] = [
  ["Sinsay", 69.99],
  ["Reserved", 134.99],
  ["Zara", 144],
  ["H&M", 149.99],
  ["Mango", 209.99],
  ["Massimo Dutti", 299],
  ["COS", 450],
  ["Tommy Hilfiger", 489],
];
const START = { entry: "80", top: "130", gap: "35", own: "189" };
const MAX_ROWS = 20;

type Field = keyof typeof START;
type Props = { title: string; note?: string; hint: string; lang: string };

export default function PriceLadderTool({ title, note, hint, lang }: Props) {
  const t = PRICE_LADDER_TEXT[lang] ?? PRICE_LADDER_TEXT.en;
  const uid = useId();
  const [whole, dec, plain] = useMemo(
    () =>
      [
        { maximumFractionDigits: 0 },
        { maximumFractionDigits: 2 },
        { maximumFractionDigits: 2, useGrouping: false },
      ].map((o) => new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", o)),
    [lang],
  );
  const [market, setMarket] = useState(false);
  const [raw, setRaw] = useState(START);
  const [ladderRows, setLadderRows] = useState<string[][]>(() => LADDER.map((r) => r.map((n) => plain.format(n))));
  const [marketRows, setMarketRows] = useState<string[][]>(() => MARKET.map(([name, price]) => [name, plain.format(price)]));
  const [copied, setCopied] = useState(false);

  const rows = market ? marketRows : ladderRows;
  const setRows = market ? setMarketRows : setLadderRows;
  const width = market ? 2 : 3;
  const fields: Field[] = market ? ["own"] : ["entry", "top", "gap"];
  const num = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, parse(v, lang)])) as Record<Field, number>;
  const bad = (k: Field) => !(num[k] >= 0) || (k === "own" && num.own === 0) || (k === "top" && num.top < num.entry);
  const cell = (v: string) => (v.trim() ? parse(v, lang) : 0);
  // An empty row is skipped, a half-filled one is an error.
  const filled = rows.map((r) => r.some((v) => v.trim()));
  const badCell = (r: string[], c: number) => {
    if (!r.some((v) => v.trim()) || (market && c === 0)) return false;
    return c === (market ? 1 : 0) ? !(cell(r[c]) > 0) : !(cell(r[c]) >= 0);
  };
  const ok = fields.every((k) => !bad(k)) && filled.some(Boolean) && rows.every((r) => r.every((_, c) => !badCell(r, c)));

  const at = rows.map((_, i) => i).filter((i) => filled[i]);
  const prices = at.map((i) => cell(rows[i][market ? 1 : 0]));
  const plan = ok && !market ? priceLadder(at.map((i) => ({ price: cell(rows[i][0]), styles: cell(rows[i][1]), units: cell(rows[i][2]) })), { entry: num.entry / 100, top: num.top / 100 }) : null;
  const middle = ok && market ? median(prices) : 0;
  const segment = (price: number) => t.segments[SEGMENT_LIMITS.filter((x) => price / middle >= x).length];
  const pct = (n: number | null) => (n === null ? "—" : whole.format(n * 100));

  let reading = "";
  let cells: string[][] = [];
  if (plan) {
    const ladder = plan.rows;
    cells = ladder.map((r) => [t.tiers[r.tier], pct(r.styleShare), pct(r.unitShare), r.index === null ? "—" : dec.format(r.index), pct(r.step)]);
    const list = (pick: (r: (typeof ladder)[number]) => boolean) =>
      ladder.filter(pick).sort((a, b) => a.price - b.price).map((r) => dec.format(r.price)).join(", ");
    const gaps = ladder
      .filter((r) => r.step !== null && r.step * 100 > num.gap)
      .sort((a, b) => a.price - b.price)
      .map((r) => `${dec.format(r.price / (1 + (r.step as number)))} – ${dec.format(r.price)}`)
      .join(", ");
    const under = list((r) => r.index !== null && r.index >= 1.2);
    const over = list((r) => r.index !== null && r.index <= 0.8);
    reading = [t.typical(dec.format(plan.typical)), gaps && t.gaps(gaps), under && t.under(under), over && t.over(over), !gaps && !under && !over && t.fine].filter(Boolean).join(" ");
  } else if (ok) {
    cells = prices.map((p) => [whole.format((p / middle) * 100), segment(p)]);
    const near = at.map((i, n) => ({ name: rows[i][0], price: prices[n] })).sort((a, b) => a.price - b.price);
    const below = near.filter((x) => x.price <= num.own).pop();
    const above = near.find((x) => x.price > num.own);
    reading = [
      t.position(dec.format(middle), whole.format((num.own / middle) * 100), segment(num.own)),
      below && t.below(below.name, dec.format(below.price)),
      above && t.above(above.name, dec.format(above.price)),
    ].filter(Boolean).join(" ");
  }

  const cols = market ? t.marketCols : t.cols;
  const set = (i: number, c: number, v: string) => setRows((all) => all.map((r, j) => (j === i ? r.map((x, k) => (k === c ? v : x)) : r)));
  /** Columns copied in Excel fill the table down and to the right from the cell. */
  const paste = (e: ClipboardEvent, i: number, c: number) => {
    const lines = e.clipboardData.getData("text").replace(/\r?\n$/, "").split(/\r?\n/).map((l) => l.split("\t"));
    if (lines.length === 1 && lines[0].length === 1) return;
    e.preventDefault();
    setRows((all) => {
      const next = all.map((r) => [...r]);
      lines.slice(0, MAX_ROWS - i).forEach((l, n) => {
        const row = (next[i + n] ??= Array<string>(width).fill(""));
        l.slice(0, width - c).forEach((v, k) => (row[c + k] = v.trim()));
      });
      return next;
    });
  };
  const copy = async () => {
    if (!cells.length) return;
    const lines = [cols, ...at.map((i, n) => [...rows[i], ...cells[n]])];
    try {
      await navigator.clipboard.writeText(lines.map((l) => l.join("\t")).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No access to the clipboard: the table can still be selected by hand.
    }
  };

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={s.tabs}>
        <legend className={s.srOnly}>{t.modes}</legend>
        {[false, true].map((m) => (
          <label key={String(m)} className={s.tab}>
            <input type="radio" name={`${uid}-mode`} checked={market === m} onChange={() => setMarket(m)} />
            <span>{m ? t.market : t.ladder}</span>
          </label>
        ))}
      </fieldset>
      <div className={`${s.grid} ${s.limits}`}>
        {fields.map((k, i) => (
          <label key={k} className={s.cell} htmlFor={`${uid}-${k}`}>
            <span className={s.addr}>A{i + 1}</span>
            <span className={s.label}>{t.fields[k]}</span>
            <input
              id={`${uid}-${k}`}
              inputMode="decimal"
              autoComplete="off"
              value={raw[k]}
              aria-invalid={bad(k)}
              onChange={(e) => setRaw((prev) => ({ ...prev, [k]: e.target.value }))}
            />
          </label>
        ))}
      </div>
      <p className={s.reading} role="status">
        {reading}
      </p>
      <p className={s.message} role="status">
        {ok ? "" : t.error}
      </p>
      <div className={`${s.scroll} ${s.weeks}`}>
        <table>
          <thead>
            <tr>
              {cols.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const out = cells[at.indexOf(i)];
              return (
                <tr key={`${market}-${i}`}>
                  {row.map((v, c) => (
                    <td key={c}>
                      <input
                        inputMode={market && c === 0 ? "text" : "decimal"}
                        autoComplete="off"
                        aria-label={t.cell(i + 1, cols[c])}
                        value={v}
                        aria-invalid={badCell(row, c)}
                        onChange={(e) => set(i, c, e.target.value)}
                        onPaste={(e) => paste(e, i, c)}
                      />
                    </td>
                  ))}
                  {cols.slice(width).map((h, c) => (
                    <td key={h}>{(filled[i] && out?.[c]) || "—"}</td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={s.actions}>
        <button type="button" className={s.add} disabled={rows.length >= MAX_ROWS} onClick={() => setRows((all) => [...all, Array<string>(width).fill("")])}>
          {t.add}
        </button>
        <button type="button" className={s.add} disabled={rows.length <= 2} onClick={() => setRows((all) => all.slice(0, -1))}>
          {t.remove}
        </button>
        <button type="button" className={s.add} disabled={!cells.length} onClick={copy}>
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </div>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
