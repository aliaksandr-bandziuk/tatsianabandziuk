"""Builds the store dashboard workbooks (EN, PL, RU) in public/downloads.

    python3 scripts/templates/build_store_dashboard.py
    soffice --headless --convert-to xlsx --outdir <dir> public/downloads/<file>.xlsx

openpyxl writes formulas without results, and Excel shows them empty in Protected View, so the published files are
these ones opened and saved once more. LibreOffice also turns "leave gaps" into "show zero" in the line chart, which
would draw the days that have not come yet as zeros, so the last step puts it back:

    python3 scripts/templates/build_store_dashboard.py --finish <dir>

The invented store is generated here with a fixed seed; the daily totals are
printed for MONTH_PACE_SAMPLE in calculators.ts, so the calculator and the workbook show the same figures.

MISS is the usual error of a month forecast, measured on 29 real stores (Zenodo 19784493, CC BY 4.0): how far four
forecasts out of five were from the result at most. See the article for the method.
"""
import json
import random
import sys
import zipfile
from datetime import date, timedelta

from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.chart.series import SeriesLabel
from openpyxl.chart.shapes import GraphicalProperties
from openpyxl.chart.text import RichText
from openpyxl.drawing.line import LineProperties
from openpyxl.drawing.text import CharacterProperties, Paragraph, ParagraphProperties
from openpyxl.formatting.rule import ColorScaleRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as L
from openpyxl.worksheet.datavalidation import DataValidation

GREEN, MUTED, RED = "0F5C4A", "5B645E", "B3261E"
HEAD, INPUT, CARD = (PatternFill("solid", fgColor=c) for c in (GREEN, "FFF9E5", "F3F1EA"))
LINE = Side(style="thin", color="DCDAD3")
BOX = Border(left=LINE, right=LINE, top=LINE, bottom=LINE)
ROWS, ITEMS, MONTHS, CLOSED = 10000, 500, 24, 40
AS_OF, START, PLAN = date(2026, 10, 10), date(2026, 8, 3), 45000
MISS = [(1, .60, .40), (3, .52, .33), (5, .44, .26), (7, .34, .19), (10, .26, .13), (15, .23, .12), (20, .13, .09), (25, .09, .04), (28, .06, .03)]
NUM, ONE, MONEY, PCT = "#,##0", "0.0", "#,##0.00", "0%"

HOLIDAY = date(2026, 8, 15)

# product, category (index), price, unit cost, units in stock, popularity
PRODUCTS = [(0, 0, 25, 8, 140, 10), (1, 0, 35, 12, 90, 7), (2, 0, 45, 16, 60, 4), (3, 1, 59, 22, 75, 7), (4, 1, 69, 26, 48, 5), (5, 1, 79, 30, 66, 2),
            (6, 2, 89, 36, 34, 4), (7, 2, 99, 40, 52, 2), (8, 2, 119, 48, 27, 1.2), (9, 3, 149, 62, 30, 1.3), (10, 3, 199, 84, 22, .7), (11, 4, 15, 4, 210, 9),
            (12, 4, 19, 6, 85, 5), (13, 4, 29, 11, 40, 3), (14, 2, 109, 45, 38, 0), (15, 1, 65, 25, 44, 0), (16, 0, 39, 14, 57, 0)]
WEEKDAY = [.72, .70, .80, .92, 1.22, 2.1, 0]
HOUR = {10: .5, 11: .8, 12: 1.1, 13: 1, 14: .8, 15: .9, 16: 1.2, 17: 1.6, 18: 1.5, 19: .8}


def sample():
    rnd, rows, no = random.Random(SEED), [], 1000
    day = START
    while day <= AS_OF:
        k = WEEKDAY[day.weekday()]
        n = max(3, round(rnd.gauss(17 * k, 2.2 * k ** .5))) if k and day != HOLIDAY else 0
        hours = [h for h in HOUR if day.weekday() != 5 or h < 18]
        for h in sorted(rnd.choices(hours, [HOUR[h] for h in hours], k=n)):
            no += 1
            for _ in range(rnd.choices((1, 2, 3, 4), (46, 32, 15, 7))[0]):
                p = rnd.choices(PRODUCTS, [x[5] for x in PRODUCTS])[0]
                rows.append((day, h, no, p[0], p[1], 1, round(p[2] * rnd.choice((1, 1, 1, 1, .8, .7)), 2)))
        day += timedelta(days=1)
    return rows


