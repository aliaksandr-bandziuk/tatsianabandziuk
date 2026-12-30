"""Builds the price-volume-mix workbooks (EN, PL, RU) in public/downloads.

    python3 scripts/templates/build_pvm.py
    soffice --headless --convert-to xlsx --outdir <dir> public/downloads/<file>.xlsx

openpyxl writes formulas without results, and Excel shows them empty in Protected View, so the published files are
these ones opened and saved once more. pvm-sample.json: 338 products of the open data set, two periods of 52 weeks.
"""
import json
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

GREEN, MUTED = "0F5C4A", "5B645E"
HEAD, INPUT = (PatternFill("solid", fgColor=c) for c in (GREEN, "FFF9E5"))
LINE = Side(style="thin", color="DCDAD3")
BOX = Border(left=LINE, right=LINE, top=LINE, bottom=LINE)
ROWS, GROUPS = 1000, 30
SAMPLE = json.load(open("scripts/templates/pvm-sample.json", encoding="utf-8"))
SOURCE = "https://zenodo.org/records/19784493"

T = {
    "en": dict(
        file="price-volume-mix-template", sheets=["Result", "Data", "Groups", "How to use"],
        title="Price volume mix analysis: what changed the sales", sub="Paste your data into the yellow columns of the Data sheet. The figures are an example from open data.",
        head=["Step", "By product", "% of sales before", "By group", "% of sales before"],
        steps=["Sales before", "Volume", "Mix", "Price", "   of which ticket prices", "   of which discounts", "New", "Dropped", "Sales now", "Check: must be 0", "For comparison: price effect on units before"],
        kpi=["", "Before", "Now", "Change"], kpis=["Net sales", "Units sold", "Average price"], same="Prices of the same products",
        data=["Product", "Group", "Units before", "Sales before", "Units now", "Sales now", "Discounts before", "Discounts now", "Type", "Units now at old prices", "Price effect", "Units effect", "Of which ticket prices", "Price effect on units before"],
        kinds=["both", "new", "dropped"], groups=["Group", "Units before", "Sales before", "Units now", "Sales now", "Type", "Units now at old prices", "Price effect, by group", "Price effect, by product", "Price effect on units before, by group"],
        missing="Sales now of groups missing from this list", chart="From sales before to sales now, by product", series=["Base", "Total", "Up", "Down"],
        how=["How to use the price volume mix template", None,
             "1. Data: clear the yellow columns and paste your own rows, up to 1,000. One row is one product. If a product has several rows, add them up first, for example with a pivot table.",
             "2. Sales are net: after returns, without VAT or sales tax. Both periods must have the same length and the same weekdays.",
             "3. Leave units and sales empty in the period when the product was not sold. It will be counted as new or dropped.",
             "4. Discounts are the money taken off the ticket price. If you leave both columns empty, ignore the two lines under Price.",
             "5. Groups: type your groups into the yellow list, spelled as in the data.",
             "6. Result: the first column is calculated by product, the second by group. If they differ, trust the first: a price belongs to a product, not to a group.",
             None, "Formulas",
             "Volume = (units now - units before) x average price before. Only products sold in both periods.",
             "Mix = units now at old prices - units now x average price before.",
             "Price = sales now - units now at old prices. The line for comparison takes the units sold before instead: units before x (new price - old price).",
             "Ticket prices = the same, with discounts added back to sales. Discounts = price effect - ticket prices.",
             "New = sales of products that were not sold before. Dropped = minus the sales of products that are no longer sold.",
             None, "Example data",
             f"Retail Transactions and Stocks Data, Jimmy Smith, Zenodo, CC BY 4.0: {SOURCE}. 338 products of a clothing and footwear chain; their sales fade over time, so the fall does not describe the whole chain. The author does not name the company, country or currency, or say whether the figures were altered. We read the DSC_AMT column as the discount and added up two periods of 52 weeks: 1 January - 29 December 2024 and 30 December 2024 - 28 December 2025.",
             None, "Article with a calculator: https://www.tatsianabandziuk.com/blog/price-volume-mix-analysis"]),
    "pl": dict(
        file="analiza-sprzedazy-cena-ilosc-mix", sheets=["Wynik", "Dane", "Grupy", "Instrukcja"],
        title="Analiza sprzedaży: wpływ ceny, ilości i struktury", sub="Wklej swoje dane do żółtych kolumn arkusza Dane. Liczby są przykładem z otwartych danych.",
        head=["Krok", "Według produktu", "% wcześniejszej sprzedaży", "Według grupy", "% wcześniejszej sprzedaży"],
        steps=["Sprzedaż wcześniej", "Ilość", "Struktura (mix)", "Cena", "   w tym ceny regularne", "   w tym rabaty", "Nowe", "Wycofane", "Sprzedaż teraz", "Kontrola: musi być 0", "Dla porównania: wpływ ceny na sztukach wcześniej"],
        kpi=["", "Wcześniej", "Teraz", "Zmiana"], kpis=["Sprzedaż netto", "Sprzedane sztuki", "Średnia cena"], same="Ceny tych samych produktów",
        data=["Produkt", "Grupa", "Sztuki wcześniej", "Sprzedaż wcześniej", "Sztuki teraz", "Sprzedaż teraz", "Rabaty wcześniej", "Rabaty teraz", "Typ", "Sztuki teraz po starych cenach", "Wpływ ceny", "Wpływ sztuk", "W tym ceny regularne", "Wpływ ceny na sztukach wcześniej"],
        kinds=["oba", "nowy", "wycofany"], groups=["Grupa", "Sztuki wcześniej", "Sprzedaż wcześniej", "Sztuki teraz", "Sprzedaż teraz", "Typ", "Sztuki teraz po starych cenach", "Wpływ ceny, według grupy", "Wpływ ceny, według produktu", "Wpływ ceny na sztukach wcześniej, według grupy"],
        missing="Obecna sprzedaż grup, których nie ma na liście", chart="Od sprzedaży wcześniej do sprzedaży teraz, według produktu", series=["Podstawa", "Razem", "Wzrost", "Spadek"],
        how=["Jak korzystać z szablonu analizy sprzedaży", None,
             "1. Dane: wyczyść żółte kolumny i wklej własne wiersze, najwyżej 1000. Jeden wiersz to jeden produkt. Jeśli produkt ma kilka wierszy, najpierw je zsumuj, na przykład tabelą przestawną.",
             "2. Sprzedaż jest netto: po odjęciu zwrotów i bez VAT. Oba okresy muszą mieć tę samą długość i te same dni tygodnia.",
             "3. W okresie, w którym produktu nie było w sprzedaży, zostaw sztuki i sprzedaż puste. Produkt trafi do nowych albo wycofanych.",
             "4. Rabaty to kwota odjęta od ceny regularnej. Jeśli obie kolumny są puste, pomiń dwa wiersze pod ceną.",
             "5. Grupy: wpisz swoje grupy na żółtej liście, tak samo jak w danych.",
             "6. Wynik: pierwsza kolumna jest liczona według produktu, druga według grupy. Gdy się różnią, ważniejsza jest pierwsza: cenę ma produkt, a nie grupa.",
             None, "Wzory",
             "Ilość = (sztuki teraz - sztuki wcześniej) x wcześniejsza średnia cena. Tylko produkty sprzedawane w obu okresach.",
             "Struktura = sztuki teraz po starych cenach - sztuki teraz x wcześniejsza średnia cena.",
             "Cena = sprzedaż teraz - sztuki teraz po starych cenach. Wiersz dla porównania bierze wcześniejsze sztuki: sztuki wcześniej x (nowa cena - stara cena).",
             "Ceny regularne = to samo, ale z rabatami dodanymi do sprzedaży. Rabaty = wpływ ceny - ceny regularne.",
             "Nowe = sprzedaż produktów, których wcześniej nie było. Wycofane = minus sprzedaż produktów, których już nie ma.",
             None, "Dane przykładowe",
             f"Retail Transactions and Stocks Data, Jimmy Smith, Zenodo, CC BY 4.0: {SOURCE}. 338 produktów sieci z odzieżą i obuwiem; ich sprzedaż z czasem wygasa, więc spadek nie opisuje całej sieci. Autor nie podaje firmy, kraju ani waluty ani tego, czy liczby zmieniono. Kolumnę DSC_AMT potraktowano jako rabat. Zsumowano dwa okresy po 52 tygodnie: 1 stycznia - 29 grudnia 2024 i 30 grudnia 2024 - 28 grudnia 2025.",
             None, "Artykuł z kalkulatorem: https://www.tatsianabandziuk.com/pl/blog/analiza-sprzedazy-cena-ilosc-mix"]),
    "ru": dict(
        file="faktornyj-analiz-vyruchki", sheets=["Результат", "Данные", "Группы", "Как пользоваться"],
        title="Факторный анализ выручки: цена, объём и структура продаж", sub="Вставьте свои данные в жёлтые столбцы листа «Данные». Цифры — пример из открытых данных.",
        head=["Шаг", "По товарам", "% прежней выручки", "По группам", "% прежней выручки"],
        steps=["Выручка раньше", "Объём", "Структура (микс)", "Цена", "   в том числе обычные цены", "   в том числе скидки", "Новые", "Выведенные", "Выручка сейчас", "Проверка: должен быть 0", "Для сравнения: влияние цены на прежних штуках"],
        kpi=["", "Раньше", "Сейчас", "Изменение"], kpis=["Выручка", "Продано штук", "Средняя цена"], same="Цены тех же товаров",
        data=["Товар", "Группа", "Штуки раньше", "Выручка раньше", "Штуки сейчас", "Выручка сейчас", "Скидки раньше", "Скидки сейчас", "Тип", "Штуки сейчас по старым ценам", "Влияние цены", "Влияние штук", "В том числе обычные цены", "Влияние цены на прежних штуках"],
        kinds=["оба", "новый", "выведен"], groups=["Группа", "Штуки раньше", "Выручка раньше", "Штуки сейчас", "Выручка сейчас", "Тип", "Штуки сейчас по старым ценам", "Влияние цены, по группам", "Влияние цены, по товарам", "Влияние цены на прежних штуках, по группам"],
        missing="Нынешняя выручка групп, которых нет в списке", chart="От прежней выручки к нынешней, по товарам", series=["Основание", "Итог", "Рост", "Снижение"],
        how=["Как пользоваться шаблоном факторного анализа", None,
             "1. Данные: очистите жёлтые столбцы и вставьте свои строки, до 1000. Одна строка — один товар. Если у товара несколько строк, сначала сложите их, например сводной таблицей.",
             "2. Выручка — за вычетом возвратов и без НДС. Оба периода должны быть одной длины и с одинаковыми днями недели.",
             "3. Если в одном из периодов товар не продавался, оставьте штуки и выручку пустыми. Он попадёт в новые или выведенные.",
             "4. Скидки — сумма, на которую снизили обычную цену. Если оба столбца пустые, не смотрите на две строки под ценой.",
             "5. Группы: впишите свои группы в жёлтый список, точно как в данных.",
             "6. Результат: первый столбец посчитан по товарам, второй по группам. Если они расходятся, верьте первому: цена есть у товара, а не у группы.",
             None, "Формулы",
             "Объём = (штуки сейчас - штуки раньше) x прежняя средняя цена. Только товары, которые продавались в обоих периодах.",
             "Структура = штуки сейчас по старым ценам - штуки сейчас x прежняя средняя цена.",
             "Цена = выручка сейчас - штуки сейчас по старым ценам. Строка для сравнения берёт прежние штуки: штуки раньше x (новая цена - старая цена).",
             "Обычные цены = то же самое, но скидки прибавлены к выручке. Скидки = влияние цены - обычные цены.",
             "Новые = выручка товаров, которых раньше не было. Выведенные = минус выручка товаров, которых больше нет.",
             None, "Данные примера",
             f"Retail Transactions and Stocks Data, Jimmy Smith, Zenodo, CC BY 4.0: {SOURCE}. 338 товаров сети одежды и обуви; их продажи со временем затухают, поэтому падение не описывает всю сеть. Автор не называет компанию, страну и валюту и не пишет, менялись ли цифры. Столбец DSC_AMT принят за скидку. Сложены два периода по 52 недели: 1 января - 29 декабря 2024 и 30 декабря 2024 - 28 декабря 2025.",
             None, "Статья с калькулятором: https://www.tatsianabandziuk.com/ru/blog/faktornyj-analiz-vyruchki"]),
}
NUM, MONEY, SIGNED, PCT = "#,##0", "#,##0.00", "+#,##0;-#,##0;0", "+0.0%;-0.0%;0.0%"


