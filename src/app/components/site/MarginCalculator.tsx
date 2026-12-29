"use client";

import { useId, useMemo, useState } from "react";
import { MARGIN_MODES, solveMargin, type MarginMode } from "@/content/calculators";
import { DEFAULT_VAT, MARGIN_CALCULATOR_TEXT } from "@/content/marginCalculatorText";
import { LOCALE, parse } from "./Calculator";
import ResultValue from "./ResultValue";
import s from "./calculator.module.scss";

type FieldId = "cost" | "price" | "targetMargin" | "markup" | "vat" | "discount";

/** Inputs of each mode; the VAT rate and the discount belong to all of them. */
const MODE_FIELDS: Record<MarginMode, FieldId[]> = {
  margin: ["cost", "price"],
  priceFromMargin: ["cost", "targetMargin"],
  priceFromMarkup: ["cost", "markup"],
  maxCost: ["price", "targetMargin"],
};

type Props = { title: string; note?: string; hint: string; lang: string };

export default function MarginCalculator({ title, note, hint, lang }: Props) {
  const t = MARGIN_CALCULATOR_TEXT[lang] ?? MARGIN_CALCULATOR_TEXT.en;
  const uid = useId();
  const nf = useMemo(() => new Intl.NumberFormat(LOCALE[lang] ?? "en-GB", { maximumFractionDigits: 2 }), [lang]);
  const [mode, setMode] = useState<MarginMode>("margin");
  const [inclVat, setInclVat] = useState(false);
  const [raw, setRaw] = useState<Record<FieldId, string>>(() => ({
    cost: "20",
    price: "50",
    targetMargin: "60",
    markup: "150",
    vat: String(DEFAULT_VAT[lang] ?? 20),
    discount: "20",
  }));

  const num = (id: FieldId) => parse(raw[id], lang);
  const input = {
    mode,
    cost: num("cost"),
    price: num("price"),
    priceInclVat: inclVat,
    targetMargin: num("targetMargin"),
    markup: num("markup"),
    vat: num("vat"),
    discount: num("discount"),
  };
  const r = solveMargin(input);

  const needsMargin = MODE_FIELDS[mode].includes("targetMargin");
  const bad = (id: FieldId) => {
    const n = input[id];
    return !(n >= 0) || (id === "targetMargin" && n >= 100) || (id === "discount" && n > 100);
  };
  const money = (n?: number) => (n === undefined ? "—" : nf.format(n));
  const pct = (n?: number | null) => (n === undefined || n === null ? "—" : `${nf.format(n * 100)}%`);

  let message = "";
  if (!r) message = needsMargin && input.targetMargin >= 100 ? t.marginTooHigh : t.invalid;
  else if (r.profit < 0) message = t.loss;
  else if (r.profit > 0 && r.discounted.extraUnits === null) message = t.noVolume;

  const price = [
    { id: "priceNet", label: t.priceNet, value: money(r?.priceNet) },
    { id: "priceGross", label: t.priceGross, value: money(r?.priceGross) },
  ];
  const ratios = [
    { id: "margin", label: t.margin, value: pct(r?.margin) },
    { id: "markup", label: t.markup, value: pct(r?.markup) },
    { id: "profit", label: t.profit, value: money(r?.profit) },
  ];
  // The answer to the chosen question comes first.
  const results =
    mode === "margin"
      ? [...ratios, ...price]
      : mode === "maxCost"
        ? [{ id: "maxCost", label: t.maxCost, value: money(r?.cost) }, ...ratios.slice(1), ...price]
        : [...price, ...ratios];
  const extra = r?.discounted.extraUnits;
  const discounted = [
    { id: "discountMargin", label: t.discountMargin, value: pct(r?.discounted.margin) },
    { id: "discountProfit", label: t.discountProfit, value: money(r?.discounted.profit) },
    { id: "discountPriceGross", label: t.discountPriceGross, value: money(r?.discounted.priceGross) },
    { id: "extraUnits", label: t.extraUnits, value: extra != null ? `+${pct(extra)}` : "—" },
  ];

  const label: Record<FieldId, string> = {
    cost: t.cost,
    price: t.price,
    targetMargin: t.targetMargin,
    markup: t.markupInput,
    vat: t.vat,
    discount: t.discount,
  };
  const fields: FieldId[] = [...MODE_FIELDS[mode], "vat"];

  const field = (id: FieldId, n: number) => (
    <label key={id} className={s.cell} htmlFor={`${uid}-${id}`}>
      <span className={s.addr}>A{n}</span>
      <span className={s.label}>{label[id]}</span>
      <input
        id={`${uid}-${id}`}
        inputMode="decimal"
        autoComplete="off"
        value={raw[id]}
        aria-invalid={bad(id)}
        onChange={(e) => setRaw((prev) => ({ ...prev, [id]: e.target.value }))}
      />
      {id !== "cost" && id !== "price" && <span className={s.suffix}>%</span>}
    </label>
  );
  const output = (rows: { id: string; label: string; value: string }[], from: number, ids: FieldId[]) => (
    <output className={s.results} htmlFor={ids.map((id) => `${uid}-${id}`).join(" ")} aria-live="polite">
      {rows.map((x, i) => (
        <span key={x.id} className={s.result}>
          <span className={s.addr}>B{from + i}</span>
          <span className={s.label}>{x.label}</span>
          <ResultValue value={x.value} lang={lang} />
        </span>
      ))}
    </output>
  );

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={s.tabs}>
        <legend className={s.srOnly}>{t.modes}</legend>
        {MARGIN_MODES.map((m) => (
          <label key={m} className={s.tab}>
            <input type="radio" name={`${uid}-mode`} value={m} checked={mode === m} onChange={() => setMode(m)} />
            <span>{t.mode[m]}</span>
          </label>
        ))}
      </fieldset>
      <div className={s.grid}>
        <div className={s.inputs}>
          {fields.map((id, i) => field(id, i + 1))}
          {fields.includes("price") && (
            <fieldset className={s.basis}>
              <legend className={s.srOnly}>{t.basis}</legend>
              <span className={s.label} aria-hidden="true">
                {t.basis}
              </span>
              {[false, true].map((v) => (
                <label key={String(v)}>
                  <input type="radio" name={`${uid}-basis`} checked={inclVat === v} onChange={() => setInclVat(v)} />
                  <span>{v ? t.inclVat : t.exclVat}</span>
                </label>
              ))}
            </fieldset>
          )}
        </div>
        {output(results, 1, fields)}
      </div>
      <p className={s.subhead}>{t.discountTitle}</p>
      <div className={s.grid}>
        <div className={s.inputs}>
          {field("discount", fields.length + 1)}
          {/* Rounded up: part of a unit cannot be sold. */}
          {extra != null && extra > 0 && <p className={s.example}>{t.unitsExample(nf.format(Math.ceil(100 * (1 + extra) - 1e-6)))}</p>}
        </div>
        {output(discounted, results.length + 1, [...fields, "discount"])}
      </div>
      <p className={s.message} role="status">
        {message}
      </p>
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