SEED = 7
T = {
    "en": dict(
        file="excel-store-dashboard-template", sheets=["Dashboard", "Sales", "Stock", "Plan", "Days", "How to use"], fmt="d mmm yyyy", mfmt="mmm yyyy",
        title="Store sales dashboard", asof="Date of the report", cat="Category", all="All", days="Mon Tue Wed Thu Fri Sat Sun".split(),
        cats=["T-shirts", "Knitwear and shirts", "Trousers and skirts", "Jackets and coats", "Accessories"],
        products=["Basic T-shirt", "Striped T-shirt", "Long-sleeve top", "Cotton shirt", "Fine jumper", "Wool jumper", "Slim trousers", "Wide trousers", "Pleated skirt", "Short jacket", "Wool coat", "Socks", "Belt", "Scarf", "Leather-look skirt", "Printed blouse", "Neon top"],
        cards=["Sold this month", "Planned by today", "Forecast for the month", "Needed per open day", "Sales, last 28 days", "Average transaction, 28 days", "Items per transaction, 28 days"],
        ofplan='"plan "', between='" to "', vs='" to the 28 days before"', left='" open days left"', gap='" to the plan by today"',
        verdict=["Nothing to forecast yet: there are no sales in this month.", "No plan for this month. Type it on the Plan sheet.", "The plan is within reach: even the low end of the forecast is above it.", "The plan is unlikely at the current pace: even the high end of the forecast is below it.", "Too early to tell: the plan is inside the usual range of the forecast."],
        charts=["Sales from the start of the month", "Sales by day"], series=["Plan", "Sold"], heat="Average sales by weekday and hour, last 8 weeks", hour="First hour",
        top="Best sellers of the last 28 days", thead=["Product", "Units", "Sales", "In stock", "Weeks of cover"], slow="No sales in the last 28 days", shead=["Product", "Category", "In stock", "Value at cost"],
        checks="Checks: all must be 0", check=["Rows of Sales without a date, receipt number or amount", "Sold products missing on the Stock sheet", "Sales after the date of the report", "Products listed twice on the Stock sheet"],
        sales=["Date", "Hour", "Receipt number", "Product", "Category", "Units", "Net sales", "Helper: receipt", "Helper: first line", "Helper: day", "Helper: weekday", "Helper: hour"],
        stock=["Product", "Category", "Units in stock", "Unit cost", "Units sold, 28 days", "Sales, 28 days", "Helper: best sellers", "Helper: no sales"],
        plan=["Month", "Sales plan"], closed="Closed days (holidays)", miss=["Day of the month", "Large store: usual miss"], size="Size of the store", sizes=["large", "small"], missnote="Four forecasts out of five missed by no more than this. The figures come from sales of 29 clothing and shoe stores taken together, about 1,000 items a month. For a store with 100–300 items a month choose “small”.", miss2="Small store: usual miss",
        grid=["Date", "Weekday", "Open", "Weight", "Plan for the day", "Sold", "Plan so far", "Sold so far"], wd=["Weekday", "Days in the last 8 weeks", "Days with sales", "Average sales"], how=["How to use the store dashboard", None,
             "1. Sales: clear columns A–G and paste the export from your till, up to 10,000 rows, at least the last 8 weeks. One row is one line of a receipt. Take amounts after discounts and without VAT; returns have a minus. Export after closing time: an unfinished day lowers the forecast.",
             "2. Hour can be a whole number (14) or a time (14:35). If the date column already contains the time, leave Hour empty.",
             "3. Stock: paste every product with its category, units in stock and unit cost, up to 500 products. Names must be the same as in Sales.",
             "4. Plan: type the sales plan for each month and the dates when the store is closed, and choose the size of the store. A weekday on which the store never works needs no dates.",
             "5. Dashboard: the date of the report is the last day with sales. You can type another one over it. The category changes the table of hours and the two product lists.",
             "6. Look at the checks at the bottom of the dashboard. All of them must be 0.",
             None, "How the forecast works",
             "Every weekday gets a weight: its average sales in the last 8 weeks. A weekday with sales in fewer than half of the weeks counts as closed.",
             "Forecast = sold this month / share of the month's weights that has already passed.",
             "Range = forecast / (1 + usual miss) to forecast / (1 - usual miss). The usual miss is on the Plan sheet and you can change it.",
             "The forecast knows nothing about a sale, a holiday or a new collection in the rest of the month. Add what you know about them yourself.",
             None, "Which Excel is needed", "Excel 2010 or newer. There are no macros and no pivot tables, so nothing has to be refreshed.",
             None, "Article with a calculator: https://www.tatsianabandziuk.com/blog/excel-sales-dashboard-retail-store"]),
    "pl": dict(
        file="dashboard-sklepu-excel-szablon", sheets=["Dashboard", "Sprzedaż", "Zapas", "Plan", "Dni", "Instrukcja"], fmt="dd.mm.yyyy", mfmt="mm.yyyy",
        title="Dashboard sprzedaży sklepu", asof="Data raportu", cat="Kategoria", all="Wszystkie", days="pon. wt. śr. czw. pt. sob. niedz.".split(),
        cats=["T-shirty", "Swetry i koszule", "Spodnie i spódnice", "Kurtki i płaszcze", "Dodatki"],
        products=["T-shirt basic", "T-shirt w paski", "Bluzka z długim rękawem", "Koszula bawełniana", "Cienki sweter", "Sweter wełniany", "Spodnie slim", "Szerokie spodnie", "Spódnica plisowana", "Krótka kurtka", "Płaszcz wełniany", "Skarpety", "Pasek", "Szalik", "Spódnica z ekoskóry", "Bluzka we wzory", "Top neonowy"],
        cards=["Sprzedaż w tym miesiącu", "Plan do dziś", "Prognoza na miesiąc", "Potrzeba na dzień otwarty", "Sprzedaż, ostatnie 28 dni", "Średni paragon, 28 dni", "Sztuki na paragon, 28 dni"],
        ofplan='"plan "', between='" do "', vs='" do poprzednich 28 dni"', left='" dni otwartych do końca"', gap='" do planu na dziś"',
        verdict=["Nie ma jeszcze czego prognozować: w tym miesiącu brak sprzedaży.", "Brak planu na ten miesiąc. Wpisz go w arkuszu Plan.", "Plan jest w zasięgu: nawet dolna granica prognozy jest powyżej planu.", "Przy obecnym tempie plan jest mało prawdopodobny: nawet górna granica prognozy jest poniżej planu.", "Za wcześnie, by to ocenić: plan mieści się w zwykłym zakresie prognozy."],
        charts=["Sprzedaż od początku miesiąca", "Sprzedaż według dni"], series=["Plan", "Sprzedaż"], heat="Średnia sprzedaż według dnia tygodnia i godziny, ostatnie 8 tygodni", hour="Pierwsza godzina",
        top="Najlepiej sprzedające się w ostatnich 28 dniach", thead=["Produkt", "Sztuki", "Sprzedaż", "Na stanie", "Zapas w tygodniach"], slow="Bez sprzedaży w ostatnich 28 dniach", shead=["Produkt", "Kategoria", "Na stanie", "Wartość zakupu"],
        checks="Kontrola: wszędzie musi być 0", check=["Wiersze sprzedaży bez daty, numeru paragonu lub kwoty", "Sprzedane produkty, których nie ma w arkuszu Zapas", "Sprzedaż po dacie raportu", "Produkty wpisane dwa razy w arkuszu Zapas"],
        sales=["Data", "Godzina", "Numer paragonu", "Produkt", "Kategoria", "Sztuki", "Sprzedaż netto", "Pomocnicza: paragon", "Pomocnicza: pierwszy wiersz", "Pomocnicza: dzień", "Pomocnicza: dzień tygodnia", "Pomocnicza: godzina"],
        stock=["Produkt", "Kategoria", "Sztuki na stanie", "Cena zakupu", "Sprzedane sztuki, 28 dni", "Sprzedaż, 28 dni", "Pomocnicza: bestsellery", "Pomocnicza: bez sprzedaży"],
        plan=["Miesiąc", "Plan sprzedaży"], closed="Dni zamknięte (święta)", miss=["Dzień miesiąca", "Duży sklep: zwykły błąd"], size="Wielkość sklepu", sizes=["duży", "mały"], missnote="Cztery prognozy na pięć myliły się najwyżej o tyle. Liczby pochodzą ze sprzedaży 29 sklepów z odzieżą i obuwiem razem, około 1000 sztuk miesięcznie. Dla sklepu, który sprzedaje 100–300 sztuk miesięcznie, trzeba wybrać „mały”.", miss2="Mały sklep: zwykły błąd",
        grid=["Data", "Dzień tygodnia", "Otwarte", "Waga", "Plan na dzień", "Sprzedaż", "Plan narastająco", "Sprzedaż narastająco"], wd=["Dzień tygodnia", "Dni w ostatnich 8 tygodniach", "Dni ze sprzedażą", "Średnia sprzedaż"], how=["Jak korzystać z dashboardu sklepu", None,
             "1. Sprzedaż: wyczyść kolumny A–G i wklej eksport z kasy, najwyżej 10 000 wierszy, co najmniej z ostatnich 8 tygodni. Jeden wiersz to jedna pozycja paragonu. Kwoty po rabatach i bez VAT, zwroty z minusem. Eksport robi się po zamknięciu sklepu: niepełny dzień zaniża prognozę.",
             "2. Godzina może być liczbą (14) albo czasem (14:35). Jeśli kolumna z datą zawiera już godzinę, zostaw Godzinę pustą.",
             "3. Zapas: wklej wszystkie produkty z kategorią, stanem w sztukach i ceną zakupu, najwyżej 500. Nazwy muszą być takie same jak w arkuszu Sprzedaż.",
             "4. Plan: wpisz plan sprzedaży na każdy miesiąc i daty, w których sklep jest zamknięty, oraz wybierz wielkość sklepu. Dnia tygodnia, w którym sklep nigdy nie pracuje, nie trzeba wpisywać. Niedziela handlowa w miesiącu nie ma własnej wagi, więc prognoza jej nie doliczy.",
             "5. Dashboard: data raportu to ostatni dzień ze sprzedażą. Można wpisać inną. Kategoria zmienia tabelę godzin i obie listy produktów.",
             "6. Sprawdź kontrolę na dole dashboardu. Wszędzie musi być 0.",
             None, "Jak działa prognoza",
             "Każdy dzień tygodnia dostaje wagę: swoją średnią sprzedaż z ostatnich 8 tygodni. Dzień, w którym sprzedaż była w mniej niż połowie tygodni, liczy się jako zamknięty.",
             "Prognoza = sprzedaż w tym miesiącu / ta część wag miesiąca, która już minęła.",
             "Zakres = od prognoza / (1 + zwykły błąd) do prognoza / (1 - zwykły błąd). Zwykły błąd jest w arkuszu Plan i można go zmienić.",
             "Prognoza nic nie wie o wyprzedaży, świętach ani nowej kolekcji w dalszej części miesiąca. To, co o nich wiadomo, trzeba dodać samodzielnie.",
             None, "Jaki Excel jest potrzebny", "Excel 2010 lub nowszy. Nie ma makr ani tabel przestawnych, więc niczego nie trzeba odświeżać.",
             None, "Artykuł z kalkulatorem: https://www.tatsianabandziuk.com/pl/blog/dashboard-w-excelu-dla-sklepu"]),
    "ru": dict(
        file="dashbord-magazina-excel-shablon", sheets=["Дашборд", "Продажи", "Остатки", "План", "Дни", "Инструкция"], fmt="dd.mm.yyyy", mfmt="mm.yyyy",
        title="Дашборд продаж магазина", asof="Дата отчёта", cat="Категория", all="Все", days="пн вт ср чт пт сб вс".split(),
        cats=["Футболки", "Свитеры и рубашки", "Брюки и юбки", "Куртки и пальто", "Аксессуары"],
        products=["Футболка базовая", "Футболка в полоску", "Лонгслив", "Рубашка хлопковая", "Тонкий джемпер", "Свитер шерстяной", "Брюки slim", "Широкие брюки", "Юбка плиссе", "Короткая куртка", "Пальто шерстяное", "Носки", "Ремень", "Шарф", "Юбка из экокожи", "Блузка с принтом", "Топ неоновый"],
        cards=["Продано в этом месяце", "План на сегодня", "Прогноз на месяц", "Нужно в рабочий день", "Выручка за 28 дней", "Средний чек, 28 дней", "Товаров в чеке, 28 дней"],
        ofplan='"план "', between='" – "', vs='" к прошлым 28 дням"', left='" рабочих дней осталось"', gap='" к плану на сегодня"',
        verdict=["Прогнозировать пока нечего: в этом месяце нет продаж.", "Нет плана на этот месяц. Впишите его на листе «План».", "План достижим: даже нижняя граница прогноза выше него.", "При нынешнем темпе план маловероятен: даже верхняя граница прогноза ниже него.", "Судить рано: план попадает в обычный диапазон прогноза."],
        charts=["Выручка с начала месяца", "Выручка по дням"], series=["План", "Продано"], heat="Средняя выручка по дням недели и часам, последние 8 недель", hour="Первый час",
        top="Лучшие товары за 28 дней", thead=["Товар", "Штуки", "Выручка", "Остаток", "Запас в неделях"], slow="Без продаж за 28 дней", shead=["Товар", "Категория", "Остаток", "Закупка"],
        checks="Проверка: везде должен быть 0", check=["Строки продаж без даты, номера чека или суммы", "Проданные товары, которых нет на листе «Остатки»", "Продажи после даты отчёта", "Товары, записанные дважды на листе «Остатки»"],
        sales=["Дата", "Час", "Номер чека", "Товар", "Категория", "Штуки", "Выручка", "Вспомогательный: чек", "Вспомогательный: первая строка", "Вспомогательный: день", "Вспомогательный: день недели", "Вспомогательный: час"],
        stock=["Товар", "Категория", "Остаток, шт.", "Себестоимость", "Продано штук, 28 дней", "Выручка, 28 дней", "Вспомогательный: лучшие", "Вспомогательный: без продаж"],
        plan=["Месяц", "План продаж"], closed="Нерабочие дни (праздники)", miss=["День месяца", "Большой магазин: обычная ошибка"], size="Размер магазина", sizes=["большой", "небольшой"], missnote="Четыре прогноза из пяти ошибались не больше чем на столько. Цифры получены по продажам 29 магазинов одежды и обуви вместе, около 1 000 вещей в месяц. Для магазина, который продаёт 100–300 вещей в месяц, выберите «небольшой».", miss2="Небольшой магазин: обычная ошибка",
        grid=["Дата", "День недели", "Открыто", "Вес", "План на день", "Продано", "План с начала", "Продано с начала"], wd=["День недели", "Дней за 8 недель", "Дней с продажами", "Средняя выручка"], how=["Как пользоваться дашбордом магазина", None,
             "1. Продажи: очистите столбцы A–G и вставьте выгрузку из кассы, не больше 10 000 строк, хотя бы за последние 8 недель. Одна строка — одна позиция чека. Суммы после скидок и без НДС, возвраты с минусом. Делайте выгрузку после закрытия: неполный день занижает прогноз.",
             "2. Час может быть целым числом (14) или временем (14:35). Если время уже есть в столбце с датой, оставьте «Час» пустым.",
             "3. Остатки: вставьте все товары с категорией, остатком и себестоимостью, не больше 500. Названия должны совпадать с листом «Продажи».",
             "4. План: впишите план продаж на каждый месяц и даты, когда магазин закрыт, и выберите размер магазина. День недели, в который магазин никогда не работает, вписывать не нужно.",
             "5. Дашборд: дата отчёта — последний день с продажами. Вместо неё можно вписать другую. Категория меняет таблицу часов и оба списка товаров.",
             "6. Посмотрите на проверку внизу дашборда. Везде должен быть 0.",
             None, "Как работает прогноз",
             "Каждый день недели получает вес: свою среднюю выручку за последние 8 недель. День, в который продажи были меньше чем в половине недель, считается нерабочим.",
             "Прогноз = продано в этом месяце / доля весов месяца, которая уже прошла.",
             "Диапазон = от прогноз / (1 + обычная ошибка) до прогноз / (1 - обычная ошибка). Обычная ошибка записана на листе «План», её можно менять.",
             "Прогноз ничего не знает о распродаже, празднике или новой коллекции в оставшейся части месяца. То, что о них известно, добавьте сами.",
             None, "Какой Excel нужен", "Excel 2010 или новее. Макросов и сводных таблиц нет, поэтому ничего не нужно обновлять.",
             None, "Статья с калькулятором: https://www.tatsianabandziuk.com/ru/blog/dashbord-v-excel-dlya-magazina"]),
}


