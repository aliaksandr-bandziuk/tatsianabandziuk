"use client";

import { useEffect, useId, useMemo, useState, type PointerEvent } from "react";
import { salesReport, type SalesSample, type SalesTotals } from "@/content/calculators";
import { SALES_REPORT_TEXT } from "@/content/salesReportText";
import { LOCALE } from "./Calculator";
import s from "./calculator.module.scss";

const SPANS = [1, 4, 52];
/** Opens on the 52 weeks to 28 December 2025: the articles quote these figures. */
const START = { span: 52, end: 103 };
const H = 200;
/** Below this many units a percentage swings on single sales. Our own threshold. */
const FEW = 30;

type Props = { title: string; note?: string; hint: string; lang: string };

export default function SalesReportExample({ title, note, hint, lang }: Props) {
  const t = SALES_REPORT_TEXT[lang] ?? SALES_REPORT_TEXT.en;
  const uid = useId();
  const [whole, dec, one, date] = useMemo(() => {
    const locale = LOCALE[lang] ?? "en-GB";
    const nf = (digits: number) => new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
    return [nf(0), nf(2), nf(1), new Intl.DateTimeFormat(locale, { day: "2-digit", month: lang === "en" ? "short" : "2-digit", year: "numeric", timeZone: "UTC" })] as const;
  }, [lang]);
  const [data, setData] = useState<SalesSample | null>(null);
  const [failed, setFailed] = useState(false);
  const [span, setSpan] = useState(START.span);
  const [end, setEnd] = useState(START.end);
  const [category, setCategory] = useState("");
  const [store, setStore] = useState("");
  const [at, setAt] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let on = true;
    fetch("/downloads/sales-report-sample.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: SalesSample) => on && setData(d))
      .catch(() => on && setFailed(true));
    return () => {
      on = false;
    };
  }, []);

  const report = useMemo(
    () => (data ? salesReport(data.rows, { end, span, category: category === "" ? undefined : Number(category), store: store === "" ? undefined : Number(store) }) : null),
    [data, end, span, category, store],
  );

  if (!data || !report)
    return (
      <figure className={s.calc} data-reveal>
        <figcaption className={s.head}>{title}</figcaption>
        <p className={`${s.reading} ${s.waiting}`} role="status">
          {failed ? t.failed : t.loading}
        </p>
      </figure>
    );

  const day = (week: number, plus = 0) => date.format(new Date(Date.parse(data.start) + (week * 7 + plus) * 864e5));
  const range = (last: number, weeks: number) => `${day(last - weeks + 1)} – ${day(last, 6)}`;
  const signed = (n: number | null, digits = one) => (n === null || !Number.isFinite(n) ? "—" : `${n > 0 ? "+" : n < 0 ? "−" : ""}${digits.format(Math.abs(n))}`);
  const change = (now: number | null, before: number | null | undefined) => (now === null || !before || before < 0 ? null : (now / before - 1) * 100);
  const pct = (n: number | null) => (n === null ? "—" : `${one.format(n * 100).replace("-", "−")}%`);
  const { now, before, trend } = report;
  const rows = report.byCategory(data.categories);

  const show: [keyof SalesTotals, (n: number | null) => string][] = [
    ["sales", (n) => (n === null ? "—" : whole.format(n))],
    ["units", (n) => (n === null ? "—" : whole.format(n))],
    ["price", (n) => (n === null ? "—" : dec.format(n))],
    ["margin", pct],
    ["discount", pct],
  ];
  const cards = show.map(([key, format], i) => {
    const [a, b] = [now[key], before?.[key] ?? null];
    // Shares are compared in percentage points, the rest in percent.
    const diff = i > 2 ? (a === null || b === null ? null : (a - b) * 100) : change(a, b);
    return { label: t.cards[i], value: format(a), before: before ? t.before(format(b)) : "", diff: diff === null ? "" : i > 2 ? t.points(signed(diff)) : `${signed(diff)}%` };
  });

  const moved = before ? rows.map((r) => ({ name: r.name, by: r.now.sales - (r.before?.sales ?? 0) })).filter((r) => r.by * (now.sales - before.sales) > 0) : [];
  const drivers = moved.sort((a, b) => Math.abs(b.by) - Math.abs(a.by)).slice(0, 2).map((r) => `${r.name} (${signed(r.by, whole)})`).join(", ");
  const negative = rows.filter((r, i) => (category === "" || Number(category) === i) && r.now.margin !== null && r.now.margin < 0).map((r) => r.name).join(", ");
  const reading = !now.units && !now.sales
    ? t.nothing
    : [
        before ? t.reading(`${signed(change(now.units, before.units))}%`, `${signed(change(now.price, before.price))}%`) : t.noYear,
        category === "" && drivers && t.drivers(drivers),
        negative && t.negative(negative),
        before && Math.min(now.units, before.units) < FEW && t.few,
      ].filter(Boolean).join(" ").replace(/(\w)-(\d)/g, "$1\u2011$2");

  const cells = rows.map((r) => [
    r.name,
    whole.format(r.now.sales),
    r.before && change(r.now.sales, r.before.sales) !== null ? `${signed(change(r.now.sales, r.before.sales))}%` : "—",
    whole.format(r.now.units),
    pct(r.now.margin),
    pct(r.now.discount),
  ]);
  const order = rows.map((_, i) => i).sort((a, b) => rows[b].now.sales - rows[a].now.sales);

  const top = Math.max(1, ...trend.flatMap((w) => [w.now, w.before ?? 0]));
  const step = 10 ** Math.floor(Math.log10(top));
  const max = [1, 1.5, 2, 3, 4, 5, 6, 8, 10].map((k) => k * step).find((k) => k >= top) ?? top;
  const last = trend.length - 1;
  const x = (i: number) => (last ? (i / last) * 1000 : 500);
  const y = (v: number) => H - (Math.max(0, v) / max) * H;
  const line = (key: "now" | "before") => {
    let pen = "M";
    return trend.map((w, i) => {
      const v = w[key];
      if (v === null) return "";
      const p = `${pen}${x(i).toFixed(1)} ${y(v).toFixed(1)}`;
      pen = "L";
      return p;
    }).join("");
  };
  const point = at !== null ? trend[at] : undefined;
  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setAt(Math.max(0, Math.min(last, Math.round(((e.clientX - box.left) / box.width) * last))));
  };

  const pickSpan = (n: number) => {
    setSpan(n);
    setEnd((v) => Math.max(v, n - 1));
    setAt(null);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText([t.cols, ...order.map((i) => cells[i])].map((r) => r.join("\t")).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No access to the clipboard: the table can still be selected by hand.
    }
  };
  const select = (id: string, label: string, value: string, set: (v: string) => void, options: [string, string][]) => (
    <label htmlFor={`${uid}-${id}`}>
      <span>{label}</span>
      <select id={`${uid}-${id}`} value={value} onChange={(e) => set(e.target.value)}>
        {options.map(([v, name]) => (
          <option key={v} value={v}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={`${s.tabs} ${s.three}`}>
        <legend className={s.srOnly}>{t.span}</legend>
        {SPANS.map((n, i) => (
          <label key={n} className={s.tab}>
            <input type="radio" name={`${uid}-span`} checked={span === n} onChange={() => pickSpan(n)} />
            <span>{t.spans[i]}</span>
          </label>
        ))}
      </fieldset>
      <div className={s.filters}>
        {select("period", t.period, String(end), (v) => { setEnd(Number(v)); setAt(null); },
          Array.from({ length: data.weeks - span + 1 }, (_, i) => data.weeks - 1 - i).map((w) => [String(w), range(w, span)]))}
        {select("category", t.category, category, setCategory, [["", t.allCategories], ...data.categories.map((c, i): [string, string] => [String(i), c])])}
        {select("store", t.store, store, setStore, [["", t.allStores], ...[...data.stores, t.otherStores].map((c, i): [string, string] => [String(i), c])])}
      </div>
      <dl className={s.cards}>
        {cards.map((c) => (
          <div key={c.label}>
            <dt>{c.label}</dt>
            <dd>
              <strong>{c.value}</strong>
              {c.diff && <span>{c.diff}</span>}
              {c.before && <small>{c.before}</small>}
            </dd>
          </div>
        ))}
      </dl>
      <p className={s.reading} role="status">
        {reading}
      </p>
      <p className={s.subhead}>{t.chart}</p>
      <div className={s.trend}>
        <p className={s.legend}>
          <span data-line="now">{t.now}</span>
          <span data-line="before">{t.last}</span>
        </p>
        <p className={s.scale}>{whole.format(max)}</p>
        <svg viewBox={`0 0 1000 ${H}`} preserveAspectRatio="none" role="img" aria-label={`${t.chart}: ${range(end, trend.length)}`} onPointerMove={move} onPointerDown={move} onPointerLeave={() => setAt(null)}>
          {span < 52 && <rect x={x(Math.max(0, last - span + 0.5))} y="0" width={1000 - x(Math.max(0, last - span + 0.5))} height={H} data-part="period" />}
          <path d={`M0 0H1000M0 ${H / 2}H1000M0 ${H}H1000`} data-part="grid" />
          <path d={line("before")} data-part="before" />
          <path d={line("now")} data-part="now" />
          {at !== null && <path d={`M${x(at)} 0V${H}`} data-part="cursor" />}
        </svg>
        <p className={s.ends}>
          <span>{day(trend[0].week)}</span>
          <span>{day(end, 6)}</span>
        </p>
        <p className={s.picked}>
          {point ? t.point(range(point.week, 1), whole.format(point.now), point.before === null ? "—" : whole.format(point.before)) : t.hover}
        </p>
      </div>
      <p className={s.subhead}>{t.table}</p>
      <div className={`${s.scroll} ${s.whole}`}>
        <table>
          <thead>
            <tr>
              {t.cols.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {order.map((i) => (
              <tr key={rows[i].name} aria-current={category === String(i) || undefined}>
                {cells[i].map((v, c) =>
                  c === 0 ? (
                    <th key={c} scope="row">
                      {v}
                    </th>
                  ) : (
                    <td key={c} data-low={(c === 4 && (rows[i].now.margin ?? 0) < 0) || undefined}>
                      {v}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={s.actions}>
        <button type="button" className={s.add} onClick={copy}>
          <span aria-live="polite">{copied ? t.copied : t.copy}</span>
        </button>
      </div>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
