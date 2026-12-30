"""Builds the sales report workbooks (EN, PL, RU) in public/downloads.

    python3 scripts/templates/build_sales_report.py

openpyxl writes formulas without results, and Excel shows them empty in Protected View. So the published files are
these ones opened and saved once more: soffice --headless --convert-to xlsx --outdir <dir> public/downloads/<file>.xlsx

The data sheet holds public/downloads/sales-report-sample.json, the same rows as the example in the articles, so the
report opens on the same figures.
"""
import json
from datetime import date, timedelta
from openpyxl import Workbook
from openpyxl.chart import LineChart, Reference
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

GREEN, MUTED = "0F5C4A", "5B645E"
HEAD, INPUT, PALE = (PatternFill("solid", fgColor=c) for c in (GREEN, "FFF9E5", "E9F1EE"))
LINE = Side(style="thin", color="DCDAD3")
BOX = Border(left=LINE, right=LINE, top=LINE, bottom=LINE)
LIST = 20  # rows for categories and for stores
SAMPLE = json.load(open("public/downloads/sales-report-sample.json", encoding="utf-8"))

T = {
    "en": dict(
        file="sales-report-template", date="yyyy-mm-dd",
        sheets=["Report", "Data", "Checks", "Weeks", "How to use"],
        title="Sales report: this period against the same weeks last year and the plan",
        sub="Fill in the yellow cells and paste your sales into the Data sheet. The figures are an example from open data.",
        inputs=["Period from", "Period to", "Store", "Category", "Sales plan for the period"], all="All", ly="Year before",
        kpi=["KPI", "This period", "Year before", "Change", "Plan", "Against the plan"],
        kpis=["Net sales", "Units sold", "Average price", "Gross margin", "Discount share"], pts="pts",
        cat=["Category", "Net sales", "Year before", "Change", "Units", "Margin", "Discounts", "Share of sales"], rest="Not in the list",
        store=["Store", "Net sales", "Year before", "Change", "Margin"], others="Other stores",
        chart="Net sales by week, last 52 weeks", now="This year", last="A year earlier",
        data=["Date", "Store", "Category", "Units", "Net sales", "Cost of goods", "Discount"],
        weeks=["Week from", "This year", "A year earlier"],
        ctitle="Checks before the report goes to the team", chead=["Check", "Result", "Status"], ok="OK", bad="Check",
        checks=["Rows in the data", "First date", "Last date", "Dates stored as text", "Rows without a store", "Rows without a category",
                "Rows with units sold but no money", "Sales of categories missing from the report list", "Sales of stores missing from the report list",
                "Categories with a negative margin in the period", "The data covers the whole period", "The data covers the same period a year before"], yes="yes", no="no",
        how=["How to use the sales report template", None,
             "1. Data: delete the example rows and paste your own. One row is one day or one week of a category in a store. For weekly rows use the first day of the week.",
             "2. Net sales are without VAT and after returns. Cost of goods is the cost of the units sold. Discount is the money taken off the regular price.",
             "3. Report: set the dates of the period. Take whole weeks, for example Monday to Sunday.",
             "4. Replace the names of categories and stores in the yellow lists, up to 20 of each. They must be spelled as in the data.",
             "5. Choose one store or category, or \"All\". The tables follow the filter too.",
             "6. Enter the sales plan if you have one. Leave the cell empty if you do not.",
             "7. Checks: look here before you send the report. \"Check\" means the figures may be wrong or need an explanation.",
             None, "Formulas",
             "Year before = the same days 364 days earlier, so a Monday is compared with a Monday.",
             "Average price = net sales / units sold.",
             "Gross margin = (net sales - cost of goods) / net sales.",
             "Discount share = discount / (net sales + discount).",
             "Margin and discount share are compared in percentage points.",
             None, "Example data",
             "Retail Transactions and Stocks Data, Jimmy Smith, Zenodo, CC BY 4.0: https://zenodo.org/records/19784493. 338 products of a clothing and footwear chain; the author does not name the company, country or currency, or say whether the figures were altered. We added the rows up by week, category and store and rounded them.",
             "One oddity of the source is left in on purpose: in category CAT-11 one product was sold below its cost.",
             None, "Article with an interactive report: https://www.tatsianabandziuk.com/blog/power-bi-retail-dashboard-examples"],
        err="Enter a date", errn="Enter a number of zero or more"),
    "pl": dict(
        file="raport-sprzedazy-wzor", date="dd\\.mm\\.yyyy",
        sheets=["Raport", "Dane", "Kontrola", "Tygodnie", "Instrukcja"],
        title="Raport sprzedaży: okres na tle tych samych tygodni rok wcześniej i planu",
        sub="Wypełnij żółte komórki i wklej sprzedaż do arkusza Dane. Liczby są przykładem z otwartych danych.",
        inputs=["Okres od", "Okres do", "Sklep", "Kategoria", "Plan sprzedaży na okres"], all="Wszystkie", ly="Rok wcześniej",
        kpi=["Wskaźnik", "Ten okres", "Rok wcześniej", "Zmiana", "Plan", "Względem planu"],
        kpis=["Sprzedaż netto", "Sprzedane sztuki", "Średnia cena", "Marża", "Udział rabatów"], pts="p.p.",
        cat=["Kategoria", "Sprzedaż netto", "Rok wcześniej", "Zmiana", "Sztuki", "Marża", "Rabaty", "Udział w sprzedaży"], rest="Spoza listy",
        store=["Sklep", "Sprzedaż netto", "Rok wcześniej", "Zmiana", "Marża"], others="Pozostałe sklepy",
        chart="Sprzedaż netto według tygodni, ostatnie 52 tygodnie", now="Ten rok", last="Rok wcześniej",
        data=["Data", "Sklep", "Kategoria", "Sztuki", "Sprzedaż netto", "Koszt towaru", "Rabat"],
        weeks=["Tydzień od", "Ten rok", "Rok wcześniej"],
        ctitle="Kontrola danych przed wysłaniem raportu", chead=["Co sprawdzić", "Wynik", "Status"], ok="OK", bad="Sprawdź",
        checks=["Wiersze w danych", "Pierwsza data", "Ostatnia data", "Daty zapisane jako tekst", "Wiersze bez sklepu", "Wiersze bez kategorii",
                "Wiersze ze sztukami, ale bez wartości sprzedaży", "Sprzedaż kategorii, których nie ma na liście w raporcie", "Sprzedaż sklepów, których nie ma na liście w raporcie",
                "Kategorie z ujemną marżą w okresie", "Dane obejmują cały okres", "Dane obejmują ten sam okres rok wcześniej"], yes="tak", no="nie",
        how=["Jak korzystać z wzoru raportu sprzedaży", None,
             "1. Dane: usuń przykładowe wiersze i wklej własne. Jeden wiersz to jeden dzień albo tydzień kategorii w sklepie. Przy danych tygodniowych wpisz pierwszy dzień tygodnia.",
             "2. Sprzedaż netto jest bez VAT i po odjęciu zwrotów. Koszt towaru to koszt sprzedanych sztuk. Rabat to kwota odjęta od ceny regularnej.",
             "3. Raport: ustaw daty okresu. Wybieraj pełne tygodnie, na przykład od poniedziałku do niedzieli.",
             "4. Na żółtych listach wpisz własne kategorie i sklepy, najwyżej po 20. Nazwy muszą być takie same jak w danych.",
             "5. Wybierz jeden sklep lub kategorię albo „Wszystkie”. Tabele też reagują na filtr.",
             "6. Wpisz plan sprzedaży. Jeśli go nie ma, zostaw komórkę pustą.",
             "7. Kontrola: zajrzyj tu przed wysłaniem raportu. „Sprawdź” oznacza, że liczby mogą być błędne albo wymagają wyjaśnienia.",
             None, "Wzory",
             "Rok wcześniej = te same dni 364 dni wcześniej, więc poniedziałek porównuje się z poniedziałkiem.",
             "Średnia cena = sprzedaż netto / sprzedane sztuki.",
             "Marża = (sprzedaż netto - koszt towaru) / sprzedaż netto.",
             "Udział rabatów = rabat / (sprzedaż netto + rabat).",
             "Marżę i udział rabatów porównuje się w punktach procentowych.",
             None, "Dane przykładowe",
             "Retail Transactions and Stocks Data, Jimmy Smith, Zenodo, CC BY 4.0: https://zenodo.org/records/19784493. 338 produktów sieci z odzieżą i obuwiem; autor nie podaje firmy, kraju i waluty ani tego, czy liczby zostały zmienione. Wiersze zsumowano według tygodnia, kategorii i sklepu i zaokrąglono.",
             "W przykładzie celowo zostawiono osobliwość źródła: w kategorii CAT-11 jeden produkt sprzedawano poniżej kosztu.",
             None, "Artykuł z interaktywnym raportem: https://www.tatsianabandziuk.com/pl/blog/raport-sprzedazy-power-bi"],
        err="Wpisz datę", errn="Wpisz liczbę od zera wzwyż"),
    "ru": dict(
        file="shablon-otcheta-po-prodazham", date="dd\\.mm\\.yyyy",
        sheets=["Отчёт", "Данные", "Проверка", "Недели", "Как пользоваться"],
        title="Отчёт по продажам: период против тех же недель прошлого года и плана",
        sub="Заполните жёлтые ячейки и вставьте продажи на лист «Данные». Цифры — пример из открытых данных.",
        inputs=["Период с", "Период по", "Магазин", "Категория", "План выручки на период"], all="Все", ly="Год назад",
        kpi=["Показатель", "Этот период", "Год назад", "Изменение", "План", "К плану"],
        kpis=["Выручка", "Продано штук", "Средняя цена", "Валовая маржа", "Доля скидок"], pts="п.п.",
        cat=["Категория", "Выручка", "Год назад", "Изменение", "Штуки", "Маржа", "Скидки", "Доля в выручке"], rest="Нет в списке",
        store=["Магазин", "Выручка", "Год назад", "Изменение", "Маржа"], others="Остальные магазины",
        chart="Выручка по неделям, последние 52 недели", now="Этот год", last="Год назад",
        data=["Дата", "Магазин", "Категория", "Штуки", "Выручка", "Себестоимость", "Скидка"],
        weeks=["Неделя с", "Этот год", "Год назад"],
        ctitle="Проверка данных перед отправкой отчёта", chead=["Что проверить", "Результат", "Статус"], ok="OK", bad="Проверить",
        checks=["Строк в данных", "Первая дата", "Последняя дата", "Даты, записанные как текст", "Строки без магазина", "Строки без категории",
                "Строки, где штуки есть, а денег нет", "Выручка категорий, которых нет в списке отчёта", "Выручка магазинов, которых нет в списке отчёта",
                "Категории с отрицательной маржой за период", "Данные есть за весь период", "Данные есть за тот же период прошлого года"], yes="да", no="нет",
        how=["Как пользоваться шаблоном отчёта", None,
             "1. Данные: удалите строки примера и вставьте свои. Одна строка — один день или одна неделя категории в магазине. Для недельных данных ставьте первый день недели.",
             "2. Выручка — без НДС и за вычетом возвратов. Себестоимость — стоимость проданных штук. Скидка — сумма, на которую снизили обычную цену.",
             "3. Отчёт: задайте даты периода. Берите полные недели, например с понедельника по воскресенье.",
             "4. В жёлтых списках замените названия категорий и магазинов на свои, до 20 каждого. Они должны совпадать с данными.",
             "5. Выберите один магазин или категорию либо «Все». Таблицы тоже следуют за фильтром.",
             "6. Введите план выручки. Если плана нет, оставьте ячейку пустой.",
             "7. Проверка: загляните сюда перед отправкой отчёта. «Проверить» означает, что цифры могут быть неверны или требуют объяснения.",
             None, "Формулы",
             "Год назад = те же дни 364 дня назад, поэтому понедельник сравнивается с понедельником.",
             "Средняя цена = выручка / проданные штуки.",
             "Валовая маржа = (выручка - себестоимость) / выручка.",
             "Доля скидок = скидка / (выручка + скидка).",
             "Маржа и доля скидок сравниваются в процентных пунктах.",
             None, "Данные примера",
             "Retail Transactions and Stocks Data, Jimmy Smith, Zenodo, CC BY 4.0: https://zenodo.org/records/19784493. 338 товаров сети одежды и обуви; автор не называет компанию, страну и валюту и не пишет, менялись ли цифры. Строки сложены по неделям, категориям и магазинам и округлены.",
             "В примере намеренно оставлена странность источника: в категории CAT-11 один товар продавали дешевле себестоимости.",
             None, "Статья с интерактивным отчётом: https://www.tatsianabandziuk.com/ru/blog/dashbord-prodazh-power-bi"],
        err="Введите дату", errn="Введите число от нуля"),
}


