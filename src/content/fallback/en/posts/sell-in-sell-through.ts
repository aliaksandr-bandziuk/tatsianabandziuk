import type { Post } from "../../../types";
import { postPlan } from "../../registry";

export const post: Post = {
  ...postPlan("sell-in-sell-through", "en"),
  title: "Sell-In vs Sell-Out vs Sell-Through: Definitions, Formulas and a Calculator",
  h1: { before: "Sell-In vs Sell-Out vs Sell-Through:", accent: "Definitions, Formulas and a Calculator" },
  excerpt: "What sell-in, sell-out and sell-through mean, how to calculate them, how to see stock building up at a retail partner, and how much channel inventory is normal.",
  lead: "Sell-in is what a brand sells to a store or retail partner. Sell-out is what the store sells to customers. Sell-through is the share of the available stock that customers have bought. A brand ships 1,000 dresses to a partner that already had 200, and customers buy 720 in 12 weeks. Sell-in is 1,000, sell-out is 720 and sell-through is 720 ÷ 1,200 = 60%.",
  date: "2026-05-29",
  readingMinutes: 15,
  body: [
    { type: "h2", id: "definitions", text: "Sell-In, Sell-Out and Sell-Through: Definitions and Comparison Table" },
    {
      type: "table",
      caption: "Sell-in vs sell-out vs sell-through at a glance",
      columns: [
        { label: "Aspect", kind: "text" },
        { label: "Sell-in", kind: "text" },
        { label: "Sell-out", kind: "text" },
        { label: "Sell-through", kind: "text" },
      ],
      rows: [
        { cells: ["Who sells to whom", "Brand to store, chain or distributor", "Store to customer", "Not a sale but a share of stock"] },
        { cells: ["Unit", "Units or value at wholesale prices", "Units or value at retail prices", "Percentage"] },
        { cells: ["Where the data comes from", "The brand’s invoices and shipments", "Tills, partner reports, marketplace accounts", "Calculated from sell-out and stock"] },
        { cells: ["What it shows", "How much stock entered the channel", "How much customers bought", "What part of the stock has sold"] },
        { cells: ["Example", "1,000 dresses", "720 dresses", "60%"] },
      ],
    },
    {
      type: "p",
      text: "For a wholesale brand, sell-in is usually revenue: under IFRS it is recognised when control of the goods passes to the partner. For goods on consignment, revenue comes only with the sale to the customer. For a brand with its own stores, sell-in is a transfer from the warehouse to the store and brings no revenue either.",
    },
    {
      type: "figure",
      src: "/images/blog/sell-in-sell-out-path.svg",
      alt: "Two routes from brand to customer. Direct: the brand sells to the store, which is sell-in, and the store sells to the customer, which is sell-out. Through a distributor: the brand sells to the distributor, called primary sales or sell-in; the distributor sells to the store, called secondary sales and sometimes also sell-out; the store sells to the customer, called tertiary sales, offtake or sell-out in the retail sense.",
      width: 760,
      height: 452,
      caption: "The route of a product from brand to customer, directly and through a distributor.",
    },
    { type: "h2", id: "secondary-sales", text: "Sell-Out vs Secondary Sales: Two Meanings of the Same Term" },
    {
      type: "p",
      text: "With a distributor between the brand and the store, the product is sold three times. Primary sales go from the brand to the distributor, secondary sales from the distributor to stores, and tertiary sales, or offtake, from stores to customers.",
    },
    {
      type: "p",
      text: "In distribution, sell-out often means secondary sales. In retail it means sales to customers. The numbers differ, because stock can leave the distributor’s warehouse and stay on a shelf. Sell-through has two uses as well: some companies use the word for sell-out itself, not for a percentage. Before comparing reports, ask what was counted. In this article sell-out is always sales to customers.",
    },
    {
      type: "p",
      text: "In this kind of chain, stock has to be calculated at two levels. Otherwise you cannot see where it is stuck:",
    },
    { type: "formula", text: "distributor stock = opening stock + primary sales − secondary sales" },
    { type: "formula", text: "store stock = opening stock + secondary sales − tertiary sales" },
    { type: "h2", id: "what-counts-as-sell-in", text: "What Counts as Sell-In: Orders, Shipments, Goods in Transit and Returns" },
    {
      type: "list",
      items: [
        "A partner’s order is not sell-in yet. It counts once it ships, because an order can still be changed or cancelled.",
        "Goods in transit have left the brand but have not been received by the partner. Count shipments and stock on the same date and at the same event, or some units will be missed or counted twice.",
        "Returns from the partner to the brand are deducted from sell-in. Customer returns are deducted from sell-out.",
        "A delivery to a marketplace warehouse is sell-in only if the platform buys the goods. If you remain the owner until a customer buys, it is a stock transfer.",
        "Sell-in value is usually stated at wholesale prices and sell-out value at retail prices, often including VAT. Do not subtract one from the other. Work in units, or value both at the same price.",
      ],
    },
    { type: "h2", id: "formulas", text: "Sell-In, Sell-Out and Sell-Through Formulas" },
    { type: "formula", text: "sell-in = shipments to the partner − returns from the partner" },
    { type: "formula", text: "sell-out = sales to customers − customer returns" },
    { type: "formula", text: "closing channel stock = opening stock + sell-in − sell-out" },
    { type: "formula", text: "sell-through % = sell-out ÷ (opening stock + sell-in) × 100" },
    { type: "formula", text: "sell-out to sell-in ratio = sell-out ÷ sell-in" },
    { type: "formula", text: "weeks of stock = channel stock ÷ average weekly sell-out" },
    {
      type: "p",
      text: "Use the same period and the same unit for every figure. In the example, 200 + 1,000 − 720 leaves 480 dresses in the channel. The sell-out to sell-in ratio is 0.72, so customers bought 72 dresses for every 100 shipped. Below 1, the partner’s stock is growing. Above 1, the partner is selling down stock it already had. Stock returned to the brand lowers sell-in, so sell-through goes up although customers have not bought a single extra unit. Show large returns on a separate line in the report.",
    },
    {
      type: "p",
      text: "If a partner only shares stock levels, the channel stock formula gives sell-out: opening stock + sell-in − closing stock. The result also includes write-offs, theft and transfers to other stores, so it is less accurate than till data.",
    },
    { type: "h2", id: "calculator", text: "Sell-In and Sell-Out Calculator: Channel Stock and Sell-Through" },
    {
      type: "calculator",
      kind: "channelStock",
      title: "Sell-in, sell-out and channel stock calculator",
      labels: {
        opening: "Opening stock (units)",
        sellIn: "Sell-in after returns (units)",
        sellOut: "Sell-out after returns (units)",
        weeks: "Weeks in the period",
        stock: "Closing channel stock (units)",
        cover: "Weeks of stock",
        sellThrough: "Sell-through",
        ratio: "Sell-out to sell-in ratio",
      },
      note: "A dash instead of the stock means sell-out is higher than the available stock: check the opening stock and returns.",
    },
    {
      type: "p",
      text: "For a single collection, whether eight weeks of stock is a lot depends on the weeks left in the season. With four weeks to go before the sale, about half of the 480 dresses will not sell at full price. The calculation assumes a constant rate of sale. The rate usually changes late in a season, so an average of the last three or four weeks is a better input than the whole season.",
    },
    {
      type: "p",
      text: "Total stock hides sizes. The 480 dresses may include very few of the sizes customers buy most, and then the real cover is shorter than eight weeks. Check large stock figures by size as well.",
    },
    { type: "h2", id: "sell-in-sell-through-example", text: "Sell-In vs Sell-Out Example: Channel Stock Month by Month" },
    {
      type: "table",
      caption: "Illustrative data · one collection at a wholesale partner, units",
      columns: [
        { label: "Month", kind: "text" },
        { label: "Sell-in", kind: "number" },
        { label: "Sell-out", kind: "number" },
        { label: "Closing stock", kind: "number", format: "scale" },
        { label: "Season-to-date sell-through", kind: "number", format: "bars", suffix: "%" },
      ],
      rows: [
        { cells: ["Month 1", 4000, 900, 3100, 22.5] },
        { cells: ["Month 2", 2000, 1500, 3600, 40] },
        { cells: ["Month 3", 1000, 1300, 3300, 52.9] },
        { cells: ["Month 4", 0, 1100, 2200, 68.6] },
      ],
    },
    {
      type: "p",
      text: "Sell-in alone shows a strong start and a decline. Sell-out shows steady demand and 2,200 of 7,000 units still at the partner after four months, almost a third of the deliveries. A gap in the first month is normal, because stores have to be filled. The warning sign is stock that keeps growing when the season’s deliveries should be ending.",
    },
    {
      type: "p",
      text: "That is why the next season should not be planned from sell-in alone. It overstates demand for styles the partner overbought and understates it for styles the partner ordered cautiously and customers bought quickly.",
    },
    { type: "h2", id: "reading-together", text: "How to Read Sell-In and Sell-Out Together: Four Situations" },
    {
      type: "table",
      caption: "What each combination of sell-in and sell-out means and what to do",
      columns: [
        { label: "Sell-in and sell-out", kind: "text" },
        { label: "What is happening", kind: "text" },
        { label: "What to do", kind: "text" },
      ],
      rows: [
        { cells: ["Both rising", "Sales confirm the demand", "Check there is enough stock to replenish"] },
        { cells: ["Sell-in rising, sell-out falling", "Stock is building up at the partner", "Hold shipments, agree transfers or markdowns"] },
        { cells: ["Sell-in falling, sell-out rising", "The partner is selling down its stock", "Offer a reorder before sizes run out"] },
        { cells: ["Both falling", "Demand is weakening or the season is ending", "Compare with the season plan, reduce the next order"] },
      ],
    },
    { type: "h2", id: "channel-inventory-benchmark", text: "Channel Inventory Benchmarks: How Many Months of Stock Fashion Brands and Stores Hold" },
    {
      type: "p",
      text: "There is no official norm, but there is public data to compare your own stock with. The Chinese sportswear brands Li Ning and Xtep report channel inventory in months of sales. The US Census Bureau publishes a similar ratio for all clothing stores in the country.",
    },
    {
      type: "table",
      caption: "Inventory in months of sales: brands and clothing stores",
      columns: [
        { label: "Who", kind: "text" },
        { label: "When", kind: "text" },
        { label: "What is counted", kind: "text" },
        { label: "Inventory", kind: "text" },
      ],
      rows: [
        { cells: ["Li Ning", "December 2025", "Stores, e-commerce and warehouses, at tag price", "4.0 months"] },
        { cells: ["Xtep, core brand", "September 2026", "Retail channel stock, method not disclosed", "4.5–5 months"] },
        { cells: ["US clothing and accessories stores", "Average, November 2025 to October 2026", "Inventory at cost, sales at retail prices", "2.1 months"] },
      ],
    },
    {
      type: "p",
      text: "The US figure does not mean stores there hold half the stock. Inventory is valued at cost and sales at retail prices. With a gross margin of 47.4% (Census data for 2024), the same prices on both sides give 2.1 ÷ (1 − 0.474) ≈ 4 months. Li Ning and US stores therefore hold almost the same stock: about four months, or 17 weeks. Li Ning calls this level healthy.",
    },
    {
      type: "p",
      text: "The right level depends on the month. In US clothing stores the ratio ranged from 1.25 in December, when sales peak, to 2.59 in January. Compare channel stock with the same month of the previous year, not with the previous month.",
    },
    {
      type: "p",
      text: "Four months covers the whole range: basics, the new collection and stock in warehouses. A single seasonal collection needs a different test: weeks of stock should not exceed the weeks left in the season.",
    },
    { type: "h2", id: "normal-sell-out-to-sell-in-ratio", text: "Normal Sell-Out to Sell-In Ratio in Fashion: By Year and by Month" },
    {
      type: "p",
      text: "Guides give a norm without data: 1:1, within 5 to 10% over four weeks. That rule was written for FMCG. Fashion is bought and sold by season, so the norm here is calculated from statistics: sales and inventories of US clothing and accessories stores from 1993 to 2025.",
    },
    {
      type: "p",
      text: "The statistics do not include the stores’ sell-in, but it can be derived. Sell-out is sales at cost, and sell-in is the same sales plus the change in inventory:",
    },
    { type: "formula", text: "sell-in = sales at cost + closing inventory − opening inventory" },
    {
      type: "p",
      text: "Over a full year, a normal sell-out to sell-in ratio is 0.96 to 1.02. That range covers 31 of 33 years. The exceptions are the crisis years 2009 and 2020, at 1.04 and 1.08, when stores bought less than they sold and ran down their stock.",
    },
    {
      type: "p",
      text: "By month the ratio moves far more. New collections arrive in February, September and October, and 0.84 to 0.87 is normal. In December sales far exceed deliveries, and about 1.6 is normal. A ratio of 0.85 in September is a normal intake. The same 0.85 in May is a reason to check the stock.",
    },
    {
      type: "figure",
      src: "/images/blog/sell-out-sell-in-ratio.svg",
      alt: "Normal sell-out to sell-in ratio in US clothing stores by month, median: January 0.93, February 0.85, March 0.95, April 1.05, May 1.03, June 0.98, July 0.96, August 0.94, September 0.84, October 0.87, November 1.03, December 1.60.",
      width: 600,
      height: 560,
      caption: "Sell-out to sell-in ratio by month, without the pandemic years 2020 and 2021.",
    },
    {
      type: "p",
      text: "These are typical values, not ideal ones, and they describe the US. The margin is known only for the full year, and 2025 uses the 2024 margin. If it differed by five points in a given month, December would be 1.5 to 1.7, and the other months would change by no more than 0.02.",
    },
    { type: "h2", id: "calculate-sell-out-to-sell-in-norm", text: "How to Calculate Your Own Sell-Out to Sell-In Norm and a Partner’s Excess Stock" },
    {
      type: "p",
      text: "When sales grow, stock has to grow too, so it is normal to ship a growing partner slightly more than it sells. The annual norm depends on sales growth and on how many months of stock the partner holds:",
    },
    { type: "formula", text: "annual norm = 1 ÷ (1 + months of stock ÷ 12 × growth ÷ (1 + growth))" },
    { type: "formula", text: "excess stock = sell-in − sell-out ÷ norm" },
    {
      type: "table",
      caption: "Annual sell-out to sell-in norm for a partner holding four months of stock",
      columns: [
        { label: "Change in sales over the year", kind: "text" },
        { label: "Norm", kind: "text" },
      ],
      rows: [
        { cells: ["+20%", "0.95"] },
        { cells: ["+10%", "0.97"] },
        { cells: ["+5%", "0.98"] },
        { cells: ["0%", "1.00"] },
        { cells: ["−5%", "1.02"] },
        { cells: ["−10%", "1.04"] },
        { cells: ["−20%", "1.09"] },
      ],
    },
    {
      type: "p",
      text: "Example: a partner received 10,000 units in a year and sold 9,000, and its sales grew by 10%. The ratio is 0.90 against a norm of 0.97. Excess stock is 10,000 − 9,000 ÷ 0.97 ≈ 720 units, not the full difference of 1,000. The other 280 are needed to cover the higher sales. The calculation holds if the partner had no excess stock at the start of the year.",
    },
    {
      type: "p",
      text: "This norm does not apply to a single new collection. It has no opening stock, so its sell-out to sell-in ratio equals sell-through. The usual target is 0.6 to 0.7 before the sale and 0.6 to 0.8 by the end of the season.",
    },
    { type: "h2", id: "channel-inventory-li-ning-xtep", text: "Channel Inventory at Li Ning and Xtep: What Happens When Sell-In Exceeds Sell-Out" },
    {
      type: "p",
      text: "In its 2012 results presentation, Li Ning named the problem itself: sell-in was higher than sell-through, its term for sales to customers. Channel inventory had passed eight months. The company cut shipments, bought back part of the stock from distributors, and weak stores were closed. The network shrank from 8,255 to 6,434 stores in a year. Revenue fell by 24.5% in 2012. The company set a target of five to six months.",
    },
    {
      type: "table",
      caption: "Li Ning channel inventory, months of sales",
      columns: [
        { label: "Date", kind: "text" },
        { label: "Inventory", kind: "text" },
        { label: "What the stock consists of", kind: "text" },
      ],
      rows: [
        { cells: ["February 2012", "Over 8", "55% older than last season"] },
        { cells: ["February 2013", "Over 7", "73% older than last season"] },
        { cells: ["February 2014", "Under 7", "51% older than last season, another 11% at weak sub-distributors"] },
        { cells: ["December 2021", "3.9", "92% new products, 6 months or less"] },
        { cells: ["December 2022", "4.2", "88% new products"] },
        { cells: ["December 2023", "3.6", "87% new products"] },
        { cells: ["December 2024", "4.0", "85% new products"] },
        { cells: ["December 2025", "4.0", "85% new products"] },
      ],
    },
    {
      type: "p",
      text: "The 2012–2014 figures are 12-month averages, and the company grouped stock by age differently then, so the two parts of the table are only roughly comparable. The main point is still clear: in the crisis, most of the stock was old. Check the age of channel stock as well as its size.",
    },
    {
      type: "p",
      text: "Xtep shows how channel stock follows sell-out. At the end of 2022 sales to customers were falling and the channel held 5.5 months of stock. A year later sales were up by more than 30% and stock was down to 4–4.5 months. In 2026 sales are falling again and stock is rising.",
    },
    {
      type: "figure",
      src: "/images/blog/channel-stock-xtep.svg",
      alt: "Xtep channel stock in months of sales and the change in sell-out for the last quarter: December 2022, 5.5 months with sell-out down 7–9%; December 2023, 4–4.5 with sell-out up more than 30%; December 2024, 4 with sell-out up 7–9%; December 2025, 4.5 with flat sell-out; September 2026, 4.5–5 with sell-out down 4–6%.",
      width: 760,
      height: 388,
      caption: "Xtep channel stock and the change in sales to customers.",
    },
    {
      type: "p",
      text: "Months of stock do not rise only because of excess shipments. When sell-out falls, the same number of units takes longer to sell. A report needs both figures: stock in units and weeks of stock.",
    },
    { type: "h2", id: "channel-stuffing", text: "Excess Channel Inventory: How PUMA Took Stock Back in 2025" },
    {
      type: "p",
      text: "PUMA is a more recent example. In 2025 the company took products back from wholesale partners to clear excess inventory and reduced its sales through mass merchants. It names both as reasons for the decline.",
    },
    {
      type: "table",
      caption: "PUMA wholesale sales, € million",
      columns: [
        { label: "Period", kind: "text" },
        { label: "2024", kind: "text" },
        { label: "2025", kind: "text" },
        { label: "Currency-adjusted change", kind: "text" },
      ],
      rows: [
        { cells: ["Full year", "5,972.6", "4,935.0", "−12.8%"] },
        { cells: ["Fourth quarter", "1,387.0", "921.4", "−27.7%"] },
      ],
    },
    {
      type: "p",
      text: "PUMA’s own inventories rose by 2.3% to €2,060m, partly because of the returned stock, and its gross margin fell from 47.6% to 45.0% for the year. PUMA does not disclose how much stock it took back or its partners’ sell-out, so unlike Li Ning and Xtep, its reports do not show the stock in the channel.",
    },
    {
      type: "p",
      text: "Channel stuffing is a different thing: deliberately shipping more than partners can sell in order to report higher revenue. A gap between sell-in and sell-out does not prove it. Overoptimistic orders and weak demand create the same gap.",
    },
    { type: "h2", id: "sell-out-data", text: "How to Get Sell-Out Data From Retail Partners" },
    {
      type: "list",
      items: [
        "A weekly file with sales, returns and stock by style and store. Put the format and the delivery day in the contract.",
        "Marketplace reports: sales after returns and stock in the platform’s warehouses.",
        "An exchange: the partner shares data, and the brand helps with replenishment, transfers or markdowns.",
        "If there is no sales data, opening and closing stock for each month. Sell-out can be calculated from them.",
      ],
    },
    {
      type: "p",
      text: "Show the date of the latest partner file next to the figure. Without it, a missing week of data looks like a drop in demand.",
    },
    { type: "h2", id: "definition-mismatches", text: "Why Commercial and Finance Teams Report Different Sell-Through" },
    {
      type: "list",
      items: [
        "Denominator. One report divides sales by all available stock, another by receipts only. With 200 units carried over, 800 received and 600 net sold, that is 60% or 75%.",
        "Unit. Units and value give different results. Discounts lower value sell-through when stock is valued at full price. Strong sales of expensive styles raise it.",
        "Returns and dates. A return can be booked to the week of purchase or the week it came back. Retail weeks and calendar months also end on different days.",
        "Wholesale. One team counts shipments to partners as sold, another waits for the partner’s sell-out.",
      ],
    },
    { type: "h2", id: "agree-definition", text: "How to Agree One Sell-Through Definition with Finance" },
    {
      type: "p",
      text: "Write the definition on one page before building the report. It has to answer five questions:",
    },
    {
      type: "list",
      items: [
        "Denominator: opening stock plus receipts, or receipts only.",
        "Unit: units, value at cost or value at full retail price.",
        "Returns: date of purchase or date of return.",
        "Calendar: retail weeks or calendar months.",
        "Channels: own stores, website, wholesale partners, marketplaces.",
      ],
    },
    {
      type: "p",
      text: "If both versions are needed, give them different names, for example “sell-through on available stock” and “sell-through on receipts”.",
    },
    { type: "h2", id: "excel", text: "How to Calculate Channel Stock and Sell-Through in Excel" },
    {
      type: "p",
      text: "Use one row per week, with sell-in in column B, sell-out in C and the stock at the start of the season in cell $H$1. Copy the formulas in D and E down. Weeks of stock starts in the fourth week and uses the average of the last four.",
    },
    {
      type: "code",
      caption: "Channel stock, sell-through and weeks of stock in Excel.",
      code: `D2  =$H$1+SUM(B$2:B2)-SUM(C$2:C2)      closing stock
E2  =SUM(C$2:C2)/($H$1+SUM(B$2:B2))    season-to-date sell-through
F5  =D5/AVERAGE(C2:C5)                 weeks of stock`,
    },
    { type: "h2", id: "power-bi-report", text: "Sell-In, Sell-Out and Channel Stock in Power BI: DAX Measures" },
    {
      type: "p",
      text: "Shipments and customer sales are two fact tables connected to the same date, product and partner tables. Stock does not have to be loaded separately if both tables start with the first shipment.",
    },
    {
      type: "code",
      caption: "Table and column names are examples. The 'Date' table has to be marked as a date table.",
      code: `Sell-In Units =
SUM ( Shipments[Units] ) - SUM ( Shipments[ReturnUnits] )

Sell-Out Units =
SUM ( Sales[Units] ) - SUM ( Sales[ReturnUnits] )

Channel Stock Units =
VAR LastDay = MAX ( 'Date'[Date] )
RETURN
    CALCULATE (
        [Sell-In Units] - [Sell-Out Units],
        REMOVEFILTERS ( 'Date' ),
        'Date'[Date] <= LastDay
    )

Sell-Through % =
VAR FirstDay = MIN ( 'Date'[Date] )
VAR OpeningStock =
    CALCULATE (
        [Sell-In Units] - [Sell-Out Units],
        REMOVEFILTERS ( 'Date' ),
        'Date'[Date] < FirstDay
    )
RETURN
    DIVIDE ( [Sell-Out Units], OpeningStock + [Sell-In Units] )

Last Partner File =
CALCULATE (
    MAX ( Sales[Date] ),
    REMOVEFILTERS ( 'Date' ),
    REMOVEFILTERS ( 'Product' )
)`,
    },
    {
      type: "p",
      text: "Partner files usually arrive later than your own shipment data. If the period ends after the date in the Last Partner File measure, stock looks too high and sell-through too low, because shipments are counted and sales are not yet. End the period on or before that date.",
    },
    {
      type: "p",
      text: "Benchmarks, weekly targets and category goals are covered in my article on [sell-through rate](post:sell-through-rate).",
    },
    { type: "h2", id: "sources", text: "Sources for the Definitions, Accounting Rules and Company Figures" },
    {
      type: "sources",
      items: [
        { label: "PUMA, fourth quarter and full year 2025 results", url: "https://about.puma.com/sites/default/files/media/media-download/files/puma-q4-fy-2025-release-english.pdf" },
        { label: "Li Ning, 2025 annual results, slide 14: channel inventory", url: "https://ir.lining.com/en/ir/presentations/pre260319.pdf" },
        { label: "Li Ning, 2013 annual results, slide 19: channel inventory 2012–2014", url: "https://ir.lining.com/en/ir/presentations/pre140324.pdf" },
        { label: "Li Ning, 2012 annual results, slides 5, 24 and 25", url: "https://ir.lining.com/en/ir/presentations/pre130326.pdf" },
        { label: "Li Ning, annual report 2012", url: "https://doc.irasia.com/listco/hk/lining/annual/2012/ar2012.pdf" },
        { label: "Xtep, third quarter 2026 operational update", url: "https://doc.irasia.com/listco/hk/xtep/announcement/a261023.pdf" },
        { label: "Xtep, fourth quarter 2025 operational update", url: "https://doc.irasia.com/listco/hk/xtep/announcement/a260123.pdf" },
        { label: "Xtep, fourth quarter 2024 operational update", url: "https://doc.irasia.com/listco/hk/xtep/announcement/a250109.pdf" },
        { label: "Xtep, fourth quarter 2023 operational update", url: "https://www.xtep.com.hk/en/media/pdf/p240110.pdf" },
        { label: "Xtep, fourth quarter 2022 operational update", url: "https://www.xtep.com.hk/en/media/pdf/p230203.pdf" },
        { label: "FRED, inventories to sales ratio of US clothing stores by month", url: "https://fred.stlouisfed.org/data/MRTSIR448USN" },
        { label: "US Census Bureau, definitions of inventories and the inventories to sales ratio", url: "https://www.census.gov/retail/definitions.html" },
        { label: "FRED, gross margin of US clothing and accessories stores in dollars, used to calculate the share of sales", url: "https://fred.stlouisfed.org/series/AIES448GMAUS" },
        { label: "FRED, monthly sales of US clothing and accessories stores", url: "https://fred.stlouisfed.org/data/MRTSSM448USN" },
        { label: "FRED, monthly inventories of US clothing and accessories stores", url: "https://fred.stlouisfed.org/data/MRTSIM448USN" },
        { label: "FRED, annual sales of US clothing and accessories stores", url: "https://fred.stlouisfed.org/series/AIES448RCTUS" },
        { label: "Rework, the 5 to 10% rule for FMCG", url: "https://resources.rework.com/libraries/fmcg-distribution-growth/fmcg-sales-kpis-metrics" },
        { label: "BeatRoute, primary, secondary and tertiary sales", url: "https://beatroute.io/africa/resources/blog/what-are-primary-secondary-and-tertiary-sales/" },
        { label: "Aton, sell-in, sell-out and sell-through in fashion", url: "https://aton.com/en/atonews/sell-out-fashion-luxury-2027/" },
        { label: "PwC, IFRS in the consumer markets industry: transfer of control and consignment", url: "https://www.pwc.ch/en/images/2021/ch-ifrs-issues-and-solutions-for-the-consumer-markets-industry.pdf" },
        { label: "KPMG, channel stuffing", url: "https://kpmg.com/ae/en/insights/risk-and-regulation/channel-stuffing.html" },
        { label: "Nasdaq, what is channel inventory", url: "https://www.nasdaq.com/articles/what-channel-inventory-2017-10-26" },
      ],
    },
  ],
  faqTitle: "Sell-In, Sell-Out and Sell-Through: Common Questions",
  faq: [
    {
      question: "What is the difference between sell-in and sell-out?",
      answer:
        "Sell-in is what a brand sells to stores, chains or distributors. Sell-out is what stores sell to customers. The difference over a period shows how much the stock in the channel grew or fell.",
    },
    {
      question: "What is the difference between sell-in and sell-through?",
      answer:
        "Sell-in is a quantity: units or value shipped to a partner. Sell-through is a percentage: the share of the partner’s available stock that customers have bought. High sell-in with low sell-through means stock is building up.",
    },
    {
      question: "Is sell-through the same as sell-out?",
      answer:
        "Not in retail reporting. 720 dresses sold is sell-out, and 720 out of 1,200 available, or 60%, is sell-through. Some companies do use sell-through to mean sales to customers, so check the definition in each report.",
    },
    {
      question: "Is sell-in revenue?",
      answer:
        "For a wholesale brand it usually is: under IFRS, revenue is recognised when control of the goods passes to the partner, less expected returns. Consignment works differently. For stock moved to the brand’s own stores there is no revenue until a customer buys.",
    },
    {
      question: "How do you calculate sell-out without till data?",
      answer:
        "Add sell-in to the opening stock and subtract the closing stock. The result also includes write-offs, theft and transfers, so treat it as an estimate.",
    },
    {
      question: "What is a normal sell-out to sell-in ratio?",
      answer:
        "For a full clothing range over a year, 0.96 to 1.02, based on 33 years of US clothing store statistics. By month the norm is different: about 0.85 in February and September, when new collections arrive, and about 1.6 in December. For a single new collection the ratio equals sell-through.",
    },
    {
      question: "How many weeks of channel inventory is normal?",
      answer: "For a full clothing range, about 17 weeks, or four months. That is what Li Ning reports and what US clothing stores hold once inventory and sales are valued at the same prices. For one seasonal collection, weeks of stock should not exceed the weeks left in the season.",
    },
    {
      question: "What does it mean when sell-in is higher than sell-out?",
      answer:
        "The partner’s stock is growing. That is normal at the start of a season. If it continues, the partner usually orders less, asks for markdown support or returns part of the stock.",
    },
  ],
  seo: {
    title: "Sell-In vs Sell-Out vs Sell-Through: Formulas, Calculator",
    description: "Sell-in, sell-out and sell-through explained with formulas, a calculator and fashion benchmarks for channel stock and the sell-out to sell-in ratio.",
  },
};
