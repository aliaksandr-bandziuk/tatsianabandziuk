"use client";

import { useMemo, useState } from "react";
import { priceVolumeMix, PVM_SAMPLE, type PvmRow } from "@/content/calculators";
import { PVM_TEXT } from "@/content/pvmText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

const SHOWN = 50;
type Props = { title: string; note?: string; hint: string; lang: string };

/** An empty cell is 0: the product was not sold. A cell may carry a currency sign: "1 234,50 zł". */
const cell = (raw: string, lang: string) => (raw.trim() ? parse(raw.replace(/[^\d.,\-−\s]/g, "").replace("−", "-"), lang) : 0);

function read(text: string, lang: string) {
  const lines = text.split(/\r?\n/).filter((l) => l.trim()).map((l) => l.split(l.includes("\t") ? "\t" : ";"));
  const width = Math.max(0, ...lines.map((l) => l.length));
  // Product + 4 or 6 figures is an odd number of columns; an even number means there is a group.
  const from = width % 2 ? 1 : 2;
  const discounts = width - from >= 6;
  const rows: (PvmRow & { group: string })[] = [];
  let skipped = 0;
  lines.forEach((line, i) => {
    const values = Array.from({ length: discounts ? 6 : 4 }, (_, k) => cell(line[from + k] ?? "", lang));
    // A header may contain numbers ("Units 2025"), so units with letters are enough to recognise it.
    if (i === 0 && (values.some(Number.isNaN) || /\p{L}/u.test(`${line[from] ?? ""}${line[from + 2] ?? ""}`))) return;
    const name = (line[0] ?? "").trim();
    if (!name || values.some(Number.isNaN)) return void skipped++;
    const [units0, sales0, units1, sales1, discount0, discount1] = values;
    rows.push({ name, group: from === 2 ? (line[1] ?? "").trim() || "—" : "", units0, sales0, units1, sales1, ...(discounts && { discount0, discount1 }) });
  });
  return { rows, skipped, grouped: from === 2 && rows.length > 0 };
}

