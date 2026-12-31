"use client";

import { useMemo, useState } from "react";
import { STORE_KPI_SAMPLE, storeKpi, type StoreCounts, type StoreKpiRow } from "@/content/calculators";
import { STORE_KPI_TEXT } from "@/content/storeKpiText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

const SHOWN = 50;
const FACTORS = ["visitors", "conversion", "upt", "aur"] as const;
type Props = { title: string; note?: string; hint: string; lang: string };

/** An empty cell is 0: the store was closed. A cell may carry a currency sign: "1 234,50 zł". */
const cell = (raw: string, lang: string) => (raw.trim() ? parse(raw.replace(/[^\d.,\-−\s]/g, "").replace("−", "-"), lang) : 0);

function read(text: string, lang: string) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim()).map((l) => l.split(l.includes("\t") ? "\t" : ";").map((c) => c.trim()));
  const rows: StoreKpiRow[] = [];
  let skipped = 0;
  lines.forEach((l, i) => {
    // A header may contain numbers ("Visitors 2025"), so letters in the first figure are enough to recognise it.
    if (i === 0 && /\p{L}{2}/u.test(l[1] ?? "")) return;
    const n = Array.from({ length: 8 }, (_, k) => cell(l[k + 1] ?? "", lang));
    if (!l[0] || n.some(Number.isNaN)) return void skipped++;
    const counts = (k: number): StoreCounts => ({ visitors: n[k], receipts: n[k + 1], units: n[k + 2], sales: n[k + 3] });
    rows.push({ name: l[0], before: counts(0), now: counts(4) });
  });
  return { rows, skipped };
}

