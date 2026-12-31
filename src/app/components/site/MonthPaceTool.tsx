"use client";

import { useMemo, useState } from "react";
import { MONTH_PACE_PLAN, MONTH_PACE_SAMPLE, monthPace, readDays } from "@/content/calculators";
import { MONTH_PACE_TEXT } from "@/content/monthPaceText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

type Props = { title: string; note?: string; hint: string; lang: string };

/** A cell may carry a currency sign: "1 234,50 zł". */
const amount = (raw: string, lang: string) => parse(raw.replace(/[^\d.,\-−\s]/g, "").replace("−", "-"), lang);

function read(text: string, lang: string) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim()).map((l) => l.split(l.includes("\t") ? "\t" : ";").map((c) => c.trim()));
  const days = readDays(lines.map((l) => l[0]));
  const rows: { day: number; sales: number }[] = [];
  let skipped = 0;
  lines.forEach((l, i) => {
    if (i === 0 && Number.isNaN(days[0]) && /\p{L}{2}/u.test(l[0])) return;
    const sales = l[1] ? amount(l[1], lang) : 0;
    if (Number.isNaN(days[i]) || Number.isNaN(sales)) return void skipped++;
    rows.push({ day: days[i], sales });
  });
  return { rows, skipped };
}

export default function MonthPaceTool({ title, note, hint, lang }: Props) {
  const t = MONTH_PACE_TEXT[lang] ?? MONTH_PACE_TEXT.en;
  const locale = LOCALE[lang] ?? "en-GB";
  const [text, setText] = useState(() => {
    const plain = new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 2 });
    return MONTH_PACE_SAMPLE.map(([d, v]) => `${lang === "en" ? d : d.split("-").reverse().join(".")}\t${plain.format(v)}`).join("\n");
  });
  const [plan, setPlan] = useState(String(MONTH_PACE_PLAN));
  const [size, setSize] = useState<"small" | "large">("large");
  const { rows, skipped } = useMemo(() => read(text, lang), [text, lang]);
  const target = plan.trim() ? amount(plan, lang) : 0;
  const r = useMemo(() => monthPace(rows, Number.isFinite(target) ? target : 0, size), [rows, target, size]);

  const whole = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);
  const change = (now: number, before: number) => {
    const v = whole.format(Math.abs((now / before - 1) * 100));
    return v === "0" ? "0%" : `${now > before ? "+" : "−"}${v}%`;
  };
  const messages = [skipped && t.skipped(skipped), !r && t.empty, r && r.history < 28 && t.short].filter(Boolean);
  const planned = r && r.planned > 0;

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <label className={s.paste}>
        <span>{t.data}</span>
        <textarea rows={6} style={{ tabSize: 14 }} wrap="off" spellCheck={false} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p className={s.pasteHint}>{t.format}</p>
      <div className={`${s.filters} ${s.two} ${s.stockInputs}`}>
        <label>
          {t.plan}
          <input inputMode="decimal" autoComplete="off" value={plan} aria-invalid={Number.isNaN(target)} onChange={(e) => setPlan(e.target.value)} />
        </label>
        <label>
          {t.size}
          <select value={size} onChange={(e) => setSize(e.target.value as "small" | "large")}>
            {(["small", "large"] as const).map((k) => (
              <option key={k} value={k}>
                {t.sizes[k]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {messages.length > 0 && (
        <p className={s.message} role="status">
          {messages.join(" ")}
        </p>
      )}
      {r && (
        <>
          <dl className={`${s.cards} ${s.four}`}>
            {[
              [whole.format(r.done), planned ? t.planned(whole.format(r.planned), change(r.done, r.planned)) : ""],
              [whole.format(r.forecast), t.range(whole.format(r.low), whole.format(r.high))],
              [planned ? whole.format(r.perDay) : "—", t.left(r.openLeft)],
              [whole.format(r.simple), t.simple],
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
          <p className={s.reading}>
            <strong>{t.verdict[r.verdict]}</strong>
          </p>
          <p className={s.subhead}>{t.subhead}</p>
          <div className={`${s.scroll} ${s.whole} ${s.compact}`}>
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
                {r.weekdays.map((d, i) => (
                  <tr key={t.days[i]}>
                    <th scope="row">{t.days[i]}</th>
                    <td>{d.average ? whole.format(d.average) : t.closed}</td>
                    <td>{d.average ? d.left : "—"}</td>
                    <td>
                      <strong>{d.average && d.left && planned ? whole.format(d.target) : "—"}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
