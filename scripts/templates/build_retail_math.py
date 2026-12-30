"""Builds public/downloads/retail-math-calculator.xlsx, the workbook of /blog/retail-math-formulas.

    python3 scripts/templates/build_retail_math.py

Open and save the result once more, or Excel shows empty cells in Protected View:
soffice --headless --convert-to xlsx --outdir <dir> public/downloads/retail-math-calculator.xlsx

Inputs, names and formulas repeat src/content/retailMath.ts. The one-page PDF is printed from retail-math-cheat-sheet.html.
"""
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.datavalidation import DataValidation

GREEN, MUTED = "0F5C4A", "5B645E"
HEAD, INPUT, PALE = (PatternFill("solid", fgColor=c) for c in (GREEN, "FFF9E5", "E9F1EE"))
LINE = Side(style="thin", color="DCDAD3")
BOX = Border(left=LINE, right=LINE, top=LINE, bottom=LINE)

INPUTS = [
    ("Sales", [("visitors", "Visitors", 20000), ("trans", "Transactions", 3000), ("sold", "Units sold", 6600), ("returned", "Units returned", 600),
               ("ticket", "Kept units at original ticket price, $", 360000), ("md", "Markdowns and discounts on them, $", 60000), ("ly", "Net sales, same period last year, $", 288000), ("weeks", "Weeks in the period", 13)]),
    ("Space, labor and fixed costs", [("area", "Selling space, sq ft", 2500), ("hours", "Labor hours", 1500), ("fixed", "Fixed costs, $", 140000), ("shrink", "Stock missing at the count, $ at retail", 4500)]),
    ("Inventory", [("s0", "Inventory at cost, start, $", 180000), ("s1", "Inventory at cost, end of month 1, $", 190000), ("s2", "Inventory at cost, end of month 2, $", 176000), ("s3", "Inventory at cost, end of month 3, $", 158000),
                   ("buy", "Purchases at cost, $", 110000), ("open", "Units in stock at the start", 8000), ("rec", "Units received", 5000)]),
    ("Next month at retail prices", [("ps", "Planned sales, $", 90000), ("pm", "Planned markdowns, $", 20000), ("pc", "Planned closing stock, $", 440000), ("po", "Opening stock, $", 430000), ("oo", "On order for the month, $", 70000)]),
]
USD, USD0, PCT, X = '"$"#,##0.00', '"$"#,##0', "0.0%", "0.00"
# Results refer to inputs as {name} and to earlier results as [Metric].
RESULTS = [
    ("Sales", [("Net sales", "original ticket value of kept units − markdowns and discounts", "{ticket}-{md}", USD0), ("Conversion rate", "transactions ÷ visitors", "{trans}/{visitors}", PCT),
               ("Average transaction value (ATV)", "net sales ÷ transactions", "[Net sales]/{trans}", USD), ("Units per transaction (UPT)", "net units ÷ transactions", "({sold}-{returned})/{trans}", X),
               ("Average unit retail (AUR)", "net sales ÷ net units", "[Net sales]/({sold}-{returned})", USD), ("Return rate", "units returned ÷ units sold", "{returned}/{sold}", PCT),
               ("Comp sales growth", "net sales ÷ same stores’ net sales last year − 1", "[Net sales]/{ly}-1", PCT), ("Sales per square foot", "net sales ÷ selling space", "[Net sales]/{area}", USD), ("Sales per labor hour", "net sales ÷ hours worked", "[Net sales]/{hours}", USD)]),
    ("Margin", [("Average unit cost (AUC)", "cost of goods sold ÷ net units", "[Cost of goods sold (COGS)]/({sold}-{returned})", USD), ("Initial markup (IMU)", "(original ticket − cost) ÷ original ticket", "1-[Cost of goods sold (COGS)]/{ticket}", PCT),
                ("Markup on cost", "(original ticket − cost) ÷ cost", "{ticket}/[Cost of goods sold (COGS)]-1", PCT), ("Markdown rate", "markdown dollars ÷ net sales", "{md}/[Net sales]", PCT),
                ("Gross margin", "(net sales − cost of goods sold) ÷ net sales", "1-[Cost of goods sold (COGS)]/[Net sales]", PCT), ("Break-even sales", "fixed costs ÷ gross margin %", "{fixed}/[Gross margin]", USD0)]),
    ("Inventory", [("Cost of goods sold (COGS)", "opening inventory + purchases − closing inventory", "{s0}+{buy}-{s3}", USD0), ("Average inventory", "sum of the counts ÷ number of counts", "AVERAGE({s0}:{s3})", USD0),
                   ("Inventory turnover, per year", "COGS ÷ average inventory × 52 ÷ weeks", "[Cost of goods sold (COGS)]/[Average inventory]*52/{weeks}", X), ("GMROI, per year", "gross margin $ ÷ average inventory at cost × 52 ÷ weeks", "([Net sales]-[Cost of goods sold (COGS)])/[Average inventory]*52/{weeks}", X),
                   ("Sell-through", "net units ÷ (opening units + units received)", "({sold}-{returned})/({open}+{rec})", PCT), ("Weeks of supply (WOS)", "units left ÷ average weekly units sold", "({open}+{rec}-{sold}+{returned})/(({sold}-{returned})/{weeks})", X),
                   ("Stock-to-sales ratio", "opening units ÷ units sold in a month", "{open}/(({sold}-{returned})/({weeks}*12/52))", X), ("Shrink rate", "missing stock ÷ net sales", "{shrink}/[Net sales]", PCT),
                   ("Open-to-buy (OTB)", "planned sales + markdowns + closing stock − opening stock − on order", "{ps}+{pm}+{pc}-{po}-{oo}", USD0)]),
]
HOW = ["How to use the retail math calculator", None, "1. Replace the figures in the yellow cells with your own. The numbers you see are an example of one clothing store over 13 weeks.",
       "2. Sales are after returns and without sales tax. Inventory is at landed cost, with freight and duty. Open-to-buy is at retail prices.",
       "3. Enter markdowns and discounts for the units customers kept, at the original ticket price.",
       "4. If your period is not a quarter, change the number of weeks and enter four inventory counts at equal intervals. Turnover and GMROI are converted to a full year.",
       "5. To get open-to-buy at cost, multiply it by 100% minus IMU.", None, "Two checks",
       "Visitors × conversion × UPT × AUR equals net sales.", "GMROI equals turnover × gross margin ÷ (100% − gross margin).", None,
       "Explanations, a practice test and sources: https://www.tatsianabandziuk.com/blog/retail-math-formulas"]

