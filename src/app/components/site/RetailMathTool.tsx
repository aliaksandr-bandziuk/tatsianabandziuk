"use client";

import { useId, useMemo, useState } from "react";
import { formatRetailMath, isRightAnswer, RETAIL_MATH_INPUTS, RETAIL_MATH_METRICS, retailMathQuestions, type RetailMathInput } from "@/content/retailMath";
import { parse } from "./Calculator";
import s from "./calculator.module.scss";

type Props = { title: string; note?: string; hint: string };
const GROUPS = [...new Set(RETAIL_MATH_INPUTS.map((i) => i.group))];
const plain = new Intl.NumberFormat("en-US");

export default function RetailMathTool({ title, note, hint }: Props) {
  const uid = useId();
  const [practice, setPractice] = useState(false);
  const [raw, setRaw] = useState<Record<string, string>>(() => Object.fromEntries(RETAIL_MATH_INPUTS.map((i) => [i.id, plain.format(i.initial)])));
  const [seed, setSeed] = useState(1);
  const [answers, setAnswers] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [copied, setCopied] = useState(false);

  const num = Object.fromEntries(RETAIL_MATH_INPUTS.map((i) => [i.id, parse(raw[i.id], "en")])) as RetailMathInput;
  const bad = (id: keyof RetailMathInput) => !(num[id] >= 0);
  const ok = RETAIL_MATH_INPUTS.every((i) => !bad(i.id));
  const results = RETAIL_MATH_METRICS.map((m) => (ok ? formatRetailMath(m.value(num), m.format) : "—"));

  const questions = useMemo(() => retailMathQuestions(seed), [seed]);
  const right = questions.map((q, i) => isRightAnswer(parse((answers[i] ?? "").replace("$", "").replace("−", "-"), "en"), q));
  const score = right.filter(Boolean).length;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText([["Metric", "Formula", "Result"], ...RETAIL_MATH_METRICS.map((m, i) => [m.name, m.formula, results[i]])].map((r) => r.join("\t")).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No access to the clipboard: the table can still be selected by hand.
    }
  };
  const restart = () => {
    setSeed(1 + Math.floor(Math.random() * 1e9));
    setAnswers([]);
    setChecked(false);
  };

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={s.tabs}>
        <legend className={s.srOnly}>Calculator or practice test</legend>
        {[false, true].map((p) => (
          <label key={String(p)} className={s.tab}>
            <input type="radio" name={`${uid}-tab`} checked={practice === p} onChange={() => setPractice(p)} />
            <span>{p ? "Practice test" : "Your store"}</span>
          </label>
        ))}
      </fieldset>

      {practice ? (
        <>
          <ol className={s.quiz}>
            {questions.map((q, i) => (
              <li key={`${seed}-${i}`}>
                <label htmlFor={`${uid}-q${i}`}>
                  {i + 1}. {q.text}
                </label>
                <span>
                  {q.format[0] === "$" && "$"}
                  <input
                    id={`${uid}-q${i}`}
                    inputMode="decimal"
                    autoComplete="off"
                    value={answers[i] ?? ""}
                    aria-invalid={checked && !right[i]}
                    onChange={(e) => setAnswers((all) => questions.map((_, j) => (j === i ? e.target.value : all[j] ?? "")))}
                  />
                  {q.format === "%" && "%"}
                </span>
                {checked && (
                  <p data-right={right[i]}>
                    {right[i] ? "Right." : "Not quite."} {q.how}
                  </p>
                )}
              </li>
            ))}
          </ol>
          <p className={s.reading} role="status">
            {checked ? `${score} of ${questions.length} right.` : "Round percentages to one decimal and other answers to two."}
          </p>
          <div className={s.actions}>
            <button type="button" className={s.add} onClick={() => setChecked(true)}>
              Check answers
            </button>
            <button type="button" className={s.add} onClick={restart}>
              New numbers
            </button>
          </div>
        </>
      ) : (
        <>
          {GROUPS.map((g) => (
            <div key={g}>
              <p className={s.subhead}>{g}</p>
              <div className={`${s.grid} ${s.limits}`}>
                {RETAIL_MATH_INPUTS.map((f, i) =>
                  f.group === g ? (
                    <label key={f.id} className={s.cell} htmlFor={`${uid}-${f.id}`}>
                      <span className={s.addr}>B{i + 1}</span>
                      <span className={s.label}>{f.label}</span>
                      <input
                        id={`${uid}-${f.id}`}
                        inputMode="decimal"
                        autoComplete="off"
                        value={raw[f.id]}
                        aria-invalid={bad(f.id)}
                        onChange={(e) => setRaw((all) => ({ ...all, [f.id]: e.target.value }))}
                      />
                    </label>
                  ) : null,
                )}
              </div>
            </div>
          ))}
          <p className={s.message} role="status">
            {ok ? "" : "Enter numbers of zero or more in every field."}
          </p>
          <div className={`${s.scroll} ${s.whole} ${s.formulas}`}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Metric</th>
                  <th scope="col">Formula</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {RETAIL_MATH_METRICS.map((m, i) => (
                  <tr key={m.name}>
                    <th scope="row">{m.name}</th>
                    <td>{m.formula}</td>
                    <td>
                      <strong>{results[i]}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={s.actions}>
            <button type="button" className={s.add} onClick={copy}>
              <span aria-live="polite">{copied ? "Copied" : "Copy the table for Excel"}</span>
            </button>
          </div>
        </>
      )}
      {note && <p className={s.note}>{note}</p>}
      <p className={s.hint}>{hint}</p>
    </figure>
  );
}
