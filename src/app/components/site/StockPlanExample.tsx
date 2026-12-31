"use client";

import { useId, useState } from "react";
import { STOCK_PLAN_SAMPLE, stockPlan } from "@/content/calculators";
import { STOCK_PLAN_TEXT } from "@/content/stockPlanText";
import { LOCALE } from "./Calculator";
import s from "./calculator.module.scss";

type Row = ReturnType<typeof stockPlan>["rows"][number];
type Props = { title: string; note?: string; hint: string; lang: string };
const DEFAULTS = { weeksLeft: 8, cover: 12, lead: 6 };

/** Empty, non-numeric or out-of-range input is null: the example keeps its default for that field. */
function read(value: string, min = 0, max = 52): number | null {
  const n = value.trim() === "" ? NaN : Number(value.replace(",", ".").replace("−", "-"));
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
}

export default function StockPlanExample({ title, note, hint, lang }: Props) {
  const t = STOCK_PLAN_TEXT[lang] ?? STOCK_PLAN_TEXT.en;
  const uid = useId();
  const [measure, setMeasure] = useState(0);
  const [raw, setRaw] = useState({ weeksLeft: "8", cover: "12", lead: "6", change: "0" });
  const [weeksLeft, cover, lead] = [read(raw.weeksLeft), read(raw.cover), read(raw.lead)];
  const change = read(raw.change, -90, 200);
  const r = stockPlan(STOCK_PLAN_SAMPLE, { weeksLeft: weeksLeft ?? DEFAULTS.weeksLeft, cover: cover ?? DEFAULTS.cover, lead: lead ?? DEFAULTS.lead, change: (change ?? 0) / 100 });

  const locale = LOCALE[lang] ?? "en-GB";
  const whole = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
  const one = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const n = (x: number) => whole.format(x);
  const balance = (x: number) => (x > 0 ? `+${n(x)}` : x < 0 ? `−${n(-x)}` : "0");
  const weeks = (x: number | null) => (x === null ? "—" : one.format(x));

  const decide = (x: Row) => {
    const list = [
      x.move && t.move(n(x.move)),
      x.extra && (x.seasonal ? t.markdown(n(x.extra)) : t.stop(n(x.extra))),
      x.missing && (x.reorder >= x.missing ? t.reorder(n(x.reorder)) : x.reorder ? t.partly(n(x.reorder), n(x.missing)) : t.late(n(x.missing))),
    ].filter(Boolean);
    return list.length ? list.join(", ") : t.leave;
  };
  const cards = [
    [n(r.value), t.scope],
    [n(r.extraValue), t.share(n((r.extraValue / r.value) * 100))],
    [t.pieces(n(r.move)), t.sales(n(r.moveSales))],
    [t.pieces(n(r.reorder)), t.spend(n(r.reorderCost))],
  ];
  const input = (key: keyof typeof raw, bad: boolean) => (
    <label htmlFor={`${uid}-${key}`}>
      <span>{t[key]}</span>
      <input id={`${uid}-${key}`} type="text" inputMode={key === "change" ? "text" : "decimal"} value={raw[key]} aria-invalid={bad || undefined} onChange={(e) => setRaw({ ...raw, [key]: e.target.value })} />
    </label>
  );

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={s.tabs} style={{ gridTemplateColumns: "1fr 1fr" }}>
        <legend className={s.srOnly}>{t.measure}</legend>
        {t.measures.map((name, i) => (
          <label key={name} className={s.tab}>
            <input type="radio" name={`${uid}-measure`} checked={measure === i} onChange={() => setMeasure(i)} />
            <span>{name}</span>
          </label>
        ))}
      </fieldset>
      <div className={`${s.filters} ${s.two} ${s.stockInputs}`}>
        {input("weeksLeft", weeksLeft === null)}
        {input("cover", cover === null)}
        {input("lead", lead === null)}
        {input("change", change === null)}
      </div>
      <dl className={`${s.cards} ${s.four}`}>
        {cards.map(([value, small], i) => (
          <div key={t.cards[i]}>
            <dt>{t.cards[i]}</dt>
            <dd>
              <strong>{value}</strong>
              <small>{small}</small>
            </dd>
          </div>
        ))}
      </dl>
      <div className={`${s.scroll} ${s.whole} ${s.sizes} ${s.stock}`}>
        <table aria-label={`${title}: ${t.measures[measure]}`}>
          <thead>
            <tr>
              {[t.style, ...t.places, t.total, t.decision].map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.rows.map((x, i) => (
              <tr key={t.styles[i]}>
                <th scope="row">
                  {t.styles[i]}
                  {!x.seasonal && ` (${t.allYear})`}
                  <small>{decide(x)}</small>
                </th>
                {x.places.map((p, k) => (
                  <td key={t.places[k]} data-mark={p.balance < 0 ? "out" : p.balance > 0 ? "slow" : undefined}>
                    {measure ? balance(p.balance) : weeks(p.weeks)}
                  </td>
                ))}
                <td>{measure ? balance(x.places.reduce((sum, p) => sum + p.balance, 0)) : weeks(x.weeks)}</td>
                <td>{decide(x)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={s.marks}>
        <span data-mark="out">{t.out}</span>
        <span data-mark="slow">{t.extra}</span>
      </p>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
