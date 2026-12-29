"""Builds the markdown plan workbooks (EN, PL, RU) in public/downloads.

    python3 scripts/templates/build_markdown.py

openpyxl writes formulas without results, and Excel shows them empty in Protected View. So the published files are
these ones opened and saved once more: soffice --headless --convert-to xlsx --outdir <dir> public/downloads/<file>.xlsx

Sheet 1 repeats markdownPlan() from src/content/calculators.ts, so the example gives the same figures as the articles.
"""
from datetime import date
from openpyxl import Workbook
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

GREEN, MUTED = "0F5C4A", "5B645E"
HEAD, INPUT, PALE = (PatternFill("solid", fgColor=c) for c in (GREEN, "FFF9E5", "E9F1EE"))
LINE = Side(style="thin", color="DCDAD3")
BOX = Border(left=LINE, right=LINE, top=LINE, bottom=LINE)
FONT = "Calibri"
STEPS = [(0.2, 1.4), (0.3, 2), (0.4, 2.6), (0.5, 3.2)]
ROWS, STYLES, LOG = 8, 200, 200

T = {
    "en": dict(
        file="markdown-plan-template", date="yyyy-mm-dd",
        sheets=["Markdown plan", "Weekly review", "Markdown log", "How to use"],
        title="Markdown plan for season stock: discount now or wait",
        sub="Fill in the yellow cells. The figures are an example. All prices are without VAT.",
        inputs=["Units in stock", "Units sold per week now", "Weeks left to sell", "Current price", "Value of a unit after the season", "Weeks to wait, for comparison"],
        best=["Best markdown now", "Income with it", "More than at the current price", "Best income after waiting"], none="none",
        cols=["Markdown", "Sales growth, times", "New price", "Units sold", "Units left", "Income now", "Income if you wait", "Growth needed, times"],
        rtitle="Weekly markdown review by style", rsub="One row per style, up to 200. Prices without VAT. The signal compares weeks of cover with the weeks left.",
        rsalv="Value after the season, % of the current price",
        rcols=["Style", "Current price", "Units in stock", "Average weekly sales", "Weeks left", "Sell-through", "Planned sell-through", "Weeks of cover", "Units left at the current price", "Signal", "Your markdown", "Expected growth, times", "New price", "Income at the current price", "Income with the markdown", "Difference"],
        sig=["Check", "Markdown", "Watch", "Hold"], styles=["Linen dress", "Printed blouse", "Cropped trousers", "Denim jacket"],
        ltitle="Markdown log: your own sales growth by depth", lsub="Fill in one row per markdown. Compare with similar styles that stayed at full price, otherwise fading demand looks like a weak markdown.",
        lcols=["Date", "Style", "Old price", "New price", "Lowest price of the last 30 days", "Markdown", "Discount you may advertise (EU)", "Units per week before", "Units per week after", "Similar styles before", "Similar styles after", "Growth, times", "Growth against similar styles, times"],
        bands="Average growth by markdown depth", bcols=["Markdown", "Number of markdowns", "Average growth, times"], bnames=["under 25%", "25–34%", "35–44%", "45% and more"], nodata="no data",
        how=["How to use the template", None,
             "The rows that are already filled in are examples. Delete the yellow cells and enter your own figures.",
             "1. Markdown plan: enter stock, weekly sales, weeks left, current price and what a unit is worth after the season. Put 0 if unsold goods bring nothing.",
             "2. For every markdown enter the sales growth you expect: 2 means twice as many units a week. The example growth figures are assumptions, not a norm.",
             "3. The green row brings the most income. \"Growth needed\" shows the growth at which a markdown brings the same income as the current price.",
             "4. Weekly review: paste your styles every week. \"Markdown\" means the stock lasts longer than the season, \"Watch\" means sell-through is behind the plan.",
             "5. Before a markdown check missing sizes and late deliveries. In these cases the price is not the problem.",
             "6. Markdown log: write down every markdown. The table on the right shows your own average growth by depth. Use it in the first sheet instead of the example.",
             None, "Formulas",
             "Income = units sold × new price + units left × value after the season.",
             "Growth needed = (current price - value after the season) / (new price - value after the season). For stock you can reorder, enter the unit cost as the value after the season and read only this column.",
             "Weeks of cover = units in stock / average weekly sales.",
             "The cost of the stock is not in the formulas. It is already paid and is the same for every markdown.",
             None, "Article with the online calculator: https://www.tatsianabandziuk.com/blog/markdown-strategy-fashion-retail"],
        err="Enter a number of zero or more", errp="Enter a markdown between 0% and 100%"),
    "pl": dict(
        file="szablon-plan-obnizek-cen", date="dd\\.mm\\.yyyy",
        sheets=["Plan obniżek", "Przegląd tygodniowy", "Dziennik obniżek", "Instrukcja"],
        title="Plan obniżek towaru sezonowego: przecenić teraz czy poczekać",
        sub="Wypełnij żółte komórki. Liczby są przykładem. Wszystkie ceny bez VAT.",
        inputs=["Zapas, sztuki", "Sprzedaż tygodniowa teraz, sztuki", "Tygodnie do końca sprzedaży", "Obecna cena", "Wartość sztuki po sezonie", "Tygodnie czekania do porównania"],
        best=["Najlepsza obniżka teraz", "Wpływy przy tej obniżce", "Więcej niż przy obecnej cenie", "Najlepsze wpływy po czekaniu"], none="brak",
        cols=["Obniżka", "Wzrost sprzedaży, razy", "Nowa cena", "Sprzedane", "Zostanie", "Wpływy teraz", "Wpływy po czekaniu", "Potrzebny wzrost, razy"],
        rtitle="Tygodniowy przegląd obniżek według modeli", rsub="Jeden wiersz na model, do 200 modeli. Ceny bez VAT. Sygnał porównuje tygodnie zapasu z tygodniami do końca sezonu.",
        rsalv="Wartość po sezonie, % obecnej ceny",
        rcols=["Model", "Obecna cena", "Zapas, sztuki", "Średnia sprzedaż tygodniowa", "Tygodnie do końca", "Sell-through", "Planowany sell-through", "Tygodnie zapasu", "Zostanie przy obecnej cenie", "Sygnał", "Twoja obniżka", "Spodziewany wzrost, razy", "Nowa cena", "Wpływy przy obecnej cenie", "Wpływy z obniżką", "Różnica"],
        sig=["Sprawdź", "Obniżka", "Obserwacja", "Pełna cena"], styles=["Sukienka lniana", "Bluzka z nadrukiem", "Spodnie 7/8", "Kurtka dżinsowa"],
        ltitle="Dziennik obniżek: własny wzrost sprzedaży według głębokości", lsub="Jeden wiersz na każdą obniżkę. Porównuj z podobnymi modelami w pełnej cenie, inaczej wygasający popyt wygląda jak słaba obniżka.",
        lcols=["Data", "Model", "Stara cena", "Nowa cena", "Najniższa cena z 30 dni przed obniżką", "Obniżka", "Procent, który można podać", "Sztuki tygodniowo przed", "Sztuki tygodniowo po", "Podobne modele przed", "Podobne modele po", "Wzrost, razy", "Wzrost na tle podobnych, razy"],
        bands="Średni wzrost według głębokości obniżki", bcols=["Obniżka", "Liczba obniżek", "Średni wzrost, razy"], bnames=["poniżej 25%", "25–34%", "35–44%", "45% i więcej"], nodata="brak danych",
        how=["Jak korzystać z szablonu", None,
             "Wypełnione wiersze to przykłady. Usuń zawartość żółtych komórek i wpisz własne liczby.",
             "1. Plan obniżek: wpisz zapas, sprzedaż tygodniową, tygodnie do końca, obecną cenę i wartość sztuki po sezonie. Jeśli niesprzedany towar nic nie daje, wpisz 0.",
             "2. Przy każdej obniżce podaj spodziewany wzrost sprzedaży: 2 oznacza dwa razy więcej sztuk tygodniowo. Wzrosty w przykładzie to założenia, a nie norma.",
             "3. Zielony wiersz daje największe wpływy. „Potrzebny wzrost” pokazuje, przy jakim wzroście obniżka daje tyle samo co obecna cena.",
             "4. Przegląd tygodniowy: co tydzień wklej swoje modele. „Obniżka” oznacza, że zapas wystarczy na dłużej niż do końca sezonu, „Obserwacja”, że sell-through jest niższy od planu.",
             "5. Przed obniżką sprawdź braki w rozmiarach i opóźnione dostawy. W tych przypadkach problemem nie jest cena.",
             "6. Dziennik obniżek: zapisuj każdą obniżkę. Tabela po prawej pokazuje własny średni wzrost według głębokości. Wpisz go w pierwszym arkuszu zamiast przykładu.",
             "7. Procent, który można podać, liczy się od najniższej ceny z 30 dni przed daną obniżką. Przy każdej kolejnej obniżce trzeba tę cenę sprawdzić od nowa.",
             None, "Wzory",
             "Wpływy = sprzedane sztuki × nowa cena + pozostałe sztuki × wartość po sezonie.",
             "Potrzebny wzrost = (obecna cena - wartość po sezonie) / (nowa cena - wartość po sezonie). Dla towaru, który można domówić, wpisz koszt zakupu jako wartość po sezonie i czytaj tylko tę kolumnę.",
             "Tygodnie zapasu = zapas w sztukach / średnia sprzedaż tygodniowa.",
             "Kosztu zakupu nie ma we wzorach. Jest już zapłacony i taki sam przy każdej obniżce.",
             None, "Artykuł z kalkulatorem: https://www.tatsianabandziuk.com/pl/blog/obnizki-cen-wyprzedaz-sezonowa"],
        err="Wpisz liczbę od zera wzwyż", errp="Wpisz obniżkę od 0% do 100%"),
    "ru": dict(
        file="shablon-plan-skidok", date="dd\\.mm\\.yyyy",
        sheets=["План скидок", "Недельный обзор", "Журнал скидок", "Как пользоваться"],
        title="План скидок на сезонный остаток: снизить цену сейчас или подождать",
        sub="Заполните жёлтые ячейки. Цифры приведены для примера. Все цены без НДС.",
        inputs=["Остаток, штук", "Продажи в неделю сейчас, штук", "Недель до конца продаж", "Текущая цена", "Цена штуки после сезона", "Недель ожидания для сравнения"],
        best=["Лучшая скидка сейчас", "Выручка с ней", "Больше, чем по текущей цене", "Лучшая выручка после ожидания"], none="нет",
        cols=["Скидка", "Рост продаж, раз", "Новая цена", "Продано", "Останется", "Выручка сейчас", "Выручка, если ждать", "Нужен рост, раз"],
        rtitle="Недельный обзор моделей: кому нужна скидка", rsub="Одна строка на модель, до 200 моделей. Цены без НДС. Сигнал сравнивает недели запаса с неделями до конца сезона.",
        rsalv="Цена после сезона, % от текущей",
        rcols=["Модель", "Текущая цена", "Остаток, штук", "Средние продажи в неделю", "Недель до конца", "Sell-through", "План sell-through", "Недели запаса", "Останется по текущей цене", "Сигнал", "Ваша скидка", "Ожидаемый рост, раз", "Новая цена", "Выручка по текущей цене", "Выручка со скидкой", "Разница"],
        sig=["Проверить", "Скидка", "Наблюдать", "Полная цена"], styles=["Льняное платье", "Блузка с принтом", "Укороченные брюки", "Джинсовая куртка"],
        ltitle="Журнал скидок: ваш рост продаж по глубине скидки", lsub="Одна строка на каждую скидку. Сравнивайте с похожими моделями по полной цене, иначе угасание спроса выглядит как слабая скидка.",
        lcols=["Дата", "Модель", "Старая цена", "Новая цена", "Минимальная цена за 30 дней", "Скидка", "Процент для ценника по правилам ЕС", "Штук в неделю до", "Штук в неделю после", "Похожие модели до", "Похожие модели после", "Рост, раз", "Рост относительно похожих, раз"],
        bands="Средний рост по глубине скидки", bcols=["Скидка", "Число скидок", "Средний рост, раз"], bnames=["меньше 25%", "25–34%", "35–44%", "45% и больше"], nodata="нет данных",
        how=["Как пользоваться шаблоном", None,
             "Заполненные строки приведены для примера. Очистите жёлтые ячейки и введите свои цифры.",
             "1. План скидок: введите остаток, продажи в неделю, недели до конца, текущую цену и цену штуки после сезона. Если непроданный товар ничего не даёт, поставьте 0.",
             "2. Для каждой скидки укажите ожидаемый рост продаж: 2 означает вдвое больше штук в неделю. Рост в примере — допущение, а не норма.",
             "3. Зелёная строка даёт больше всего выручки. «Нужен рост» показывает, при каком росте скидка даёт столько же, сколько текущая цена.",
             "4. Недельный обзор: каждую неделю вставляйте свои модели. «Скидка» означает, что запаса хватит дольше, чем до конца сезона, «Наблюдать» — что sell-through ниже плана.",
             "5. До скидки проверьте размеры и опоздавшие поставки. В этих случаях дело не в цене.",
             "6. Журнал скидок: записывайте каждую скидку. Таблица справа покажет ваш средний рост по глубине. Подставьте его на первый лист вместо примера.",
             "7. Столбец с процентом для ценника нужен тем, кто продаёт в Евросоюзе: там скидку считают от минимальной цены за 30 дней.",
             None, "Формулы",
             "Выручка = проданные штуки × новая цена + оставшиеся штуки × цена после сезона.",
             "Нужен рост = (текущая цена - цена после сезона) / (новая цена - цена после сезона). Для товара, который можно дозаказать, поставьте закупочную цену вместо цены после сезона и смотрите только этот столбец.",
             "Недели запаса = остаток в штуках / средние продажи в неделю.",
             "Закупочной цены в формулах нет. Она уже оплачена и одинакова при любой скидке.",
             None, "Статья с калькулятором: https://www.tatsianabandziuk.com/ru/blog/skidki-i-rasprodazhi-v-magazine-odezhdy"],
        err="Введите число от нуля", errp="Введите скидку от 0% до 100%"),
}


