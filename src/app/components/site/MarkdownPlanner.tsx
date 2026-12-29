"use client";

import { useId, useMemo, useState } from "react";
import { markdownPlan, promotionGrowth } from "@/content/calculators";
import { MARKDOWN_PLAN_TEXT } from "@/content/markdownPlanText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

/** Example: the articles quote its figures. */
const START = { stock: "400", weekly: "20", weeks: "6", price: "50", vat: "0", salvage: "10", wait: "3", cost: "20" };
const STEPS = [
  [20, 1.4],
  [30, 2],
  [40, 2.6],
  [50, 3.2],
];
const MAX_ROWS = 8;

type Field = keyof typeof START;
type Row = { markdown: string; growth: string };
type Props = { title: string; note?: string; hint: string; lang: string };

export default function MarkdownPlanner({ title, note, hint, lang }: Props) {
  const t = MARKDOWN_PLAN_TEXT[lang] ?? MARKDOWN_PLAN_TEXT.en;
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
  const [reorder, setReorder] = useState(false);
  const [raw, setRaw] = useState(START);
  const [rows, setRows] = useState<Row[]>(() => STEPS.map(([m, g]) => ({ markdown: String(m), growth: plain.format(g) })));
  const [copied, setCopied] = useState(false);

  const fields: Field[] = reorder ? ["price", "cost", "vat"] : ["stock", "weekly", "weeks", "price", "vat", "salvage", "wait"];
  const num = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, parse(v, lang)])) as Record<Field, number>;
  const steps = rows.map((r) => ({ markdown: parse(r.markdown, lang) / 100, growth: parse(r.growth, lang) }));
  const bad = (k: Field) =>
    !(num[k] >= 0) || (k === "weeks" && num.weeks > 52) || (k === "wait" && num.wait > num.weeks) || (k === "price" && num.price === 0);
  const badStep = (r: (typeof steps)[number], k: keyof Row) => !(r[k] >= 0) || (k === "markdown" && r.markdown > 1);
  const ok = fields.every((k) => !bad(k)) && steps.every((r) => !badStep(r, "markdown") && (reorder || !badStep(r, "growth")));

  const net = num.price / (1 + num.vat / 100);
  const plan = ok && !reorder ? markdownPlan({ ...num, price: net, steps: [{ markdown: 0, growth: 1 }, ...steps] }) : null;
  const growth = (n: number | null) => (n === null ? "—" : dec.format(n));
  const pct = (m: number) => dec.format(m * 100);

  let reading = "";
  let cells: string[][] = [];
  if (plan) {
    const [full, ...rest] = plan;
    const top = rest.reduce((a, r, i) => (r.income > rest[a].income ? i : a), 0);
    const later = Math.max(...rest.map((r) => r.later));
    if (num.weekly * num.weeks >= num.stock) reading = t.soldOut(dec.format(Math.ceil((num.stock / num.weekly || 0) * 10 - 1e-6) / 10));
    else if (rest[top].income <= full.income + 0.5 && later <= full.income + 0.5) reading = t.none(whole.format(full.income));
    else {
      const best = rest[top].income;
      const lead = best > full.income + 0.5 ? t.best(pct(steps[top].markdown), whole.format(best), whole.format(Math.round(best) - Math.round(full.income))) : t.none(whole.format(full.income));
      const gap = Math.round(best) - Math.round(later);
      const wait = num.wait === 0 || gap === 0 ? "" : (gap > 0 ? t.waitWorse : t.waitBetter)(dec.format(num.wait), whole.format(later), whole.format(Math.abs(gap)));
      reading = [lead, wait].filter(Boolean).join(" ");
    }
    cells = plan.map((r, i) => [
      dec.format(num.price * (1 - (i ? steps[i - 1].markdown : 0))),
      whole.format(r.sold),
      whole.format(r.left),
      whole.format(r.income),
      i ? whole.format(r.later) : "—",
      i ? growth(r.needed) : "—",
    ]);
  } else if (ok) {
    cells = [{ markdown: 0 }, ...steps].map((r, i) => {
      const price = net * (1 - r.markdown);
      return [
        dec.format(num.price * (1 - r.markdown)),
        dec.format(price - num.cost).replace("-", "−"),
        price > 0 ? `${dec.format(Math.round(((price - num.cost) / price) * 1000) / 10).replace("-", "−")}%` : "—",
        i ? growth(promotionGrowth(net, num.cost, r.markdown)) : "—",
      ];
    });
    const last = steps[steps.length - 1];
    const need = promotionGrowth(net, num.cost, last.markdown);
    reading = need === null ? t.reorderLoss(pct(last.markdown)) : t.reorderReading(pct(last.markdown), growth(need));
  }

  const cols = reorder ? t.reorderCols : t.cols;
  const set = (i: number, k: keyof Row, v: string) => setRows((all) => all.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const copy = async () => {
    if (!cells.length) return;
    const clean = (v: string) => v.replace(lang === "en" ? /,/g : /[\s\u00a0\u202f]/g, "").replace("−", "-");
    const lines = [cols, ...cells.map((c, i) => [...(i ? [rows[i - 1].markdown, ...(reorder ? [] : [rows[i - 1].growth])] : ["0", ...(reorder ? [] : ["1"])]), ...c.map(clean)])];
    try {
      await navigator.clipboard.writeText(lines.map((l) => l.join("\t")).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No access to the clipboard: the table can still be selected by hand.
    }
  };

  const keys: (keyof Row)[] = reorder ? ["markdown"] : ["markdown", "growth"];
  const top = plan && plan.length > 1 ? plan.reduce((a, r, i) => (r.income > plan[a].income ? i : a), 0) : -1;
  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={s.tabs}>
        <legend className={s.srOnly}>{t.modes}</legend>
        {[false, true].map((m) => (
          <label key={String(m)} className={s.tab}>
            <input type="radio" name={`${uid}-mode`} checked={reorder === m} onChange={() => setReorder(m)} />
            <span>{m ? t.reorder : t.season}</span>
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
            {[null, ...rows].map((row, i) => (
              <tr key={i}>
                {keys.map((k) =>
                  row ? (
                    <td key={k}>
                      <input
                        inputMode="decimal"
                        autoComplete="off"
                        aria-label={t.cell(i, cols[k === "markdown" ? 0 : 1])}
                        value={row[k]}
                        aria-invalid={badStep(steps[i - 1], k)}
                        onChange={(e) => set(i - 1, k, e.target.value)}
                      />
                    </td>
                  ) : (
                    <td key={k}>{k === "markdown" ? 0 : 1}</td>
                  ),
                )}
                {cols.slice(keys.length).map((h, c) => (
                  <td key={h}>{!reorder && c === 3 && i === top ? <strong>{cells[i]?.[c] ?? "—"}</strong> : (cells[i]?.[c] ?? "—")}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.actions}>
        <button type="button" className={s.add} disabled={rows.length >= MAX_ROWS} onClick={() => setRows((all) => [...all, { markdown: "", growth: "" }])}>
          {t.add}
        </button>
        <button type="button" className={s.add} disabled={rows.length <= 1} onClick={() => setRows((all) => all.slice(0, -1))}>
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
