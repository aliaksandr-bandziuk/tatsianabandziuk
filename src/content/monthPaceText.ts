/** Interface texts of the month forecast tool. Numbers arrive formatted. */
export type MonthPaceText = {
  data: string;
  format: string;
  plan: string;
  size: string;
  sizes: Record<"small" | "large", string>;
  /** Sold so far, forecast, needed per open day, simple forecast. */
  cards: [string, string, string, string];
  planned: (value: string, change: string) => string;
  range: (low: string, high: string) => string;
  left: (days: number) => string;
  simple: string;
  verdict: Record<"none" | "done" | "likely" | "unlikely" | "early", string>;
  subhead: string;
  /** Weekday, average sales, days left, target for each of them. */
  table: [string, string, string, string];
  days: string[];
  closed: string;
  short: string;
  skipped: (n: number) => string;
  empty: string;
};

export const MONTH_PACE_TEXT: Record<string, MonthPaceText> = {
  en: {
    data: "Sales by day: copy two columns in Excel and paste them here",
    format: "Columns: date and net sales. Paste the last 8 weeks, or at least 4. The last date is taken as today, so it has to be a finished day. Leave out the days when the store was closed.",
    plan: "Sales plan for this month",
    size: "Size of the store",
    sizes: { small: "about 100–300 items a month", large: "about 1,000 items a month or more" },
    cards: ["Sold this month", "Forecast for the month", "Needed per open day", "Simple forecast, for comparison"],
    planned: (v, c) => `plan by today ${v}, ${c}`,
    range: (a, b) => `usual range ${a} to ${b}`,
    left: (n) => `open days left: ${n}`,
    simple: "sold ÷ days passed × days in the month",
    verdict: {
      none: "Type a plan to compare the forecast with it.",
      done: "The plan is already met.",
      likely: "The plan is within reach: even the low end of the forecast is above it.",
      unlikely: "The plan is unlikely at the current pace: even the high end of the forecast is below it.",
      early: "Too early to tell: the plan is inside the usual range of the forecast.",
    },
    subhead: "Sales target for every remaining day",
    table: ["Weekday", "Average in 8 weeks", "Days left", "Target for each"],
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    closed: "closed",
    short: "Less than 4 weeks of sales: the weekday averages are not reliable yet.",
    skipped: (n) => `Rows left out: ${n}. The date or the amount cannot be read.`,
    empty: "Paste at least one day with sales.",
  },
  pl: {
    data: "Sprzedaż według dni: skopiuj dwie kolumny w Excelu i wklej tutaj",
    format: "Kolumny: data i sprzedaż netto. Wklej ostatnie 8 tygodni, a co najmniej 4. Ostatnia data to dzisiaj, więc ten dzień musi być zakończony. Dni, w których sklep był zamknięty, trzeba pominąć.",
    plan: "Plan sprzedaży na ten miesiąc",
    size: "Wielkość sklepu",
    sizes: { small: "około 100–300 sztuk miesięcznie", large: "około 1000 sztuk miesięcznie i więcej" },
    cards: ["Sprzedaż w tym miesiącu", "Prognoza na miesiąc", "Potrzeba na dzień otwarty", "Prosta prognoza, do porównania"],
    planned: (v, c) => `plan do dziś ${v}, ${c}`,
    range: (a, b) => `zwykły zakres od ${a} do ${b}`,
    left: (n) => `dni otwartych do końca: ${n}`,
    simple: "sprzedaż ÷ dni, które minęły × dni miesiąca",
    verdict: {
      none: "Wpisz plan, aby porównać z nim prognozę.",
      done: "Plan jest już wykonany.",
      likely: "Plan jest w zasięgu: nawet dolna granica prognozy jest powyżej planu.",
      unlikely: "Przy obecnym tempie plan jest mało prawdopodobny: nawet górna granica prognozy jest poniżej planu.",
      early: "Za wcześnie, by to ocenić: plan mieści się w zwykłym zakresie prognozy.",
    },
    subhead: "Cel sprzedaży na każdy pozostały dzień",
    table: ["Dzień tygodnia", "Średnia z 8 tygodni", "Ile dni zostało", "Cel na każdy z nich"],
    days: ["Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota", "Niedziela"],
    closed: "zamknięte",
    short: "Mniej niż 4 tygodnie sprzedaży: średnie dla dni tygodnia nie są jeszcze wiarygodne.",
    skipped: (n) => `Pominięte wiersze: ${n}. Nie da się odczytać daty albo kwoty.`,
    empty: "Wklej co najmniej jeden dzień ze sprzedażą.",
  },
  ru: {
    data: "Выручка по дням: скопируйте два столбца в Excel и вставьте сюда",
    format: "Столбцы: дата и выручка. Вставьте последние 8 недель, хотя бы 4. Последняя дата считается сегодняшней, поэтому этот день должен быть закончен. Дни, когда магазин был закрыт, не вставляйте.",
    plan: "План продаж на этот месяц",
    size: "Размер магазина",
    sizes: { small: "около 100–300 вещей в месяц", large: "около 1 000 вещей в месяц и больше" },
    cards: ["Продано в этом месяце", "Прогноз на месяц", "Нужно в рабочий день", "Простой прогноз, для сравнения"],
    planned: (v, c) => `план на сегодня ${v}, ${c}`,
    range: (a, b) => `обычный диапазон ${a} – ${b}`,
    left: (n) => `рабочих дней осталось: ${n}`,
    simple: "продано ÷ прошедшие дни × дни месяца",
    verdict: {
      none: "Впишите план, чтобы сравнить с ним прогноз.",
      done: "План уже выполнен.",
      likely: "План достижим: даже нижняя граница прогноза выше него.",
      unlikely: "При нынешнем темпе план маловероятен: даже верхняя граница прогноза ниже него.",
      early: "Судить рано: план попадает в обычный диапазон прогноза.",
    },
    subhead: "Цель по выручке на каждый оставшийся день",
    table: ["День недели", "Среднее за 8 недель", "Осталось дней", "Цель на каждый"],
    days: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"],
    closed: "закрыто",
    short: "Меньше 4 недель продаж: средние по дням недели пока ненадёжны.",
    skipped: (n) => `Пропущено строк: ${n}. Не удалось прочитать дату или сумму.`,
    empty: "Вставьте хотя бы один день с продажами.",
  },
};
