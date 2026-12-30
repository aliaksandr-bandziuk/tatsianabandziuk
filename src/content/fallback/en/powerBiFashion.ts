import type { Service } from "../../types";

/** Industry page of the Power BI service (`parentKey`). The example is SizeReportExample.tsx. */
export const powerBiFashion: Service = {
  key: "power-bi-for-fashion",
  slug: "power-bi-for-fashion",
  parentKey: "power-bi-dashboards",
  number: "03",
  cardTitle: "Power BI for Fashion Brands",
  cardText:
    "Reports by style, colour, size and season: which sizes have sold out, how a new collection compares and what to mark down. With an interactive example.",
  chart: "dashboard",
  chartCaption: "dashboard layout · schematic",
  breadcrumb: "Power BI for fashion",
  h1: { before: "Power BI for Fashion Brands:", accent: "Reports by Style, Size and Season" },
  intro:
    "A Power BI report for a fashion brand has to show what a general sales report leaves out: which sizes have sold out, how a new collection is doing without last year’s figures, and what is worth marking down. I build these reports on one data model for stores, the online shop and wholesale. An interactive example is below.",
  factsTitle: "Typical Power BI project for a fashion brand",
  facts: [
    { label: "Duration", value: "4–8 weeks" },
    { label: "Format", value: "remote / on-site" },
    { label: "Languages", value: "EN / PL / RU" },
    { label: "Deliverables", value: "data model + report" },
    { label: "Experience", value: "10+ years in fashion retail" },
  ],
  factsNote: "Excel and CSV exports are enough to start.",
  problemsTitle: "What a General Power BI Report Misses in Fashion",
  problems: [
    {
      title: "Style Sell-Through Hides Sold-Out Sizes",
      text: "A style at 73% looks like a success. If M has already sold out, customers who wear M have nothing left to buy.",
    },
    {
      title: "New Styles Have No Last Year",
      text: "Comparison by product code comes back empty. Category, price point and week of the season can be compared.",
    },
    {
      title: "Online Returns Arrive After the Sale",
      text: "Until the parcels are back, recent weeks look better than they are. The report needs both dates: sale and return.",
    },
    {
      title: "Stores, Online and Wholesale Count Sales Differently",
      text: "Goods shipped to a wholesale partner are not yet sold to a customer. Sell-in and sell-out are two separate measures.",
    },
  ],
  body: [
    { type: "h2", id: "fashion-dashboard-example", text: "Power BI Fashion Dashboard: an Example by Style and Size" },
    {
      type: "p",
      text: "Six styles in week 8 of a season. Switch between sell-through, stock and weeks of cover, or change the plan and the time left before markdowns: the marks and the decisions recalculate.",
    },
    {
      type: "calculator",
      kind: "sizeReport",
      title: "Style and size report, example",
      note: "The styles and figures are invented. This is a mock-up built into the page, not a Power BI file. Sell-through is units sold after returns ÷ units received. Weeks of cover is stock ÷ average weekly sales of the last four weeks. The rules set for this example: S, M or L at zero means checking transfers and a reorder; a style below plan with stock for longer than the weeks left is a markdown candidate.",
    },
    {
      type: "list",
      items: [
        "The season total looks fine: sell-through is 55.8% against a plan of 50%, and stock covers 7.8 weeks with 8 left.",
        "Four of the six styles still need a decision.",
        "The jumper and the shirt sell best, at 73% each, and both have lost a core size: M and L. Further sales depend on whether those sizes can be moved between stores or reordered.",
        "The skirt has stock for 31 weeks and the jacket for 12. Together they hold 41% of the units left.",
      ],
    },
    {
      type: "p",
      text: "In a real report the same table opens by colour, store and market. How to clean sales of sold-out weeks before ordering the next season is covered in the article about the [size curve](post:size-curve).",
    },
    { type: "h2", id: "fashion-reports", text: "Fashion Reports in Power BI: Pages and the Decisions They Support" },
    {
      type: "table",
      caption: "Report pages for a fashion brand",
      columns: [
        { label: "Page", kind: "text" },
        { label: "Who opens it", kind: "text" },
        { label: "What it shows", kind: "text" },
        { label: "Decision", kind: "text" },
      ],
      rows: [
        { cells: ["Weekly trading", "Commercial team, before the weekly meeting", "Sales against plan and last year by channel and category", "Where to look first"] },
        { cells: ["Style and size", "Buyers and planners, weekly", "Sell-through, stock and cover by colour and size", "Transfer, reorder or leave"] },
        { cells: ["Markdowns", "Buying and pricing, before each price cut", "Slow styles, their stock and the margin after the cut", "What to mark down and how deep"] },
        { cells: ["Returns", "Online shop, monthly", "Return rate by style and size, with reasons", "Fix the size guide, photos or description"] },
        { cells: ["Wholesale", "Sales managers, weekly", "Shipments to each partner, their sales and stock", "Replenish or hold the next delivery"] },
        { cells: ["End of season", "Buying and finance, once a season", "Sell-through curve, cost of markdowns, stock left", "Budget and size split for the next season"] },
      ],
    },
    {
      type: "p",
      text: "One or two pages are enough to start. The first page is described in detail in the article about the [weekly trading report](post:weekly-trading-report). A sales page on open data from a clothing chain is in the [Power BI dashboard examples](post:dashboard-examples).",
    },
    { type: "h2", id: "fashion-data-sources", text: "Fashion Data for Power BI: Sources and What to Check" },
    {
      type: "table",
      caption: "Data for the report and the first thing to check in each source",
      columns: [
        { label: "Source", kind: "text" },
        { label: "What it gives", kind: "text" },
        { label: "Level of detail", kind: "text" },
        { label: "Check first", kind: "text" },
      ],
      rows: [
        { cells: ["Store tills", "Sales, returns, discounts", "Barcode, store, day", "Is VAT in or out of the amounts"] },
        { cells: ["Online shop", "Orders and returns with reasons", "Size-level SKU, order date", "Are cancelled orders excluded"] },
        { cells: ["ERP or warehouse", "Stock, deliveries, cost", "Barcode, location, week", "Is past stock kept, or only today’s balance"] },
        { cells: ["PLM or product file", "Category, colour, season, price point", "Style and colour", "Is each colour and season spelled one way"] },
        { cells: ["Wholesale partners", "Their sales and stock", "Style, better size; week", "Do their product codes match yours"] },
        { cells: ["Plan", "Sales and sell-through targets", "Category, week", "Which version was approved"] },
      ],
    },
    {
      type: "p",
      text: "Stock history is the first thing to ask about. If the system keeps only today’s balance, start saving a weekly copy now: without it, past cover and sold-out weeks can only be rebuilt from stock movements. How the tables fit together is shown in the article about the [star schema for retail](post:retail-star-schema).",
    },
  ],
  postKeys: ["dashboard-examples", "size-curve", "weekly-trading-report"],
  includesTitle: "What Power BI Work for a Fashion Brand Includes",
  includesLead: "Five steps, from the report you use now to handover.",
  includes: [
    {
      label: "01",
      title: "Review of Current Reports and Data",
      text: "Which decisions the team makes each week, which files it uses, and whether the data has sizes and stock history.",
    },
    {
      label: "02",
      title: "KPI Definitions for Fashion Retail",
      text: "Sell-through, net sales, returns, full-price share, week of the season: one formula and one owner for each.",
    },
    {
      label: "03",
      title: "Data Model by Barcode, Style and Colour",
      text: "Sales, stock, deliveries, returns and plan share one product list and one calendar.",
    },
    {
      label: "04",
      title: "Report Pages Checked Against Your Figures",
      text: "Weekly trading and style-and-size pages usually come first. Each is compared with a closed week from your current report.",
    },
    {
      label: "05",
      title: "Refresh, Access by Market and Handover",
      text: "Each market or partner sees its own rows. Your team gets a description of every measure and can change the report itself.",
    },
  ],
  results: [],
  toolsTitle: "Tools for Fashion Reporting: Power BI, Power Query and Excel",
  tools: [
    { label: "BI", title: "Power BI for the Data Model and Report Pages", text: "DAX measures, filters by season and category, access by market." },
    { label: "PQ", title: "Power Query for Till, ERP and Online Shop Exports", text: "The same cleaning steps run at every refresh." },
    { label: "fx", title: "Excel for Open-to-Buy and Size Plans", text: "Plans can stay in Excel. Power BI reads them and compares them with actuals." },
  ],
  caseStudyKey: "weekly-retail-trade-report",
  faqTitle: "Power BI for Fashion: Questions and Answers",
  faq: [
    {
      question: "What should a Power BI expert for the fashion industry know?",
      answer:
        "Beyond data modelling and DAX, a Power BI expert for fashion should know how a season runs, how sell-through, weeks of cover and open-to-buy are calculated, and how sell-in differs from sell-out. A quick test: ask how the report will treat a best-selling style whose size M has sold out.",
    },
    {
      question: "Can Power BI show sell-through by size and colour?",
      answer:
        "Yes, if sales, deliveries and stock are exported by barcode or by size-level SKU. With style-level data the report can only show the total, and a sold-out size stays invisible.",
    },
    {
      question: "Does Power BI connect to Shopify and a fashion ERP?",
      answer:
        "Shopify is not in Microsoft’s own list of connectors, so the data comes through a third-party connector, the Shopify API or scheduled exports. Business Central, SAP HANA and SQL Server have Microsoft connectors. For another ERP, exports saved to one folder are enough: Power BI picks up new files at each refresh.",
    },
    {
      question: "How do you compare a new collection with last year?",
      answer:
        "By what repeats from year to year: category, price point, channel and week of the season. A new dress is compared with dresses at a similar price in the same week after launch, not with a product code that did not exist.",
    },
    {
      question: "How much does Power BI for a fashion brand cost?",
      answer:
        "The licences are $14 per user per month for Power BI Pro and $24 for Premium Per User, billed yearly (Microsoft’s US prices, 2026). Everyone who publishes or opens shared reports needs one; with a Fabric capacity of F64 or larger, only those who publish do. The project is priced after a short call and depends on the number of data sources, report pages and markets.",
    },
    {
      question: "Power BI or a ready-made fashion analytics tool?",
      answer:
        "A ready-made tool starts faster and brings fashion metrics with it, sometimes ordering too. Power BI fits better when the data sits in several systems, when finance and other teams need the same figures, or when the company wants its own definitions. Power BI reports and calculates; planning and ordering stay in Excel or another system.",
    },
  ],
  ctaTitle: "Discuss Power BI Reports for Your Fashion Brand",
  ctaText:
    "Send me the report your team uses now; the figures can be removed. I will reply with what I would change first and which data is missing.",
  seo: {
    title: "Power BI Expert for Fashion Brands: Reports and Example",
    description:
      "Power BI reports for fashion brands: sell-through by style and size, stock, returns and markdowns. Try an example and see what a project includes.",
  },
};