wb = Workbook()
ws, how = wb.active, wb.create_sheet("How to use")
ws.title = "Retail math"


def put(sheet, ref, value, fmt=None, bold=False, color=None, fill=None, box=False, size=11, wrap=False):
    c = sheet[ref]
    c.value = value
    c.font = Font(name="Calibri", size=size, bold=bold, color=color)
    if fmt: c.number_format = fmt
    if fill: c.fill = fill
    if box: c.border = BOX
    if wrap: c.alignment = Alignment(wrap_text=True, vertical="center")


for sheet in (ws, how): sheet.sheet_view.showGridLines = False
put(ws, "A1", "Retail math calculator: 24 formulas on one store", bold=True, color=GREEN, size=15)
put(ws, "A2", "Fill in the yellow cells. The figures are an example.", color=MUTED)
cell, r = {}, 4
for group, fields in INPUTS:
    for col, text in (("A", group), ("B", "Your store")): put(ws, f"{col}{r}", text, bold=True, color="FFFFFF", fill=HEAD, box=True)
    for name, label, value in fields:
        r += 1
        cell[name] = f"$B${r}"
        put(ws, f"A{r}", label, box=True)
        put(ws, f"B{r}", value, "#,##0", fill=INPUT, box=True)
    r += 2
end, r, spot, todo = r, 4, {}, []
for group, metrics in RESULTS:
    for col, text in (("D", group), ("E", "Formula"), ("F", "Result")): put(ws, f"{col}{r}", text, bold=True, color="FFFFFF", fill=HEAD, box=True)
    for name, text, formula, fmt in metrics:
        r += 1
        spot[name] = f"$F${r}"
        todo.append((r, name, text, formula, fmt))
    r += 2
for row, name, text, formula, fmt in todo:
    f = formula
    for k, v in cell.items(): f = f.replace("{" + k + "}", v)
    for k, v in spot.items(): f = f.replace("[" + k + "]", v)
    assert not set("{}[]") & set(f), f
    put(ws, f"D{row}", name, bold=True, box=True)
    put(ws, f"E{row}", text, color=MUTED, box=True, wrap=True)
    put(ws, f"F{row}", f'=IFERROR({f},"")', fmt, bold=True, color=GREEN, box=True)
v = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True, showErrorMessage=True, error="Enter a number of zero or more")
ws.add_data_validation(v)
for ref in cell.values(): v.add(ref.replace("$", ""))
for col, w in zip("ABCDEF", (40, 14, 3, 32, 62, 14)): ws.column_dimensions[col].width = w
ws.freeze_panes = "A4"
how.column_dimensions["A"].width = 110
for i, line in enumerate(HOW):
    if line: put(how, f"A{i + 1}", line, bold=len(line) < 40, color=GREEN if len(line) < 40 else None, wrap=True, size=15 if i == 0 else 11)
for sheet in (ws, how):
    sheet.page_setup.orientation, sheet.page_setup.fitToWidth, sheet.page_setup.fitToHeight = "landscape", 1, 0
    sheet.sheet_properties.pageSetUpPr.fitToPage = True
wb.properties.creator, wb.properties.title = "Tatsiana Bandziuk", "Retail math calculator"
wb.save("public/downloads/retail-math-calculator.xlsx")
