"""Builds the inventory aging workbooks (EN, PL, RU) in public/downloads.

    python3 scripts/templates/build_age.py
    soffice --headless --convert-to xlsx --outdir <dir> public/downloads/<file>.xlsx

openpyxl writes formulas without results, and Excel shows them empty in Protected View, so the published files are
these ones opened and saved once more. The example is the one from the calculator: AGE_SAMPLE in calculators.ts.
"""
from datetime import date
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

GREEN, MUTED, RED = "0F5C4A", "5B645E", "B3261E"
HEAD, INPUT = (PatternFill("solid", fgColor=c) for c in (GREEN, "FFF9E5"))
LINE = Side(style="thin", color="DCDAD3")
BOX = Border(left=LINE, right=LINE, top=LINE, bottom=LINE)
ROWS, RECEIPTS, SEASONS = 1000, 3000, 15
AS_OF = date(2026, 11, 30)
SAMPLE = [  # season, units, unit cost, sold in 4 weeks, receipts
    (None, 400, 6, 120, [(date(2026, 2, 10), 600), (date(2026, 5, 8), 600), (date(2026, 11, 5), 300)]),
    (None, 500, 14, 40, [(date(2025, 2, 1), 800), (date(2026, 10, 12), 100)]),
    ("AW26", 150, 60, 60, [(date(2026, 9, 10), 240), (date(2026, 11, 5), 60)]),
    ("AW26", 260, 20, 90, [(date(2026, 8, 20), 350), (date(2026, 11, 1), 120)]),
    ("AW25", 80, 45, 12, [(date(2025, 9, 5), 400)]),
    ("SS26", 120, 18, 0, [(date(2026, 3, 5), 500), (date(2026, 7, 10), 100)]),
    ("SS26", 60, 9, 1, [(date(2026, 4, 20), 300)]),
    ("SS25", 40, 22, 2, [(date(2025, 3, 14), 260)]),
]

