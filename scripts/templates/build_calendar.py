"""
Builds the 4-5-4 retail calendar files linked from the article
/blog/retail-calendar-454-power-bi:

  public/downloads/4-5-4-retail-calendar-2026-2028.xlsx  printable years, weeks, days, date finder
  public/downloads/4-5-4-retail-calendar-2026-2028.pdf   the three printable years (needs LibreOffice)
  public/downloads/4-5-4-retail-calendar-days.csv        one row per day, for Power BI

    python scripts/templates/build_calendar.py

The dates are worked out here a second time, independently of
src/content/retailCalendar.ts, so the CSV can be used to test the site code.
"""
from __future__ import annotations

import csv
import os
import shutil
import subprocess
import tempfile
from datetime import date, timedelta

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.workbook.properties import CalcProperties

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "public", "downloads")
NAME = "4-5-4-retail-calendar-2026-2028"
PAGE = "https://www.tatsianabandziuk.com/blog/retail-calendar-454-power-bi"
PRINT_YEARS = [2026, 2027, 2028]
YEARS = range(2022, 2031)

FONT = "Arial"
EMERALD = "0F5B4A"
HEAD = PatternFill("solid", fgColor=EMERALD)
SOFT = PatternFill("solid", fgColor="E8F1EE")
HOLIDAY = PatternFill("solid", fgColor="F6D9C9")
INPUT = PatternFill("solid", fgColor="FFF4C2")
THIN = Side(style="thin", color="D5D2CA")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
MONTHS = ["February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December", "January"]
DAY = timedelta(days=1)


def year_end(year: int) -> date:
    """The Saturday closest to 31 January of the following year."""
    anchor = date(year + 1, 1, 31)
    return min((anchor + DAY * k for k in range(-3, 4)), key=lambda d: (d.weekday() != 5, abs((d - anchor).days)))


def year_start(year: int) -> date:
    return year_end(year - 1) + DAY


def nth(year: int, month: int, weekday: int, n: int) -> date:
    d = date(year, month, 1)
    return d + DAY * ((weekday - d.weekday()) % 7 + 7 * (n - 1))


def easter(year: int) -> date:
    from dateutil.easter import easter as e

    return e(year)


def holidays(year: int) -> dict[date, list[str]]:
    thanksgiving = nth(year, 11, 3, 4)
    last_monday = max(date(year, 5, k) for k in range(25, 32) if date(year, 5, k).weekday() == 0)
    pairs = [
        (date(year, 1, 1), "New Year’s Day"),
        (nth(year, 1, 0, 3), "Martin Luther King Jr. Day"),
        (date(year, 2, 14), "Valentine’s Day"),
        (nth(year, 2, 0, 3), "Presidents’ Day"),
        (easter(year), "Easter"),
        (nth(year, 5, 6, 2), "Mother’s Day"),
        (last_monday, "Memorial Day"),
        (date(year, 6, 19), "Juneteenth"),
        (nth(year, 6, 6, 3), "Father’s Day"),
        (date(year, 7, 4), "Independence Day"),
        (nth(year, 9, 0, 1), "Labor Day"),
        (nth(year, 10, 0, 2), "Columbus Day"),
        (date(year, 10, 31), "Halloween"),
        (date(year, 11, 11), "Veterans Day"),
        (thanksgiving, "Thanksgiving"),
        (thanksgiving + DAY, "Black Friday"),
        (thanksgiving + DAY * 4, "Cyber Monday"),
        (date(year, 12, 25), "Christmas"),
    ]
    out: dict[date, list[str]] = {}
    for d, name in pairs:
        out.setdefault(d, []).append(name)
    return out


HOLIDAYS: dict[date, list[str]] = {}
for y in range(min(YEARS), max(YEARS) + 2):
    HOLIDAYS.update(holidays(y))