def build(t):
    wb = Workbook()
    res, data, grp, how = wb.active, *(wb.create_sheet() for _ in range(3))
    for ws, name in zip((res, data, grp, how), t["sheets"]):
        ws.title, ws.sheet_view.showGridLines = name, False

    def put(ws, ref, value, fmt=None, bold=False, color=None, fill=None, box=False, size=11, wrap=False):
        c = ws[ref]
        c.value, c.font = value, Font(name="Calibri", size=size, bold=bold, color=color)
        if fmt: c.number_format = fmt
        if fill: c.fill = fill
        if box: c.border = BOX
        if wrap: c.alignment = Alignment(wrap_text=True, vertical="center")
        return c

    def head(ws, row, labels, height=32):
        for i, label in enumerate(labels):
            put(ws, f"{get_column_letter(1 + i)}{row}", label, bold=True, color="FFFFFF", fill=HEAD, box=True).alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        ws.row_dimensions[row].height = height

    both, new, gone = t["kinds"]
    # ---- data: one row per product
    head(data, 1, t["data"], 46)
    kind = lambda u0, s0, u1, s1: f'IF(AND(N({u0})>0,N({s0})>0),IF(AND(N({u1})>0,N({s1})>0),"{both}","{gone}"),"{new}")'
    for i in range(ROWS):
        r, row = i + 2, SAMPLE[i] if i < len(SAMPLE) else [None] * 8
        for col, v, fmt in zip("ABCDEFGH", row, (None, None, NUM, MONEY, NUM, MONEY, MONEY, MONEY)):
            c = data[f"{col}{r}"]
            c.value, c.fill = v or (None if col > "B" else v), INPUT
            if fmt: c.number_format = fmt
        for col, f in (("I", kind(f"C{r}", f"D{r}", f"E{r}", f"F{r}")), ("J", f'IF(I{r}="{both}",E{r}*D{r}/C{r},0)'), ("K", f'IF(I{r}="{both}",F{r}-J{r},0)'),
                       ("L", f'IF(I{r}="{both}",J{r}-D{r},0)'), ("M", f'IF(I{r}="{both}",F{r}+H{r}-E{r}*(D{r}+G{r})/C{r},0)'),
                       ("N", f'IF(I{r}="{both}",C{r}*F{r}/E{r}-D{r},0)')):
            put(data, f"{col}{r}", f'=IF($A{r}="","",{f})', None if col == "I" else SIGNED if col != "J" else NUM)
    data.freeze_panes = "C2"
    data.auto_filter.ref = f"A1:N{ROWS + 1}"
    for i, w in enumerate((18, 16, 12, 14, 12, 14, 14, 14, 12, 16, 14, 14, 16, 16)): data.column_dimensions[get_column_letter(i + 1)].width = w
    D = lambda c: f"'{t['sheets'][1]}'!${c}$2:${c}${ROWS + 1}"

    # ---- groups: the same calculation one level up
    head(grp, 1, t["groups"], 46)
    names = sorted({r[1] for r in SAMPLE})
    for i in range(GROUPS):
        r = i + 2
        put(grp, f"A{r}", names[i] if i < len(names) else None, fill=INPUT, box=True)
        for col, f, fmt in (("B", f'SUMIF({D("B")},$A{r},{D("C")})', NUM), ("C", f'SUMIF({D("B")},$A{r},{D("D")})', NUM), ("D", f'SUMIF({D("B")},$A{r},{D("E")})', NUM), ("E", f'SUMIF({D("B")},$A{r},{D("F")})', NUM),
                            ("F", kind(f"B{r}", f"C{r}", f"D{r}", f"E{r}"), None), ("G", f'IF(F{r}="{both}",D{r}*C{r}/B{r},0)', NUM), ("H", f'IF(F{r}="{both}",E{r}-G{r},0)', SIGNED), ("I", f'SUMIF({D("B")},$A{r},{D("K")})', SIGNED), ("J", f'IF(F{r}="{both}",B{r}*E{r}/D{r}-C{r},0)', SIGNED)):
            put(grp, f"{col}{r}", f'=IF($A{r}="","",{f})', fmt, box=True)
    last = GROUPS + 1
    put(grp, f"A{last + 2}", t["missing"], color=MUTED)
    put(grp, f"E{last + 2}", f"=ROUND(SUM({D('F')})-SUM(E2:E{last}),0)", NUM, color=MUTED)
    grp.conditional_formatting.add(f"E{last + 2}", FormulaRule(formula=[f"ABS(E{last + 2})>0"], font=Font(bold=True, color="B3261E")))
    for i, w in enumerate((22, 13, 14, 13, 14, 12, 17, 17, 17, 19)): grp.column_dimensions[get_column_letter(i + 1)].width = w
    G = lambda c: f"'{t['sheets'][2]}'!${c}$2:${c}${last}"

    # ---- result
    put(res, "A1", t["title"], bold=True, color=GREEN, size=15)
    put(res, "A2", t["sub"], color=MUTED)
    head(res, 4, t["kpi"], 22)
    for i, (name, (b, n)) in enumerate(zip(t["kpis"], ((f"=SUM({D('D')})", f"=SUM({D('F')})"), (f"=SUM({D('C')})", f"=SUM({D('E')})"), ("=IFERROR(B5/B6,0)", "=IFERROR(C5/C6,0)")))):
        r = 5 + i
        put(res, f"A{r}", name, box=True)
        put(res, f"B{r}", b, MONEY if i == 2 else NUM, box=True); put(res, f"C{r}", n, MONEY if i == 2 else NUM, box=True)
        put(res, f"D{r}", f"=IFERROR(C{r}/B{r}-1,0)", PCT, bold=True, box=True)
    put(res, "A8", t["same"], box=True); put(res, "B8", None, box=True); put(res, "C8", None, box=True)
    put(res, "D8", f"=IFERROR(B14/SUM({D('J')}),0)", PCT, bold=True, color=GREEN, box=True)

    head(res, 10, t["head"], 32)

    def column(col, k, u0, s0, u1, s1, at, ticket, old):
        S = lambda what, kindname: f'SUMIF({k},"{kindname}",{what})'
        avg = f"{S(s0, both)}/{S(u0, both)}"
        yield f"=SUM({s0})"
        yield f"=IFERROR(({S(u1, both)}-{S(u0, both)})*{avg},0)"
        yield f"=IFERROR(SUM({at})-{S(u1, both)}*{avg},0)"
        yield f"={S(s1, both)}-SUM({at})"
        yield f"=SUM({ticket})" if ticket else None
        yield "=B14-B15" if ticket else None
        yield f"={S(s1, new)}-{S(s0, new)}"
        yield f"={S(s1, gone)}-{S(s0, gone)}"
        yield f"=SUM({s1})"
        yield f"=ROUND({col}19-{col}11-{col}12-{col}13-{col}14-{col}17-{col}18,2)"
        yield f"=SUM({old})"
    product = list(column("B", D("I"), D("C"), D("D"), D("E"), D("F"), D("J"), D("M"), D("N")))
    group = list(column("D", G("F"), G("B"), G("C"), G("D"), G("E"), G("G"), None, G("J")))
    for i, name in enumerate(t["steps"]):
        r, total, sub = 11 + i, i in (0, 8), i in (4, 5, 10)
        put(res, f"A{r}", name, bold=total, color=MUTED if sub or i == 9 else None, box=True)
        for col, share, f in (("B", "C", product[i]), ("D", "E", group[i])):
            put(res, f"{col}{r}", f, NUM if total or i == 9 else SIGNED, bold=not sub and i != 9, color=MUTED if sub or i == 9 else GREEN, box=True)
            put(res, f"{share}{r}", f"=IFERROR({col}{r}/{col}$11,0)" if f and i != 9 else None, "0.0%" if total else PCT, color=MUTED if sub else None, box=True)
    res.conditional_formatting.add("B20:D20", FormulaRule(formula=["AND(ISNUMBER(B20),ABS(B20)>0.01)"], font=Font(bold=True, color="B3261E")))
    for col, w in zip("ABCDE", (46, 18, 18, 18, 18)): res.column_dimensions[col].width = w

    # ---- waterfall: an invisible base and three visible series
    head(res, 43, [t["head"][0], *t["series"]], 22)
    for i, r in enumerate((11, 12, 13, 14, 17, 18, 19)):
        k, total = 44 + i, r in (11, 19)
        put(res, f"A{k}", f"=TRIM(A{r})", color=MUTED)
        run = "SUM(B$11:B$14)" if r > 14 else f"SUM(B$11:B{r})"
        end = "$B$11" if r == 11 else run + (f"+SUM(B$17:B{r})" if r > 14 else "")
        put(res, f"B{k}", 0 if total else f"=MIN({end},{end}-B{r})", NUM, color=MUTED)
        put(res, f"C{k}", f"=B{r}" if total else 0, NUM, color=MUTED)
        put(res, f"D{k}", 0 if total else f"=MAX(B{r},0)", NUM, color=MUTED)
        put(res, f"E{k}", 0 if total else f"=MAX(-B{r},0)", NUM, color=MUTED)
    chart = BarChart()
    chart.type, chart.grouping, chart.overlap, chart.gapWidth = "col", "stacked", 100, 40
    chart.title, chart.height, chart.width, chart.legend = t["chart"], 9, 21, None
    chart.add_data(Reference(res, min_col=2, max_col=5, min_row=43, max_row=50), titles_from_data=True)
    chart.set_categories(Reference(res, min_col=1, min_row=44, max_row=50))
    for series, color in zip(chart.series, (None, "B9C4BD", GREEN, "C08A3E")):
        if color: series.graphicalProperties.solidFill = color
        else: series.graphicalProperties.noFill = True
        series.graphicalProperties.line.noFill = True
    chart.y_axis.number_format, chart.x_axis.delete, chart.y_axis.delete = "#,##0", False, False
    res.add_chart(chart, "A23")

    how.column_dimensions["A"].width = 118
    for i, line in enumerate(t["how"]):
        if line: put(how, f"A{i + 1}", line, bold=len(line) < 48, color=GREEN if len(line) < 48 else None, wrap=True, size=15 if i == 0 else 11)
    for ws in (res, data, grp, how):
        ws.page_setup.orientation = "portrait" if ws in (res, how) else "landscape"
        ws.page_setup.fitToWidth, ws.page_setup.fitToHeight, ws.sheet_properties.pageSetUpPr.fitToPage = 1, 0, True
    data.print_title_rows = "1:1"
    wb.properties.creator, wb.properties.title = "Tatsiana Bandziuk", t["title"]
    wb.save(f"public/downloads/{t['file']}.xlsx")


for t in T.values(): build(t)
