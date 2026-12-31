"use client";

import { useId, useMemo, useState } from "react";
import { AGE_LIMITS, AGE_SAMPLE, AGE_SAMPLE_DATE, AGE_SAMPLE_PAST, inventoryAge, readDays, type AgeReceipt, type AgeStock } from "@/content/calculators";
import { INVENTORY_AGE_TEXT, type InventoryAgeText } from "@/content/inventoryAgeText";
import { LOCALE, parse } from "./Calculator";
import s from "./calculator.module.scss";

const SHOWN = 50;
type Props = { title: string; note?: string; hint: string; lang: string };

/** A cell may carry a currency sign: "1 234,50 zł". Letters alone are not a number. */
const cell = (raw: string, lang: string) => parse(raw.replace(/[^\d.,\-−\s]/g, "").replace("−", "-"), lang);
const split = (text: string) => text.split(/\r?\n/).filter((l) => l.trim()).map((l) => l.split(l.includes("\t") ? "\t" : ";").map((c) => c.trim()));
const isHeader = (raw = "") => /\p{L}{2}/u.test(raw) && !/\d/.test(raw);

function readStock(text: string, lang: string) {
  const lines = split(text);
  const width = Math.max(0, ...lines.map((l) => l.length));
  // Four columns: a second column with words is the season, otherwise the season is missing.
  const from = width >= 5 || (width === 4 && Number.isNaN(cell(lines[lines.length - 1][1] ?? "", lang))) ? 2 : 1;
  const rows: AgeStock[] = [];
  let skipped = 0;
  lines.forEach((l, i) => {
    if (i === 0 && isHeader(l[from])) return;
    const [units, cost] = [cell(l[from] ?? "", lang), cell(l[from + 1] ?? "", lang)];
    const recent = width > from + 2 ? (l[from + 2] ? cell(l[from + 2], lang) : 0) : undefined;
    if (!l[0] || [units, cost, recent ?? 0].some(Number.isNaN)) return void skipped++;
    rows.push({ name: l[0], group: from === 2 ? l[1] || "—" : "", units, cost, recent });
  });
  return { rows, skipped };
}

function readReceipts(text: string, lang: string) {
  const lines = split(text);
  const days = readDays(lines.map((l) => l[1] ?? ""));
  const rows: AgeReceipt[] = [];
  let skipped = 0;
  lines.forEach((l, i) => {
    if (i === 0 && isHeader(l[1])) return;
    const units = cell(l[2] ?? "", lang);
    if (!l[0] || Number.isNaN(units) || Number.isNaN(days[i])) return void skipped++;
    rows.push({ name: l[0], day: days[i], units });
  });
  return { rows, skipped };
}

const sampleDate = (iso: string, lang: string) => (lang === "en" ? iso : iso.split("-").reverse().join("."));
const sampleStock = (t: InventoryAgeText) => AGE_SAMPLE.map((r, i) => [t.names[i], r.season ?? t.allYear, r.units, r.cost, r.recent].join("\t")).join("\n");
const sampleReceipts = (t: InventoryAgeText, lang: string) => AGE_SAMPLE.flatMap((r, i) => r.receipts.map(([day, units]) => [t.names[i], sampleDate(day, lang), units].join("\t"))).join("\n");