T = {
    "en": dict(
        file="inventory-aging-report-template", sheets=["Report", "Stock", "Receipts", "How to use"], fmt="d mmm yyyy",
        title="Inventory aging report", sub="Fill in the yellow cells of this sheet and the yellow columns of Stock and Receipts. The figures are an invented example.",
        names=["Crew T-shirt", "Slim jeans", "Wool coat", "Knit jumper", "Down jacket", "Linen dress", "Swimsuit", "Leather sandals"], year="All year",
        date="Report date", limits="Age limits, days", kpis=["Stock at cost", "Older than limit 2", "Older than limit 3", "Average age, days", "Older than limit 2 or past season"], past="Past season: x", share="% of stock",
        season="Season", band=lambda a, b: f'={a}&"–"&{b}&" days"', over=lambda a: f'="Over "&{a}&" days"', none="No receipt found", total="Total",
        chart="Stock at cost by season and age", methods="Stock older than limit 2: three ways to count", method=["Age is counted from", "Older stock", "% of stock"],
        ways=["The last receipt", "The receipts still in stock (FIFO)", "The first receipt"],
        checks="Checks: all must be 0", check=["Stock of seasons missing from the list above", "Products listed twice in Stock", "Receipts of products that are not in Stock", "Receipts after the report date"],
        stock=["Product", "Season", "Units in stock", "Unit cost", "Sold in the last 4 weeks", "Stock at cost", "Units received within limit 1", "Units received within limit 2", "Units received within limit 3", "Units with a receipt", "Up to limit 1", "Up to limit 2", "Up to limit 3", "Over limit 3", "No receipt found", "Older than limit 2", "Average age, days", "Last receipt", "First receipt", "Weeks of cover", "What it means"],
        signals=["no sales in 4 weeks", "nothing old", "old, over 26 weeks of cover", "old, but selling", "old", "no receipt found"],
        receipts=["Product", "Date", "Units received", "Still in stock", "Units × days"],
        how=["How to use the inventory aging template", None,
             "1. Stock: clear the yellow columns and paste your own rows, up to 1,000. One row is one product; if sizes are bought and sold separately, use one row for each size.",
             "2. Receipts: paste deliveries from suppliers, up to 3,000 rows. Go back far enough to cover everything still in stock. Do not include transfers between your own stores and warehouses, returns from customers or stock corrections.",
             "3. Product names or codes must be spelled the same on both sheets. Excel treats 00123 and 123 as one code, so add a letter if your codes start with zeros.",
             "4. Report: set the date of your stock file and the three age limits, then type your seasons into the yellow list, spelled as in Stock, and put x next to the seasons that are over.",
             "5. Look at the checks at the bottom of the report. All of them must be 0.",
             None, "Formulas",
             "Units older than N days = units in stock - units received in the last N days, but not less than 0. The oldest goods are taken to be sold first (FIFO).",
             "Still in stock, on the Receipts sheet = the part of each delivery that is left. The latest delivery is filled first.",
             "Average age = units left from each delivery x its age, added up and divided by all units with a receipt.",
             "Weeks of cover = units in stock / (units sold in the last 4 weeks / 4).",
             "No receipt found = stock that is larger than all receipts in the list. Extend the list back or correct the stock.",
             None, "Which Excel is needed", "Excel 2019 or newer, or Microsoft 365: the file uses MAXIFS and MINIFS.",
             None, "Article with a calculator: https://www.tatsianabandziuk.com/blog/inventory-aging-report"]),
    "pl": dict(
        file="wiekowanie-zapasow-szablon", sheets=["Raport", "Zapas", "Dostawy", "Instrukcja"], fmt="dd.mm.yyyy",
        title="Raport wiekowania zapasów", sub="Wypełnij żółte komórki tego arkusza oraz żółte kolumny arkuszy Zapas i Dostawy. Liczby są wymyślonym przykładem.",
        names=["T-shirt basic", "Jeansy slim", "Płaszcz wełniany", "Sweter z dzianiny", "Kurtka puchowa", "Sukienka lniana", "Kostium kąpielowy", "Sandały skórzane"], year="Całoroczne",
        date="Data raportu", limits="Granice wieku, dni", kpis=["Zapas w cenach zakupu", "Starszy niż granica 2", "Starszy niż granica 3", "Średni wiek, dni", "Starszy niż granica 2 lub miniony sezon"], past="Miniony sezon: x", share="% zapasu",
        season="Sezon", band=lambda a, b: f'={a}&"–"&{b}&" dni"', over=lambda a: f'="Ponad "&{a}&" dni"', none="Brak dostawy", total="Razem",
        chart="Zapas w cenach zakupu: sezon i wiek", methods="Zapas starszy niż granica 2: trzy sposoby liczenia", method=["Wiek liczony od", "Starszy zapas", "% zapasu"],
        ways=["Ostatniej dostawy", "Dostaw, które jeszcze leżą (FIFO)", "Pierwszej dostawy"],
        checks="Kontrola: wszędzie musi być 0", check=["Zapas sezonów, których nie ma na liście powyżej", "Produkty wpisane dwa razy w arkuszu Zapas", "Dostawy produktów, których nie ma w arkuszu Zapas", "Dostawy po dacie raportu"],
        stock=["Produkt", "Sezon", "Sztuki na stanie", "Cena zakupu sztuki", "Sprzedane w ostatnich 4 tygodniach", "Zapas w cenach zakupu", "Sztuki przyjęte w granicy 1", "Sztuki przyjęte w granicy 2", "Sztuki przyjęte w granicy 3", "Sztuki z dostawą", "Do granicy 1", "Do granicy 2", "Do granicy 3", "Ponad granicę 3", "Brak dostawy", "Starszy niż granica 2", "Średni wiek, dni", "Ostatnia dostawa", "Pierwsza dostawa", "Zapas w tygodniach sprzedaży", "Co to znaczy"],
        signals=["brak sprzedaży od 4 tygodni", "nic starego", "stary, zapas na ponad 26 tygodni", "stary, ale się sprzedaje", "stary", "brak dostawy"],
        receipts=["Produkt", "Data", "Przyjęte sztuki", "Jeszcze na stanie", "Sztuki × dni"],
        how=["Jak korzystać z szablonu wiekowania zapasów", None,
             "1. Zapas: wyczyść żółte kolumny i wklej własne wiersze, najwyżej 1000. Jeden wiersz to jeden produkt; gdy rozmiary zamawia się i sprzedaje osobno, każdy rozmiar ma własny wiersz.",
             "2. Dostawy: wklej dostawy od dostawców, najwyżej 3000 wierszy. Lista musi sięgać tak daleko, by objąć wszystko, co jeszcze leży na stanie. Nie wpisuj przesunięć między własnymi sklepami i magazynami, zwrotów od klientów ani korekt stanu.",
             "3. Nazwy lub kody produktów muszą być takie same w obu arkuszach. Excel uznaje 00123 i 123 za jeden kod, więc do kodów z zerami na początku dodaj literę.",
             "4. Raport: ustaw datę stanu magazynu i trzy granice wieku, a potem wpisz sezony na żółtej liście, tak samo jak w arkuszu Zapas, i postaw x przy sezonach, które się skończyły.",
             "5. Sprawdź kontrolę na dole raportu. Wszędzie musi być 0.",
             None, "Wzory",
             "Sztuki starsze niż N dni = sztuki na stanie - sztuki przyjęte w ostatnich N dniach, ale nie mniej niż 0. Zakłada się, że najstarszy towar sprzedaje się pierwszy (FIFO).",
             "Jeszcze na stanie, w arkuszu Dostawy = ta część dostawy, która została. Najpierw wypełnia się najnowsza dostawa.",
             "Średni wiek = suma (sztuki pozostałe z dostawy x wiek dostawy) / wszystkie sztuki z dostawą.",
             "Zapas w tygodniach sprzedaży = sztuki na stanie / (sztuki sprzedane w ostatnich 4 tygodniach / 4).",
             "Brak dostawy = zapas większy niż wszystkie dostawy na liście. Trzeba wydłużyć listę wstecz albo poprawić stan.",
             None, "Jaki Excel jest potrzebny", "Excel 2019 lub nowszy albo Microsoft 365: plik używa funkcji MAKS.WARUNKÓW i MIN.WARUNKÓW.",
             None, "Artykuł z kalkulatorem: https://www.tatsianabandziuk.com/pl/blog/wiekowanie-zapasow"]),
    "ru": dict(
        file="otchet-po-vozrastu-zapasov", sheets=["Отчёт", "Остатки", "Поставки", "Как пользоваться"], fmt="dd.mm.yyyy",
        title="Отчёт по возрасту запасов", sub="Заполните жёлтые ячейки этого листа и жёлтые столбцы листов «Остатки» и «Поставки». Цифры — выдуманный пример.",
        names=["Футболка базовая", "Джинсы slim", "Пальто шерстяное", "Свитер вязаный", "Пуховик", "Платье льняное", "Купальник", "Сандалии кожаные"], year="Круглый год",
        date="Дата отчёта", limits="Границы возраста, дней", kpis=["Остаток по себестоимости", "Старше границы 2", "Старше границы 3", "Средний возраст, дней", "Старше границы 2 или прошлый сезон"], past="Прошлый сезон: x", share="% остатка",
        season="Сезон", band=lambda a, b: f'={a}&"–"&{b}&" дней"', over=lambda a: f'="Больше "&{a}&" дней"', none="Нет поставки", total="Всего",
        chart="Остаток по себестоимости: сезон и возраст", methods="Остаток старше границы 2: три способа расчёта", method=["От чего считается возраст", "Старый остаток", "% остатка"],
        ways=["От последней поставки", "От поставок, которые ещё лежат (ФИФО)", "От первой поставки"],
        checks="Проверка: везде должен быть 0", check=["Остаток сезонов, которых нет в списке выше", "Товары, записанные на листе «Остатки» дважды", "Поставки товаров, которых нет на листе «Остатки»", "Поставки после даты отчёта"],
        stock=["Товар", "Сезон", "Штуки на остатке", "Себестоимость штуки", "Продано за последние 4 недели", "Остаток по себестоимости", "Принято штук в границе 1", "Принято штук в границе 2", "Принято штук в границе 3", "Штуки с поставкой", "До границы 1", "До границы 2", "До границы 3", "Больше границы 3", "Нет поставки", "Старше границы 2", "Средний возраст, дней", "Последняя поставка", "Первая поставка", "Запас в неделях продаж", "Что это значит"],
        signals=["4 недели без продаж", "старого нет", "старый, запас больше 26 недель", "старый, но продаётся", "старый", "нет поставки"],
        receipts=["Товар", "Дата", "Принято штук", "Ещё на остатке", "Штуки × дни"],
        how=["Как пользоваться шаблоном отчёта по возрасту запасов", None,
             "1. Остатки: очистите жёлтые столбцы и вставьте свои строки, до 1000. Одна строка — один товар; если размеры закупаются и продаются отдельно, у каждого размера своя строка.",
             "2. Поставки: вставьте приходы от поставщиков, до 3000 строк. Список должен начинаться достаточно рано, чтобы охватить всё, что ещё лежит на складе. Не включайте перемещения между своими магазинами и складами, возвраты покупателей и исправления остатков.",
             "3. Названия или коды товаров должны совпадать на обоих листах. Excel считает 00123 и 123 одним кодом, поэтому к кодам с нулями в начале добавьте букву.",
             "4. Отчёт: укажите дату, на которую выгружены остатки, и три границы возраста, затем впишите сезоны в жёлтый список, точно как на листе «Остатки», и поставьте x у тех, которые закончились.",
             "5. Посмотрите на проверку внизу отчёта. Везде должен быть 0.",
             None, "Формулы",
             "Штуки старше N дней = штуки на остатке - штуки, принятые за последние N дней, но не меньше 0. Считается, что самый старый товар продаётся первым (ФИФО).",
             "Ещё на остатке, на листе «Поставки» = часть поставки, которая не продана. Сначала заполняется самая новая поставка.",
             "Средний возраст = сумма (оставшиеся штуки поставки x её возраст) / все штуки с поставкой.",
             "Запас в неделях продаж = штуки на остатке / (продано за последние 4 недели / 4).",
             "Нет поставки = остаток больше, чем все поставки в списке. Нужно продлить список назад или исправить остаток.",
             None, "Какой Excel нужен", "Excel 2019 или новее либо Microsoft 365: в файле есть функции МАКСЕСЛИ и МИНЕСЛИ.",
             None, "Статья с калькулятором: https://www.tatsianabandziuk.com/ru/blog/nelikvidy-otchet-po-vozrastu-zapasov"]),
}
NUM, MONEY, PCT = "#,##0", "#,##0.00", "0.0%"