export default function PvmTool({ title, note, hint, lang }: Props) {
  const t = PVM_TEXT[lang] ?? PVM_TEXT.en;
  const [text, setText] = useState(() => PVM_SAMPLE.map((r, i) => [...t.names[i], ...r.map((n) => n || "")].join("\t")).join("\n"));
  const [byGroup, setByGroup] = useState(false);
  const [copied, setCopied] = useState(false);
  const { rows, skipped, grouped } = useMemo(() => read(text, lang), [text, lang]);
  const level = grouped && byGroup;
  const r = useMemo(() => priceVolumeMix(level ? rows.map((x) => ({ ...x, name: x.group })) : rows), [rows, level]);
  const [whole, one, two] = useMemo(
    () => [0, 1, 2].map((d) => new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d })),
    [lang],
  );
  const minus = (v: string) => v.replace("-", "−");
  const signed = (n: number, f = whole) => {
    const v = f.format(Math.abs(n));
    return /[1-9]/.test(v) ? `${n > 0 ? "+" : "−"}${v}` : v;
  };
  const change = (now: number, before: number) => (before > 0 ? `${signed((now / before - 1) * 100, one)}%` : "—");

  const steps = r && [
    { key: "before" as const, amount: r.before, from: 0, to: r.before },
    ...(["volume", "mix", "price", "added", "dropped"] as const).reduce<{ key: "volume" | "mix" | "price" | "added" | "dropped"; amount: number; from: number; to: number }[]>((list, key) => {
      const from = list.length ? list[list.length - 1].to : r.before;
      return [...list, { key, amount: r[key], from, to: from + r[key] }];
    }, []),
    { key: "after" as const, amount: r.after, from: 0, to: r.after },
  ];
  // The scale covers the steps only: next to full bars from zero they would be too short to compare. The totals are marks.
  const levels = steps?.map((x) => x.to) ?? [0];
  const low = Math.min(...levels);
  const span = Math.max(...levels) - low || 1;

  const copy = async () => {
    if (!r || !steps) return;
    const plain = new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { useGrouping: false, maximumFractionDigits: 2 });
    const lines = [
      ...steps.map((x) => [t.steps[x.key], plain.format(x.amount)]),
      [],
      t.table,
      ...r.rows.map((x) => [x.name, plain.format(x.change), x.kind === "both" ? plain.format(x.quantity) : t[x.kind], x.kind === "both" ? plain.format(x.price) : ""]),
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
      <label className={s.paste}>
        <span>{t.data}</span>
        <textarea rows={7} wrap="off" spellCheck={false} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <p className={s.pasteHint}>{t.format}</p>
      {grouped && (
        <fieldset className={s.tabs} style={{ gridTemplateColumns: "1fr 1fr" }}>
          <legend className={s.srOnly}>{t.level}</legend>
          {t.levels.map((name, i) => (
            <label key={name} className={s.tab}>
              <input type="radio" name={`${title}-level`} checked={byGroup === !!i} onChange={() => setByGroup(!!i)} />
              <span>{name}</span>
            </label>
          ))}
        </fieldset>
      )}
      {(!r || skipped > 0) && (
        <p className={s.message} role="status">
          {[skipped ? t.skipped(skipped) : "", r ? "" : t.empty].join(" ")}
        </p>
      )}
      {r && steps && (
        <>
          <dl className={`${s.cards} ${s.four}`}>
            {[
              [change(r.after, r.before), `${whole.format(r.before)} → ${whole.format(r.after)}`],
              [change(r.units1, r.units0), `${whole.format(r.units0)} → ${whole.format(r.units1)}`],
              [change(r.after / r.units1, r.before / r.units0), `${two.format(r.before / r.units0)} → ${two.format(r.after / r.units1)}`],
              [`${signed(r.priceChange * 100, one)}%`, t.oldUnits(`${signed(r.priceChangeAtOldUnits * 100, one)}%`)],
            ].map(([value, small], i) => (
              <div key={t.cards[i]}>
                <dt>{t.cards[i]}</dt>
                <dd>
                  <strong>{value}</strong>
                  {small && <small>{small}</small>}
                </dd>
              </div>
            ))}
          </dl>
          <p className={s.subhead}>{t.bridge}</p>
          <div className={`${s.scroll} ${s.whole} ${s.compact} ${s.bridge}`}>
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
                {steps.flatMap((x) => {
                  const total = x.key === "before" || x.key === "after";
                  const row = (key: keyof typeof t.steps, amount: number, sub = false) => (
                    <tr key={key} data-sub={sub || undefined} data-total={total || undefined}>
                      <th scope="row">{t.steps[key]}</th>
                      <td>{total ? minus(whole.format(amount)) : signed(amount)}</td>
                      <td>{total ? minus(`${one.format((amount / r.before) * 100)}%`) : `${signed((amount / r.before) * 100, one)}%`}</td>
                      <td aria-hidden>
                        {!sub && (
                          <span>
                            <i
                              data-tone={total ? "total" : amount < 0 ? "down" : "up"}
                              style={{ left: `${(((total ? x.to : Math.min(x.from, x.to)) - low) / span) * 100}%`, width: total ? 3 : `max(2px, ${(Math.abs(x.to - x.from) / span) * 100}%)` }}
                            />
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                  return x.key === "price" && r.ticket !== null && r.discount !== null
                    ? [row("price", x.amount), row("ticket", r.ticket, true), row("discount", r.discount, true)]
                    : [row(x.key, x.amount)];
                })}
              </tbody>
            </table>
          </div>
          <p className={s.subhead}>{level ? t.levels[1] : t.result}</p>
          <div className={`${s.scroll} ${s.compact}`}>
            <table>
              <thead>
                <tr>
                  {t.table.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {r.rows.slice(0, SHOWN).map((x) => (
                  <tr key={x.name}>
                    <th scope="row">{x.name}</th>
                    <td>{signed(x.change)}</td>
                    <td>{x.kind === "both" ? signed(x.quantity) : t[x.kind]}</td>
                    <td>{x.kind === "both" ? signed(x.price) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {r.rows.length > SHOWN && <p className={s.note}>{t.more(SHOWN, r.rows.length)}</p>}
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
