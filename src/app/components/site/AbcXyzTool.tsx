"use client";

import { useId, useMemo, useState } from "react";
import { abcXyz, type AbcXyzRow } from "@/content/calculators";
import { ABC_XYZ_TEXT } from "@/content/abcXyzText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

/** Example: sales value, then units in eight weeks. The articles quote the classes these rows get. */
const ROWS: [number, number[]][] = [
  [24000, [42, 38, 45, 40, 44, 39, 41, 43]],
  [18000, [120, 95, 130, 110, 140, 105, 125, 115]],
  [14000, [5, 8, 15, 30, 45, 60, 70, 75]],
  [11000, [20, 26, 18, 24, 30, 22, 19, 25]],
  [9000, [14, 30, 9, 22, 40, 12, 25, 18]],
  [7000, [10, 4, 22, 35, 8, 30, 3, 16]],
  [6000, [12, 10, 14, 9, 13, 11, 15, 12]],
  [5000, [40, 28, 15, 6, 2, 0, 0, 0]],
  [3500, [6, 9, 4, 8, 12, 5, 7, 10]],
  [2500, [0, 0, 12, 0, 1, 0, 15, 0]],
];
const SHOWN = 50;
const LIMITS = ["a", "b", "x", "y"] as const;
const START = { a: "80", b: "95", x: "50", y: "100" };

type Props = { title: string; note?: string; hint: string; lang: string };

/** A pasted cell may carry a currency sign: "1 234,50 zł", "£1,234.50". */
const cell = (raw: string, lang: string) => parse(raw.replace(/[^\d.,\-−\s]/g, "").replace("−", "-"), lang);

function read(text: string, lang: string) {
  const rows: AbcXyzRow[] = [];
  let skipped = 0;
  text.split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const [name = "", sales = "", ...units] = line.split(line.includes("\t") ? "\t" : ";");
    const value = cell(sales, lang);
    // The first line is a header if its second column has no number or has a word: "Sales 2025". Currency codes are shorter.
    if (i === 0 && (Number.isNaN(value) || /\p{L}{4,}/u.test(sales))) return;
    if (!name.trim() || !(value > 0)) skipped++;
    else rows.push({ name: name.trim(), sales: value, units: units.map((u) => cell(u, lang)) });
  });
  return { rows, skipped };
}

export default function AbcXyzTool({ title, note, hint, lang }: Props) {
  const t = ABC_XYZ_TEXT[lang] ?? ABC_XYZ_TEXT.en;
  const uid = useId();
  const [nf, nf1] = useMemo(
    () =>
      [0, 1].map((d) => new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d })),
    [lang],
  );
  const [text, setText] = useState(() => ROWS.map(([sales, units], i) => [t.names[i], sales, ...units].join("\t")).join("\n"));
  const [raw, setRaw] = useState(START);
  const [copied, setCopied] = useState(false);

  const { rows, skipped } = useMemo(() => read(text, lang), [text, lang]);
  const [a, b, x, y] = LIMITS.map((k) => parse(raw[k], lang) / 100);
  const limitsOk = a > 0 && a < b && b <= 1 && x > 0 && x < y;
  const items = useMemo(
    () => (limitsOk && rows.length > 1 ? abcXyz(rows, { a, b, x, y }) : []),
    [rows, limitsOk, a, b, x, y],
  );
  const total = items.reduce((sum, r) => sum + r.sales, 0);
  const variations = items.flatMap((r) => (r.cv === null ? [] : [r.cv])).sort((p, q) => p - q);
  const hasXyz = variations.length > 0;
  const pct = (n: number) => `${nf1.format(n * 100)}%`;
  const code = (r: (typeof items)[number]) => r.abc + (r.xyz ?? "");
  const sum = (test: (r: (typeof items)[number]) => boolean) => {
    const group = items.filter(test);
    return t.cell(group.length, pct(group.reduce((n, r) => n + r.sales, 0) / total));
  };

  const thirds = () => {
    const at = (k: number) => nf1.format(Math.ceil(variations[Math.max(0, Math.round((variations.length * k) / 3) - 1)] * 1000) / 10);
    setRaw((prev) => ({ ...prev, x: at(1), y: at(2) }));
  };
  const copy = async () => {
    const plain = new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { useGrouping: false, maximumFractionDigits: 4 });
    const lines = [
      [t.product, t.code, t.sales, t.cumulative, t.cv],
      ...items.map((r) => [r.name, code(r), plain.format(r.sales), plain.format(r.cumulative), r.cv === null ? "" : plain.format(r.cv)]),
    ];
    try {
      await navigator.clipboard.writeText(lines.map((l) => l.join("\t")).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The browser refused access to the clipboard: the table can still be selected by hand.
    }
  };

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <label className={s.paste}>
        <span>{t.data}</span>
        <textarea
          rows={8}
          wrap="off"
          spellCheck={false}
          autoComplete="off"
          value={text}
          aria-describedby={`${uid}-format`}
          onChange={(e) => setText(e.target.value)}
        />
      </label>
      <p className={s.pasteHint} id={`${uid}-format`}>
        {t.format}
      </p>
      <p className={s.subhead} id={`${uid}-limits`}>
        {t.limits}
      </p>
      <div className={`${s.grid} ${s.limits}`} role="group" aria-labelledby={`${uid}-limits`}>
        {LIMITS.map((k, i) => (
          <label key={k} className={s.cell} htmlFor={`${uid}-${k}`}>
            <span className={s.addr}>A{i + 1}</span>
            <span className={s.label}>{t[`${k}Limit`]}</span>
            <input
              id={`${uid}-${k}`}
              inputMode="decimal"
              autoComplete="off"
              value={raw[k]}
              aria-invalid={!limitsOk}
              onChange={(e) => setRaw((prev) => ({ ...prev, [k]: e.target.value }))}
            />
          </label>
        ))}
      </div>
      {hasXyz && variations.length > 2 && (
        <button type="button" className={s.add} onClick={thirds}>
          {t.thirds}
        </button>
      )}
      <p className={s.message} role="status">
        {!limitsOk ? t.badLimits : items.length ? [skipped ? t.skipped(skipped) : "", hasXyz ? "" : t.noXyz].join(" ") : t.empty}
      </p>
      {items.length > 0 && (
        <>
          <p className={s.subhead}>{t.matrix}</p>
          <div className={s.scroll}>
            <table>
              <thead>
                <tr>
                  <td />
                  {hasXyz && ["X", "Y", "Z"].map((k) => <th key={k} scope="col">{k}</th>)}
                  <th scope="col">{t.total}</th>
                </tr>
              </thead>
              <tbody>
                {["A", "B", "C"].map((k) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    {hasXyz && ["X", "Y", "Z"].map((z) => <td key={z}>{sum((r) => r.abc === k && r.xyz === z)}</td>)}
                    <td>{sum((r) => r.abc === k)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.subhead}>{t.result}</p>
          <div className={s.scroll}>
            <table>
              <thead>
                <tr>
                  {[t.product, t.code, t.sales, t.cumulative, ...(hasXyz ? [t.cv] : [])].map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.slice(0, SHOWN).map((r, i) => (
                  <tr key={i}>
                    <th scope="row">{r.name}</th>
                    <td>
                      <strong>{code(r)}</strong>
                    </td>
                    <td>{nf.format(r.sales)}</td>
                    <td>{pct(r.cumulative)}</td>
                    {hasXyz && <td>{r.cv === null ? "—" : `${nf.format(r.cv * 100)}%`}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {items.length > SHOWN && <p className={s.note}>{t.more(SHOWN, items.length)}</p>}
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
