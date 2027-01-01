/** Questions of the team level check on the training page. `session` is 1–4, `right` is the index of the answer. */
export type SkillQuestion = { session: number; question: string; options: [string, string, string]; right: number; why: string };
export type SkillCheckText = {
  sessions: [string, string, string, string];
  session: (n: number, name: string) => string;
  right: string;
  wrong: string;
  progress: (answered: number, all: number) => string;
  result: (right: number, all: number) => string;
  focus: (sessions: string) => string;
  perfect: string;
  again: string;
  questions: SkillQuestion[];
};

export const SKILL_CHECK_TEXT: Record<string, SkillCheckText> = {
  en: {
    sessions: ["data and definitions", "Excel", "Power BI", "decisions"],
    session: (n, name) => `Session ${n}, ${name}`,
    right: "Correct.",
    wrong: "Not quite.",
    progress: (a, b) => `Answered: ${a} of ${b}`,
    result: (a, b) => `${a} of ${b} correct.`,
    focus: (x) => `Start with: ${x}.`,
    perfect: "All eight are right. The sessions can go faster through the basics and spend the time on your own report.",
    again: "Start again",
    questions: [
      {
        session: 1,
        question: "An item sells for 52 and costs 22, both without VAT. After a 10% discount, how many more units have to be sold to keep the same gross profit?",
        options: ["10% more", "14% more", "21% more"],
        right: 2,
        why: "Gross profit per unit falls from 30 to 24.80, and 30 ÷ 24.80 = 1.21.",
      },
      {
        session: 1,
        question: "Two styles: 900 of 1,000 units sold, and 10 of 100. What is the sell-through of both together?",
        options: ["50%", "83%", "91%"],
        right: 1,
        why: "910 ÷ 1,100 = 83%. The average of 90% and 10% treats a small order like a large one.",
      },
      {
        session: 2,
        question: "A sales table is filtered with a slicer. What happens to a SUMIFS total on another sheet?",
        options: ["It does not change", "It shows only the filtered rows", "It returns an error"],
        right: 0,
        why: "SUMIFS counts hidden rows too. SUBTOTAL ignores rows hidden by a filter.",
      },
      {
        session: 2,
        question: "SUMIFS looks for product code 00123. The same column also has code 123, both stored as text. What is added up?",
        options: ["Only 00123", "Nothing", "Both codes"],
        right: 2,
        why: "SUMIFS reads both as the number 123. Codes with zeros at the front need a letter or another way to match.",
      },
      {
        session: 3,
        question: "The report is for Saturday, 10 October 2026. Which day of last year should daily sales be compared with?",
        options: ["9 October 2025", "10 October 2025", "11 October 2025"],
        right: 2,
        why: "11 October 2025 was a Saturday, 364 days earlier. The same date was a Friday.",
      },
      {
        session: 3,
        question: "A Power BI table shows the average price by product as sales ÷ units. What is in the total row?",
        options: ["All sales ÷ all units", "The average of the rows", "The sum of the rows"],
        right: 0,
        why: "A measure is calculated again for the total, so the total does not have to match the average of the rows.",
      },
      {
        session: 4,
        question: "Conversion rose in every store. Can it fall for the whole chain?",
        options: ["Yes, if more visitors came to stores with low conversion", "No, that is a mistake in the report", "Only if the door counters are broken"],
        right: 0,
        why: "The total depends on where the visitors go. That is why stores are compared one by one.",
      },
      {
        session: 4,
        question: "It is the 10th of the month. The simple forecast of a small store gives 101% of the plan. What do you say at the meeting?",
        options: ["The plan will be met", "It is too early to tell", "The plan has to be raised"],
        right: 1,
        why: "In a test on real store data, half of the forecasts for a single store made after ten days missed by more than 13%. The test is described in the article about the Excel store dashboard.",
      },
    ],
  },
  pl: {
    sessions: ["dane i definicje", "Excel", "Power BI", "decyzje"],
    session: (n, name) => `Spotkanie ${n}, ${name}`,
    right: "Dobrze.",
    wrong: "Nie do końca.",
    progress: (a, b) => `Odpowiedzi: ${a} z ${b}`,
    result: (a, b) => `Poprawnie: ${a} z ${b}.`,
    focus: (x) => `Od czego zacząć: ${x}.`,
    perfect: "Wszystkie odpowiedzi są poprawne. Podstawy można przejść szybciej, a czas przeznaczyć na własny raport.",
    again: "Zacznij od nowa",
    questions: [
      {
        session: 1,
        question: "Produkt kosztuje w sklepie 52 zł, a w zakupie 22 zł, obie kwoty bez VAT. O ile więcej sztuk trzeba sprzedać po rabacie 10%, żeby zysk brutto się nie zmienił?",
        options: ["O 10%", "O 14%", "O 21%"],
        right: 2,
        why: "Zysk brutto na sztuce spada z 30 do 24,80 zł, a 30 ÷ 24,80 = 1,21.",
      },
      {
        session: 1,
        question: "Dwa modele: sprzedano 900 z 1000 sztuk oraz 10 ze 100. Jaki jest sell-through obu razem?",
        options: ["50%", "83%", "91%"],
        right: 1,
        why: "910 ÷ 1100 = 83%. Średnia z 90% i 10% traktuje małe zamówienie tak samo jak duże.",
      },
      {
        session: 2,
        question: "Tabela sprzedaży jest filtrowana fragmentatorem. Co stanie się z sumą SUMA.WARUNKÓW w innym arkuszu?",
        options: ["Nie zmieni się", "Pokaże tylko wiersze po filtrze", "Zwróci błąd"],
        right: 0,
        why: "SUMA.WARUNKÓW liczy też wiersze ukryte. Wiersze ukryte przez filtr pomija SUMY.CZĘŚCIOWE.",
      },
      {
        session: 2,
        question: "SUMA.WARUNKÓW szuka kodu produktu 00123. W tej samej kolumnie jest też kod 123, oba zapisane jako tekst. Co zostanie zsumowane?",
        options: ["Tylko 00123", "Nic", "Oba kody"],
        right: 2,
        why: "SUMA.WARUNKÓW czyta oba jako liczbę 123. Kody z zerami na początku potrzebują litery albo innego sposobu dopasowania.",
      },
      {
        session: 3,
        question: "Raport dotyczy soboty 10 października 2026. Z którym dniem zeszłego roku porównać sprzedaż dzienną?",
        options: ["9 października 2025", "10 października 2025", "11 października 2025"],
        right: 2,
        why: "11 października 2025 to sobota, 364 dni wcześniej. Ta sama data wypadła w piątek.",
      },
      {
        session: 3,
        question: "Tabela w Power BI pokazuje średnią cenę produktu jako sprzedaż ÷ sztuki. Co jest w wierszu sumy?",
        options: ["Cała sprzedaż ÷ wszystkie sztuki", "Średnia z wierszy", "Suma wierszy"],
        right: 0,
        why: "Miara jest liczona dla sumy od nowa, więc wynik nie musi się równać średniej z wierszy.",
      },
      {
        session: 4,
        question: "Konwersja wzrosła w każdym sklepie. Czy dla całej sieci może spaść?",
        options: ["Tak, jeśli więcej osób przyszło do sklepów z niską konwersją", "Nie, to błąd w raporcie", "Tylko gdy liczniki wejść są zepsute"],
        right: 0,
        why: "Wynik łączny zależy od tego, dokąd idą klienci. Dlatego sklepy porównuje się pojedynczo.",
      },
      {
        session: 4,
        question: "Jest dziesiąty dzień miesiąca. Prosta prognoza małego sklepu daje 101% planu. Co powiedzieć na spotkaniu?",
        options: ["Plan zostanie wykonany", "Za wcześnie, by to ocenić", "Plan trzeba podnieść"],
        right: 1,
        why: "W teście na danych prawdziwych sklepów połowa prognoz dla jednego sklepu po dziesięciu dniach myliła się o ponad 13%. Test opisuje artykuł o dashboardzie sklepu w Excelu.",
      },
    ],
  },
  ru: {
    sessions: ["данные и определения", "Excel", "Power BI", "решения"],
    session: (n, name) => `Занятие ${n}, ${name}`,
    right: "Верно.",
    wrong: "Не совсем.",
    progress: (a, b) => `Отвечено: ${a} из ${b}`,
    result: (a, b) => `Верно: ${a} из ${b}.`,
    focus: (x) => `С чего начать: ${x}.`,
    perfect: "Все ответы верны. Основы можно пройти быстрее, а время отдать своему отчёту.",
    again: "Начать заново",
    questions: [
      {
        session: 1,
        question: "Вещь продаётся за 52, а в закупке стоит 22, обе цены без НДС. На сколько больше штук нужно продать после скидки 10%, чтобы валовая прибыль не изменилась?",
        options: ["На 10%", "На 14%", "На 21%"],
        right: 2,
        why: "Валовая прибыль с одной вещи падает с 30 до 24,80, а 30 ÷ 24,80 = 1,21.",
      },
      {
        session: 1,
        question: "Две модели: продано 900 из 1000 штук и 10 из 100. Какой sell-through у обеих вместе?",
        options: ["50%", "83%", "91%"],
        right: 1,
        why: "910 ÷ 1100 = 83%. Среднее из 90% и 10% приравнивает маленький заказ к большому.",
      },
      {
        session: 2,
        question: "Таблица продаж отфильтрована срезом. Что станет с суммой СУММЕСЛИМН на другом листе?",
        options: ["Не изменится", "Покажет только отфильтрованные строки", "Вернёт ошибку"],
        right: 0,
        why: "СУММЕСЛИМН считает и скрытые строки. Строки, скрытые фильтром, пропускает функция ПРОМЕЖУТОЧНЫЕ.ИТОГИ.",
      },
      {
        session: 2,
        question: "СУММЕСЛИМН ищет код товара 00123. В том же столбце есть и код 123, оба записаны как текст. Что сложится?",
        options: ["Только 00123", "Ничего", "Оба кода"],
        right: 2,
        why: "СУММЕСЛИМН читает оба как число 123. Кодам с нулями в начале нужна буква или другой способ сопоставления.",
      },
      {
        session: 3,
        question: "Отчёт за субботу, 10 октября 2026. С каким днём прошлого года сравнивать дневную выручку?",
        options: ["9 октября 2025", "10 октября 2025", "11 октября 2025"],
        right: 2,
        why: "11 октября 2025 — суббота, 364 дня назад. Та же дата была пятницей.",
      },
      {
        session: 3,
        question: "Таблица в Power BI показывает среднюю цену товара как выручка ÷ штуки. Что стоит в строке итога?",
        options: ["Вся выручка ÷ все штуки", "Среднее по строкам", "Сумма строк"],
        right: 0,
        why: "Мера считается для итога заново, поэтому он не обязан совпадать со средним по строкам.",
      },
      {
        session: 4,
        question: "Конверсия выросла в каждом магазине. Может ли она упасть по всей сети?",
        options: ["Да, если больше людей пришло в магазины с низкой конверсией", "Нет, это ошибка в отчёте", "Только если сломаны счётчики посетителей"],
        right: 0,
        why: "Общий показатель зависит от того, куда идут посетители. Поэтому магазины сравнивают по одному.",
      },
      {
        session: 4,
        question: "Десятое число. Простой прогноз небольшого магазина даёт 101% плана. Что сказать на совещании?",
        options: ["План будет выполнен", "Судить рано", "План нужно поднять"],
        right: 1,
        why: "В проверке на данных настоящих магазинов половина прогнозов для одного магазина после десяти дней ошибалась больше чем на 13%. Проверка описана в статье о дашборде магазина в Excel.",
      },
    ],
  },
};
