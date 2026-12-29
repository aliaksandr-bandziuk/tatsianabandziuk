/** Interface texts of the WSSI planner. Numbers arrive formatted. */
export type WssiText = {
  fields: Record<"opening" | "trend" | "target" | "after" | "first", string>;
  /** Week, planned sales, on order, forecast, closing stock, cover, change to intake. */
  cols: [string, string, string, string, string, string, string];
  salesCell: (week: number) => string;
  intakeCell: (week: number) => string;
  out: (week: number) => string;
  lasts: string;
  low: (week: number) => string;
  covered: string;
  /** `buy` or `cut` is empty when there is nothing to do on that side. */
  change: (buy: string, cut: string) => string;
  none: string;
  excess: (n: string) => string;
  error: (maxCover: number) => string;
  noSales: string;
  add: string;
  remove: string;
  copy: string;
  copied: string;
  template: string;
  file: string;
};

export const WSSI_TEXT: Record<string, WssiText> = {
  en: {
    fields: {
      opening: "Opening stock",
      trend: "Sales against plan, %",
      target: "Target cover, weeks",
      after: "Weekly sales after the last week",
      first: "First week you can still change",
    },
    cols: ["Week", "Planned sales", "On order", "Forecast", "Closing stock", "Cover", "Change to intake"],
    salesCell: (w) => `Week ${w}, planned sales`,
    intakeCell: (w) => `Week ${w}, intake on order`,
    out: (w) => `With the current orders stock runs out in week ${w}.`,
    lasts: "With the current orders stock lasts to the end of the plan.",
    low: (w) => `Cover first drops below target in week ${w}.`,
    covered: "Cover stays on target or above it.",
    change: (buy, cut) => `To get back to target: ${[buy && `order ${buy} more`, cut && `cancel or delay ${cut}`].filter(Boolean).join(" and ")}.`,
    none: "No change to intake is needed.",
    excess: (n) => `The plan still ends ${n} above target: that stock has to be sold, not cancelled.`,
    error: (max) => `Enter numbers of zero or more. Target cover goes up to ${max} weeks, and the first week you can change is a whole number from 1.`,
    noSales: "no sales",
    add: "Add a week",
    remove: "Remove the last week",
    copy: "Copy the table for Excel",
    copied: "Copied",
    template: "Download the Excel template",
    file: "wssi-template.xlsx",
  },
  pl: {
    fields: {
      opening: "Zapas początkowy",
      trend: "Sprzedaż względem planu, %",
      target: "Docelowe pokrycie, tygodnie",
      after: "Sprzedaż tygodniowa po końcu planu",
      first: "Pierwszy tydzień, który można zmienić",
    },
    cols: ["Tydzień", "Plan sprzedaży", "Zamówione dostawy", "Prognoza", "Zapas końcowy", "Pokrycie", "Zmiana dostaw"],
    salesCell: (w) => `Tydzień ${w}, plan sprzedaży`,
    intakeCell: (w) => `Tydzień ${w}, zamówione dostawy`,
    out: (w) => `Przy obecnych zamówieniach towaru zabraknie w tygodniu ${w}.`,
    lasts: "Przy obecnych zamówieniach towaru wystarczy do końca planu.",
    low: (w) => `Pokrycie po raz pierwszy spada poniżej celu w tygodniu ${w}.`,
    covered: "Pokrycie nie spada poniżej celu.",
    change: (buy, cut) => `Aby wrócić do celu, trzeba ${[buy && `domówić ${buy}`, cut && `anulować lub przesunąć ${cut}`].filter(Boolean).join(" oraz ")}.`,
    none: "Dostaw nie trzeba zmieniać.",
    excess: (n) => `Na koniec planu zostaje ${n} ponad cel. Ten towar trzeba sprzedać, samo anulowanie zamówień nie wystarczy.`,
    error: (max) => `Wpisz liczby od zera wzwyż. Docelowe pokrycie może wynosić do ${max} tygodni, a pierwszy tydzień do zmiany to liczba całkowita od 1.`,
    noSales: "brak sprzedaży",
    add: "Dodaj tydzień",
    remove: "Usuń ostatni tydzień",
    copy: "Skopiuj tabelę do Excela",
    copied: "Skopiowano",
    template: "Pobierz szablon Excel",
    file: "szablon-plan-sprzedazy-zapasow-dostaw.xlsx",
  },
  ru: {
    fields: {
      opening: "Остаток на начало",
      trend: "Продажи к плану, %",
      target: "Целевое покрытие, недель",
      after: "Продажи в неделю после конца плана",
      first: "Первая неделя, которую можно изменить",
    },
    cols: ["Неделя", "План продаж", "Заказано", "Прогноз", "Остаток на конец", "Покрытие", "Изменить поставку"],
    salesCell: (w) => `Неделя ${w}, план продаж`,
    intakeCell: (w) => `Неделя ${w}, заказанные поставки`,
    out: (w) => `При текущих заказах товар закончится на неделе ${w}.`,
    lasts: "При текущих заказах товара хватит до конца плана.",
    low: (w) => `Покрытие впервые опускается ниже цели на неделе ${w}.`,
    covered: "Покрытие не опускается ниже цели.",
    change: (buy, cut) => `Чтобы вернуться к цели, нужно ${[buy && `дозаказать ${buy}`, cut && `отменить или перенести ${cut}`].filter(Boolean).join(" и ")}.`,
    none: "Менять поставки не нужно.",
    excess: (n) => `К концу плана остаётся ${n} сверх цели. Этот товар придётся распродать, одной отмены заказов не хватит.`,
    error: (max) => `Введите числа от нуля. Целевое покрытие — до ${max} недель, первая неделя для изменений — целое число от 1.`,
    noSales: "нет продаж",
    add: "Добавить неделю",
    remove: "Убрать последнюю неделю",
    copy: "Скопировать таблицу для Excel",
    copied: "Скопировано",
    template: "Скачать шаблон Excel",
    file: "shablon-plan-zakupok-po-nedelyam.xlsx",
  },
};
