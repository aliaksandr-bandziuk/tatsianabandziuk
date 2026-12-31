"""Builds the store KPI workbooks (EN, PL, RU) in public/downloads.

    python3 scripts/templates/build_store_kpi.py
    soffice --headless --convert-to xlsx --outdir <dir> public/downloads/<file>.xlsx

openpyxl writes formulas without results, and Excel shows them empty in Protected View, so the published files are
these ones opened and saved once more. The example is the one from the calculator: STORE_KPI_SAMPLE in calculators.ts.
"""
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

GREEN, MUTED, RED = "0F5C4A", "5B645E", "B3261E"
HEAD, INPUT = (PatternFill("solid", fgColor=c) for c in (GREEN, "FFF9E5"))
LINE = Side(style="thin", color="DCDAD3")
BOX = Border(left=LINE, right=LINE, top=LINE, bottom=LINE)
ROWS = 200
NUM, MONEY, PCT, SIGNED = "#,##0", "#,##0.00", "0.0%", '+#,##0;-#,##0;0'
SAMPLE = [(6000, 1200, 2400, 120000, 4500, 945, 1890, 98280), (6000, 600, 900, 36000, 9500, 1000, 1600, 62400), (3000, 750, 1800, 45000, 3200, 832, 2080, 49920)]

T = {
    "en": dict(
        file="store-kpi-template", sheets=["Report", "Stores", "How to use"], names=["City centre", "Shopping centre", "Outlet"],
        title="Store KPIs: two periods compared", sub="Fill in the yellow columns of the Stores sheet. The figures are an invented example.",
        kpi=["All stores with both periods", "Before", "Now", "Change"], rows=["Net sales", "Visitors", "Transactions", "Units", "Conversion", "UPT, units per transaction", "AUR, average unit retail", "ATV, average transaction value"],
        why="What changed the sales", cols=["Factor", "All stores as one", "Every store separately"], factors=["Visitors", "Conversion", "UPT", "AUR"], opened="Stores without one of the periods", total="Change in sales",
        reading=["The two columns point the same way.", "The two columns disagree about at least one factor. Trust the second one: visitors moved between stores."],
        checks="Checks: all must be 0", check=["Factors of every store minus the change in sales", "Stores listed twice", "Stores with more transactions than visitors", "Stores with fewer units than transactions", "Rows with sales but without a store name"],
        before="before", now="now", store="Store", raw=["Visitors", "Transactions", "Units", "Net sales"],
        calc=["Conversion before", "Conversion now", "UPT before", "UPT now", "AUR before", "AUR now", "ATV before", "ATV now", "Change in sales", "Helper: mean sales", "From visitors", "From conversion", "From UPT", "From AUR", "Conversion: smallest real change, points", "Conversion changed?", "Worth of +1 point of conversion", "Worth of +0.1 UPT"],
        signals=["up", "down", "may be chance", "no comparison"],
        how=["How to use the store KPI template", None,
             "1. Stores: clear the yellow columns and paste your own rows, up to 200. Take two periods of the same length with the same weekdays, for example the same four weeks of two years.",
             "2. Visitors come from the door counter, without staff. Transactions are sales only, without refunds. Units and net sales are after returns, without bags, gift cards and VAT.",
             "3. Report: look first at the column where every store is calculated separately. The first column treats all stores as one and changes when visitors move from one store to another.",
             "4. A store that was open in one period only stays in the list. It gets no factors and has its own line in the report.",
             "5. Look at the checks at the bottom of the report. All of them must be 0.",
             None, "Formulas",
             "Conversion = transactions / visitors. UPT = units / transactions. AUR = net sales / units. ATV = net sales / transactions = UPT x AUR.",
             "Mean sales = (sales now - sales before) / LN(sales now / sales before). If sales did not change, it is the sales themselves.",
             "Part of a factor = mean sales x LN(factor now / factor before). The four parts add up to the change in sales, and their order does not matter.",
             "Smallest real change = 1.96 x square root of (c1 x (1 - c1) / visitors before + c2 x (1 - c2) / visitors now), where c1 and c2 are the two conversion rates. A smaller change may be chance. Groups of visitors make the real limit a little higher.",
             "Worth of +1 point = visitors now x 1% x ATV now. Worth of +0.1 UPT = transactions now x 0.1 x AUR now. Both are upper limits.",
             None, "Article with a calculator: https://www.tatsianabandziuk.com/blog/atv-upt-aur-conversion-rate-retail"]),
    "pl": dict(
        file="wskazniki-sprzedazy-sklepu-szablon", sheets=["Raport", "Sklepy", "Instrukcja"], names=["Centrum miasta", "Galeria handlowa", "Outlet"],
        title="Wskaźniki sprzedaży sklepów: porównanie dwóch okresów", sub="Wypełnij żółte kolumny arkusza Sklepy. Liczby są wymyślonym przykładem.",
        kpi=["Wszystkie sklepy z oboma okresami", "Wcześniej", "Teraz", "Zmiana"], rows=["Sprzedaż netto", "Wejścia", "Paragony", "Sztuki", "Konwersja", "UPT, sztuki na paragon", "AUR, średnia cena sztuki", "ATV, średni paragon"],
        why="Co zmieniło sprzedaż", cols=["Czynnik", "Wszystkie sklepy razem", "Każdy sklep osobno"], factors=["Wejścia", "Konwersja", "UPT", "AUR"], opened="Sklepy bez jednego z okresów", total="Zmiana sprzedaży",
        reading=["Obie kolumny wskazują ten sam kierunek.", "Kolumny różnią się kierunkiem co najmniej jednego czynnika. Ważniejsza jest druga: klienci przesunęli się między sklepami."],
        checks="Kontrola: wszędzie musi być 0", check=["Czynniki każdego sklepu minus zmiana sprzedaży", "Sklepy wpisane dwa razy", "Sklepy, w których paragonów jest więcej niż wejść", "Sklepy, w których sztuk jest mniej niż paragonów", "Wiersze ze sprzedażą bez nazwy sklepu"],
        before="wcześniej", now="teraz", store="Sklep", raw=["Wejścia", "Paragony", "Sztuki", "Sprzedaż netto"],
        calc=["Konwersja wcześniej", "Konwersja teraz", "UPT wcześniej", "UPT teraz", "AUR wcześniej", "AUR teraz", "ATV wcześniej", "ATV teraz", "Zmiana sprzedaży", "Pomocnicza: średnia sprzedaż", "Wpływ wejść", "Wpływ konwersji", "Wpływ UPT", "Wpływ AUR", "Konwersja: najmniejsza prawdziwa zmiana, punkty", "Czy konwersja się zmieniła?", "Wartość +1 punktu konwersji", "Wartość +0,1 UPT"],
        signals=["wzrost", "spadek", "może to przypadek", "brak porównania"],
        how=["Jak korzystać z szablonu wskaźników sprzedaży", None,
             "1. Sklepy: wyczyść żółte kolumny i wklej własne wiersze, najwyżej 200. Oba okresy muszą mieć tę samą długość i te same dni tygodnia, na przykład te same cztery tygodnie w dwóch latach.",
             "2. Wejścia pochodzą z licznika, bez pracowników. Paragony to tylko sprzedaż, bez dokumentów zwrotu. Sztuki i sprzedaż netto są po zwrotach, bez toreb, kart podarunkowych i VAT.",
             "3. Raport: najpierw patrz na kolumnę, w której każdy sklep liczy się osobno. Pierwsza kolumna traktuje wszystkie sklepy jak jeden i zmienia się, gdy klienci przechodzą z jednego sklepu do drugiego.",
             "4. Sklep otwarty tylko w jednym okresie zostaje na liście. Nie ma podziału na czynniki i ma w raporcie osobny wiersz.",
             "5. Sprawdź kontrolę na dole raportu. Wszędzie musi być 0.",
             None, "Wzory",
             "Konwersja = paragony / wejścia. UPT = sztuki / paragony. AUR = sprzedaż netto / sztuki. ATV = sprzedaż netto / paragony = UPT x AUR.",
             "Średnia sprzedaż = (sprzedaż teraz - wcześniej) / LN(sprzedaż teraz / wcześniej). Jeśli sprzedaż się nie zmieniła, jest to po prostu ta sprzedaż.",
             "Wpływ czynnika = średnia sprzedaż x LN(czynnik teraz / wcześniej). Cztery części dają razem zmianę sprzedaży, a ich kolejność nie ma znaczenia.",
             "Najmniejsza prawdziwa zmiana = 1,96 x pierwiastek z (c1 x (1 - c1) / wejścia wcześniej + c2 x (1 - c2) / wejścia teraz), gdzie c1 i c2 to obie konwersje. Mniejsza zmiana może być przypadkiem. Osoby przychodzące w grupach nieco podnoszą tę granicę.",
             "Wartość +1 punktu = wejścia teraz x 1% x ATV teraz. Wartość +0,1 UPT = paragony teraz x 0,1 x AUR teraz. Obie liczby to górna granica.",
             None, "Artykuł z kalkulatorem: https://www.tatsianabandziuk.com/pl/blog/wskazniki-sprzedazy-w-sklepie"]),
    "ru": dict(
        file="pokazateli-magazina-shablon", sheets=["Отчёт", "Магазины", "Инструкция"], names=["Центр города", "Торговый центр", "Аутлет"],
        title="Показатели магазинов: сравнение двух периодов", sub="Заполните жёлтые столбцы листа «Магазины». Цифры — выдуманный пример.",
        kpi=["Все магазины с обоими периодами", "Раньше", "Сейчас", "Изменение"], rows=["Выручка", "Посетители", "Чеки", "Штуки", "Конверсия", "UPT, товаров в чеке", "AUR, средняя цена товара", "ATV, средний чек"],
        why="Что изменило выручку", cols=["Фактор", "Все магазины как один", "Каждый магазин отдельно"], factors=["Посетители", "Конверсия", "Товаров в чеке", "Средняя цена"], opened="Магазины без одного из периодов", total="Изменение выручки",
        reading=["Оба столбца показывают одно направление.", "Столбцы расходятся хотя бы по одному фактору. Верьте второму: посетители перешли из одних магазинов в другие."],
        checks="Проверка: везде должен быть 0", check=["Факторы каждого магазина минус изменение выручки", "Магазины, записанные дважды", "Магазины, где чеков больше, чем посетителей", "Магазины, где штук меньше, чем чеков", "Строки с выручкой без названия магазина"],
        before="раньше", now="сейчас", store="Магазин", raw=["Посетители", "Чеки", "Штуки", "Выручка"],
        calc=["Конверсия раньше", "Конверсия сейчас", "UPT раньше", "UPT сейчас", "Средняя цена раньше", "Средняя цена сейчас", "Средний чек раньше", "Средний чек сейчас", "Изменение выручки", "Вспомогательный: средняя выручка", "Вклад посетителей", "Вклад конверсии", "Вклад UPT", "Вклад цены", "Конверсия: наименьшее настоящее изменение, пункты", "Конверсия изменилась?", "Сколько стоит +1 пункт конверсии", "Сколько стоит +0,1 UPT"],
        signals=["выросла", "упала", "может быть случайность", "нет сравнения"],
        how=["Как пользоваться шаблоном показателей магазина", None,
             "1. Магазины: очистите жёлтые столбцы и вставьте свои строки, не больше 200. Оба периода должны быть одной длины и с одинаковыми днями недели, например одни и те же четыре недели двух лет.",
             "2. Посетители — из счётчика, без сотрудников. Чеки — только чеки продажи, без чеков возврата. Штуки и выручка — после возвратов, без пакетов, подарочных карт и НДС.",
             "3. Отчёт: сначала смотрите на столбец, где каждый магазин посчитан отдельно. Первый столбец считает все магазины одним и меняется, когда посетители переходят из одного магазина в другой.",
             "4. Магазин, который работал только в одном периоде, остаётся в списке. Факторы для него не считаются, в отчёте у него отдельная строка.",
             "5. Посмотрите на проверку внизу отчёта. Везде должен быть 0.",
             None, "Формулы",
             "Конверсия = чеки / посетители. UPT = штуки / чеки. AUR = выручка / штуки. ATV = выручка / чеки = UPT x AUR.",
             "Средняя выручка = (выручка сейчас - раньше) / LN(выручка сейчас / раньше). Если выручка не изменилась, это сама выручка.",
             "Вклад фактора = средняя выручка x LN(фактор сейчас / раньше). Четыре части складываются в изменение выручки, порядок не важен.",
             "Наименьшее настоящее изменение = 1,96 x корень из (c1 x (1 - c1) / посетители раньше + c2 x (1 - c2) / посетители сейчас), где c1 и c2 — две конверсии. Меньшее изменение может быть случайным. Из-за компаний настоящая граница немного выше.",
             "Стоимость +1 пункта = посетители сейчас x 1% x средний чек сейчас. Стоимость +0,1 UPT = чеки сейчас x 0,1 x средняя цена сейчас. Обе цифры — верхняя граница.",
             None, "Статья с калькулятором: https://www.tatsianabandziuk.com/ru/blog/srednij-chek-upt-konversiya-magazina"]),
}