def build(t):
    wb = Workbook()
    plan, review, log, how = wb.active, wb.create_sheet(), wb.create_sheet(), wb.create_sheet()
    for ws, name in zip((plan, review, log, how), t["sheets"]):
        ws.title = name
        ws.sheet_view.showGridLines = False

    def put(ws, ref, value, fmt=None, bold=False, color=None, fill=None, box=False, size=11, wrap=False, center=False):
        c = ws[ref]
        c.value = value
        c.font = Font(name=FONT, size=size, bold=bold, color=color)
        if fmt: c.number_format = fmt
        if fill: c.fill = fill
        if box: c.border = BOX
        if wrap or center: c.alignment = Alignment(wrap_text=wrap, vertical="center", horizontal="center" if center else None)
        return c

    def head(ws, row, labels, col=1, height=48):
        for i, label in enumerate(labels):
            put(ws, f"{get_column_letter(col + i)}{row}", label, bold=True, color="FFFFFF", fill=HEAD, box=True, wrap=True, center=True)
        ws.row_dimensions[row].height = height

    def titles(ws, title, sub):
        put(ws, "A1", title, bold=True, color=GREEN, size=15)
        put(ws, "A2", sub, color=MUTED)

    def rule(ws, refs, low, high, message):
        v = DataValidation(type="decimal", operator="between", formula1=str(low), formula2=str(high), allow_blank=True, showErrorMessage=True, error=message)
        ws.add_data_validation(v)
        for r in refs: v.add(r)

    NUM, DEC, PCT = "#,##0", "0.##", "0%"
    MONEY = "#,##0.00"

    # ---- 1. one product: every markdown now and later
    titles(plan, t["title"], t["sub"])
    for i, (label, v) in enumerate(zip(t["inputs"], (400, 20, 6, 50, 10, 3))):
        put(plan, f"A{4 + i}", label)
        put(plan, f"D{4 + i}", v, MONEY if i in (3, 4) else "#,##0.##" if i == 1 else NUM, fill=INPUT, box=True)
    S, W, N, P, V, H = (f"$D${r}" for r in range(4, 10))
    first, last = 12, 12 + ROWS
    head(plan, first - 1, t["cols"])
    for r in range(first, last + 1):
        base = r == first
        m, g = (0, 1) if base else STEPS[r - first - 1] if r - first <= len(STEPS) else (None, None)
        put(plan, f"A{r}", m, PCT, fill=None if base else INPUT, box=True)
        put(plan, f"B{r}", g, DEC if not base else NUM, fill=None if base else INPUT, box=True)
        on = lambda f: f'=IF(OR(A{r}="",B{r}=""),"",{f})'
        before = f"MIN({S},{W}*MIN({H},{N}))"
        after = f"MIN({S}-{before},{W}*B{r}*MAX(0,{N}-{H}))"
        for col, f, fmt in (("C", f"{P}*(1-A{r})", MONEY), ("D", f"MIN({S},{W}*B{r}*{N})", NUM), ("E", f"{S}-D{r}", NUM), ("F", f"D{r}*C{r}+E{r}*{V}", NUM),
                            ("G", f"{before}*{P}+{after}*C{r}+({S}-{before}-{after})*{V}", NUM), ("H", f'IF(AND({P}>{V},C{r}>{V}),({P}-{V})/(C{r}-{V}),"{t["none"]}")', "0.00")):
            put(plan, f"{col}{r}", on(f), fmt, box=True)
    A, F, G = (f"${c}${first}:${c}${last}" for c in "AFG")
    for i, (label, f, fmt) in enumerate(zip(t["best"], (f'=IF(MAX({F})>$F${first},INDEX({A},MATCH(MAX({F}),{F},0)),"{t["none"]}")', f"=MAX({F})", f"=MAX({F})-$F${first}", f"=MAX($G${first + 1}:$G${last})"), (PCT, NUM, NUM, NUM))):
        put(plan, f"F{4 + i}", label)
        put(plan, f"H{4 + i}", f, fmt, bold=True, color=GREEN)
    plan.conditional_formatting.add(f"A{first}:H{last}", FormulaRule(formula=[f'AND($F{first}<>"",$F{first}=MAX({F}))'], fill=PALE, font=Font(bold=True, color=GREEN)))
    rule(plan, ["D4:D9", f"B{first + 1}:B{last}"], 0, 10**9, t["err"])
    rule(plan, [f"A{first + 1}:A{last}"], 0, 1, t["errp"])
    for c, w in zip("ABCDEFGH", (14, 14, 13, 13, 13, 15, 16, 16)): plan.column_dimensions[c].width = w
    plan.freeze_panes = f"A{first}"

    # ---- 2. weekly review of all styles
    titles(review, t["rtitle"], t["rsub"])
    put(review, "A4", t["rsalv"])
    put(review, "D4", 0.2, PCT, fill=INPUT, box=True)
    head(review, 6, t["rcols"], height=64)
    sample = [(50, 100, 20, 6, 0.48, 0.45, None, None), (35, 280, 20, 6, 0.28, 0.45, 0.4, 2.6), (45, 135, 15, 4, 0.35, 0.55, 0.3, 2), (60, 140, 20, 8, 0.22, 0.3, None, None)]
    check, down, watch, hold = t["sig"]
    for i in range(STYLES):
        r = 7 + i
        row = (t["styles"][i], *sample[i]) if i < len(sample) else (None,) * 9
        for col, v, fmt in zip("ABCDEFGKL", row, (None, MONEY, NUM, "#,##0.##", NUM, PCT, PCT, PCT, DEC)):
            put(review, f"{col}{r}", v, fmt, fill=INPUT, box=True)
        on = lambda f: f'=IF(OR(C{r}="",D{r}="",E{r}=""),"",{f})'
        cut = lambda f: f'=IF(OR(B{r}="",C{r}="",D{r}="",E{r}="",K{r}="",L{r}=""),"",{f})'
        sold = f"MIN(C{r},D{r}*L{r}*E{r})"
        for col, f, fmt in (("H", on(f'IF(D{r}=0,"-",C{r}/D{r})'), "0.0"), ("I", on(f"MAX(0,C{r}-D{r}*E{r})"), NUM),
                            ("J", on(f'IF(C{r}=0,"{hold}",IF(D{r}=0,"{check}",IF(C{r}/D{r}>E{r},"{down}",IF(AND(F{r}<>"",G{r}<>"",F{r}<G{r}),"{watch}","{hold}"))))'), None),
                            ("M", f'=IF(OR(B{r}="",K{r}=""),"",B{r}*(1-K{r}))', MONEY),
                            ("N", f'=IF(OR(B{r}="",C{r}="",D{r}="",E{r}=""),"",MIN(C{r},D{r}*E{r})*B{r}+(C{r}-MIN(C{r},D{r}*E{r}))*B{r}*$D$4)', NUM),
                            ("O", cut(f"{sold}*M{r}+(C{r}-{sold})*B{r}*$D$4"), NUM), ("P", f'=IF(O{r}="","",O{r}-N{r})', "+#,##0;-#,##0;0")):
            put(review, f"{col}{r}", f, fmt, box=True)
    end = 6 + STYLES
    for word, color in ((down, "F6D9C4"), (check, "F6D9C4"), (watch, "FBEFC9"), (hold, "E9F1EE")):
        review.conditional_formatting.add(f"J7:J{end}", FormulaRule(formula=[f'$J7="{word}"'], fill=PatternFill("solid", bgColor=color)))
    rule(review, [f"B7:E{end}", f"L7:L{end}"], 0, 10**9, t["err"])
    rule(review, ["D4", f"F7:G{end}", f"K7:K{end}"], 0, 1, t["errp"])
    for i in range(16): review.column_dimensions[get_column_letter(i + 1)].width = 26 if i == 0 else 14
    review.freeze_panes = "B7"
    review.auto_filter.ref = f"A6:P{end}"

    # ---- 3. log of markdowns and own growth by depth
    titles(log, t["ltitle"], t["lsub"])
    head(log, 4, t["lcols"], height=78)
    past = [(date(2026, 6, 15), 50, 40, 50, 20, 27, 100, 90), (date(2026, 6, 29), 50, 35, 40, 18, 33, 100, 92), (date(2026, 7, 6), 45, 27, 45, 15, 36, 100, 88)]
    for i in range(LOG):
        r = 5 + i
        x = past[i] if i < len(past) else None
        row = (x[0], t["styles"][i], *x[1:]) if x else (None,) * 9
        for col, v, fmt in zip("ABCDEHIJK", row, (t["date"], None, MONEY, MONEY, MONEY, "#,##0.##", "#,##0.##", "#,##0.##", "#,##0.##")):
            put(log, f"{col}{r}", v, fmt, fill=INPUT, box=True)
        for col, f, fmt in (("F", f'=IF(OR(C{r}="",D{r}="",C{r}=0),"",1-D{r}/C{r})', PCT), ("G", f'=IF(OR(D{r}="",E{r}="",E{r}=0),"",MAX(0,1-D{r}/E{r}))', PCT),
                            ("L", f'=IF(OR(H{r}="",I{r}="",H{r}=0),"",I{r}/H{r})', "0.00"), ("M", f'=IF(L{r}="","",IF(OR(J{r}="",K{r}="",J{r}=0,K{r}=0),L{r},L{r}/(K{r}/J{r})))', "0.00")):
            put(log, f"{col}{r}", f, fmt, box=True)
    end = 4 + LOG
    put(log, "O3", t["bands"], bold=True, color=GREEN)
    head(log, 4, t["bcols"], col=15, height=78)
    for i, (name, lo, hi) in enumerate(zip(t["bnames"], (0, 0.25, 0.35, 0.45), (0.25, 0.35, 0.45, 1.01))):
        r = 5 + i
        # The depth is a difference of two prices, so it is compared with a small tolerance.
        cond = f'$F$5:$F${end},">={lo - 1e-6 if lo else 0}",$F$5:$F${end},"<{hi - 1e-6}",$M$5:$M${end},">=0"'
        put(log, f"O{r}", name, box=True)
        put(log, f"P{r}", f"=COUNTIFS({cond})", NUM, box=True)
        put(log, f"Q{r}", f'=IF(P{r}=0,"{t["nodata"]}",AVERAGEIFS($M$5:$M${end},{cond}))', "0.00", bold=True, color=GREEN, box=True)
    rule(log, [f"C5:E{end}", f"H5:K{end}"], 0, 10**9, t["err"])
    for i in range(17): log.column_dimensions[get_column_letter(i + 1)].width = {1: 24, 13: 3, 14: 18}.get(i, 14)
    log.freeze_panes = "C5"

    # ---- 4. instructions
    how.column_dimensions["A"].width = 118
    for i, line in enumerate(t["how"]):
        if line: put(how, f"A{i + 1}", line, bold=len(line) < 32, color=GREEN if len(line) < 32 else None, wrap=True, size=15 if i == 0 else 11)

    for ws in (plan, review, log):
        ws.page_setup.orientation, ws.page_setup.fitToWidth, ws.page_setup.fitToHeight = "landscape", 1, 0
        ws.sheet_properties.pageSetUpPr.fitToPage = True
    how.page_setup.fitToWidth, how.page_setup.fitToHeight = 1, 0
    how.sheet_properties.pageSetUpPr.fitToPage = True
    wb.properties.creator = "Tatsiana Bandziuk"
    wb.properties.title = t["title"]
    wb.save(f"public/downloads/{t['file']}.xlsx")


for t in T.values(): build(t)
