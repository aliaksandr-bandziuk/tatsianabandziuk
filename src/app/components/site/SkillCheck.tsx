"use client";

import { useId, useState } from "react";
import { SKILL_CHECK_TEXT } from "@/content/skillCheckText";
import s from "./calculator.module.scss";

type Props = { title: string; note?: string; lang: string };

/** Eight retail questions, two for each training session. The answer is explained at once; nothing is stored. */
export default function SkillCheck({ title, note, lang }: Props) {
  const t = SKILL_CHECK_TEXT[lang] ?? SKILL_CHECK_TEXT.en;
  const uid = useId();
  const [answers, setAnswers] = useState<(number | null)[]>(() => t.questions.map(() => null));
  const answered = answers.filter((a) => a !== null).length;
  const right = t.questions.filter((q, i) => answers[i] === q.right).length;
  const missed = [...new Set(t.questions.filter((q, i) => answers[i] !== q.right).map((q) => q.session))];
  const all = t.questions.length;

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <ol className={s.quiz}>
        {t.questions.map((q, i) => (
          <li key={q.question}>
            <fieldset>
              <legend>
                <small>{t.session(q.session, t.sessions[q.session - 1])}</small>
                {q.question}
              </legend>
              {q.options.map((o, k) => (
                <label key={o} data-state={answers[i] === null ? undefined : k === q.right ? "right" : k === answers[i] ? "wrong" : undefined}>
                  <input type="radio" name={`${uid}-${i}`} checked={answers[i] === k} disabled={answers[i] !== null && answers[i] !== k} onChange={() => setAnswers(answers.map((a, j) => (j === i ? k : a)))} />
                  <span>{o}</span>
                </label>
              ))}
              <p aria-live="polite">{answers[i] !== null && `${answers[i] === q.right ? t.right : t.wrong} ${q.why}`}</p>
            </fieldset>
          </li>
        ))}
      </ol>
      <p className={s.reading} role="status">
        <strong>{answered < all ? t.progress(answered, all) : t.result(right, all)}</strong>
        {answered === all && ` ${missed.length ? t.focus(missed.map((n) => t.session(n, t.sessions[n - 1])).join("; ")) : t.perfect}`}
      </p>
      {answered > 0 && (
        <button type="button" className={s.add} onClick={() => setAnswers(t.questions.map(() => null))}>
          {t.again}
        </button>
      )}
      {note && <p className={s.note}>{note}</p>}
    </figure>
  );
}
