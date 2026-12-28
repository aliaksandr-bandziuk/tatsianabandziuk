"use client";

import { useId, useState, useSyncExternalStore } from "react";
import {
  dayToIso,
  isoToDay,
  lastYear,
  locate,
  RETAIL_MONTHS,
  todayIso,
  weekHolidays,
  weeksInYear,
  yearStart,
  yearWeeks,
  type CalendarPattern,
  type RetailWeek,
} from "@/content/retailCalendar";
import s from "./calculator.module.scss";

const PATTERNS: [CalendarPattern, string][] = [
  ["454", "4-5-4 (NRF)"],
  ["445", "4-4-5"],
  ["544", "5-4-4"],
];
const YEARS = [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030];
const FILES = [
  { href: "/downloads/4-5-4-retail-calendar-2026-2028.xlsx", label: "Excel: calendars, weeks, days and formulas" },
  { href: "/downloads/4-5-4-retail-calendar-2026-2028.pdf", label: "PDF: three pages to print" },
  { href: "/downloads/4-5-4-retail-calendar-days.csv", label: "CSV: one row per day for Power BI" },
];

const FULL = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const SHORT = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const at = (f: Intl.DateTimeFormat, day: number) => f.format(day * 86_400_000);
/** The start carries its year only when the week crosses into the next one. */
const span = (w: RetailWeek, f = FULL) => {
  const crosses = f === FULL && dayToIso(w.start).slice(0, 4) !== dayToIso(w.end).slice(0, 4);
  return `${at(crosses ? FULL : SHORT, w.start)} – ${at(f, w.end)}`;
};
const never = () => () => {};

/** `today`: the server's date, replaced by the visitor's own date once the page is interactive. */
type Props = { title: string; note?: string; today: string };

export default function RetailCalendar({ title, note, today }: Props) {
  const uid = useId();
  const now = useSyncExternalStore(never, todayIso, () => today);
  const [picked, setPicked] = useState<string | null>(null);
  const [pickedYear, setPickedYear] = useState<number | null>(null);
  const [pattern, setPattern] = useState<CalendarPattern>("454");

  const date = picked ?? now;
  const day = isoToDay(date);
  const valid = day !== null && day >= yearStart(2000) && day < yearStart(2100);
  const week = valid ? locate(day, pattern) : null;
  const pair = week && lastYear(week, pattern);
  const moved = pair && pair.restated.week !== pair.sameNumber.week;

  const current = locate(isoToDay(now) ?? 0).year;
  const year = pickedYear ?? (YEARS.includes(current) ? current : 2026);
  const weeks = yearWeeks(year, pattern);

  const rows: [string, string, string?][] = week
    ? [
        ["Retail week", `Week ${week.week}, fiscal ${week.year}`, span(week)],
        ["Retail month", RETAIL_MONTHS[week.month - 1], `Week ${week.weekOfMonth} of the month, quarter ${week.quarter}`],
        pair
          ? ["Compare with", `Week ${pair.restated.week}, fiscal ${pair.restated.year}`, span(pair.restated)]
          : ["Compare with", "No matching week", "Week 53 exists only in this year"],
      ]
    : [];

  return (
    <figure className={s.calc} data-reveal>
      <figcaption className={s.head}>{title}</figcaption>
      <fieldset className={`${s.tabs} ${s.three}`}>
        <legend className={s.srOnly}>Weeks per month in a quarter</legend>
        {PATTERNS.map(([id, label]) => (
          <label key={id} className={s.tab}>
            <input type="radio" name={`${uid}-pattern`} value={id} checked={pattern === id} onChange={() => setPattern(id)} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>
      <div className={s.grid}>
        <div className={s.inputs}>
          <label className={s.cell} htmlFor={`${uid}-date`}>
            <span className={s.addr}>A1</span>
            <span className={s.label}>Date</span>
            <input
              id={`${uid}-date`}
              type="date"
              min="2000-01-30"
              max="2099-12-31"
              value={date}
              aria-invalid={!valid}
              onChange={(e) => setPicked(e.target.value)}
            />
          </label>
          <p className={s.example}>Today’s date is filled in. Choose any other date to see its retail week.</p>
        </div>
        <output className={s.results} aria-live="polite">
          {rows.map(([label, value, detail], i) => (
            <span key={label} className={s.result}>
              <span className={s.addr}>B{i + 1}</span>
              <span className={s.label}>{label}</span>
              <strong>{value}</strong>
              <span className={s.detail}>{detail}</span>
            </span>
          ))}
        </output>
      </div>
      {week && moved && (
        <p className={s.reading} role="status">
          Fiscal {week.year - 1} had 53 weeks, so NRF shifts the comparison by one week. The week with the same number last year is week{" "}
          {pair.sameNumber.week}, {span(pair.sameNumber)}.
        </p>
      )}
      <p className={s.message} role="status">
        {valid ? "" : "Enter a full date between 2000 and 2099."}
      </p>
      <p className={s.subhead}>All weeks of a fiscal year</p>
      <div className={s.years}>
        <label htmlFor={`${uid}-year`}>Fiscal year</label>
        <select id={`${uid}-year`} value={year} onChange={(e) => setPickedYear(Number(e.target.value))}>
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
              {weeksInYear(y) === 53 ? " (53 weeks)" : ""}
            </option>
          ))}
        </select>
      </div>
      <details className={s.weeks}>
        <summary>
          Show all {weeks.length} weeks of fiscal {year}
        </summary>
        <div className={s.weeksScroll} tabIndex={0} role="region" aria-label={`Weeks of fiscal ${year}`}>
          <table>
            <thead>
              <tr>
                <th scope="col">Week</th>
                <th scope="col">Dates</th>
                <th scope="col">Retail month</th>
                <th scope="col">US holidays</th>
                <th scope="col">Compare with</th>
              </tr>
            </thead>
            <tbody>
              {weeks.map((w) => {
                const before = lastYear(w, pattern);
                return (
                  <tr key={w.week} aria-current={week?.start === w.start ? "date" : undefined}>
                    <th scope="row">{w.week}</th>
                    <td>{span(w)}</td>
                    <td>{RETAIL_MONTHS[w.month - 1]}</td>
                    <td>{weekHolidays(w).map((h) => h.name).join(", ")}</td>
                    <td>{before ? `Week ${before.restated.week}, ${span(before.restated, SHORT)}` : "No pair"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </details>
      <p className={s.subhead}>Download the 4-5-4 calendar for fiscal 2026–2028</p>
      <ul className={s.files}>
        {FILES.map((f) => (
          <li key={f.href}>
            <a className="link" href={f.href} download>
              {f.label}
            </a>
          </li>
        ))}
      </ul>
      {note && <p className={`${s.note} ${s.last}`}>{note}</p>}
    </figure>
  );
}