export default function StoreKpiTool({ title, note, hint, lang }: Props) {
  const t = STORE_KPI_TEXT[lang] ?? STORE_KPI_TEXT.en;
  const [text, setText] = useState(() => STORE_KPI_SAMPLE.map((r, i) => [t.names[i], ...Object.values(r.before), ...Object.values(r.now)].join("\t")).join("\n"));
  const [copied, setCopied] = useState(false);
  const { rows, skipped } = useMemo(() => read(text, lang), [text, lang]);
  const r = useMemo(() => storeKpi(rows), [rows]);

  const locale = LOCALE[lang] ?? "en-GB";
  const [whole, one, two] = useMemo(() => [0, 1, 2].map((d) => new Intl.NumberFormat(locale, { minimumFractionDigits: d, maximumFractionDigits: d })), [locale]);
  const signed = (n: number, f = whole) => {
    const v = f.format(Math.abs(n));
    return /[1-9]/.test(v) ? `${n > 0 ? "+" : "−"}${v}` : v;
  };
  const change = (now: number, before: number) => `${signed((now / before - 1) * 100, one)}%`;
  const pair = (a: number, b: number, f: Intl.NumberFormat, unit = "") => `${f.format(a)}${unit} → ${f.format(b)}${unit}`;
  /** Two lines, so that six columns fit without scrolling. */
  const steps = (a: number, b: number, f: Intl.NumberFormat, unit = "") => (
    <>
      <small style={{ display: "block", whiteSpace: "nowrap" }}>{`${f.format(a)}${unit} →`}</small>
      {`${f.format(b)}${unit}`}
    </>
  );
  const several = !!r && r.stores.length > 1;
  // Smaller differences are rounding of the same answer, not a disagreement.
  const flipped = r && several ? FACTORS.filter((k) => r.total.factors[k] * r.byStore[k] < 0 && Math.max(Math.abs(r.total.factors[k]), Math.abs(r.byStore[k])) > r.total.before.sales * 0.005) : [];
  const chance = (x: { noise: number; clear: boolean }) => (x.clear ? t.clear : t.chance)(one.format(x.noise * 100));

  const copy = async () => {
    if (!r) return;
    const plain = new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 2 });
    const lines = [
      several ? t.cols : [t.cols[0], t.total],
      ...FACTORS.map((k) => [t.factors[k], ...(several ? [plain.format(r.total.factors[k])] : []), plain.format(r.byStore[k])]),
      [],
      t.table,
      ...r.stores.map((x) => [
        x.name,
        plain.format(x.now.sales - x.before.sales),
        pair(x.before.visitors, x.now.visitors, plain),
        pair(x.before.conversion * 100, x.now.conversion * 100, plain, "%"),
        pair(x.before.upt, x.now.upt, plain),
        pair(x.before.aur, x.now.aur, plain),
        pair(x.before.atv, x.now.atv, plain),
      ]),
    ];
    try {
      await navigator.clipboard.writeText(lines.map((l) => l.join("\t")).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No access to the clipboard: the table can still be selected by hand.
    }
  };

  const messages = [skipped && t.skipped(skipped), r && r.left.count && t.left(r.left.count), r?.impossible && t.impossible, !r && t.empty].filter(Boolean);
  const [a, b] = r ? [r.total.before, r.total.now] : [];

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <label className={s.paste}>
        <span>{t.data}</span>
        <textarea rows={5} style={{ tabSize: 17 }} wrap="off" spellCheck={false} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p className={s.pasteHint}>{t.format}</p>
      {messages.length > 0 && (
        <p className={s.message} role="status">
          {messages.join(" ")}
        </p>
      )}
      {r && a && b && (
        <>
          <dl className={`${s.cards} ${s.six}`}>
            {[
              [change(b.sales, a.sales), pair(a.sales, b.sales, whole)],
              [change(b.visitors, a.visitors), pair(a.visitors, b.visitors, whole)],
              [t.points(signed((b.conversion - a.conversion) * 100, one)), pair(a.conversion * 100, b.conversion * 100, one, "%")],
              [change(b.upt, a.upt), pair(a.upt, b.upt, two)],
              [change(b.aur, a.aur), pair(a.aur, b.aur, two)],
              [change(b.atv, a.atv), pair(a.atv, b.atv, two)],
            ].map(([value, small], i) => (
              <div key={t.cards[i]}>
                <dt>{t.cards[i]}</dt>
                <dd>
                  <strong>{value}</strong>
                  <small>{small}</small>
                </dd>
              </div>
            ))}
          </dl>
          <p className={s.subhead}>{t.why}</p>
          <div className={`${s.scroll} ${s.whole} ${s.compact}`}>
            <table>
              <thead>
                <tr>
                  {(several ? t.cols : [t.cols[0], t.total]).map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FACTORS.map((k) => (
                  <tr key={k}>
                    <th scope="row">{t.factors[k]}</th>
                    {several && <td>{signed(r.total.factors[k])}</td>}
                    <td>
                      <strong>{signed(r.byStore[k])}</strong>
                    </td>
                  </tr>
                ))}
                {r.left.count > 0 && (
                  <tr>
                    <th scope="row">{t.opened}</th>
                    {several && <td>{signed(r.left.now - r.left.before)}</td>}
                    <td>{signed(r.left.now - r.left.before)}</td>
                  </tr>
                )}
                <tr>
                  <th scope="row">{t.total}</th>
                  {(several ? [0, 1] : [0]).map((i) => (
                    <td key={i}>{signed(b.sales - a.sales + r.left.now - r.left.before)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          {flipped.length > 0 && <p className={s.reading}>{t.flipped(flipped.map((k) => t.factors[k].toLocaleLowerCase(locale)).join(", ").replace(/\b(upt|aur)\b/g, (m) => m.toUpperCase()))}</p>}
          <p className={s.subhead}>{t.byStore}</p>
          <div className={`${s.scroll} ${s.compact} ${r.stores.length > 10 ? "" : s.whole}`}>
            <table>
              <thead>
                <tr>
                  {t.table.map((c) => (
                    <th key={c} scope="col" style={{ whiteSpace: "normal" }}>
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {r.stores.slice(0, SHOWN).map((x, i) => (
                  <tr key={`${x.name}-${i}`}>
                    <th scope="row">
                      {x.name}
                      <small>{chance(x)}</small>
                    </th>
                    <td>{signed(x.now.sales - x.before.sales)}</td>
                    <td>{change(x.now.visitors, x.before.visitors)}</td>
                    <td>{steps(x.before.conversion * 100, x.now.conversion * 100, one, "%")}</td>
                    <td>{steps(x.before.upt, x.now.upt, two)}</td>
                    <td>{steps(x.before.aur, x.now.aur, two)}</td>
                    <td>{steps(x.before.atv, x.now.atv, two)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {r.stores.length > SHOWN && <p className={s.note}>{t.more(SHOWN, r.stores.length)}</p>}
          <button type="button" className={s.add} onClick={copy}>
            <span aria-live="polite">{copied ? t.copied : t.copy}</span>
          </button>
        </>
      )}
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