def build(t):
    wb = Workbook()
    rep, st, how = wb.active, wb.create_sheet(), wb.create_sheet()
    for ws, name in zip((rep, st, how), t["sheets"]): ws.title, ws.sheet_view.showGridLines = name, False

    def put(ws, ref, value, fmt=None, bold=False, color=None, fill=None, box=False, size=11, wrap=False):
        c = ws[ref]
        c.value, c.font = value, Font(name="Calibri", size=size, bold=bold, color=color)
        if fmt: c.number_format = fmt
        if fill: c.fill = fill
        if box: c.border = BOX
        if wrap: c.alignment = Alignment(wrap_text=True, vertical="center")

    def head(ws, row, labels, height):
        for i, label in enumerate(labels):
            put(ws, f"{get_column_letter(1 + i)}{row}", label, bold=True, color="FFFFFF", fill=HEAD, box=True)
            ws[f"{get_column_letter(1 + i)}{row}"].alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        ws.row_dimensions[row].height = height

    S = f"'{t['sheets'][1]}'!"
    end = ROWS + 1
    SR = lambda c: f"{S}${c}$2:${c}${end}"

    # ---- stores: A name, B-E before, F-I now, J-Q figures, R change, S mean sales, T-W factors, X-Y chance, Z-AA worth
    head(st, 1, [t["store"], *(f"{x}, {t[k]}" for k in ("before", "now") for x in t["raw"]), *t["calc"]], 78)
    up, down, luck, none = t["signals"]
    for i in range(ROWS):
        r, x = i + 2, [t["names"][i], *SAMPLE[i]] if i < len(SAMPLE) else [None] * 9
        for col, v in zip("ABCDEFGHI", x): put(st, f"{col}{r}", v, None if col == "A" else NUM, fill=INPUT, box=True)
        full = f"COUNTIF(B{r}:I{r},\">0\")=8"
        ratio = lambda a, b: f'=IF(N({b}{r})>0,N({a}{r})/{b}{r},"")'
        for col, f, fmt in (
            ("J", ratio("C", "B"), PCT), ("K", ratio("G", "F"), PCT), ("L", ratio("D", "C"), MONEY), ("M", ratio("H", "G"), MONEY),
            ("N", ratio("E", "D"), MONEY), ("O", ratio("I", "H"), MONEY), ("P", ratio("E", "C"), MONEY), ("Q", ratio("I", "G"), MONEY),
            ("R", f'=IF(COUNT(B{r}:I{r})=0,"",N(I{r})-N(E{r}))', SIGNED),
            ("S", f'=IF({full},IF(E{r}=I{r},E{r},(I{r}-E{r})/LN(I{r}/E{r})),"")', NUM),
            ("T", f'=IF({full},S{r}*LN(F{r}/B{r}),"")', SIGNED), ("U", f'=IF({full},S{r}*LN(K{r}/J{r}),"")', SIGNED),
            ("V", f'=IF({full},S{r}*LN(M{r}/L{r}),"")', SIGNED), ("W", f'=IF({full},S{r}*LN(O{r}/N{r}),"")', SIGNED),
            ("X", f'=IF({full},196*SQRT(J{r}*MAX(0,1-J{r})/B{r}+K{r}*MAX(0,1-K{r})/F{r}),"")', "0.0"),
            ("Y", f'=IF({full},IF(ABS(K{r}-J{r})*100>X{r},IF(K{r}>J{r},"{up}","{down}"),"{luck}"),IF(COUNT(B{r}:I{r})=0,"","{none}"))', None),
            ("Z", f'=IF(AND(N(F{r})>0,N(G{r})>0),F{r}*0.01*Q{r},"")', NUM), ("AA", f'=IF(AND(N(G{r})>0,N(H{r})>0),G{r}*0.1*O{r},"")', NUM)):
            put(st, f"{col}{r}", f, fmt, box=True)
    st.freeze_panes = "B2"
    st.auto_filter.ref = f"A1:AA{end}"
    st.column_dimensions["A"].width = 24
    for i in range(2, 28): st.column_dimensions[get_column_letter(i)].width = 22 if i == 25 else 14.5

    # ---- report
    put(rep, "A1", t["title"], bold=True, color=GREEN, size=15)
    put(rep, "A2", t["sub"], color=MUTED)
    head(rep, 4, t["kpi"], 24)
    both = lambda c: f'=SUMIFS({SR(c)},{SR("S")},">0")'  # only stores with all figures in both periods
    for r, (name, src) in enumerate(zip(t["rows"], (("E", "I"), ("B", "F"), ("C", "G"), ("D", "H"), (7, 6), (8, 7), (5, 8), (5, 7))), 5):
        put(rep, f"A{r}", name, bold=r == 5, box=True)
        fmt = PCT if r == 9 else NUM if r < 9 else MONEY
        for col, k in (("B", 0), ("C", 1)):
            put(rep, f"{col}{r}", both(src[k]) if r < 9 else f"=IFERROR({col}{src[0]}/{col}{src[1]},0)", fmt, bold=True, color=GREEN, box=True)
        put(rep, f"D{r}", f'=TEXT((C9-B9)*100,"+0.0;-0.0;0.0")' if r == 9 else f"=IFERROR(C{r}/B{r}-1,0)", "+0.0%;-0.0%;0.0%", box=True)
    # Points, not per cent: conversion is a share already.
    put(rep, "D9", "=(C9-B9)*100", {"en": '+0.0" pp";-0.0" pp";0.0" pp"', "pl": '+0.0" p.p.";-0.0" p.p.";0.0" p.p."', "ru": '+0.0" п.п.";-0.0" п.п.";0.0" п.п."'}[t["lang"]], box=True)

    put(rep, "A15", t["why"], bold=True)
    head(rep, 16, t["cols"], 24)
    mean = "IF(B5=C5,B5,(C5-B5)/LN(C5/B5))"
    for i, (name, src, col) in enumerate(zip(t["factors"], (6, 9, 10, 11), "TUVW")):
        r = 17 + i
        put(rep, f"A{r}", name, box=True)
        put(rep, f"B{r}", f"=IFERROR({mean}*LN(C{src}/B{src}),0)", SIGNED, box=True)
        put(rep, f"C{r}", f"=SUM({SR(col)})", SIGNED, bold=True, color=GREEN, box=True)
    left = f"=SUM({SR('R')})-(C5-B5)"
    put(rep, "A21", t["opened"], box=True); put(rep, "A22", t["total"], bold=True, box=True)
    for col in "BC":
        put(rep, f"{col}21", left, SIGNED, box=True); put(rep, f"{col}22", f"=SUM({col}17:{col}21)", SIGNED, bold=True, box=True)
    put(rep, "A23", f'=IF(SUMPRODUCT((B17:B20*C17:C20<0)*((ABS(B17:B20)>B5*0.005)+(ABS(C17:C20)>B5*0.005)>0))>0,"{t["reading"][1]}","{t["reading"][0]}")', color=MUTED)

    put(rep, "A25", t["checks"], bold=True)
    A = SR("A")
    for i, (name, f) in enumerate(zip(t["check"], (
        "=ROUND(SUM(C17:C20)-(C5-B5),0)", f'=SUMPRODUCT(({A}<>"")*(COUNTIF({A},{A}&"")>1))',
        f'=SUMPRODUCT(({SR("S")}<>"")*(({SR("C")}>{SR("B")})+({SR("G")}>{SR("F")})>0))', f'=SUMPRODUCT(({SR("S")}<>"")*(({SR("D")}<{SR("C")})+({SR("H")}<{SR("G")})>0))',
        f'=SUMPRODUCT(({A}="")*({SR("E")}+{SR("I")}>0))'))):
        put(rep, f"A{26 + i}", name, color=MUTED, box=True, wrap=True); put(rep, f"B{26 + i}", f, NUM, box=True)
    rep.conditional_formatting.add("B26:B30", FormulaRule(formula=["B26<>0"], font=Font(bold=True, color=RED)))
    for col, w in zip("ABCD", (50, 24, 26, 16)): rep.column_dimensions[col].width = w

    chart = BarChart()
    chart.type, chart.gapWidth, chart.overlap, chart.title, chart.height, chart.width = "col", 60, -5, t["why"], 9.5, 19
    chart.add_data(Reference(rep, min_col=2, max_col=3, min_row=16, max_row=20), titles_from_data=True)
    chart.set_categories(Reference(rep, min_col=1, min_row=17, max_row=20))
    for series, color in zip(chart.series, ("B9C4BD", GREEN)):
        series.graphicalProperties.solidFill = color
        series.graphicalProperties.line.noFill = True
        series.invertIfNegative = False
    chart.legend.position = "b"
    chart.y_axis.number_format, chart.x_axis.delete, chart.y_axis.delete, chart.x_axis.tickLblPos = "#,##0", False, False, "low"
    rep.add_chart(chart, "F4")

    how.column_dimensions["A"].width = 118
    for i, line in enumerate(t["how"]):
        title = line and len(line) < 60 and line[0] not in "0123456789" and not line.endswith(".")
        if line: put(how, f"A{i + 1}", line, bold=title, color=GREEN if title else None, wrap=True, size=15 if i == 0 else 11)
    for ws in (rep, st, how):
        ws.page_setup.orientation = "portrait" if ws is how else "landscape"
        ws.page_setup.fitToWidth, ws.page_setup.fitToHeight, ws.sheet_properties.pageSetUpPr.fitToPage = 1, 0, True
    st.print_title_rows = "1:1"
    wb.properties.creator, wb.properties.title = "Tatsiana Bandziuk", t["title"]
    wb.save(f"public/downloads/{t['file']}.xlsx")


for lang, t in T.items(): build({**t, "lang": lang})