export default function InventoryAgeTool({ title, note, hint, lang }: Props) {
  const t = INVENTORY_AGE_TEXT[lang] ?? INVENTORY_AGE_TEXT.en;
  const uid = useId();
  const [stockText, setStockText] = useState(() => sampleStock(t));
  const [receiptText, setReceiptText] = useState(() => sampleReceipts(t, lang));
  const [date, setDate] = useState(AGE_SAMPLE_DATE);
  const [raw, setRaw] = useState(AGE_LIMITS.map(String));
  const [past, setPast] = useState(AGE_SAMPLE_PAST);
  const [copied, setCopied] = useState(false);

  const stock = useMemo(() => readStock(stockText, lang), [stockText, lang]);
  const receipts = useMemo(() => readReceipts(receiptText, lang), [receiptText, lang]);
  const limits = raw.map((v) => parse(v, lang));
  const valid = limits.map((n, i) => n > (i ? limits[i - 1] : 0));
  const [a, b, c] = valid.every(Boolean) ? limits : AGE_LIMITS;
  const asOf = readDays([date])[0];
  const r = useMemo(() => (Number.isNaN(asOf) ? null : inventoryAge(stock.rows, receipts.rows, asOf, [a, b, c], past)), [stock, receipts, asOf, a, b, c, past]);
  const seasons = [...new Set(stock.rows.map((x) => x.group).filter(Boolean))];
  const messages = useMemo(() => {
    const names = new Set(stock.rows.filter((x) => x.units > 0).map((x) => x.name));
    const skipped = stock.skipped + receipts.skipped;
    const unmatched = receipts.rows.filter((x) => !names.has(x.name)).length;
    const later = receipts.rows.filter((x) => names.has(x.name) && x.day > asOf).length;
    return [skipped && t.skipped(skipped), unmatched && t.unmatched(unmatched), later && t.later(later)].filter(Boolean) as string[];
  }, [stock, receipts, asOf, t]);

  const locale = LOCALE[lang] ?? "en-GB";
  const [whole, one] = useMemo(() => [0, 1].map((d) => new Intl.NumberFormat(locale, { minimumFractionDigits: d, maximumFractionDigits: d })), [locale]);
  const day = useMemo(() => new Intl.DateTimeFormat(locale, { day: "2-digit", month: lang === "en" ? "short" : "2-digit", year: "numeric", timeZone: "UTC" }), [locale, lang]);
  const money = (n: number) => whole.format(n);
  const share = (n: number) => `${one.format(r && r.value ? (n / r.value) * 100 : 0)}%`;
  const receipt = (age: number | null) => (age === null ? "—" : day.format((asOf - age) * 864e5));
  const cover = (n: number | null) => (n === null || n === Infinity ? "—" : one.format(n));
  const meaning = (x: { group: string; signal: keyof typeof t.signals }) =>
    past.includes(x.group) ? [t.pastMark, x.signal === "fresh" ? "" : t.signals[x.signal]].filter(Boolean).join(", ") : t.signals[x.signal];
  const bandNames = [t.band("0", `${a}`), t.band(`${a + 1}`, `${b}`), t.band(`${b + 1}`, `${c}`), t.over(`${c}`)];
  const columns = t.table(`${b}`);

  const copy = async () => {
    if (!r) return;
    const plain = new Intl.NumberFormat(locale, { useGrouping: false, maximumFractionDigits: 2 });
    const lines = [
      [columns[0], t.season, columns[1], ...bandNames, t.unknown, ...columns.slice(3)],
      ...r.rows.map((x) => [x.name, x.group, ...[x.value, ...x.bands, x.unknown].map((n) => plain.format(n)), x.age === null ? "" : plain.format(x.age), receipt(x.lastAge), cover(x.cover), meaning(x)]),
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
      {[
        { label: t.stock, format: t.stockFormat, value: stockText, set: setStockText },
        { label: t.receipts, format: t.receiptsFormat, value: receiptText, set: setReceiptText },
      ].map((x) => (
        <div key={x.label}>
          <label className={s.paste}>
            <span>{x.label}</span>
            <textarea rows={6} style={{ tabSize: 19 }} wrap="off" spellCheck={false} autoComplete="off" value={x.value} onChange={(e) => x.set(e.target.value)} />
          </label>
          <p className={s.pasteHint}>{x.format}</p>
        </div>
      ))}
      <div className={`${s.grid} ${s.limits}`}>
        <label className={s.cell} htmlFor={`${uid}-date`}>
          <span className={s.addr}>A1</span>
          <span className={s.label}>{t.date}</span>
          <input id={`${uid}-date`} type="date" value={date} aria-invalid={Number.isNaN(asOf)} onChange={(e) => setDate(e.target.value)} />
        </label>
        {raw.map((v, i) => (
          <label key={i} className={s.cell} htmlFor={`${uid}-${i}`}>
            <span className={s.addr}>A{i + 2}</span>
            <span className={s.label}>{t.limit(i + 1)}</span>
            <input id={`${uid}-${i}`} inputMode="numeric" autoComplete="off" value={v} aria-invalid={!valid[i]} onChange={(e) => setRaw(raw.map((old, k) => (k === i ? e.target.value : old)))} />
          </label>
        ))}
      </div>
      {seasons.length > 1 && (
        <fieldset className={s.basis} style={{ paddingLeft: 20 }}>
          <legend className={s.srOnly}>{t.past}</legend>
          <span aria-hidden style={{ flexBasis: "100%", fontSize: 13 }}>
            {t.past}
          </span>
          {seasons.map((name) => (
            <label key={name}>
              <input type="checkbox" checked={past.includes(name)} onChange={(e) => setPast(e.target.checked ? [...past, name] : past.filter((x) => x !== name))} />
              {name}
            </label>
          ))}
        </fieldset>
      )}
      {(!r || messages.length > 0) && (
        <p className={s.message} role="status">
          {[...messages, r ? "" : t.empty].join(" ")}
        </p>
      )}
      {r && (
        <>
          <dl className={`${s.cards} ${s.four}`}>
            {[
              [t.cards.value, money(r.value), t.cards.products(money(r.rows.length))],
              [t.cards.older(`${b}`), share(r.old), t.cards.ofStock(money(r.old))],
              [t.cards.problem, share(r.problem), t.cards.ofStock(money(r.problem))],
              [t.cards.age, r.age === null ? "—" : t.cards.days(money(r.age)), t.cards.fifo],
            ].map(([label, value, small]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <strong>{value}</strong>
                  <small>{small}</small>
                </dd>
              </div>
            ))}
          </dl>
          <p className={s.subhead}>{t.bySeason}</p>
          <div className={`${s.scroll} ${s.compact}`}>
            <table>
              <thead>
                <tr>
                  {[t.season, ...bandNames, ...(r.unknown > 0 ? [t.unknown] : []), t.total].map((x) => (
                    <th key={x} scope="col">
                      {x}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...(r.groups.length > 1 ? r.groups : []), { ...r, name: t.total }].map((g) => (
                  <tr key={g.name}>
                    <th scope="row">{g.name}</th>
                    {[...g.bands, ...(r.unknown > 0 ? [g.unknown] : [])].map((n, i) => (
                      <td key={i}>{n ? money(n) : "—"}</td>
                    ))}
                    <td>
                      <strong>{money(g.value)}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.subhead}>{t.byMethod(`${b}`)}</p>
          <div className={`${s.scroll} ${s.whole} ${s.compact} ${s.bridge}`}>
            <table>
              <thead>
                <tr>
                  {t.methods.cols.map((x) => (
                    <th key={x} scope="col">
                      {x}
                    </th>
                  ))}
                  <th aria-hidden />
                </tr>
              </thead>
              <tbody>
                {(
                  [
                    [t.methods.last, r.byLast, "#b9c4bd"],
                    [t.methods.fifo, r.old, undefined],
                    [t.methods.first, r.byFirst, "#b9c4bd"],
                  ] as const
                ).map(([name, amount, background]) => (
                  <tr key={name} data-total={!background || undefined}>
                    <th scope="row">{name}</th>
                    <td>{money(amount)}</td>
                    <td>{share(amount)}</td>
                    <td aria-hidden>
                      <span>
                        <i style={{ background, left: 0, width: `max(2px, ${r.value ? (amount / r.value) * 100 : 0}%)` }} />
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={s.subhead}>{t.byProduct}</p>
          <div className={`${s.scroll} ${s.compact} ${r.rows.length > 10 ? "" : s.whole}`}>
            <table>
              <thead>
                <tr>
                  {columns.slice(0, -1).map((x) => (
                    <th key={x} scope="col" style={{ whiteSpace: "normal" }}>
                      {x}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {r.rows.slice(0, SHOWN).map((x) => (
                  <tr key={x.name}>
                    <th scope="row">
                      {x.name}
                      <small>{meaning(x)}</small>
                    </th>
                    <td>{money(x.value)}</td>
                    <td>{x.old ? money(x.old) : "—"}</td>
                    <td>{x.age === null ? "—" : money(x.age)}</td>
                    <td>{receipt(x.lastAge)}</td>
                    <td>{cover(x.cover)}</td>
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