def weeks(year: int) -> list[dict]:
    rows, d, n = [], year_start(year), 1
    lengths = [4, 5, 4] * 4
    if (year_end(year) - d).days + 1 == 371:
        lengths[-1] = 5
    for m, length in enumerate(lengths):
        for k in range(length):
            end = d + DAY * 6
            prev = d - DAY * 364
            same = year_start(year - 1) + DAY * 7 * (n - 1)
            names = [f"{x} ({day:%d %b})".replace("(0", "(") for day in (d + DAY * i for i in range(7)) for x in HOLIDAYS.get(day, [])]
            rows.append(
                {
                    "year": year, "week": n, "quarter": m // 3 + 1, "month": m + 1, "name": MONTHS[m], "wom": k + 1,
                    "start": d, "end": end, "holidays": ", ".join(names),
                    "ly": prev if n <= 52 else None, "same": same if n <= 52 else None,
                }
            )
            d, n = d + DAY * 7, n + 1
    assert d == year_start(year + 1)
    return rows


def locate(d: date) -> tuple[int, int]:
    y = d.year if d >= year_start(d.year) else d.year - 1
    return y, (d - year_start(y)).days // 7 + 1


def put(ws, r, c, v, *, bold=False, size=10, color="17181C", fill=None, fmt=None, align="left", box=False, wrap=False, shrink=False, italic=False):
    x = ws.cell(r, c, v)
    x.font = Font(name=FONT, size=size, bold=bold, color=color, italic=italic)
    x.alignment = Alignment(horizontal=align, vertical="center" if not wrap else "top", wrap_text=wrap, shrink_to_fit=shrink)
    if fill:
        x.fill = fill
    if fmt:
        x.number_format = fmt
    if box:
        x.border = BOX
    return x


def head(ws, r, titles):
    for c, t in enumerate(titles, 1):
        put(ws, r, c, t, bold=True, color="FFFFFF", fill=HEAD, box=True, wrap=True)
    ws.row_dimensions[r].height = 30