def build(t, rows):
    wb = Workbook()
    dash, sales, stock, plan, days, how = wb.active, *(wb.create_sheet() for _ in range(5))
    for ws, name in zip((dash, sales, stock, plan, days, how), t["sheets"]): ws.title, ws.sheet_view.showGridLines = name, False
    D, S, K, P, G = (f"'{n}'!" for n in t["sheets"][:5])
    asof, cat = f"{D}$C$2", f"{D}$G$2"
    SR = lambda c: f"{S}${c}$2:${c}${ROWS + 1}"
    KR = lambda c: f"{K}${c}$2:${c}${ITEMS + 1}"

    def put(ws, ref, value, fmt=None, bold=False, color=None, fill=None, box=False, size=11, wrap=False, center=False):
        c = ws[ref]
        c.value, c.font = value, Font(name="Calibri", size=size, bold=bold, color=color)
        if fmt: c.number_format = fmt
        if fill: c.fill = fill
        if box: c.border = BOX
        if wrap or center: c.alignment = Alignment(wrap_text=wrap, vertical="center", horizontal="center" if center else None)
        return c

    def head(ws, row, labels, first=1, height=46):
        for i, label in enumerate(labels): put(ws, f"{L(first + i)}{row}", label, bold=True, color="FFFFFF", fill=HEAD, box=True, wrap=True, center=True)
        ws.row_dimensions[row].height = height

    # ---- sales
    head(sales, 1, t["sales"])
    for i in range(ROWS):
        r, x = i + 2, rows[i] if i < len(rows) else None
        vals = (x[0], x[1], x[2], t["products"][x[3]], t["cats"][x[4]], x[5], x[6]) if x else (None,) * 7
        for col, v, fmt in zip("ABCDEFG", vals, (t["fmt"], None, "0", None, None, NUM, MONEY)):
            c = sales[f"{col}{r}"]
            c.value, c.fill = v, INPUT
            if fmt: c.number_format = fmt
        for col, f in (("H", f'=IF(AND(N(G{r})>0,C{r}<>""),J{r}&"|"&C{r},"")'), ("I", f'=IF(H{r}="",0,IF(MATCH(H{r},H$2:H${ROWS + 1},0)=ROW()-1,1,0))'),
                       ("J", f'=IF(N(A{r})>0,INT(A{r}),"")'), ("K", f'=IF(J{r}="","",WEEKDAY(J{r},2))'),
                       ("L", f'=IF(J{r}="","",IF(B{r}="",IF(A{r}>J{r},HOUR(A{r}),""),IF(AND(N(B{r})>=1,N(B{r})<24),INT(B{r}),HOUR(B{r}))))')):
            sales[f"{col}{r}"].value = f
    sales.freeze_panes = "A2"
    sales.auto_filter.ref = f"A1:G{ROWS + 1}"
    for i, w in enumerate((13, 9, 15, 26, 22, 9, 13, 16, 13, 13, 13, 13)): sales.column_dimensions[L(i + 1)].width = w

    # ---- plan
    head(plan, 1, t["plan"]); head(plan, 1, [t["closed"]], 4); head(plan, 1, [*t["miss"], t["miss2"]], 6)
    for i in range(MONTHS):
        y, m = divmod(AS_OF.year * 12 + AS_OF.month - 3 + i, 12)
        put(plan, f"A{i + 2}", date(y, m + 1, 1), t["mfmt"], fill=INPUT, box=True)
        put(plan, f"B{i + 2}", {0: 39000, 1: 40000, 2: PLAN}.get(i), NUM, fill=INPUT, box=True)
    for i in range(CLOSED): put(plan, f"D{i + 2}", HOLIDAY if i == 0 else None, t["fmt"], fill=INPUT, box=True)
    for i, (d, small, large) in enumerate(MISS):
        put(plan, f"F{i + 2}", d, "0", box=True)
        put(plan, f"G{i + 2}", large, PCT, fill=INPUT, box=True); put(plan, f"H{i + 2}", small, PCT, fill=INPUT, box=True)
    put(plan, "F12", t["size"], bold=True, box=True); put(plan, "G12", t["sizes"][0], bold=True, fill=INPUT, box=True)
    pick = DataValidation(type="list", formula1='"' + ",".join(t["sizes"]) + '"', allow_blank=False); plan.add_data_validation(pick); pick.add("G12")
    plan.merge_cells("F14:I20"); put(plan, "F14", t["missnote"], color=MUTED, wrap=True); plan["F14"].alignment = Alignment(wrap_text=True, vertical="top")
    for col, w in zip("ABCDEFGHI", (13, 15, 4, 24, 4, 16, 18, 18, 18)): plan.column_dimensions[col].width = w

    # ---- days: weekday weights and the calendar of the month
    head(days, 1, t["wd"]); head(days, 10, t["grid"])
    for i in range(7):
        r = i + 2
        put(days, f"A{r}", t["days"][i], box=True)
        # the last 8 weeks as single days in columns L-N
        put(days, f"B{r}", f"=SUMPRODUCT(($M$2:$M$57={i + 1})*($L$2:$L$57>=MIN({SR('J')})))", NUM, box=True)
        put(days, f"C{r}", f"=SUMPRODUCT(($M$2:$M$57={i + 1})*($N$2:$N$57>0))", NUM, box=True)
        put(days, f"D{r}", f"=IF(AND(C{r}>0,C{r}>=B{r}/2),SUMPRODUCT(($M$2:$M$57={i + 1})*($N$2:$N$57>0)*$N$2:$N$57)/C{r},0)", MONEY, box=True)
    head(days, 1, [t["grid"][0], t["grid"][1], t["grid"][5]], 12)
    for i in range(56):
        r = i + 2
        put(days, f"L{r}", f"={asof}-{55 - i}", t["fmt"]); put(days, f"M{r}", f"=WEEKDAY(L{r},2)", "0"); put(days, f"N{r}", f"=SUMIFS({SR('G')},{SR('J')},L{r})", MONEY)
    m0 = f"DATE(YEAR({asof}),MONTH({asof}),1)"
    for i in range(31):
        r = i + 11
        put(days, f"A{r}", f'=IF(MONTH({m0}+{i})=MONTH({asof}),{m0}+{i},NA())', t["fmt"], box=True)
        put(days, f"B{r}", f"=IF(ISNUMBER(A{r}),WEEKDAY(A{r},2),0)", "0", box=True)
        put(days, f"C{r}", f"=IF(B{r}=0,0,IF(AND(INDEX($D$2:$D$8,B{r})>0,COUNTIF({P}$D$2:$D${CLOSED + 1},A{r})=0),1,0))", "0", box=True)
        put(days, f"D{r}", f"=IF(C{r}=1,INDEX($D$2:$D$8,B{r}),0)", MONEY, box=True)
        put(days, f"E{r}", f"=IF(ISNUMBER(A{r}),IF(SUM($D$11:$D$41)>0,$K$2*D{r}/SUM($D$11:$D$41),0),NA())", NUM, box=True)
        put(days, f"F{r}", f"=IF(ISNUMBER(A{r}),IF(A{r}<={asof},SUMIFS({SR('G')},{SR('J')},A{r}),NA()),NA())", NUM, box=True)
        put(days, f"G{r}", f"=IF(ISNUMBER(A{r}),SUM(E$11:E{r}),NA())", NUM, box=True)
        put(days, f"H{r}", f"=IF(ISNUMBER(F{r}),SUM(F$11:F{r}),NA())", NUM, box=True)
    # month figures in J-K
    miss = f"{P}$F$2:$F${len(MISS) + 1}", f"{P}$G$2:$H${len(MISS) + 1}"
    k = f"MATCH(DAY({asof}),{miss[0]},1)"
    lo, hi = f"INDEX({miss[0]},{k})", f"INDEX({miss[0]},MIN({k}+1,{len(MISS)}))"
    size = f'IF({P}$G$12="{t["sizes"][1]}",2,1)'
    vlo, vhi = f"INDEX({miss[1]},{k},{size})", f"INDEX({miss[1]},MIN({k}+1,{len(MISS)}),{size})"
    # Sales on a day that is usually closed are added as they are and not multiplied.
    extra = f"SUMIF(D11:INDEX(D11:D41,DAY({asof})),0,F11:INDEX(F11:F41,DAY({asof})))"
    for r, (name, f, fmt) in enumerate((
        (t["plan"][1], f"=SUMPRODUCT(({P}$A$2:$A${MONTHS + 1}={m0})*{P}$B$2:$B${MONTHS + 1})", NUM), (t["cards"][0], f'=SUMIFS({SR("G")},{SR("J")},">="&{m0},{SR("J")},"<="&{asof})', NUM),
        (t["cards"][1], f"=INDEX(G11:G41,DAY({asof}))", NUM), ("%", f"=IF(SUM(D11:D41)>0,SUM(D11:INDEX(D11:D41,DAY({asof})))/SUM(D11:D41),0)", "0.0%"),
        (t["cards"][2], f"=IF(K5>0,(K3-{extra})/K5+{extra},0)", NUM), (t["miss"][1], f"={vlo}+IF({hi}>{lo},({vhi}-{vlo})*(DAY({asof})-{lo})/({hi}-{lo}),0)", "0.0%"),
        ("min", "=K6/(1+K7)", NUM), ("max", "=K6/(1-K7)", NUM), (t["left"].strip('" '), f"=SUM(C11:C41)-SUM(C11:INDEX(C11:C41,DAY({asof})))", NUM)), 2):
        put(days, f"J{r}", name, color=MUTED, box=True, wrap=True); put(days, f"K{r}", f, fmt, bold=True, box=True)
    for i, w in enumerate((13, 13, 13, 13, 13, 13, 13, 13, 3, 24, 13, 13, 11, 13)): days.column_dimensions[L(i + 1)].width = w

    # ---- stock
    head(stock, 1, t["stock"])
    since = f'{SR("J")},">"&{asof}-28,{SR("J")},"<="&{asof}'
    fits = lambda r: f'OR({cat}="{t["all"]}",B{r}={cat})'
    for i in range(ITEMS):
        r, x = i + 2, PRODUCTS[i] if i < len(PRODUCTS) else None
        for col, v, fmt in zip("ABCD", (t["products"][x[0]], t["cats"][x[1]], x[4], x[3]) if x else (None,) * 4, (None, None, NUM, MONEY)):
            put(stock, f"{col}{r}", v, fmt, fill=INPUT, box=True)
        put(stock, f"E{r}", f'=IF(A{r}="","",SUMIFS({SR("F")},{SR("D")},A{r},{since}))', NUM); put(stock, f"F{r}", f'=IF(A{r}="","",SUMIFS({SR("G")},{SR("D")},A{r},{since}))', NUM)
        put(stock, f"G{r}", f'=IF(A{r}="","",IF(AND(F{r}>0,{fits(r)}),F{r}-ROW()/1000000,""))', MONEY)
        put(stock, f"H{r}", f'=IF(A{r}="","",IF(AND(E{r}<=0,N(C{r})>0,{fits(r)}),C{r}*N(D{r})-ROW()/1000000,""))', MONEY)
    stock.freeze_panes = "B2"
    for i, w in enumerate((28, 24, 13, 13, 14, 14, 16, 16)): stock.column_dimensions[L(i + 1)].width = w

    # ---- dashboard
    ws = dash
    ws.column_dimensions["A"].width = 13
    for i in range(2, 15): ws.column_dimensions[L(i)].width = 10.4
    put(ws, "A1", t["title"], bold=True, color=GREEN, size=18); ws.row_dimensions[1].height = 28
    put(ws, "A2", t["asof"], color=MUTED)
    ws.merge_cells("C2:D2"); put(ws, "C2", f"=MAX({SR('J')})", t["fmt"], bold=True, fill=INPUT, box=True, center=True)
    put(ws, "F2", t["cat"], color=MUTED); ws.merge_cells("G2:I2"); put(ws, "G2", t["all"], bold=True, fill=INPUT, box=True, center=True)
    for i, v in enumerate([t["all"], *t["cats"]]): put(days, f"P{i + 2}", v, fill=INPUT, box=True)
    for i in range(6, 20): put(days, f"P{i + 2}", None, fill=INPUT, box=True)
    head(days, 1, [t["cat"]], 16); days.column_dimensions["P"].width = 24
    dv = DataValidation(type="list", formula1=f"{G}$P$2:$P$21", allow_blank=False); ws.add_data_validation(dv); dv.add("G2")
    win = lambda a, b: f'{SR("J")},">"&{asof}-{a},{SR("J")},"<="&{asof}-{b}'
    tot = lambda c, a, b: f'SUMIFS({SR(c)},{win(a, b)})'
    pct = lambda x: f'TEXT({x},"+0%;-0%;0%")'
    # FIXED follows the separators of the reader's Excel; a format string in TEXT would not.
    money = "FIXED(%s,0)" if t["lang"] == "en" else 'SUBSTITUTE(FIXED(%s,0),","," ")'
    atv = lambda a, b: f"{tot('G', a, b)}/{tot('I', a, b)}"
    ipt = lambda a, b: f"{tot('F', a, b)}/{tot('I', a, b)}"
    # No comparison until there are two full periods of 28 days.
    cmp_ = lambda f: f'=IF(MIN({SR("J")})>{asof}-55,"",IFERROR({pct(f"{f(28, 0)}/({f(56, 28)})-1")}&{t["vs"]},""))'
    cards = [(f"={G}K3", NUM, f'={t["ofplan"]}&{money % (G + "K2")}'), (f"={G}K4", NUM, f'=IFERROR({pct(f"{G}K3/{G}K4-1")}&{t["gap"]},"")'),
             (f"={G}K6", NUM, f'={money % (G + "K8")}&{t["between"]}&{money % (G + "K9")}'), (f"=IF({G}K10>0,MAX(0,{G}K2-{G}K3)/{G}K10,0)", NUM, f'={G}K10&{t["left"]}'),
             (f"={tot('G', 28, 0)}", NUM, cmp_(lambda a, b: tot('G', a, b))), (f"=IFERROR({atv(28, 0)},0)", MONEY, cmp_(atv)), (f"=IFERROR({ipt(28, 0)},0)", "0.00", cmp_(ipt))]
    for i, (name, (f, fmt, sub)) in enumerate(zip(t["cards"], cards)):
        a, b = L(1 + 2 * i), L(2 + 2 * i)
        for r, v, args in ((4, name, dict(color=MUTED, size=10, wrap=True)), (5, f, dict(fmt=fmt, bold=True, color=GREEN, size=17)), (6, sub, dict(color=MUTED, size=9, wrap=True))):
            ws.merge_cells(f"{a}{r}:{b}{r}")
            put(ws, f"{a}{r}", v, fill=CARD, center=True, **args); ws[f"{b}{r}"].fill = CARD
            ws[f"{a}{r}"].border = Border(left=LINE, top=LINE if r == 4 else None, bottom=LINE if r == 6 else None); ws[f"{b}{r}"].border = Border(right=LINE, top=LINE if r == 4 else None, bottom=LINE if r == 6 else None)
    ws.row_dimensions[4].height, ws.row_dimensions[5].height, ws.row_dimensions[6].height = 30, 30, 28
    v = t["verdict"]
    ws.merge_cells("A8:N8")
    put(ws, "A8", f'=IF({G}K3<=0,"{v[0]}",IF({G}K2<=0,"{v[1]}",IF({G}K8>={G}K2,"{v[2]}",IF({G}K9<{G}K2,"{v[3]}","{v[4]}"))))', bold=True, size=12); ws.row_dimensions[8].height = 22

    line, bars = LineChart(), BarChart()
    for chart, title, cols, anchor in ((line, t["charts"][0], (7, 8), "A10"), (bars, t["charts"][1], (5, 6), "H10")):
        for c, color in zip(cols, ("B9C4BD", GREEN)):
            chart.add_data(Reference(days, min_col=c, min_row=11, max_row=41), titles_from_data=False)
            s = chart.series[-1]
            s.tx = SeriesLabel(v=t["series"][0 if color != GREEN else 1])
            if chart is line: s.graphicalProperties.line.solidFill, s.graphicalProperties.line.width, s.smooth, s.marker.symbol = color, 28000, False, "none"
            else: s.graphicalProperties.solidFill = color; s.graphicalProperties.line.noFill = True
        chart.set_categories(Reference(days, min_col=1, min_row=11, max_row=41))
        chart.title, chart.height, chart.width, chart.legend.position = title, 7.6, 14.1, "b"
        bold = CharacterProperties(sz=1200, b=True)
        for part in chart.title.tx.rich.p:
            part.pPr = ParagraphProperties(defRPr=bold)
            for run in part.r: run.rPr = bold
        small = CharacterProperties(sz=800)
        for axis in (chart.x_axis, chart.y_axis): axis.txPr = RichText(p=[Paragraph(pPr=ParagraphProperties(defRPr=small), endParaRPr=small)])
        chart.y_axis.majorGridlines.spPr = GraphicalProperties(ln=LineProperties(solidFill="E3E0D7"))
        chart.dispBlanksAs = "gap"
        chart.y_axis.number_format, chart.x_axis.number_format = "#,##0", "d"
        chart.x_axis.delete = chart.y_axis.delete = False
        ws.add_chart(chart, anchor)
    bars.gapWidth, bars.overlap = 30, 60

    # weekday x hour
    ws.merge_cells("A27:J27"); put(ws, "A27", t["heat"], bold=True, size=12); ws.merge_cells("L27:M27"); put(ws, "L27", t["hour"], color=MUTED); put(ws, "N27", 9, "0", fill=INPUT, box=True, center=True)
    put(ws, "A28", None, fill=HEAD, box=True)
    crit = f'IF({cat}="{t["all"]}","*",{cat})'
    for j in range(13):
        put(ws, f"{L(j + 2)}28", "=$N$27" if j == 0 else f"={L(j + 1)}28+1", '0":00"', bold=True, color="FFFFFF", fill=HEAD, box=True, center=True)
    for i in range(7):
        r = 29 + i
        put(ws, f"A{r}", t["days"][i], bold=True, box=True)
        for j in range(13):
            c = L(j + 2)
            put(ws, f"{c}{r}", f'=IF({G}$C${i + 2}>0,SUMIFS({SR("G")},{SR("K")},{i + 1},{SR("L")},{c}$28,{SR("E")},{crit},{win(56, 0)})/{G}$C${i + 2},0)', "#,##0;-#,##0;", box=True, center=True)
    ws.conditional_formatting.add("B29:N35", ColorScaleRule(start_type="num", start_value=0, start_color="FFFFFF", end_type="max", end_color="6FAE9B"))

    # products
    put(ws, "A37", t["top"], bold=True, size=12); put(ws, "H37", t["slow"], bold=True, size=12)
    def wide(a, b, r, value, **kw):
        ws.merge_cells(f"{a}{r}:{b}{r}")
        put(ws, f"{a}{r}", value, box=True, **kw)
        for c in range(ws[f"{a}1"].column, ws[f"{b}1"].column + 1): ws[f"{L(c)}{r}"].border = BOX
    H = dict(bold=True, color="FFFFFF", fill=HEAD, wrap=True, center=True)
    wide("A", "C", 38, t["thead"][0], **H)
    for c, x in zip("DEFG", t["thead"][1:]): put(ws, f"{c}38", x, box=True, **H)
    wide("H", "J", 38, t["shead"][0], **H); wide("K", "L", 38, t["shead"][1], **H)
    for c, x in zip("MN", t["shead"][2:]): put(ws, f"{c}38", x, box=True, **H)
    ws.row_dimensions[38].height = 32
    for i in range(10):
        r = 39 + i
        at = lambda key, col: f'=IF(COUNT({KR(key)})<{i + 1},"",INDEX({KR(col)},MATCH(LARGE({KR(key)},{i + 1}),{KR(key)},0)))'
        wide("A", "C", r, at("G", "A"))
        for c, col, fmt in (("D", "E", NUM), ("E", "F", NUM), ("F", "C", NUM)): put(ws, f"{c}{r}", at("G", col), fmt, box=True)
        put(ws, f"G{r}", f'=IF(N(D{r})>0,N(F{r})/(D{r}/4),"")', ONE, box=True)
        wide("H", "J", r, at("H", "A")); wide("K", "L", r, at("H", "B"))
        for c in "AHK": ws[f"{c}{r}"].alignment = Alignment(horizontal="left", indent=1)
        put(ws, f"M{r}", at("H", "C"), NUM, box=True); put(ws, f"N{r}", f'=IF(COUNT({KR("H")})<{i + 1},"",LARGE({KR("H")},{i + 1}))', NUM, box=True)
    put(ws, "A50", t["checks"], bold=True)
    for i, (name, f) in enumerate(zip(t["check"], (
        f'=SUMPRODUCT((({SR("A")}<>"")+({SR("C")}<>"")+({SR("G")}<>"")>0)*(1-ISNUMBER({SR("A")})*({SR("C")}<>"")*ISNUMBER({SR("G")})))',
        f'=SUMPRODUCT(({SR("D")}<>"")*(COUNTIF({KR("A")},{SR("D")}&"")=0))', f'=COUNTIF({SR("J")},">"&{asof})', f'=SUMPRODUCT(({KR("A")}<>"")*(COUNTIF({KR("A")},{KR("A")}&"")>1))'))):
        wide("A", "F", 51 + i, name, color=MUTED); put(ws, f"G{51 + i}", f, NUM, box=True)
    ws.conditional_formatting.add("G51:G54", FormulaRule(formula=["G51<>0"], font=Font(bold=True, color=RED)))

    how.column_dimensions["A"].width = 118
    for i, line_ in enumerate(t["how"]):
        title = line_ and len(line_) < 60 and line_[0] not in "0123456789" and not line_.endswith(".")
        if line_: put(how, f"A{i + 1}", line_, bold=title, color=GREEN if title else None, wrap=True, size=15 if i == 0 else 11)
    for ws in wb:
        ws.page_setup.orientation = "portrait" if ws in (dash, how) else "landscape"
        ws.page_setup.paperSize = 9
        ws.page_setup.fitToWidth, ws.page_setup.fitToHeight, ws.sheet_properties.pageSetUpPr.fitToPage = 1, 1 if ws is dash else 0, True
    dash.print_area = "A1:N54"
    sales.print_title_rows = stock.print_title_rows = "1:1"
    wb.properties.creator, wb.properties.title = "Tatsiana Bandziuk", t["title"]
    wb.save(f"public/downloads/{t['file']}.xlsx")


if "--finish" in sys.argv:
    src = sys.argv[sys.argv.index("--finish") + 1]
    for t in T.values():
        with zipfile.ZipFile(f"{src}/{t['file']}.xlsx") as a, zipfile.ZipFile(f"public/downloads/{t['file']}.xlsx", "w", zipfile.ZIP_DEFLATED) as b:
            for item in a.infolist():
                data = a.read(item)
                if item.filename.startswith("xl/charts/chart"): data = data.replace(b'dispBlanksAs val="zero"', b'dispBlanksAs val="gap"')
                b.writestr(item, data)
    sys.exit()

rows = sample()
by = {}
for x in rows: by[x[0]] = by.get(x[0], 0) + x[6]
if "--days" in sys.argv: print(json.dumps([[d.isoformat(), round(v, 2)] for d, v in sorted(by.items())]))
print(len(rows), "rows; October", round(sum(v for d, v in by.items() if d.month == 10)), "August", round(sum(v for d, v in by.items() if d.month == 8)), "September", round(sum(v for d, v in by.items() if d.month == 9)), "units", len([1 for x in rows if x[0].month == 9]))
if "--dry" not in sys.argv:
    for lang, t in T.items(): build({**t, "lang": lang}, rows)
