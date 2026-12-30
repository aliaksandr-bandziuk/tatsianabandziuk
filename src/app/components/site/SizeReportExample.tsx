"use client";

import { useId, useState } from "react";
import { SIZE_SAMPLE, SIZES, sizeReport } from "@/content/calculators";
import { SIZE_REPORT_TEXT } from "@/content/sizeReportText";
import { LOCALE } from "./Calculator";
import s from "./calculator.module.scss";

type Figures = ReturnType<typeof sizeReport>["season"];
type Props = { title: string; note?: string; hint: string; lang: string };

/** Empty, negative or non-numeric input is null: the report keeps its default for that field. */
function read(value: string, max: number): number | null {
  const n = value.trim() === "" ? NaN : Number(value.replace(",", "."));
  return Number.isFinite(n) && n >= 0 && n <= max ? n : null;
}

export default function SizeReportExample({ title, note, hint, lang }: Props) {
  const t = SIZE_REPORT_TEXT[lang] ?? SIZE_REPORT_TEXT.en;
  const uid = useId();
  const [measure, setMeasure] = useState(0);
  const [plan, setPlan] = useState("50");
  const [weeks, setWeeks] = useState("8");
  const planned = read(plan, 100);
  const left = read(weeks, 52);
  const { rows, season, seasonSizes } = sizeReport(SIZE_SAMPLE, { plan: (planned ?? 50) / 100, weeksLeft: left ?? 8 });

  const nf = new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const one = (n: number) => nf.format(n).replace("-", "−");
  const show = (f: Figures) => [`${Math.round(f.sellThrough * 100)}%`, String(f.stock), f.cover === null ? "—" : one(f.cover)][measure];
  const mark = (f: Figures) => (f.out ? "out" : f.slow ? "slow" : undefined);

  const missing = rows.filter((r) => r.missing.length).length;
  const slow = rows.filter((r) => r.decision === "markdown");
  const slowStock = slow.reduce((n, r) => n + r.all.stock, 0);
  const gap = season.sellThrough * 100 - (planned ?? 50);
  const cards = [
    [`${one(season.sellThrough * 100)}%`, t.toPlan(`${gap > 0 ? "+" : ""}${one(gap)}`)],
    [String(season.stock), t.pace(one(season.cover ?? 0))],
    [t.of(missing, rows.length), ""],
    [t.of(slow.length, rows.length), t.share(String(Math.round((slowStock / season.stock) * 100)))],
  ];
  const input = (id: string, label: string, value: string, set: (v: string) => void, bad: boolean) => (
    <label htmlFor={`${uid}-${id}`}>
      <span>{label}</span>
      <input id={`${uid}-${id}`} type="text" inputMode="decimal" value={value} aria-invalid={bad || undefined} onChange={(e) => set(e.target.value)} />
    </label>
  );
  const cells = (list: Figures[]) => list.map((f, i) => (
    <td key={SIZES[i] ?? "all"} data-mark={mark(f)}>
      {show(f)}
    </td>
  ));

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={`${s.tabs} ${s.three}`}>
        <legend className={s.srOnly}>{t.measure}</legend>
        {t.measures.map((name, i) => (
          <label key={name} className={s.tab}>
            <input type="radio" name={`${uid}-measure`} checked={measure === i} onChange={() => setMeasure(i)} />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
      <div className={`${s.filters} ${s.two}`}>
        {input("plan", t.plan, plan, setPlan, planned === null)}
        {input("weeks", t.weeks, weeks, setWeeks, left === null)}
      </div>
      <dl className={`${s.cards} ${s.four}`}>
        {cards.map(([value, small], i) => (
          <div key={t.cards[i]}>
            <dt>{t.cards[i]}</dt>
            <dd>
              <strong>{value}</strong>
              {small && <small>{small}</small>}
            </dd>
          </div>
        ))}
      </dl>
      <div className={`${s.scroll} ${s.whole} ${s.sizes}`}>
        <table aria-label={`${title}: ${t.measures[measure]}`}>
          <thead>
            <tr>
              {[t.style, ...SIZES, t.total, t.decision].map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => {
              const decision = r.decision === "size" ? t.size(r.missing.map((m) => SIZES[m]).join(", ")) : t[r.decision];
              return (
                <tr key={t.styles[i]}>
                  <th scope="row">
                    {t.styles[i]}
                    <small>{decision}</small>
                  </th>
                  {cells([...r.sizes, r.all])}
                  <td>{decision}</td>
                </tr>
              );
            })}
            <tr>
              <th scope="row">{t.all}</th>
              {cells([...seasonSizes, season])}
              <td />
            </tr>
          </tbody>
        </table>
      </div>
      <p className={s.marks}>
        <span data-mark="out">{t.out}</span>
        <span data-mark="slow">{t.slow}</span>
      </p>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
