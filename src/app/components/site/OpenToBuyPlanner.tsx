"use client";

import { useId, useMemo, useState, type ClipboardEvent } from "react";
import { openToBuy } from "@/content/calculators";
import { OPEN_TO_BUY_TEXT } from "@/content/openToBuyText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

/** Example, thousands at retail value: the articles quote its figures. */
const MONTHS = [
  { sales: 100, markdowns: 8, onOrder: 110, closing: 230 },
  { sales: 120, markdowns: 6, onOrder: 100, closing: 236 },
  { sales: 130, markdowns: 5, onOrder: 80, closing: 218 },
  { sales: 125, markdowns: 10, onOrder: 40, closing: 186 },
  { sales: 110, markdowns: 25, onOrder: 10, closing: 170 },
  { sales: 90, markdowns: 30, onOrder: 0, closing: 175 },
];
const START = { opening: "215", weeks: "8", after: "95", trend: "100", margin: "60", vat: "0" };
const COLS = ["sales", "markdowns", "onOrder", "closing"] as const;
const MAX_MONTHS = 12;

type Field = keyof typeof START;
type Col = (typeof COLS)[number];
type Row = Record<Col, string>;
type Props = { title: string; note?: string; hint: string; lang: string };

const EMPTY: Row = { sales: "", markdowns: "", onOrder: "", closing: "" };

export default function OpenToBuyPlanner({ title, note, hint, lang }: Props) {
  const t = OPEN_TO_BUY_TEXT[lang] ?? OPEN_TO_BUY_TEXT.en;
  const uid = useId();
  const [nf, plain] = useMemo(
    () => [true, false].map((useGrouping) => new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { maximumFractionDigits: useGrouping ? 0 : 1, useGrouping })),
    [lang],
  );
  // Halves go away from zero, so −36.5 in the table and 36.5 in the sentence give the same number.
  const whole = (n: number) => nf.format(Math.sign(n) * Math.round(Math.abs(n) + 1e-9) || 0).replace("-", "−");
  const [typed, setTyped] = useState(false);
  const [raw, setRaw] = useState(START);
  const [rows, setRows] = useState<Row[]>(() => MONTHS.map((m) => Object.fromEntries(COLS.map((k) => [k, String(m[k])])) as Row));
  const [copied, setCopied] = useState(false);

  const fields: Field[] = typed ? ["opening", "trend", "margin", "vat"] : ["opening", "weeks", "after", "trend", "margin", "vat"];
  const cols = typed ? COLS : COLS.slice(0, 3);
  const num = Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, parse(v, lang)])) as Record<Field, number>;
  // An empty cell is a month without markdowns or orders.
  const cell = (v: string) => (v.trim() ? parse(v, lang) : 0);
  const months = rows.map((r) => Object.fromEntries(COLS.map((k) => [k, cell(r[k])])) as Record<Col, number>);
  const bad = (k: Field) => !(num[k] >= 0) || (k === "weeks" && num[k] > 52) || (k === "margin" && num[k] >= 100);
  const ok = fields.every((k) => !bad(k)) && months.every((m) => cols.every((k) => m[k] >= 0));
  const plan = ok
    ? openToBuy({ opening: num.opening, weeks: typed ? null : num.weeks, after: num.after, trend: num.trend / 100, margin: num.margin / 100, vat: num.vat / 100, months })
    : null;

  const set = (i: number, k: Col, v: string) => setRows((all) => all.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  /** Columns copied in Excel fill the table down and to the right from the cell. */
  const paste = (e: ClipboardEvent, i: number, k: Col) => {
    const lines = e.clipboardData.getData("text").replace(/\r?\n$/, "").split(/\r?\n/).map((l) => l.split("\t"));
    if (lines.length === 1 && lines[0].length === 1) return;
    e.preventDefault();
    setRows((all) => {
      const next = all.map((r) => ({ ...r }));
      lines.slice(0, MAX_MONTHS - i).forEach((l, n) => {
        const row = (next[i + n] ??= { ...EMPTY });
        l.slice(0, cols.length - cols.indexOf(k)).forEach((v, c) => (row[cols[cols.indexOf(k) + c]] = v.trim()));
      });
      return next;
    });
  };

  const sum = (pick: (r: NonNullable<typeof plan>[number]) => number) => (plan ?? []).reduce((n, r) => n + pick(r), 0);
  const budget = sum((r) => Math.max(0, r.otb));
  const cost = sum((r) => r.cost);
  let reading = "";
  if (plan) {
    const first = plan.findIndex((r) => r.otb <= -0.5);
    const back = first < 0 ? -1 : plan.findIndex((r, i) => i > first && r.otb > -0.5);
    reading = [first >= 0 && t.over(first + 1, whole(-plan[first].otb), back + 1), t.budget(whole(budget), whole(cost))].filter(Boolean).join(" ");
  }

  const copy = async () => {
    if (!plan) return;
    const lines = [
      t.cols,
      ...plan.map((r, i) => [i + 1, ...[r.sales, months[i].markdowns, months[i].onOrder, r.closing, r.otb, r.cost].map((n) => plain.format(n))]),
    ];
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
            <input type="radio" name={`${uid}-mode`} checked={typed === m} onChange={() => setTyped(m)} />
            <span>{m ? t.typed : t.cover}</span>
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
              {t.cols.map((h) => (
                <th key={h} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const r = plan?.[i];
              return (
                <tr key={i}>
                  <th scope="row">{i + 1}</th>
                  {cols.map((k) => (
                    <td key={k}>
                      <input
                        inputMode="decimal"
                        autoComplete="off"
                        aria-label={t.cell(i + 1, t.cols[COLS.indexOf(k) + 1])}
                        value={row[k]}
                        aria-invalid={!(months[i][k] >= 0)}
                        onChange={(e) => set(i, k, e.target.value)}
                        onPaste={(e) => paste(e, i, k)}
                      />
                    </td>
                  ))}
                  {!typed && <td>{r ? whole(r.closing) : "—"}</td>}
                  <td className={r && r.otb <= -0.5 ? s.low : undefined}>{r ? r.otb <= -0.5 ? whole(r.otb) : <strong>{whole(r.otb)}</strong> : "—"}</td>
                  <td>{r ? whole(r.cost) : "—"}</td>
                </tr>
              );
            })}
            <tr>
              <th scope="row">{t.total}</th>
              <td colSpan={4} />
              <td>
                <strong>{plan ? whole(budget) : "—"}</strong>
              </td>
              <td>{plan ? whole(cost) : "—"}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div className={s.actions}>
        <button type="button" className={s.add} disabled={rows.length >= MAX_MONTHS} onClick={() => setRows((all) => [...all, { ...EMPTY }])}>
          {t.add}
        </button>
        <button type="button" className={s.add} disabled={rows.length <= 1} onClick={() => setRows((all) => all.slice(0, -1))}>
          {t.remove}
        </button>
        <button type="button" className={s.add} disabled={!plan} onClick={copy}>
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </div>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
