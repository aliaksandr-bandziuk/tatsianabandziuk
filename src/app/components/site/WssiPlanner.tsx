"use client";

import { useId, useMemo, useState, type ClipboardEvent } from "react";
import { wssi } from "@/content/calculators";
import { WSSI_TEXT } from "@/content/wssiText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

/** Example: the articles quote its figures. */
const SALES = [40, 42, 45, 48, 52, 58, 64, 70, 78, 90, 84, 60];
const INTAKE = [60, 60, 60, 60, 60, 60, 50, 50, 40, 20, 0, 0];
const START = { opening: "250", trend: "100", target: "5", after: "45", first: "1" };
const FIELDS = ["opening", "trend", "target", "after", "first"] as const;
const MAX_WEEKS = 53;
const MAX_COVER = 26;

type Row = { sales: string; intake: string };
type Props = { title: string; note?: string; hint: string; lang: string };

export default function WssiPlanner({ title, note, hint, lang }: Props) {
  const t = WSSI_TEXT[lang] ?? WSSI_TEXT.en;
  const [nf, nf1, plain] = useMemo(() => {
    const locale = LOCALE[lang] ?? "en-GB";
    return [
      new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }),
      new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
      new Intl.NumberFormat(locale, { maximumFractionDigits: 1, useGrouping: false }),
    ];
  }, [lang]);
  const whole = (n: number) => nf.format(Math.round(n) || 0).replace("-", "−");
  const signed = (n: number) => (Math.round(n) > 0 ? `+${whole(n)}` : whole(n));
  const uid = useId();
  const [raw, setRaw] = useState(START);
  const [rows, setRows] = useState<Row[]>(() => SALES.map((n, i) => ({ sales: String(n), intake: String(INTAKE[i]) })));
  const [copied, setCopied] = useState(false);

  const num = Object.fromEntries(FIELDS.map((k) => [k, parse(raw[k], lang)])) as Record<keyof typeof START, number>;
  // An empty cell is a week without sales or without a delivery.
  const cell = (v: string) => (v.trim() ? parse(v, lang) : 0);
  const weeks = rows.map((r) => ({ sales: cell(r.sales), intake: cell(r.intake) }));
  const bad = (k: keyof typeof START) => !(num[k] >= 0) || (k === "target" && num[k] > MAX_COVER) || (k === "first" && !(num[k] >= 1 && Number.isInteger(num[k])));
  const ok = FIELDS.every((k) => !bad(k)) && weeks.every((w) => w.sales >= 0 && w.intake >= 0);
  const grid = ok ? wssi({ ...num, trend: num.trend / 100, weeks }) : null;

  const set = (i: number, k: keyof Row, v: string) => setRows((all) => all.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  /** A column (or both columns) copied in Excel fills the grid downwards from the cell. */
  const paste = (e: ClipboardEvent, i: number, k: keyof Row) => {
    const lines = e.clipboardData.getData("text").replace(/\r?\n$/, "").split(/\r?\n/).map((l) => l.split("\t"));
    if (lines.length === 1 && lines[0].length === 1) return;
    e.preventDefault();
    setRows((all) => {
      const next = all.map((r) => ({ ...r }));
      lines.slice(0, MAX_WEEKS - i).forEach((l, n) => {
        const row = (next[i + n] ??= { sales: "", intake: "" });
        row[k] = l[0].trim();
        if (k === "sales" && l.length > 1) row.intake = l[1].trim();
      });
      return next;
    });
  };

  const coverText = (r: NonNullable<typeof grid>[number]) =>
    r.closing <= 0 ? nf1.format(0) : r.open && r.cover < 1 ? t.noSales : r.open || r.cover > 99 ? `${nf.format(Math.min(Math.floor(r.cover), 99))}+` : nf1.format(r.cover + 1e-9);

  let reading = "";
  if (grid) {
    const out = grid.findIndex((r) => r.closing < 0);
    const low = grid.findIndex((r) => !r.open && r.cover < num.target - 0.05);
    const buy = grid.reduce((n, r) => n + Math.max(0, r.change), 0);
    const cut = grid.reduce((n, r) => n + Math.min(0, r.change), 0);
    const excess = grid[grid.length - 1].excess;
    const [more, less] = [buy >= 0.5 ? nf.format(buy) : "", cut <= -0.5 ? nf.format(-cut) : ""];
    reading = [
      out >= 0 ? t.out(out + 1) : t.lasts,
      low >= 0 ? t.low(low + 1) : t.covered,
      more || less ? t.change(more, less) : excess < 0.5 && t.none,
      excess >= 0.5 && t.excess(nf.format(excess)),
    ]
      .filter(Boolean)
      .join(" ");
  }

  const copy = async () => {
    if (!grid) return;
    const lines = [
      t.cols,
      ...grid.map((r, i) => [i + 1, ...[weeks[i].sales, weeks[i].intake, r.sales, r.closing, r.cover, r.change].map((n) => plain.format(n))]),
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
      <div className={`${s.grid} ${s.limits}`}>
        {FIELDS.map((k, i) => (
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
        {ok ? "" : t.error(MAX_COVER)}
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
              const r = grid?.[i];
              return (
                <tr key={i}>
                  <th scope="row">{i + 1}</th>
                  {(["sales", "intake"] as const).map((k) => (
                    <td key={k}>
                      <input
                        inputMode="decimal"
                        autoComplete="off"
                        aria-label={(k === "sales" ? t.salesCell : t.intakeCell)(i + 1)}
                        value={row[k]}
                        aria-invalid={!(weeks[i][k] >= 0)}
                        onChange={(e) => set(i, k, e.target.value)}
                        onPaste={(e) => paste(e, i, k)}
                      />
                    </td>
                  ))}
                  <td>{r ? whole(r.sales) : "—"}</td>
                  <td className={r && r.closing < 0 ? s.low : undefined}>{r ? whole(r.closing) : "—"}</td>
                  <td className={r && !r.open && r.cover < num.target - 0.05 ? s.low : undefined}>{r ? coverText(r) : "—"}</td>
                  <td>
                    <strong>{r ? signed(r.change) : "—"}</strong>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className={s.actions}>
        <button type="button" className={s.add} disabled={rows.length >= MAX_WEEKS} onClick={() => setRows((all) => [...all, { sales: "", intake: "" }])}>
          {t.add}
        </button>
        <button type="button" className={s.add} disabled={rows.length <= 1} onClick={() => setRows((all) => all.slice(0, -1))}>
          {t.remove}
        </button>
        <button type="button" className={s.add} disabled={!grid} onClick={copy}>
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
        <a className={s.add} href={`/downloads/${t.file}`} download>
          {t.template}
        </a>
      </div>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
