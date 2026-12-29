"use client";

import { useEffect, useState } from "react";
import s from "./calculator.module.scss";

const TEXT: Record<string, { copy: string; copied: string }> = {
  en: { copy: "Copy", copied: "Copied" },
  pl: { copy: "Kopiuj", copied: "Skopiowano" },
  ru: { copy: "Скопировать", copied: "Скопировано" },
};

/**
 * A calculator result that copies itself on click: visitors double-click the
 * figure to take it away (Clarity recordings, December 2026).
 */
export default function ResultValue({ value, lang }: { value: string; lang: string }) {
  const [copied, setCopied] = useState(false);
  const t = TEXT[lang] ?? TEXT.en;

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(id);
  }, [copied]);

  if (value === "—") return <strong>{value}</strong>;
  // Spaces, signs and the typographic minus go, so the figure pastes into Excel as a number.
  const copy = () => navigator.clipboard?.writeText(value.replace(/[\s%×]/g, "").replace("−", "-")).then(() => setCopied(true), () => {});
  return (
    <button type="button" className={s.copy} onClick={copy} title={t.copy} aria-label={`${value}, ${copied ? t.copied : t.copy}`}>
      <strong>{value}</strong>
      <span aria-hidden>{copied ? t.copied : t.copy}</span>
    </button>
  );
}