def build(t):
    wb = Workbook()
    rep, data, chk, weeks, how = wb.active, *(wb.create_sheet() for _ in range(4))
    for ws, name in zip((rep, data, chk, weeks, how), t["sheets"]):
        ws.title = name
        ws.sheet_view.showGridLines = False

    def put(ws, ref, value, fmt=None, bold=False, color=None, fill=None, box=False, size=11, wrap=False, center=False):
        c = ws[ref]
        c.value = value
        c.font = Font(name="Calibri", size=size, bold=bold, color=color)
        if fmt: c.number_format = fmt
        if fill: c.fill = fill
        if box: c.border = BOX
        if wrap or center: c.alignment = Alignment(wrap_text=wrap, vertical="center", horizontal="center" if center else None)
        return c

    def head(ws, row, labels, col=1, height=32):
        for i, label in enumerate(labels):
            put(ws, f"{get_column_letter(col + i)}{row}", label, bold=True, color="FFFFFF", fill=HEAD, box=True, wrap=True, center=True)
        ws.row_dimensions[row].height = height

    NUM, MONEY, PCT = "#,##0", "#,##0.00", "0.0%"
    CHANGE, POINTS = "+0.0%;-0.0%;0.0%", f'+0.0" {t["pts"]}";-0.0" {t["pts"]}";0.0" {t["pts"]}"'
    D = {k: f"'{t['sheets'][1]}'!${c}:${c}" for k, c in zip(("date", "store", "cat", "units", "sales", "cost", "disc"), "ABCDEFG")}
    START, END, STORE, CAT, PLAN = (f"$B${r}" for r in range(4, 9))
    ANY = lambda cell: f'IF({cell}="{t["all"]}","<>",{cell})'

    def total(what, back=0, store=None, cat=None):
        shift = f"-{back}" if back else ""
        return (f'SUMIFS({D[what]},{D["date"]},">="&{START}{shift},{D["date"]},"<="&{END}{shift},'
                f'{D["store"]},{store or ANY(STORE)},{D["cat"]},{cat or ANY(CAT)})')

    # ---- 1. report
    put(rep, "A1", t["title"], bold=True, color=GREEN, size=15)
    put(rep, "A2", t["sub"], color=MUTED)
    first = date.fromisoformat(SAMPLE["start"])
    for i, (label, v) in enumerate(zip(t["inputs"], (first + timedelta(weeks=52), first + timedelta(weeks=104, days=-1), t["all"], t["all"], None))):
        put(rep, f"A{4 + i}", label)
        put(rep, f"B{4 + i}", v, t["date"] if i < 2 else NUM if i == 4 else None, fill=INPUT, box=True).alignment = Alignment(horizontal="right")
    for r in (4, 5):
        put(rep, f"C{r}", t["ly"], color=MUTED).alignment = Alignment(horizontal="left", indent=1)
        put(rep, f"D{r}", f'=B{r}-364', t["date"], color=MUTED)

    head(rep, 10, t["kpi"])
    S = lambda what, back: total(what, back)
    formulas = [lambda b: S("sales", b), lambda b: S("units", b), lambda b: f'IFERROR({S("sales", b)}/{S("units", b)},"")',
                lambda b: f'IFERROR(1-{S("cost", b)}/{S("sales", b)},"")', lambda b: f'IFERROR({S("disc", b)}/({S("sales", b)}+{S("disc", b)}),"")']
    for i, (name, f) in enumerate(zip(t["kpis"], formulas)):
        r, share = 11 + i, i > 2
        fmt = PCT if share else MONEY if i == 2 else NUM
        put(rep, f"A{r}", name, bold=True, box=True)
        put(rep, f"B{r}", "=" + f(0), fmt, bold=True, color=GREEN, box=True, size=13)
        put(rep, f"C{r}", "=" + f(364), fmt, box=True)
        put(rep, f"D{r}", f'=IF(OR(B{r}="",C{r}=""),"",(B{r}-C{r})*100)' if share else f'=IF(OR(B{r}="",C{r}="",C{r}=0),"",B{r}/C{r}-1)', POINTS if share else CHANGE, box=True)
        put(rep, f"E{r}", f'=IF({PLAN}="","",{PLAN})' if i == 0 else None, NUM, box=True)
        put(rep, f"F{r}", f'=IF(OR({PLAN}="",{PLAN}=0),"",B{r}/{PLAN}-1)' if i == 0 else None, CHANGE, box=True)

    top = 18
    head(rep, top, t["cat"])
    head(rep, top, t["store"], col=10)
    a, z = top + 1, top + LIST
    stores = [*SAMPLE["stores"], t["others"]]
    for i in range(LIST):
        r = a + i
        put(rep, f"A{r}", SAMPLE["categories"][i] if i < len(SAMPLE["categories"]) else None, fill=INPUT, box=True)
        put(rep, f"J{r}", stores[i] if i < len(stores) else None, fill=INPUT, box=True)
        # The filter of the other table applies; the table's own filter keeps only the chosen row.
        cat = lambda what, b=0: f'IF(OR({CAT}="{t["all"]}",{CAT}=$A{r}),{total(what, b, cat=f"$A{r}")},0)'
        sto = lambda what, b=0: f'IF(OR({STORE}="{t["all"]}",{STORE}=$J{r}),{total(what, b, store=f"$J{r}")},0)'
        on = lambda name, f: f'=IF(${name}{r}="","",{f})'
        for col, f, fmt in (("B", cat("sales"), NUM), ("C", cat("sales", 364), NUM), ("D", f'IF(C{r}=0,"",B{r}/C{r}-1)', CHANGE), ("E", cat("units"), NUM),
                            ("F", f'IF(B{r}=0,"",1-{cat("cost")}/B{r})', PCT), ("G", f'IFERROR({cat("disc")}/(B{r}+{cat("disc")}),"")', PCT), ("H", f'IF($B$11=0,"",B{r}/$B$11)', PCT)):
            put(rep, f"{col}{r}", on("A", f), fmt, box=True)
        for col, f, fmt in (("K", sto("sales"), NUM), ("L", sto("sales", 364), NUM), ("M", f'IF(L{r}=0,"",K{r}/L{r}-1)', CHANGE), ("N", f'IF(K{r}=0,"",1-{sto("cost")}/K{r})', PCT)):
            put(rep, f"{col}{r}", on("J", f), fmt, box=True)
    for col, key in (("A", "B"), ("J", "K")):
        put(rep, f"{col}{z + 1}", t["rest"], color=MUTED)
        put(rep, f"{key}{z + 1}", f"=$B$11-SUM({key}{a}:{key}{z})", NUM, color=MUTED)
    red = Font(bold=True, color="B3261E")
    for area in (f"F{a}:F{z}", f"N{a}:N{z}"):
        rep.conditional_formatting.add(area, FormulaRule(formula=[f'AND(ISNUMBER({area.split(":")[0]}),{area.split(":")[0]}<0)'], font=red))
    for area in (f"B{z + 1}", f"K{z + 1}"):
        rep.conditional_formatting.add(area, FormulaRule(formula=[f"ABS({area})>0.5"], font=red))

    # ---- 2. data
    head(data, 1, t["data"], height=24)
    for i, (w, c, s, u, v, k, d) in enumerate(SAMPLE["rows"]):
        for col, value, fmt in zip("ABCDEFG", (first + timedelta(weeks=w), SAMPLE["categories"][c], None, u, v, k, d), (t["date"], None, None, NUM, NUM, NUM, NUM)):
            if col == "B": value = stores[s]
            if col == "C": value = SAMPLE["categories"][c]
            x = data[f"{col}{i + 2}"]
            x.value = value
            if fmt: x.number_format = fmt
    data.freeze_panes = "A2"
    data.auto_filter.ref = f"A1:G{len(SAMPLE['rows']) + 1}"
    for col, w in zip("ABCDEFG", (13, 20, 16, 10, 15, 15, 12)): data.column_dimensions[col].width = w

    # ---- 3. checks
    put(chk, "A1", t["ctitle"], bold=True, color=GREEN, size=15)
    head(chk, 3, t["chead"], height=24)
    R = f"'{t['sheets'][0]}'!"
    lo, hi = f"MIN({D['date']})", f"MAX({D['date']})"
    yes = lambda cond: f'=IF({cond},"{t["yes"]}","{t["no"]}")'
    rows = [(f"=COUNT({D['date']})", NUM, "{0}>0"), (f"={lo}", t["date"], None), (f"={hi}", t["date"], None),
            (f"=COUNTA({D['date']})-1-COUNT({D['date']})", NUM, "{0}=0"), (f"=COUNTA({D['date']})-COUNTA({D['store']})", NUM, "{0}=0"), (f"=COUNTA({D['date']})-COUNTA({D['cat']})", NUM, "{0}=0"),
            (f'=COUNTIFS({D["units"]},">0",{D["sales"]},"<=0")', NUM, "{0}=0"),
            (f"={R}B{z + 1}", NUM, "ABS({0})<0.5"), (f"={R}K{z + 1}", NUM, "ABS({0})<0.5"), (f'=COUNTIF({R}F{a}:F{z},"<0")', NUM, "{0}=0"),
            # Weekly rows carry the first day of the week, so the last date may be up to six days before the end.
            (yes(f"AND({R}{START}>={lo},{R}{END}<={hi}+6)"), None, f'{{0}}="{t["yes"]}"'), (yes(f"{R}{START}-364>={lo}"), None, f'{{0}}="{t["yes"]}"')]
    for i, (name, (f, fmt, test)) in enumerate(zip(t["checks"], rows)):
        r = 4 + i
        put(chk, f"A{r}", name, box=True)
        put(chk, f"B{r}", f, fmt, box=True).alignment = Alignment(horizontal="right")
        put(chk, f"C{r}", f'=IF({test.format(f"B{r}")},"{t["ok"]}","{t["bad"]}")' if test else None, box=True, bold=True, color=GREEN)
    chk.conditional_formatting.add("A4:C15", FormulaRule(formula=[f'$C4="{t["bad"]}"'], fill=PatternFill("solid", bgColor="F6D9C4"), font=red))
    for col, w in zip("ABC", (62, 16, 14)): chk.column_dimensions[col].width = w

    # ---- 4. weeks for the chart, and the lists for the two filters
    head(weeks, 1, t["weeks"], height=24)
    head(weeks, 1, [t["store"][0], t["cat"][0]], col=5, height=24)
    week = lambda r, back: (f'SUMIFS({D["sales"]},{D["date"]},">="&$A{r}-{back},{D["date"]},"<="&$A{r}+6-{back},{D["store"]},{ANY(R + STORE)},{D["cat"]},{ANY(R + CAT)})')
    for i in range(52):
        r = 2 + i
        put(weeks, f"A{r}", f"={R}{END}-6-7*{51 - i}", t["date"])
        put(weeks, f"B{r}", f"=IF($A{r}+6<{lo},NA(),{week(r, 0)})", NUM)
        put(weeks, f"C{r}", f"=IF($A{r}-364+6<{lo},NA(),{week(r, 364)})", NUM)
    weeks.conditional_formatting.add("B2:C53", FormulaRule(formula=["ISNA(B2)"], font=Font(color="BBBBBB")))
    put(weeks, "E2", t["all"]); put(weeks, "F2", t["all"])
    for i in range(LIST):
        put(weeks, f"E{3 + i}", f'=IF({R}J{a + i}="","",{R}J{a + i})')
        put(weeks, f"F{3 + i}", f'=IF({R}A{a + i}="","",{R}A{a + i})')
    for col, w in zip("ABCEF", (14, 14, 16, 20, 16)): weeks.column_dimensions[col].width = w

    chart = LineChart()
    chart.title, chart.height, chart.width = t["chart"], 7.6, 21
    chart.add_data(Reference(weeks, min_col=2, max_col=3, min_row=1, max_row=53), titles_from_data=True)
    chart.set_categories(Reference(weeks, min_col=1, min_row=2, max_row=53))
    for line, color, dash in zip(chart.series, (GREEN, "C08A3E"), (None, "dash")):
        line.graphicalProperties.line.solidFill, line.graphicalProperties.line.width, line.smooth = color, 25000, False
        if dash: line.graphicalProperties.line.dashStyle = dash
    chart.legend.position = "b"
    chart.x_axis.number_format, chart.x_axis.tickLblSkip, chart.y_axis.number_format = t["date"], 8, "#,##0"
    chart.x_axis.delete = chart.y_axis.delete = False
    rep.add_chart(chart, "H2")

    # ---- validation, widths, print
    def valid(refs, message, **kw):
        v = DataValidation(allow_blank=True, showErrorMessage=True, error=message, **kw)
        rep.add_data_validation(v)
        for x in refs: v.add(x)
    valid(["B4:B5"], t["err"], type="date", operator="greaterThan", formula1="36526")
    valid(["B6"], t["store"][0], type="list", formula1=f"'{t['sheets'][3]}'!$E$2:$E${2 + LIST}")
    valid(["B7"], t["cat"][0], type="list", formula1=f"'{t['sheets'][3]}'!$F$2:$F${2 + LIST}")
    valid(["B8"], t["errn"], type="decimal", operator="greaterThanOrEqual", formula1="0")
    for i in range(14): rep.column_dimensions[get_column_letter(i + 1)].width = {0: 26, 1: 17, 8: 3, 9: 20}.get(i, 14)
    how.column_dimensions["A"].width = 118
    for i, line in enumerate(t["how"]):
        if line: put(how, f"A{i + 1}", line, bold=len(line) < 45, color=GREEN if len(line) < 45 else None, wrap=True, size=15 if i == 0 else 11)
    for ws in (rep, data, chk, weeks, how):
        ws.page_setup.orientation = "portrait" if ws is how else "landscape"
        ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = 1, 0
        ws.sheet_properties.pageSetUpPr.fitToPage = True
    data.print_title_rows = "1:1"
    wb.properties.creator = "Tatsiana Bandziuk"
    wb.properties.title = t["title"]
    wb.save(f"public/downloads/{t['file']}.xlsx")


for t in T.values(): build(t)