def printable(wb: Workbook, year: int) -> None:
    ws = wb.create_sheet(str(year))
    ws.sheet_view.showGridLines = False
    rows = weeks(year)
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=26)
    put(ws, 1, 1, f"4-5-4 retail calendar, fiscal {year}", bold=True, size=16, color=EMERALD)
    ws.row_dimensions[1].height = 24
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=26)
    first, last = rows[0]["start"], rows[-1]["end"]
    put(ws, 2, 1, f"{first.day} {first:%B %Y} – {last.day} {last:%B %Y}, {len(rows)} weeks. Weeks run Sunday to Saturday. Shaded days are US holidays and shopping days.", size=9)
    top = 4
    for q in range(4):
        height = 0
        for p in range(3):
            month = q * 3 + p + 1
            left = 1 + p * 9
            block = [w for w in rows if w["month"] == month]
            height = max(height, len(block))
            ws.merge_cells(start_row=top, start_column=left, end_row=top, end_column=left + 7)
            put(ws, top, left, f"{MONTHS[month - 1]} · {len(block)} weeks", bold=True, color="FFFFFF", fill=HEAD, size=10)
            for i, t in enumerate(["Wk", "S", "M", "T", "W", "T", "F", "S"]):
                put(ws, top + 1, left + i, t, bold=True, size=8, fill=SOFT, align="center", box=True)
            for k, w in enumerate(block):
                put(ws, top + 2 + k, left, w["week"], bold=True, size=9, color=EMERALD, fill=SOFT, align="center", box=True)
                for i in range(7):
                    d = w["start"] + DAY * i
                    put(ws, top + 2 + k, left + 1 + i, d, size=9, fmt="mmm d" if d.day == 1 else "d", bold=d.day == 1,
                        fill=HOLIDAY if d in HOLIDAYS else None, align="center", box=True, shrink=True)
        top += height + 3
    names = [(d, x) for w in rows for d in (w["start"] + DAY * i for i in range(7)) for x in HOLIDAYS.get(d, [])]
    put(ws, top, 1, "Holidays by retail week", bold=True, color=EMERALD)
    per = -(-len(names) // 3)
    for i, (d, x) in enumerate(names):
        r, c = top + 1 + i % per, 1 + (i // per) * 9
        ws.merge_cells(start_row=r, start_column=c, end_row=r, end_column=c + 7)
        put(ws, r, c, f"Week {locate(d)[1]}: {x}, {d.day} {d:%b %Y}", size=8)
    end = top + per + 2
    note = "Dates follow the NRF rule: the year ends on the Saturday closest to 31 January."
    if len(rows) == 53:
        note += " Week 53 is added to retail January."
    ws.merge_cells(start_row=end, start_column=1, end_row=end, end_column=26)
    x = put(ws, end, 1, f"{note} Prepared by Tatsiana Bandziuk, tatsianabandziuk.com. Not an NRF publication.", size=8, color="4F5A53")
    x.hyperlink = PAGE
    for r in range(3, end + 1):
        ws.row_dimensions[r].height = 21 if r < top else 15
    for c in range(1, 27):
        ws.column_dimensions[get_column_letter(c)].width = 2 if c in (9, 18) else 5.2
    ws.page_setup.orientation = "portrait"
    ws.page_setup.paperSize = 9
    ws.page_setup.fitToWidth = ws.page_setup.fitToHeight = 1
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.print_area = f"A1:Z{end}"
    ws.print_options.horizontalCentered = True
    ws.page_margins.left = ws.page_margins.right = 0.4
    ws.page_margins.top = ws.page_margins.bottom = 0.5


def table(ws, titles, rows, widths, dates):
    head(ws, 1, titles)
    for r, row in enumerate(rows, 2):
        for c, v in enumerate(row, 1):
            x = ws.cell(r, c, v)
            x.font = Font(name=FONT, size=10)
            if c in dates:
                x.number_format = "yyyy-mm-dd"
                x.alignment = Alignment(horizontal="left")
    for c, w in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = f"A1:{get_column_letter(len(titles))}{len(rows) + 1}"


def finder(ws) -> None:
    put(ws, 1, 1, "Retail week for any date", bold=True, size=14, color=EMERALD)
    put(ws, 2, 1, "Type or paste dates into the yellow column. The other columns are formulas. Copy the last row down if you need more.")
    head(ws, 4, ["Date", "Retail year", "Retail week", "Quarter", "Retail month", "Month name", "Same day last year (NRF)", "Weeks in the year"])
    samples = [date(2026, 12, 28), date(2027, 1, 31), date(2027, 11, 26), date(2029, 2, 3)] + [None] * 46
    for r, d in enumerate(samples, 5):
        put(ws, r, 1, d, fill=INPUT, fmt="yyyy-mm-dd", box=True)
        start = lambda y: f"(DATE({y},2,4)-WEEKDAY(DATE({y},2,4))+1)"
        week_q = f"(C{r}-13*(D{r}-1))"
        f = [
            f"YEAR(A{r})-(A{r}<{start(f'YEAR(A{r})')})",
            f"INT((A{r}-{start(f'B{r}')})/7)+1",
            f"MIN(4,INT((C{r}-1)/13)+1)",
            f"3*(D{r}-1)+IF({week_q}<=4,1,IF({week_q}<=9,2,3))",
            f"CHOOSE(E{r}," + ",".join(f'"{m}"' for m in MONTHS) + ")",
            f'IF(C{r}=53,"no pair",A{r}-364)',
            f"({start(f'(B{r}+1)')}-{start(f'B{r}')})/7",
        ]
        for c, x in enumerate(f, 2):
            put(ws, r, c, f'=IF(A{r}="","",{x})', box=True, fmt="yyyy-mm-dd" if c == 7 else "General")
    for c, w in enumerate([14, 12, 12, 10, 14, 14, 26, 18], 1):
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.freeze_panes = "A5"


def about(ws) -> None:
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 100
    lines = [
        ("4-5-4 retail calendar 2026–2028", True),
        ("Sheets 2026, 2027 and 2028: one printable page per fiscal year.", False),
        ("Weeks: every week of fiscal 2022–2030 with holidays and the week to compare with last year.", False),
        ("Days: one row per day for fiscal 2022–2030. Load it into Power BI as the calendar table.", False),
        ("Date finder: formulas that return the retail week, month and quarter for any date.", False),
        ("", False),
        ("How the dates are calculated", True),
        ("Weeks run Sunday to Saturday. The year ends on the Saturday closest to 31 January, so the next year starts on the Sunday between 29 January and 4 February.", False),
        ("Each quarter has months of 4, 5 and 4 weeks. Fiscal 2023 and 2028 have 53 weeks; the extra week belongs to retail January.", False),
        ("All dates are calculated by the rule published by the National Retail Federation. NRF’s own calendars are at nrf.com/resources/4-5-4-calendar.", False),
        ("", False),
        ("Two ways to compare with last year", True),
        ("“Last year, NRF” is the date 52 weeks earlier. “Last year, same week number” keeps the week number. They differ only in the year after a 53-week year: fiscal 2024 and 2029.", False),
        ("Week 53 has no matching week last year, so those cells are empty.", False),
        ("", False),
        ("Prepared by Tatsiana Bandziuk. This is not an NRF publication. Some retailers use other calendars: check yours before you use the dates.", False),
    ]
    for r, (t, bold) in enumerate(lines, 1):
        put(ws, r, 1, t, bold=bold, size=12 if bold else 10, color=EMERALD if bold else "17181C", wrap=True)
        if len(t) > 100:
            ws.row_dimensions[r].height = 28
    x = put(ws, len(lines) + 1, 1, PAGE, color="0563C1")
    x.hyperlink = PAGE


def build() -> None:
    os.makedirs(OUT, exist_ok=True)
    allweeks = [w for y in YEARS for w in weeks(y)]
    wb = Workbook()
    wb.remove(wb.active)
    for y in PRINT_YEARS:
        printable(wb, y)
    with tempfile.TemporaryDirectory() as tmp:
        wb.properties.title = "4-5-4 Retail Calendar 2026, 2027 and 2028"
        wb.properties.creator = "Tatsiana Bandziuk"
        src = os.path.join(tmp, f"{NAME}.xlsx")
        wb.save(src)
        subprocess.run(["soffice", "--headless", "--convert-to", "pdf", "--outdir", tmp, src], check=True, capture_output=True)
        shutil.copyfile(os.path.join(tmp, f"{NAME}.pdf"), os.path.join(OUT, f"{NAME}.pdf"))

    ws = wb.create_sheet("Weeks")
    table(
        ws,
        ["Retail year", "Retail week", "Quarter", "Retail month", "Month name", "Week of month", "Starts (Sunday)", "Ends (Saturday)", "US holidays", "Last year, NRF: week starts", "Last year, NRF: week", "Last year, same week number: starts"],
        [[w["year"], w["week"], w["quarter"], w["month"], w["name"], w["wom"], w["start"], w["end"], w["holidays"], w["ly"], locate(w["ly"])[1] if w["ly"] else None, w["same"]] for w in allweeks],
        [12, 12, 10, 13, 13, 14, 16, 16, 52, 18, 16, 20], {7, 8, 10, 12},
    )
    titles = ["Date", "Retail Year", "Quarter", "Period", "Period Name", "Week of Year", "Week Index", "LY Date", "LY Date Same Week", "LY Week Index", "Holiday"]
    days = []
    for i, w in enumerate(allweeks, 1):
        for k in range(7):
            d = w["start"] + DAY * k
            days.append([d, w["year"], w["quarter"], w["month"], w["name"][:3], w["week"], i, w["ly"] + DAY * k if w["ly"] else None,
                         w["same"] + DAY * k if w["same"] else None, i - 52 if w["ly"] and i > 52 else None, ", ".join(HOLIDAYS.get(d, []))])
    table(wb.create_sheet("Days"), titles, days, [12, 12, 10, 10, 13, 14, 12, 12, 18, 14, 28], {1, 8, 9})
    finder(wb.create_sheet("Date finder"))
    about(wb.create_sheet("About"))
    wb.calculation = CalcProperties(fullCalcOnLoad=True)
    wb.save(os.path.join(OUT, f"{NAME}.xlsx"))
    with open(os.path.join(OUT, "4-5-4-retail-calendar-days.csv"), "w", newline="", encoding="utf-8-sig") as f:
        wr = csv.writer(f)
        wr.writerow(titles)
        wr.writerows([["" if v is None else v.isoformat() if isinstance(v, date) else v for v in row] for row in days])


if __name__ == "__main__":
    build()