def build(t):
    wb = Workbook()
    rep, stock, rec, how = wb.active, *(wb.create_sheet() for _ in range(3))
    for ws, name in zip((rep, stock, rec, how), t["sheets"]):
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

    R, S, C = (f"'{n}'!" for n in t["sheets"][:3])
    asof, lim = f"{R}$B$4", [f"{R}${c}$5" for c in "BCD"]
    SR = lambda c: f"{S}${c}$2:${c}${ROWS + 1}"
    CR = lambda c: f"{C}${c}$2:${c}${RECEIPTS + 1}"

    # ---- stock: one row per product
    head(stock, 1, t["stock"], 62)
    for i in range(ROWS):
        r, x = i + 2, SAMPLE[i] if i < len(SAMPLE) else None
        for col, v, fmt in zip("ABCDE", (t["names"][i], x[0] or t["year"], *x[1:4]) if x else [None] * 5, (None, None, NUM, MONEY, NUM)):
            c = stock[f"{col}{r}"]
            c.value, c.fill = v, INPUT
            if fmt: c.number_format = fmt
        got = lambda days: f'MIN($C{r},SUMIFS({CR("C")},{CR("A")},$A{r},{CR("B")},"<="&{asof}' + (f',{CR("B")},">="&{asof}-{days}))' if days else "))")
        own = f'{CR("A")},$A{r},{CR("B")},"<="&{asof},{CR("C")},">0"'
        no_sales, fresh, much, selling, plain, undated = t["signals"]
        known = f"COUNT({SR('E')})"  # an empty column means that sales are not known
        for col, f, fmt in (
            ("F", f"C{r}*D{r}", NUM), ("G", got(lim[0]), NUM), ("H", got(lim[1]), NUM), ("I", got(lim[2]), NUM), ("J", got(None), NUM),
            ("K", f"G{r}*D{r}", NUM), ("L", f"(H{r}-G{r})*D{r}", NUM), ("M", f"(I{r}-H{r})*D{r}", NUM), ("N", f"(J{r}-I{r})*D{r}", NUM), ("O", f"(C{r}-J{r})*D{r}", NUM), ("P", f"M{r}+N{r}", NUM),
            ("Q", f'IF(J{r}>0,SUMIFS({CR("E")},{CR("A")},$A{r})/J{r},"")', NUM),
            ("R", f'IF(J{r}>0,_xlfn.MAXIFS({CR("B")},{own}),"")', t["fmt"]), ("S", f'IF(J{r}>0,_xlfn.MINIFS({CR("B")},{own}),"")', t["fmt"]),
            ("T", f'IF(N(E{r})>0,C{r}/(E{r}/4),"")', "0.0"),
            ("U", f'IF(J{r}=0,"{undated}",IF(AND({known}>0,N(E{r})=0),"{no_sales}",IF(P{r}=0,"{fresh}",IF({known}=0,"{plain}",IF(T{r}>26,"{much}","{selling}")))))', None)):
            put(stock, f"{col}{r}", f'=IF(OR($A{r}="",N($C{r})<=0),"",{f})', fmt)
    stock.freeze_panes = "B2"
    stock.auto_filter.ref = f"A1:U{ROWS + 1}"
    for i, w in enumerate((22, 13, 11, 13, 14, 15, 14, 14, 14, 12, 12, 12, 12, 13, 12, 14, 12, 13, 13, 13, 32)): stock.column_dimensions[get_column_letter(i + 1)].width = w

    # ---- receipts: how much of each delivery is left
    head(rec, 1, t["receipts"], 32)
    deliveries = [(name, *d) for name, x in zip(t["names"], SAMPLE) for d in x[4]]
    for i in range(RECEIPTS):
        r = i + 2
        for col, v, fmt in zip("ABC", deliveries[i] if i < len(deliveries) else [None] * 3, (None, t["fmt"], NUM)):
            c = rec[f"{col}{r}"]
            c.value, c.fill = v, INPUT
            if fmt: c.number_format = fmt
        later = f'SUMIFS({CR("C")},{CR("A")},A{r},{CR("B")},">"&B{r},{CR("B")},"<="&{asof})'
        above = f'+SUMIFS(C$1:C{r - 1},A$1:A{r - 1},A{r},B$1:B{r - 1},B{r})' if r > 2 else ""
        put(rec, f"D{r}", f'=IF(OR(A{r}="",N(B{r})=0,N(C{r})<=0,B{r}>{asof}),"",MAX(0,MIN(C{r},SUMIFS({SR("C")},{SR("A")},A{r})-{later}{above.replace("+", "-", 1)})))', NUM)
        put(rec, f"E{r}", f'=IF(D{r}="","",D{r}*({asof}-B{r}))', NUM)
    rec.freeze_panes = "A2"
    rec.auto_filter.ref = f"A1:E{RECEIPTS + 1}"
    for i, w in enumerate((24, 14, 16, 16, 14)): rec.column_dimensions[get_column_letter(i + 1)].width = w

    # ---- report
    put(rep, "A1", t["title"], bold=True, color=GREEN, size=15)
    put(rep, "A2", t["sub"], color=MUTED)
    put(rep, "A4", t["date"], bold=True, box=True); put(rep, "B4", AS_OF, t["fmt"], fill=INPUT, box=True)
    put(rep, "A5", t["limits"], bold=True, box=True)
    for col, v in zip("BCD", (90, 180, 365)): put(rep, f"{col}5", v, NUM, fill=INPUT, box=True)
    head(rep, 7, t["kpis"], 48)
    dated = f"(SUM({SR('F')})-SUM({SR('O')}))"
    for col, f, fmt in (("A", f"=SUM({SR('F')})", NUM), ("B", f"=SUM({SR('P')})", NUM), ("C", f"=SUM({SR('N')})", NUM), ("D", f"=IFERROR(SUMPRODUCT({SR('D')}*SUMIFS({CR('E')},{CR('A')},{SR('A')}))/{dated},0)", NUM)):
        put(rep, f"{col}8", f, fmt, bold=True, color=GREEN, box=True, size=14)
    put(rep, "A9", t["share"], color=MUTED, box=True)
    for col in "BC": put(rep, f"{col}9", f"=IFERROR({col}8/$A$8,0)", PCT, bold=True, box=True)
    put(rep, "D9", None, box=True)
    past = lambda c: f'SUMIFS({c}12:{c}26,H12:H26,"x")'
    put(rep, "E8", f"=B8+{past('G')}-{past('D')}-{past('E')}", NUM, bold=True, color=GREEN, box=True, size=14)
    put(rep, "E9", "=IFERROR(E8/$A$8,0)", PCT, bold=True, box=True)

    top = 11
    head(rep, top, [t["season"], t["band"]("0", "$B$5"), t["band"]("($B$5+1)", "$C$5"), t["band"]("($C$5+1)", "$D$5"), t["over"]("$D$5"), t["none"], t["total"], t["past"]], 32)
    seasons = list(dict.fromkeys(x[0] or t["year"] for x in SAMPLE))
    end = top + SEASONS
    for i in range(SEASONS):
        r = top + 1 + i
        put(rep, f"A{r}", seasons[i] if i < len(seasons) else None, fill=INPUT, box=True)
        put(rep, f"H{r}", "x" if i in (2, 3, 4) else None, fill=INPUT, box=True).alignment = Alignment(horizontal="center")
        for col, src in zip("BCDEFG", "KLMNOF"): put(rep, f"{col}{r}", f'=IF($A{r}="","",SUMIFS({SR(src)},{SR("B")},$A{r}))', NUM, box=True)
    put(rep, f"A{end + 1}", t["total"], bold=True, box=True)
    for col in "BCDEFG": put(rep, f"{col}{end + 1}", f"=SUM({col}{top + 1}:{col}{end})", NUM, bold=True, color=GREEN, box=True)

    m = end + 3
    put(rep, f"A{m}", t["methods"], bold=True)
    head(rep, m + 1, t["method"], 22)
    old = lambda c: f'=SUMIFS({SR("F")},{SR(c)},"<"&{asof}-{lim[1]})'
    for i, (name, f) in enumerate(zip(t["ways"], (old("R"), "=B8", old("S")))):
        r = m + 2 + i
        put(rep, f"A{r}", name, bold=i == 1, box=True); put(rep, f"B{r}", f, NUM, bold=i == 1, box=True); put(rep, f"C{r}", f"=IFERROR(B{r}/$A$8,0)", PCT, bold=i == 1, box=True)

    k = m + 6
    put(rep, f"A{k}", t["checks"], bold=True)
    for i, (name, f) in enumerate(zip(t["check"], (
        f"=ROUND(A8-G{end + 1},0)", f'=SUMPRODUCT(({SR("A")}<>"")*(COUNTIF({SR("A")},{SR("A")}&"")>1))',
        f'=SUMPRODUCT(({CR("A")}<>"")*(COUNTIF({SR("A")},{CR("A")}&"")=0))', f'=COUNTIF({CR("B")},">"&B4)'))):
        put(rep, f"A{k + 1 + i}", name, color=MUTED, box=True, wrap=True); put(rep, f"B{k + 1 + i}", f, NUM, box=True)
    rep.conditional_formatting.add(f"B{k + 1}:B{k + 4}", FormulaRule(formula=[f"B{k + 1}<>0"], font=Font(bold=True, color=RED)))
    for col, w in zip("ABCDEFGH", (44, 17, 17, 17, 19, 17, 15, 15)): rep.column_dimensions[col].width = w

    chart = BarChart()
    chart.type, chart.grouping, chart.overlap, chart.gapWidth = "col", "stacked", 100, 60
    chart.title, chart.height, chart.width = t["chart"], 9, 22
    chart.add_data(Reference(rep, min_col=2, max_col=5, min_row=top, max_row=top + 8), titles_from_data=True)
    chart.set_categories(Reference(rep, min_col=1, min_row=top + 1, max_row=top + 8))
    for series, color in zip(chart.series, ("B9C4BD", "7FA596", GREEN, "C08A3E")):
        series.graphicalProperties.solidFill = color
        series.graphicalProperties.line.noFill = True
    chart.legend.position = "b"
    chart.y_axis.number_format, chart.x_axis.delete, chart.y_axis.delete = "#,##0", False, False
    rep.add_chart(chart, f"A{k + 7}")

    how.column_dimensions["A"].width = 118
    for i, line in enumerate(t["how"]):
        title = line and len(line) < 60 and line[0] not in "0123456789" and not line.endswith(".")
        if line: put(how, f"A{i + 1}", line, bold=title, color=GREEN if title else None, wrap=True, size=15 if i == 0 else 11)
    for ws in (rep, stock, rec, how):
        ws.page_setup.orientation = "landscape" if ws in (rep, stock) else "portrait"
        ws.page_setup.fitToWidth, ws.page_setup.fitToHeight, ws.sheet_properties.pageSetUpPr.fitToPage = 1, 0, True
    stock.print_title_rows = rec.print_title_rows = "1:1"
    wb.properties.creator, wb.properties.title = "Tatsiana Bandziuk", t["title"]
    wb.save(f"public/downloads/{t['file']}.xlsx")


for t in T.values(): build(t)
