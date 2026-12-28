/**
 * The NRF 4-5-4 retail calendar as arithmetic. A day is a number of days since
 * 1970-01-01, so time zones and daylight saving cannot move a date.
 *
 * The rule: a retail year ends on the Saturday closest to 31 January. The next
 * one therefore starts on the Sunday between 29 January and 4 February.
 */
export type CalendarPattern = "454" | "445" | "544";

const MS = 86_400_000;
/** Weeks in the first and in the first two months of a quarter. */
const SPLIT: Record<CalendarPattern, [number, number]> = { "454": [4, 9], "445": [4, 8], "544": [5, 9] };
export const RETAIL_MONTHS = ["February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December", "January"];

export const toDay = (year: number, month: number, day: number) => Date.UTC(year, month - 1, day) / MS;
/** 0 = Sunday. */
const weekday = (day: number) => (((day + 4) % 7) + 7) % 7;
export const dayToIso = (day: number) => new Date(day * MS).toISOString().slice(0, 10);

/** "2026-12-28" → day number, or null for anything that is not a real date. */
export const isoToDay = (iso: string): number | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const day = toDay(+m[1], +m[2], +m[3]);
  return dayToIso(day) === iso ? day : null;
};

/** Today's date where the code runs: the visitor's date in a browser. */
export const todayIso = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};

export const yearStart = (year: number) => {
  const latest = toDay(year, 2, 4);
  return latest - weekday(latest);
};
export const weeksInYear = (year: number) => (yearStart(year + 1) - yearStart(year)) / 7;

export type RetailWeek = {
  year: number;
  week: number;
  quarter: number;
  /** 1 = February, 12 = January. */
  month: number;
  weekOfMonth: number;
  /** Sunday and Saturday of the week. */
  start: number;
  end: number;
};

export const retailWeek = (year: number, week: number, pattern: CalendarPattern = "454"): RetailWeek => {
  // Week 53 stays in the fourth quarter and in January.
  const quarter = Math.min(4, Math.floor((week - 1) / 13) + 1);
  const inQuarter = week - (quarter - 1) * 13;
  const [first, second] = SPLIT[pattern];
  const position = inQuarter <= first ? 0 : inQuarter <= second ? 1 : 2;
  const start = yearStart(year) + (week - 1) * 7;
  return {
    year,
    week,
    quarter,
    month: (quarter - 1) * 3 + position + 1,
    weekOfMonth: inQuarter - [0, first, second][position],
    start,
    end: start + 6,
  };
};

export const locate = (day: number, pattern: CalendarPattern = "454"): RetailWeek => {
  const calendarYear = new Date(day * MS).getUTCFullYear();
  const year = day < yearStart(calendarYear) ? calendarYear - 1 : calendarYear;
  return retailWeek(year, Math.floor((day - yearStart(year)) / 7) + 1, pattern);
};

/**
 * The two ways to choose last year's week. `restated` is NRF's method: the week
 * 52 weeks earlier. `sameNumber` keeps the week number. They differ only in the
 * year after a 53-week year. Week 53 has no pair in either method.
 */
export const lastYear = (w: RetailWeek, pattern: CalendarPattern = "454") =>
  w.week > 52 ? null : { restated: locate(w.start - 364, pattern), sameNumber: retailWeek(w.year - 1, w.week, pattern) };

export const yearWeeks = (year: number, pattern: CalendarPattern = "454") =>
  Array.from({ length: weeksInYear(year) }, (_, i) => retailWeek(year, i + 1, pattern));

const nth = (year: number, month: number, day: number, n: number) => {
  const first = toDay(year, month, 1);
  return first + ((day - weekday(first) + 7) % 7) + (n - 1) * 7;
};
const easter = (year: number) => {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return toDay(year, Math.floor(n / 31), (n % 31) + 1);
};

/** US holidays and shopping days of one calendar year. */
export const holidays = (year: number): { name: string; day: number }[] => {
  const thanksgiving = nth(year, 11, 4, 4);
  return [
    { name: "New Year’s Day", day: toDay(year, 1, 1) },
    { name: "Martin Luther King Jr. Day", day: nth(year, 1, 1, 3) },
    { name: "Valentine’s Day", day: toDay(year, 2, 14) },
    { name: "Presidents’ Day", day: nth(year, 2, 1, 3) },
    { name: "Easter", day: easter(year) },
    { name: "Mother’s Day", day: nth(year, 5, 0, 2) },
    { name: "Memorial Day", day: nth(year, 6, 1, 1) - 7 },
    { name: "Juneteenth", day: toDay(year, 6, 19) },
    { name: "Father’s Day", day: nth(year, 6, 0, 3) },
    { name: "Independence Day", day: toDay(year, 7, 4) },
    { name: "Labor Day", day: nth(year, 9, 1, 1) },
    { name: "Columbus Day", day: nth(year, 10, 1, 2) },
    { name: "Halloween", day: toDay(year, 10, 31) },
    { name: "Veterans Day", day: toDay(year, 11, 11) },
    { name: "Thanksgiving", day: thanksgiving },
    { name: "Black Friday", day: thanksgiving + 1 },
    { name: "Cyber Monday", day: thanksgiving + 4 },
    { name: "Christmas", day: toDay(year, 12, 25) },
  ];
};

/** Holidays that fall in a week, in date order. */
export const weekHolidays = (w: RetailWeek) =>
  [w.year, w.year + 1].flatMap(holidays).filter((h) => h.day >= w.start && h.day <= w.end).sort((a, b) => a.day - b.day);
