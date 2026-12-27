import type { Post } from "../../../types";
import { postPlan } from "../../registry";

export const post: Post = {
  ...postPlan("sell-through-rate", "en"),
  title: "Sell-Through Rate: Formula, Benchmarks and How to Calculate It",
  h1: {
    before: "Sell-Through Rate: Formula, Benchmarks and",
    accent: "How to Calculate It",
  },
  excerpt:
    "The sell-through rate formula and its three denominators, sourced benchmarks by week, a way to set your own target, Excel and DAX.",
  lead: "Sell-through rate is the share of available stock that customers have bought: units sold minus returns, divided by opening stock plus units received. For seasonal fashion, a common target is 60–70% at full price before the sale starts, and guides most often quote 60–80% in total by the end of the season. Your own target depends on the week and on your margin, and both are worked through below.",
  date: "2026-09-10",
  readingMinutes: 15,
  featured: true,
  body: [
    {
      type: "h2",
      id: "definition",
      text: "What Is Sell-Through Rate in Retail",
    },
    {
      type: "p",
      text: "Sell-through rate (STR) shows how much of the stock you put in front of customers has already sold. If 1,000 dresses were available and 600 were sold and kept, the sell-through rate is 60%. The other 400 still have to be sold at full price, marked down, moved to another store or carried over.",
    },
    {
      type: "p",
      text: "It is usually measured in units. A rate means nothing without its period: 40% after three weeks and 40% at the end of the season are opposite results.",
    },
    {
      type: "h2",
      id: "formula",
      text: "Sell-Through Rate Formula with Three Denominators",
    },
    {
      type: "formula",
      text: "sell-through on available stock % = (units sold − units returned) ÷ (opening stock + units received) × 100",
    },
    {
      type: "formula",
      text: "sell-through on receipts % = (units sold − units returned) ÷ units received × 100",
    },
    {
      type: "formula",
      text: "sell-through on the total buy % = (units sold − units returned) ÷ (opening stock + all units ordered for the season) × 100",
    },
    {
      type: "p",
      text: "Take a basic T-shirt that starts the season with 200 units, receives 800 and sells 640, of which 40 come back. On available stock the rate is 600 ÷ 1,000 = 60%. On receipts it is 600 ÷ 800 = 75%. If another 200 units are ordered but not delivered yet, the rate on the total buy is 600 ÷ 1,200 = 50%. All three are correct. They answer different questions:",
    },
    {
      type: "list",
      items: [
        "Available stock: how much of what customers could buy has sold. This is the default for a sales report.",
        "Receipts: how a new delivery or a new style is selling. With no opening stock it equals the first version.",
        "Total buy: how much of the season’s commitment is already sold. Use it when goods arrive in several deliveries.",
      ],
    },
    {
      type: "p",
      text: "If opening stock is not recorded, units sold ÷ (units sold + stock on hand) gives the same answer as the first formula, as long as nothing was written off or moved between locations. For a single store, add transfers in to the units received and subtract transfers out.",
    },
    {
      type: "calculator",
      kind: "sellThrough",
      title: "Sell-through rate calculator",
      labels: {
        opening: "Opening stock (units)",
        received: "Units received",
        sold: "Units sold",
        returned: "Units returned",
        rate: "Sell-through on available stock",
        rateReceived: "Sell-through on receipts only",
      },
      note: "Formula: (sold − returned) ÷ (opening stock + received). The second result divides by received units only.",
    },
    {
      type: "h2",
      id: "full-price",
      text: "Full-Price Sell-Through Rate Formula",
    },
    {
      type: "formula",
      text: "full-price sell-through % = net units sold at full price ÷ (opening stock + units received) × 100",
    },
    {
      type: "p",
      text: "The denominator stays the same; only the sales are split. If 1,000 units were available, 450 sold at full price and 150 on markdown, total sell-through is 60% and full-price sell-through is 45%. The other 15 points were bought with a discount. Two buys with the same 60% can therefore earn very different margins. Agree in advance whether a promo code or a loyalty discount still counts as full price, and book each return against the price at which the piece was sold.",
    },
    {
      type: "h2",
      id: "units-or-value",
      text: "Sell-Through Rate in Units or in Value",
    },
    {
      type: "p",
      text: "The two versions can be far apart. Say 100 of 200 T-shirts that cost 5 have sold, and 10 of 100 coats that cost 100. In units that is 110 ÷ 300 = 36.7%. At cost it is 1,500 ÷ 11,000 = 13.6%: most of the money is still on the rail, in the coats.",
    },
    {
      type: "list",
      items: [
        "Units: for decisions about a style, a colour or a size. A discount does not distort the result.",
        "Cost value: for the whole collection and for a conversation with finance, because it shows how much of the money spent has come back.",
        "Retail value: only if sales and stock are both valued at the original price. Discounted sales over full-price stock understate the rate.",
      ],
    },
    {
      type: "h2",
      id: "returns",
      text: "How Returns Change Sell-Through Rate",
    },
    {
      type: "p",
      text: "Take 1,000 available units, 500 sold and 150 returned. Before returns the rate is 50%, after returns it is 35%. Returns also arrive late, so online the latest weeks always look better than they are: the sales are already in the report and the returns are not. Either mark the last weeks as provisional or reduce fresh sales by the usual return rate of the category.",
    },
    {
      type: "h2",
      id: "over-100",
      text: "Can Sell-Through Rate Be Higher Than 100%",
    },
    {
      type: "p",
      text: "On receipts, yes: sell 900 units after receiving 800 and the rate is 112.5%, because the other 100 came from opening stock. On available stock a figure above 100% points to the data: pre-orders sold before delivery, transfers from other stores that were not counted as received, or a wrong stock count. Fix the denominator before reading the result.",
    },
    {
      type: "h2",
      id: "good-rate",
      text: "What Is a Good Sell-Through Rate: Published Benchmarks",
    },
    {
      type: "p",
      text: "There is no official industry norm. Published figures measure different things, so check what stands behind each one before comparing it with your own report.",
    },
    {
      type: "table",
      caption: "Published sell-through benchmarks and what each one measures",
      columns: [
        { label: "Source", kind: "text" },
        { label: "What is measured", kind: "text" },
        { label: "Rate", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "FashionUnited, 2023",
            "Share of the collection sold at the original price before the sale; purchase value, not units",
            "target 70%, now often about 60%",
          ],
        },
        {
          cells: [
            "Coresight Research and Celect, 2018",
            "Full-price sell-through, survey of 200 US retail managers; share of stock in the question, share of sales in the text",
            "60%, the same in apparel",
          ],
        },
        {
          cells: [
            "Kearney, 2023",
            "Units sold ÷ units ordered or produced, 10 luxury companies",
            "60–80%",
          ],
        },
        {
          cells: [
            "Wall Street Prep",
            "Finance training guide, no data source",
            "60–80% in low-price retail, 20–40% in high-price retail",
          ],
        },
        {
          cells: [
            "Shopify",
            "Goods bought for one period; no data source named",
            "70–80%",
          ],
        },
        {
          cells: [
            "SPS Commerce",
            "Seasonal fashion by the end of the season; “sometimes used”, no data source",
            "60–80%",
          ],
        },
        {
          cells: ["Toolio", "Says no industry benchmark is published", "none"],
        },
      ],
    },
    {
      type: "p",
      text: "For seasonal fashion that gives two reference points. Before the first markdown, 60–70% of the buy sold at full price is a target. By the end of the season, markdown included, guides most often quote 60–80%, so 80% is a strong result. These are targets, not averages: in the data below fashion apparel reaches 41% after 13 weeks and 61.5% after 26. Basics and continuity lines need another measure, weeks of cover, because their stock is topped up all the time.",
    },
    {
      type: "h2",
      id: "by-week",
      text: "Average Sell-Through Rate by Category After 8, 13, 26 and 52 Weeks",
    },
    {
      type: "p",
      text: "The most detailed open data I found comes from Accelerated Analytics, an analytics company that works with suppliers to retail chains. It shows how far a normal rate moves with time.",
    },
    {
      type: "table",
      caption: "Average sell-through, %. Source: Accelerated Analytics",
      columns: [
        { label: "Category", kind: "text" },
        { label: "8 weeks", kind: "number", suffix: "%" },
        { label: "13 weeks", kind: "number", suffix: "%" },
        { label: "26 weeks", kind: "number", suffix: "%" },
        { label: "52 weeks", kind: "number", suffix: "%", format: "scale" },
      ],
      rows: [
        { cells: ["Fashion apparel", 35.6, 41, 61.5, 75.8] },
        { cells: ["Apparel", 24.3, 28.5, 45.5, 68.7] },
        { cells: ["Fashion accessories", 27.9, 33.7, 51.1, 74.9] },
        { cells: ["Fragrance", 22.8, 27.7, 39.8, 62.8] },
        { cells: ["Cosmetics", 25.4, 34.9, 33.1, 47.8] },
      ],
    },
    {
      type: "p",
      text: "Three limits. The sheet was published in March 2016, so the data is about ten years old. It gives no sample size. And it divides units sold by units sold plus stock on hand, so a new delivery lowers the rate, which may be why cosmetics stand lower at week 26 than at week 13. Shopify’s guide repeats the fragrance and cosmetics figures without naming where they come from, so the two pages are one source, not two.",
    },
    {
      type: "h2",
      id: "is-20-good",
      text: "Is a 20% Sell-Through Rate Good",
    },
    {
      type: "p",
      text: "It depends on how long the goods have been on sale:",
    },
    {
      type: "list",
      items: [
        "After two or three weeks, 20% of a seasonal style is a normal start.",
        "After eight weeks it is low: the averages above are already 24% for apparel and 36% for fashion apparel.",
        "At the end of the season it means four fifths of the stock is unsold.",
        "As a monthly rate on a continuity line it is a statement about cover: if 20% of the stock sells in a month, the remaining 80% lasts four more months at the same pace.",
      ],
    },
    {
      type: "h2",
      id: "company-data",
      text: "Sell-Through Rates Reported by Fashion Companies",
    },
    {
      type: "p",
      text: "Retailers rarely publish sell-through. I found two listed companies that do. Cabbeen, a Chinese fashion brand traded in Hong Kong, states every year how much of its latest collections had sold by the end of January.",
    },
    {
      type: "figure",
      src: "/images/blog/sell-through-cabbeen.svg",
      alt: "Share of each year’s collections that Cabbeen had sold by 31 January of the following year: 2016 66.4%, 2018 68%, 2019 71.4%, 2020 66%, 2021 57.1%, 2022 69% (28 February), 2023 73.0%, 2024 73.2%, 2025 62.5%.",
      width: 960,
      height: 486,
      caption:
        "Company annual reports. The figures are minimums: the reports say “over”. 2017 is left out because I could not confirm the January figure.",
    },
    {
      type: "list",
      items: [
        "Between 57% and 73% of a year’s collections had sold by the end of January.",
        "Selling continues after that. The 2024 collections went from 73.2% in January to 78.3% by the end of June 2025, the 2025 collections from 62.5% to 73.8%.",
        "By 30 June about half of the current spring–summer collection had sold: 55.2% in 2025 and 48.4% in 2026.",
      ],
    },
    {
      type: "p",
      text: "Li Ning, a sportswear group, showed rates for selected new lines in its 2019 results. The WADE apparel series reached about 52% in three months and 78% in six, the BAD FIVE series about 53% and 77%. These are lines the company chose to highlight, so read them as strong results, not as an average. Neither company publishes its formula.",
    },
    {
      type: "h2",
      id: "target",
      text: "How to Set a Target Sell-Through Rate from Your Margin",
    },
    {
      type: "p",
      text: "A benchmark shows what others get. The rate you need follows from your own cost, price and markdown. The first threshold is the one that pays for the goods:",
    },
    {
      type: "formula",
      text: "break-even sell-through = unit cost ÷ full price without VAT or sales tax",
    },
    {
      type: "p",
      text: "A dress that costs 20 and sells for 60 before tax pays for the whole buy once 20 ÷ 60 = 33.3% of it has sold at full price. That covers the goods only, not rent, wages or marketing. To reach a planned gross margin, more has to sell before the markdown:",
    },
    {
      type: "formula",
      text: "full-price sell-through needed = (cost ÷ (price × (1 − target margin)) − end-of-season sell-through × (1 − markdown)) ÷ markdown",
    },
    {
      type: "p",
      text: "The table uses the same dress and assumes that 80% is sold by the end of the season and the last 20% brings in nothing. If you sell leftovers through an outlet, count them as sold and use a deeper average markdown.",
    },
    {
      type: "table",
      caption:
        "Full-price sell-through needed · cost 20, price 60 without tax, 80% sold by season end",
      columns: [
        { label: "Average markdown", kind: "text" },
        { label: "Margin 50%", kind: "number", suffix: "%" },
        { label: "Margin 55%", kind: "number", suffix: "%" },
        { label: "Margin 58%", kind: "number", suffix: "%" },
      ],
      rows: [
        { cells: ["30%", 35.6, 60.2, 77.9] },
        { cells: ["40%", 46.7, 65.2, 78.4] },
        { cells: ["50%", 53.3, 68.1, 78.7] },
      ],
    },
    {
      type: "p",
      text: "At a 40% markdown, moving the margin target from 50% to 55% raises the required full-price sell-through from 47% to 65%. At 60% the formula gives 88%, more than the 80% sold in total, so that plan cannot work: change the price, the cost or the size of the buy.",
    },
    {
      type: "h2",
      id: "weekly-plan",
      text: "How to Plan Sell-Through Rate Week by Week",
    },
    {
      type: "p",
      text: "A season target is too late to act on, so spread it over the weeks. Take last season’s curve for the same category and scale it to the new target:",
    },
    {
      type: "formula",
      text: "planned sell-through in week n = last season’s sell-through in week n ÷ last season’s final sell-through × new target",
    },
    {
      type: "table",
      caption:
        "Illustrative data · last season finished at 65%, the new target is 70% in 12 weeks",
      columns: [
        { label: "Week", kind: "text" },
        { label: "Last season", kind: "number", suffix: "%" },
        { label: "Plan", kind: "number", suffix: "%", format: "bars" },
        { label: "Even split", kind: "number", suffix: "%" },
      ],
      rows: [
        { cells: ["Week 2", 12, 12.9, 11.7] },
        { cells: ["Week 4", 28, 30.2, 23.3] },
        { cells: ["Week 6", 41, 44.2, 35] },
        { cells: ["Week 8", 52, 56, 46.7] },
        { cells: ["Week 10", 60, 64.6, 58.3] },
        { cells: ["Week 12", 65, 70, 70] },
      ],
    },
    {
      type: "p",
      text: "An even split hides delays. In this example 38% in week 6 looks ahead of the even split and is six points behind the real plan. If last season was distorted by a late delivery or an early sale, use the average of two or three seasons.",
    },
    {
      type: "h2",
      id: "excel",
      text: "How to Calculate Sell-Through Rate in Excel",
    },
    {
      type: "p",
      text: "Keep one row per style with opening stock, received, sold and returned units. The IF returns an empty cell for a style that has not been delivered yet. A 0% there would look like a failed style.",
    },
    {
      type: "code",
      code: `' Columns: A = style, B = opening stock, C = received, D = sold, E = returned
=IF(B2+C2=0, "", (D2-E2)/(B2+C2))

' Total for all styles in rows 2 to 101: divide sums, never average percentages
=(SUM(D2:D101)-SUM(E2:E101))/(SUM(B2:B101)+SUM(C2:C101))

' One category, name in H2, from a flat table called Styles
=(SUMIFS(Styles[Sold], Styles[Category], H2)-SUMIFS(Styles[Returned], Styles[Category], H2))
 /(SUMIFS(Styles[Opening], Styles[Category], H2)+SUMIFS(Styles[Received], Styles[Category], H2))

' Full-price sell-through needed: J2 = cost, K2 = price without tax,
' L2 = target margin, M2 = end-of-season sell-through, N2 = markdown
=(J2/(K2*(1-L2))-M2*(1-N2))/N2`,
      caption:
        "Excel formulas for sell-through rate. Format the results as percentages.",
    },
    {
      type: "h2",
      id: "average-sell-through",
      text: "How to Calculate the Average Sell-Through Rate of Several Categories",
    },
    {
      type: "p",
      text: "Do not average the percentages. In the table below the plain average of the sell-through column is 54.8%. Weighted by the units received, the real total is 59.5%, because the largest category, denim, sells fastest.",
    },
    {
      type: "table",
      caption:
        "Illustrative data · select the sell-through cells to see their plain average below",
      columns: [
        { label: "Category", kind: "text" },
        { label: "Units received", kind: "number" },
        {
          label: "Sell-through, wk 8",
          kind: "number",
          format: "scale",
          suffix: "%",
        },
        { label: "Gross margin", kind: "number", format: "bars", suffix: "%" },
      ],
      trendColumn: 2,
      rows: [
        { cells: ["Dresses", 1240, 68, 42], trend: "up" },
        { cells: ["Knitwear", 980, 54, 38], trend: "flat" },
        { cells: ["Denim", 1510, 74, 47], trend: "up" },
        { cells: ["Outerwear", 640, 39, 31], trend: "down" },
        { cells: ["Accessories", 720, 61, 55], trend: "up" },
        { cells: ["Footwear", 560, 33, 29], trend: "down" },
      ],
    },
    {
      type: "h2",
      id: "by-size",
      text: "Sell-Through Rate by Size: What the Total Hides",
    },
    {
      type: "p",
      text: "A style can look healthy while customers can no longer buy it. Here the total is 66%, but M is almost gone and most of XL is still there.",
    },
    {
      type: "table",
      caption: "Illustrative data · one style, units by size",
      columns: [
        { label: "Size", kind: "text" },
        { label: "Received", kind: "number" },
        { label: "Net sold", kind: "number" },
        {
          label: "Sell-through",
          kind: "number",
          suffix: "%",
          format: "scale",
        },
      ],
      rows: [
        { cells: ["S", 200, 90, 45] },
        { cells: ["M", 300, 282, 94] },
        { cells: ["L", 300, 255, 85] },
        { cells: ["XL", 200, 33, 16.5] },
        { cells: ["Total", 1000, 660, 66] },
      ],
    },
    {
      type: "p",
      text: "From here the style will slow down even though demand has not changed. The same applies to stores: check style, size and store before you judge a category.",
    },
    {
      type: "h2",
      id: "dax",
      text: "DAX Measures for Sell-Through Rate in Power BI",
    },
    {
      type: "p",
      text: "Stock is a snapshot, so it must not be summed over time. The measures below read opening stock from one day, the day before the season or the period starts, and add up receipts and net sales from there. The model needs a table marked as a date table, with the season start date and the season week in columns, and a stock table with a closing balance for the last day of each week.",
    },
    {
      type: "code",
      code: `-- Calculated column in 'Date'; [SeasonStart] is a Monday
SeasonWeek = INT ( ( 'Date'[Date] - 'Date'[SeasonStart] ) / 7 ) + 1

Net Units =
SUM ( Sales[Units] ) - SUM ( Sales[ReturnUnits] )

-- Sell-through since the start of the season, for the curve
Sell-Through Season to Date % =
VAR LastSaleDate = CALCULATE ( MAX ( Sales[Date] ), REMOVEFILTERS () )
VAR SeasonStart = MIN ( 'Date'[SeasonStart] )
VAR EndDate = MAX ( 'Date'[Date] )
VAR Sold =
    CALCULATE ( [Net Units], REMOVEFILTERS ( 'Date' ),
        DATESBETWEEN ( 'Date'[Date], SeasonStart, EndDate ) )
VAR Received =
    CALCULATE ( SUM ( Receipts[Units] ), REMOVEFILTERS ( 'Date' ),
        DATESBETWEEN ( 'Date'[Date], SeasonStart, EndDate ) )
VAR Opening =
    CALCULATE ( SUM ( Stock[Units] ), REMOVEFILTERS ( 'Date' ),
        'Date'[Date] = SeasonStart - 1 )
RETURN
    IF ( MIN ( 'Date'[Date] ) <= LastSaleDate, DIVIDE ( Sold, Opening + Received ) )

-- Sell-through of one week
Sell-Through of the Week % =
VAR FirstDay = MIN ( 'Date'[Date] )
VAR Opening =
    CALCULATE ( SUM ( Stock[Units] ), REMOVEFILTERS ( 'Date' ),
        'Date'[Date] = FirstDay - 1 )
RETURN
    DIVIDE ( [Net Units], Opening + SUM ( Receipts[Units] ) )

-- Full-price part of the season-to-date rate
Full-Price Sell-Through % =
CALCULATE ( [Sell-Through Season to Date %], Sales[PriceType] = "Full price" )

-- New styles by week since their own launch; Weeks is a separate table with the numbers 1 to 26
Sell-Through by Week since Launch % =
VAR WeekNo = MAX ( Weeks[Week] )
VAR LastSaleDate = CALCULATE ( MAX ( Sales[Date] ), REMOVEFILTERS () )
VAR Styles =
    FILTER (
        SUMMARIZE ( Product, Product[Style], Product[LaunchDate] ),
        NOT ISBLANK ( Product[LaunchDate] )
            && Product[LaunchDate] + 7 * ( WeekNo - 1 ) <= LastSaleDate
    )
VAR Sold =
    SUMX ( Styles,
        VAR Launch = Product[LaunchDate]
        RETURN CALCULATE ( [Net Units], REMOVEFILTERS ( 'Date' ),
            DATESBETWEEN ( 'Date'[Date], Launch, Launch + 7 * WeekNo - 1 ) ) )
VAR Received =
    SUMX ( Styles,
        VAR Launch = Product[LaunchDate]
        RETURN CALCULATE ( SUM ( Receipts[Units] ), REMOVEFILTERS ( 'Date' ),
            DATESBETWEEN ( 'Date'[Date], Launch, Launch + 7 * WeekNo - 1 ) ) )
RETURN
    DIVIDE ( Sold, Received )`,
      caption:
        "DAX measures for sell-through. Rename the tables and columns to match your model and select one season in the report.",
    },
    {
      type: "p",
      text: "The IF in the season measure stops the line at the last week with sales. Without it the curve runs flat to the end of the calendar. The last measure compares styles launched on different dates at the same age and leaves out those that are not that old yet, so the mix of styles changes along the line. I ran the logic of all four measures on small test data. The table shows the results of the first two; enter the same numbers to check your own model.",
    },
    {
      type: "table",
      caption:
        "Test season: opening stock 200, deliveries of 500 and 300 units, total buy 1,000",
      columns: [
        { label: "Week", kind: "text" },
        { label: "Received", kind: "number" },
        { label: "Net sold", kind: "number" },
        { label: "This week", kind: "number", suffix: "%" },
        {
          label: "Season to date",
          kind: "number",
          suffix: "%",
          format: "bars",
        },
        { label: "Of total buy", kind: "number", suffix: "%" },
      ],
      rows: [
        { cells: ["Week 1", 500, 60, 8.6, 8.6, 6] },
        { cells: ["Week 2", 0, 80, 12.5, 20, 14] },
        { cells: ["Week 3", 0, 100, 17.9, 34.3, 24] },
        { cells: ["Week 4", 300, 110, 14.5, 35, 35] },
        { cells: ["Week 5", 0, 110, 16.9, 46, 46] },
        { cells: ["Week 6", 0, 60, 11.1, 52, 52] },
      ],
    },
    {
      type: "p",
      text: "In week 4 sales grew, yet the season-to-date rate barely moved: 300 new units entered the denominator. That is a delivery, not a drop in demand. The last column, on the total buy, is not affected by deliveries.",
    },
    {
      type: "h2",
      id: "weekly-curve",
      text: "Weekly Sell-Through Curve in a Retail Dashboard",
    },
    {
      type: "p",
      text: "One percentage tells you where you are. The curve tells you where you will finish: season-to-date sell-through by week, next to last season and the plan. Compare the same week of the season, not the same calendar week, because seasons do not start on the same date.",
    },
    {
      type: "figure",
      src: "/images/blog/cumulative-sell-through.svg",
      alt: "Cumulative sell-through by week for twelve weeks. This season rises from 15% in week 1 to 75.8% in week 12; last season reaches 67.5%, falling behind from week 3 onwards.",
      width: 900,
      height: 480,
      caption: "Illustrative data. Solid: this season. Dashed: last season.",
    },
    {
      type: "h2",
      id: "low-or-high",
      text: "What to Do When Sell-Through Rate Is Too Low or Too High",
    },
    {
      type: "p",
      text: "A low rate has several possible causes, and only the last one is solved by a discount. Check them in this order:",
    },
    {
      type: "list",
      items: [
        "Sizes: the popular sizes are gone and only the ends of the range are left. Look at sell-through by size.",
        "Allocation: the stock sits in stores that do not sell it. A transfer costs less than a markdown.",
        "Delivery: the goods arrived late and had fewer selling weeks than the plan assumed.",
        "Visibility: the style is not in the window, on the home page or in the newsletter.",
        "Price: the style is out of line with similar products in its category.",
      ],
    },
    {
      type: "p",
      text: "A very high rate early in the season is a warning too. A style that is 95% sold in six weeks is missing most of its sizes, and the sales it lost never appear in the report. Use the pace while the style was in stock: 240 units in eight weeks look like 30 a week, but if the main sizes were available for only five weeks, the real pace was 48. Base the next buy on that figure.",
    },
    {
      type: "h2",
      id: "vs-other-kpis",
      text: "Sell-Through Rate vs Sell-In, Sell-Out, Stock Turn and Weeks of Cover",
    },
    {
      type: "table",
      caption: "Sell-through rate and related retail KPIs",
      columns: [
        { label: "KPI", kind: "text" },
        { label: "Question it answers", kind: "text" },
        { label: "Formula", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "Sell-through",
            "What share of the stock has sold?",
            "net units sold ÷ available units",
          ],
        },
        {
          cells: [
            "Sell-in",
            "How much did the brand ship to retailers?",
            "units shipped",
          ],
        },
        {
          cells: [
            "Sell-out",
            "How much did end customers buy?",
            "units sold to customers",
          ],
        },
        {
          cells: [
            "Stock turn",
            "How many times was the stock sold in a year?",
            "cost of goods sold ÷ average stock at cost",
          ],
        },
        {
          cells: [
            "Weeks of cover",
            "How long will the stock last?",
            "stock on hand ÷ weekly sales",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "Sell-through suits collections that are bought once and sold within a season. Stock turn and weeks of cover suit lines that are reordered.",
    },
    {
      type: "h2",
      id: "ebay",
      text: "eBay Sell-Through Rate: Why the Formula Is Different",
    },
    {
      type: "p",
      text: "Resellers use the same words for another ratio, because they look at a whole marketplace, not at their own stock. The usual version divides listings sold in the last 90 days by listings active now, so it can pass 100%. A second version divides sold listings by sold plus active. With 50 sold and 100 active, the first gives 50%, the second 33%. eBay shows its own sell-through rate in Product Research, but the help page does not explain the calculation. None of these can be compared with a retailer’s sell-through.",
    },
    {
      type: "h2",
      id: "mistakes",
      text: "Common Sell-Through Rate Calculation Mistakes",
    },
    {
      type: "list",
      items: [
        "Quoting a rate without the period or the number of weeks since launch.",
        "Comparing a rate on receipts with last year’s rate on available stock.",
        "Leaving returns in sales, or reading the latest online weeks before the returns are in.",
        "Averaging the percentages of styles or categories instead of dividing total units.",
        "Adding up weekly stock snapshots, which makes the denominator several times too large.",
        "Counting goods in transit as available before they can be sold.",
        "Reporting one rate for full-price and markdown sales together.",
      ],
    },
    {
      type: "p",
      text: "If your team reports sell-through in several ways today, agree on one definition first and build the dashboard second. That is where I start when I set up retail reporting.",
    },
    {
      type: "h2",
      id: "sources",
      text: "Sources of the Sell-Through Rate Benchmarks",
    },
    {
      type: "sources",
      items: [
        {
          label: "Accelerated Analytics, retail sell-thru benchmark data",
          url: "https://www.acceleratedanalytics.com/wp-content/uploads/2016/03/Sell-Through-Benchark-Data-Infographic.pdf",
        },
        {
          label:
            "FashionUnited, important figures used in the fashion industry",
          url: "https://fashionunited.com/news/background/from-margins-to-sell-through-important-figures-used-in-the-fashion-industry/2023112557035",
        },
        {
          label:
            "Coresight Research and Celect, survey of 200 US retail decision-makers",
          url: "https://coresight.com/research/us-retailer-survey-revealing-the-hidden-costs-of-poor-inventory-management-2/",
        },
        {
          label: "Kearney, Produce less and sell more",
          url: "https://www.kearney.com/industry/consumer-retail/article/produce-less-and-sell-more",
        },
        {
          label: "Shopify, sell-through rate",
          url: "https://www.shopify.com/retail/sell-through-rate",
        },
        {
          label: "SPS Commerce, key metrics in fashion, apparel and footwear",
          url: "https://www.spscommerce.com/community/articles/key-metrics-to-track-in-fashion-apparel-and-footwear",
        },
        {
          label: "Wall Street Prep, sell-through rate",
          url: "https://www.wallstreetprep.com/knowledge/sell-through-rate/",
        },
        {
          label: "Toolio, sell-through rate",
          url: "https://www.toolio.com/post/sell-through-rate-how-to-calculate-and-5-strategies-to-optimize",
        },
        {
          label: "Cabbeen, annual report 2016",
          url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2017/0220/ltn20170220142_c.pdf",
        },
        {
          label: "Cabbeen, annual report 2018",
          url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2019/0304/ltn20190304868_c.pdf",
        },
        {
          label: "Cabbeen, annual report 2019",
          url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2020/0311/2020031100292_c.pdf",
        },
        {
          label: "Cabbeen, annual report 2020",
          url: "https://pdf.dfcfw.com/pdf/H2_AN202102081460021514_1.pdf",
        },
        {
          label: "Cabbeen, annual report 2021",
          url: "https://www.hkexnews.hk/listedco/listconews/sehk/2022/0304/2022030400813.pdf",
        },
        {
          label: "Cabbeen, annual report 2022",
          url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2023/0317/2023031700270_c.pdf",
        },
        {
          label: "Cabbeen, annual report 2023",
          url: "https://www.hkexnews.hk/listedco/listconews/sehk/2024/0301/2024030103718_c.pdf",
        },
        {
          label: "Cabbeen, annual report 2024",
          url: "https://www1.hkexnews.hk/listedco/listconews/sehk/2025/0307/2025030700180_c.pdf",
        },
        {
          label: "Cabbeen, interim report 2025",
          url: "https://www.hkexnews.hk/listedco/listconews/sehk/2025/0820/2025082000468.pdf",
        },
        {
          label: "Cabbeen, annual report 2025",
          url: "https://pdf.dfcfw.com/pdf/H2_AN202603261820767299_1.pdf",
        },
        {
          label: "Cabbeen, interim report 2026",
          url: "https://www.hkexnews.hk/listedco/listconews/sehk/2026/0807/2026080700195.pdf",
        },
        {
          label: "Li Ning, 2019 annual results presentation",
          url: "https://ir.lining.com/en/ir/presentations/pre200327.pdf",
        },
        {
          label: "eBay, Product Research help page",
          url: "https://www.ebay.com/help/selling/selling-tools/terapeak-research?id=4853",
        },
        {
          label: "FlowLister, eBay sell-through rate formulas",
          url: "https://flowlister.com/blog/ebay-sell-through-rate/",
        },
      ],
    },
  ],
  faqTitle: "Sell-Through Rate FAQ",
  faq: [
    {
      question: "What is the sell-through rate formula?",
      answer:
        "Sell-through rate = (units sold − units returned) ÷ (opening stock + units received) × 100. Some teams divide by units received only, which gives a higher number when there is carry-over stock. Write the chosen version into the report.",
    },
    {
      question: "What is a good sell-through rate?",
      answer:
        "For seasonal fashion, a common target is 60–70% of the buy sold at full price before the first markdown. By the end of the season guides most often quote 60–80% in total. There is no official industry norm, so also compare the same category in the same week of last season.",
    },
    {
      question: "Is a 20% sell-through rate good?",
      answer:
        "After two or three weeks on sale, 20% is a normal start for a seasonal style. After eight weeks it is low: published averages are about 24% for apparel and 36% for fashion apparel. At the end of a season it means most of the buy is unsold.",
    },
    {
      question: "What does sell-through rate mean?",
      answer:
        "Sell-through rate is the percentage of available stock that customers have bought in a given period. It shows how well a buy matched demand. It is usually measured in units, so on its own it says nothing about price or margin.",
    },
    {
      question: "How do I calculate sell-through rate in Excel?",
      answer:
        'Put opening stock, received, sold and returned units in columns B to E and use =IF(B2+C2=0,"",(D2-E2)/(B2+C2)), formatted as a percentage. For a total, sum the units first and divide the sums. Do not average the percentages.',
    },
    {
      question: "What is full-price sell-through?",
      answer:
        "It is the share of available stock sold before any markdown: net units sold at full price ÷ (opening stock + units received) × 100. If total sell-through is 60% and full-price sell-through is 45%, a quarter of the pieces sold needed a discount.",
    },
    {
      question: "Can sell-through rate be more than 100%?",
      answer:
        "Yes, if you divide by units received only and also sell stock from the previous season. When you divide by opening stock plus receipts, a rate above 100% usually means missing data, such as pre-orders or transfers that were not counted as received.",
    },
    {
      question: "What is the difference between sell-in and sell-through?",
      answer:
        "Sell-in is what a brand ships to its retailers or stores. Sell-through is the share of that stock sold to end customers. High sell-in with low sell-through means that goods are building up in stores.",
    },
  ],
  seo: {
    title: "Sell-Through Rate: Formula, Benchmarks and Calculator",
    description:
      "Sell-through rate formula, average rates after 8, 13, 26 and 52 weeks, a free calculator, a way to set your own target, Excel formulas and DAX.",
  },
};
