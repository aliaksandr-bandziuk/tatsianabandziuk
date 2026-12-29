"use client";

import { useId, useMemo, useState } from "react";
import { likeForLike, type StoreStatus } from "@/content/calculators";
import { LIKE_FOR_LIKE_TEXT } from "@/content/likeForLikeText";
import { LOCALE, parse } from "./Calculator";
import ResultValue from "./ResultValue";
import s from "./calculator.module.scss";

type Row = { id: number; name: string; before: string; now: string; status: StoreStatus };

const STATUSES: StoreStatus[] = ["comparable", "resized", "opened", "closed"];
/** Example chain, thousands: +22.1% in total, +3.0% like-for-like. The articles quote these figures. */
const ROWS: [number, number, StoreStatus][] = [
  [1000, 1030, "comparable"],
  [200, 260, "resized"],
  [90, 210, "opened"],
  [0, 180, "opened"],
  [110, 30, "closed"],
];
const MAX_ROWS = 30;

type Props = { title: string; note?: string; hint: string; lang: string };

export default function LikeForLikeCalculator({ title, note, hint, lang }: Props) {
  const t = LIKE_FOR_LIKE_TEXT[lang] ?? LIKE_FOR_LIKE_TEXT.en;
  const uid = useId();
  const [nf, signed] = useMemo(() => {
    const locale = LOCALE[lang] ?? "en-GB";
    return [
      new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }),
      new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: "exceptZero" }),
    ];
  }, [lang]);
  const [rows, setRows] = useState<Row[]>(() =>
    ROWS.map(([before, now, status], i) => ({ id: i, name: t.names[i], before: nf.format(before), now: nf.format(now), status })),
  );
  const [resizedCount, setResizedCount] = useState(false);
  const [price, setPrice] = useState("2");

  const priceShare = price.trim() === "" ? 0 : parse(price, lang) / 100;
  const result = likeForLike(
    rows.map((r) => ({ before: parse(r.before, lang), now: parse(r.now, lang), status: r.status })),
    resizedCount,
    priceShare,
  );

  // Intl writes a hyphen-minus in English; the site uses a true minus sign everywhere.
  const fmt = (n: number) => signed.format(n * 100).replace("-", "−");
  const pct = (n?: number) => (n === undefined ? "—" : `${fmt(n)}%`);
  const change = (id: number, patch: Partial<Row>) => setRows((all) => all.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const up = (n: number) => n >= 0.0005;
  const reading = result && (up(result.total) ? (up(result.lfl) ? t.existing : t.openings) : up(result.lfl) ? t.closures : t.decline);

  const outputs = (items: [string, string][], from: number) => (
    <output className={s.results} aria-live="polite">
      {items.map(([label, value], i) => (
        <span key={label} className={s.result}>
          <span className={s.addr}>B{from + i}</span>
          <span className={s.label}>{label}</span>
          <ResultValue value={value} lang={lang} />
        </span>
      ))}
    </output>
  );

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <ul className={s.stores}>
        {rows.map((r) => (
          <li key={r.id}>
            <label>
              {t.store}
              <input value={r.name} autoComplete="off" onChange={(e) => change(r.id, { name: e.target.value })} />
            </label>
            {(["before", "now"] as const).map((k) => (
              <label key={k}>
                {t[k]}
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  value={r[k]}
                  aria-invalid={!(parse(r[k], lang) >= 0)}
                  onChange={(e) => change(r.id, { [k]: e.target.value })}
                />
              </label>
            ))}
            <label>
              {t.status}
              <select value={r.status} onChange={(e) => change(r.id, { status: e.target.value as StoreStatus })}>
                {STATUSES.map((x) => (
                  <option key={x} value={x}>
                    {t.statuses[x]}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" aria-label={t.remove(r.name)} disabled={rows.length === 1} onClick={() => setRows((all) => all.filter((x) => x.id !== r.id))}>
              ×
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className={s.add}
        disabled={rows.length >= MAX_ROWS}
        onClick={() =>
          setRows((all) => [...all, { id: Math.max(...all.map((r) => r.id)) + 1, name: t.newRow(all.length + 1), before: "0", now: "0", status: "comparable" }])
        }
      >
        + {t.add}
      </button>
      <div className={s.grid}>
        <div className={s.inputs}>
          <label className={s.check}>
            <input type="checkbox" checked={resizedCount} onChange={(e) => setResizedCount(e.target.checked)} />
            <span>{t.resizedCount}</span>
          </label>
          <label className={s.cell} htmlFor={`${uid}-price`}>
            <span className={s.addr}>A1</span>
            <span className={s.label}>{t.price}</span>
            <input id={`${uid}-price`} inputMode="decimal" autoComplete="off" value={price} aria-invalid={!(priceShare > -1)} onChange={(e) => setPrice(e.target.value)} />
          </label>
        </div>
        {outputs(
          [
            [t.lfl, pct(result?.lfl)],
            [t.real, pct(result?.real)],
            [t.total, pct(result?.total)],
          ],
          1,
        )}
      </div>
      {reading && (
        <p className={s.reading} role="status">
          {reading}
        </p>
      )}
      <p className={s.message} role="status">
        {result ? "" : t.invalid}
      </p>
      <p className={s.subhead}>{t.bridge}</p>
      {outputs(
        STATUSES.map((x) => [t.statuses[x], result ? `${fmt(result.points[x])} ${t.points}` : "—"]),
        4,
      )}
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
