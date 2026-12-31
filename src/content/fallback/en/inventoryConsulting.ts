import type { Service } from "../../types";

/** Main service about goods already bought. The example is StockPlanExample.tsx. */
export const inventoryConsulting: Service = {
  key: "retail-inventory-consulting",
  slug: "retail-inventory-consulting",
  number: "07",
  cardTitle: "Retail Inventory Analysis and Optimisation",
  cardText: "How much stock is too much, which stores run out and what to do with each style: mark down, move, stop reorders or keep. For clothing brands and stores, with an interactive example.",
  chart: "stockBalance",
  chartCaption: "stock against the need · by store",
  breadcrumb: "Retail inventory consulting",
  h1: { before: "Retail Inventory Consulting:", accent: "Stock Analysis for Fashion Brands and Stores" },
  intro: "Retail inventory consulting deals with goods you have already bought: how much is too much, where styles run out and what to do with each of them. I work with clothing brands, stores and distributors on their own stock and sales data. The result is a list of decisions with pieces and money, and rules the team can repeat every week.",
  factsTitle: "Typical inventory analysis project",
  facts: [
    { label: "Diagnostic", value: "2 weeks" },
    { label: "Full project", value: "4–8 weeks" },
    { label: "Format", value: "remote / on-site" },
    { label: "Languages", value: "EN / PL / RU" },
    { label: "Deliverables", value: "stock map + action list" },
    { label: "Experience", value: "10+ years in fashion retail" },
  ],
  factsNote: "Exports of stock, sales and receipts are enough to start.",
  problemsTitle: "Inventory Problems in Clothing Stores That Totals Do Not Show",
  problems: [
    {
      title: "Normal Stock in Total, Empty Shelves in One Store",
      text: "Nine weeks of stock for the company can mean three weeks in the online shop and eighteen in a city centre store.",
    },
    {
      title: "Old Collections Take Money from the New One",
      text: "Goods of past seasons stay in the stock value, so the budget for the next purchase shrinks and the reason is not visible.",
    },
    {
      title: "Reorders Continue for Goods That Already Lie There",
      text: "Automatic reorders look at one size or one warehouse and not at everything the company has.",
    },
    {
      title: "Every Store Decides on Its Own",
      text: "One store marks down a style that sells at full price in another. Nobody compares a transfer with a markdown.",
    },
  ],
  body: [
    { type: "h2", id: "inventory-analysis-example", text: "Inventory Analysis Example: What to Move, Mark Down and Reorder" },
    {
      type: "p",
      text: "Six styles in three places, eight weeks before the end of the season. Change the weeks or the delivery time, and the decisions are recalculated.",
    },
    {
      type: "calculator",
      kind: "stockPlan",
      title: "Stock plan by store, example",
      note: "The styles and figures are invented. Prices are without VAT. Need is average weekly sales, without the weeks when the product was missing, × weeks to the end of the season, or × the normal stock for all-year styles. Places: the online shop, a city centre store and a store in a shopping centre. Goods above the need first go to places where the same style is short. The calculation assumes that weekly sales stay the same; the last field shows what happens if they do not. “Left for markdown” is how many pieces have to sell on top of that pace; the price itself is reduced for the whole style.",
    },
    {
      type: "list",
      items: [
        "The knit jumper looks fine for the company: 9.5 weeks of stock, 8 weeks to go. But the online shop runs out in 3 weeks, while the city centre store has 18. Moving 50 pieces helps more than any order. The decision holds if sales turn out 20% lower or higher: then 34 or 64 pieces are moved.",
        "The party dress is short of 82 pieces, but a reorder that takes 6 weeks is worth 26 at most, and only if the dress still sells at a good price in the last two weeks. The rest would arrive when the season is over.",
        "Slim jeans have 5.7 weeks of stock, and a reorder takes 6. The order is already late, although the shelves are still full.",
        "Basic T-shirts need no markdown. They sell all year, so it is enough to stop reorders until the stock is back to normal.",
        "After the moves 43% of the money still lies in goods above the need. More than half of that is T-shirts, the rest is mostly one shirt.",
      ],
    },
    {
      type: "p",
      text: "In a real project the same table goes down to sizes and colours. Every store also keeps a minimum: enough pieces for a full display and a set of main sizes, so not all of the surplus can be taken away. How old the stock is, and whether old goods should be sold now or kept for the next season, you can check yourself in the article with the free [inventory aging calculator](post:inventory-aging).",
    },
    { type: "h2", id: "transfer-or-markdown", text: "Move Stock to Another Store or Mark It Down: How to Compare" },
    { type: "p", text: "A transfer costs money, and a markdown costs margin. The limit is simple:" },
    { type: "formula", text: "Most you can pay to move one piece = price in the other store − price you would get here" },
    {
      type: "p",
      text: "The jumper costs 55 online. If the city centre store could sell its surplus only at 40% off, it would get 33. So moving one piece pays off while it costs less than 22 with packing and work. There is a second reason: a markdown in the city centre lowers the price of all 90 jumpers there, not only of the 50 extra ones.",
    },
    {
      type: "p",
      text: "The rule works only if the other store really sells the style at full price. Moving goods to a place where they sell slowly just hides the problem for a few weeks.",
    },
    { type: "h2", id: "cash-from-inventory", text: "How Much Cash Inventory Optimisation Can Free" },
    { type: "p", text: "The money comes back in two ways, and they should not be mixed:" },
    {
      type: "table",
      caption: "Two ways to free cash, on the example",
      columns: [
        { label: "Goods", kind: "text" },
        { label: "Above the need, at cost", kind: "text" },
        { label: "How the money comes back", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "Season styles",
            "4,740",
            "Through sales at a reduced price. The amount depends on the markdown and can be lower than the cost",
          ],
        },
        {
          cells: [
            "All-year styles",
            "5,544",
            "Through orders you do not place for about 21 weeks. Usually without a markdown, if orders already on their way can be stopped",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "So the first question is not “by how many per cent can stock be cut” but which part of it is seasonal. Without your data any promised percentage would be a guess, and this page does not give one. The two-week diagnostic ends with this table for your own stock.",
    },
    {
      type: "p",
      text: "What is documented is the effect of better distribution. In a controlled experiment Zara sent goods to stores by a calculation model instead of the old procedure, and sales grew by 3–4%. That was about new deliveries and Zara’s own data, so take the direction from it, not the figure.",
    },
    { type: "h2", id: "inventory-diagnostic-results", text: "What You Receive After the Inventory Analysis" },
    {
      type: "table",
      caption: "Documents and the questions they answer",
      columns: [
        { label: "Document", kind: "text" },
        { label: "Question", kind: "text" },
        { label: "Who uses it", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "Data check",
            "Can the stock figures be trusted, and which goods have no receipts or sales",
            "IT, logistics",
          ],
        },
        {
          cells: [
            "Stock map in Power BI or Excel",
            "How much lies where: by season, age, store and size",
            "Buying, planning",
          ],
        },
        {
          cells: [
            "Action list",
            "What to mark down, move, stop reordering or store, in pieces and money",
            "Buying, stores, online shop",
          ],
        },
        {
          cells: [
            "Rules for every week",
            "At what stock a decision is needed and who makes it",
            "The whole commercial team",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "The diagnostic covers the first three documents for one category or market. The full project adds the rules, the weekly report and the remaining categories.",
    },
    { type: "h2", id: "data-for-inventory-analysis", text: "Data for Inventory Analysis: What to Prepare" },
    {
      type: "table",
      caption: "Exports needed and what is checked first",
      columns: [
        { label: "Export", kind: "text" },
        { label: "Detail", kind: "text" },
        { label: "What is checked", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "Stock today, better with weekly history",
            "Barcode or size, store",
            "Negative stock, goods without sales for months",
          ],
        },
        {
          cells: [
            "Sales and returns",
            "Barcode or size, store, week",
            "Weeks when the product was out of stock: they lower the average",
          ],
        },
        {
          cells: [
            "Receipts from suppliers",
            "Barcode, date",
            "Transfers booked as new receipts",
          ],
        },
        {
          cells: [
            "Product list",
            "Style, colour, season, cost, price",
            "One season written in several ways",
          ],
        },
        {
          cells: [
            "Orders on their way",
            "Style, quantity, date",
            "Orders that can still be changed",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "Six months of sales are enough for a first look, a full year is better: without it season goods cannot be compared with last season. If the system keeps only today’s stock, a weekly copy has to be saved from the first day.",
    },
    {
      type: "p",
      text: "The check comes first for a reason. Researchers compared almost 370,000 stock records with the shelves in 37 stores of one retailer, and 65% did not match.",
    },
    { type: "p", text: "From your side the project needs one person who knows the exports and one who can decide on prices, transfers and orders." },
    { type: "h2", id: "what-inventory-consulting-does-not-cover", text: "What This Inventory Service Does Not Cover" },
    {
      type: "list",
      items: [
        "Counting goods in stores and warehouses. If the stock figures are wrong, the count comes first.",
        "Moving goods and changing price tags. Your stores do this by the list.",
        "Warehouse layout, picking and transport.",
        "Selling or installing an ERP or a stock management system. The work is done on exports from the one you have.",
        "How much to buy for the next season: that is [assortment planning](service:assortment-planning). The two services meet at the end of the season, when the leftover changes the next purchase.",
      ],
    },
    { type: "h2", id: "inventory-studies", text: "Studies on Stock Accuracy and Distribution Between Stores" },
    {
      type: "sources",
      items: [
        {
          label: "DeHoratius and Raman: Inventory Record Inaccuracy, Management Science, 2008",
          url: "https://ideas.repec.org/a/inm/ormnsc/v54y2008i4p627-641.html",
        },
        {
          label: "Caro and Gallien: Inventory Management of a Fast-Fashion Retail Network, experiment at Zara, 2007",
          url: "https://web.mit.edu/jgallien/www/InvMgtRetailNetworkCaroGallien2007.pdf",
        },
      ],
    },
  ],
  postKeys: [
    "inventory-aging",
    "weeks-of-cover",
    "markdown-strategy",
  ],
  includesTitle: "What Retail Inventory Consulting Includes",
  includesLead: "Five steps, from the data check to a weekly routine without me.",
  includes: [
    {
      label: "01",
      title: "Check of Stock, Sales and Receipt Data",
      text: "Stock is compared with receipts, sales and returns. Goods that exist only in the system are listed separately.",
    },
    { label: "02", title: "Stock Map by Season, Age, Store and Size", text: "Weeks of stock, share of past seasons and missing sizes for every category." },
    {
      label: "03",
      title: "Excess and Missing Stock in Money",
      text: "How much lies above the need, at cost, and which sales are at risk because sizes are missing.",
    },
    {
      label: "04",
      title: "Action List: Mark Down, Move, Stop Reorders, Store",
      text: "Each group of goods gets one decision, the number of pieces and a date after which the decision loses its value.",
    },
    {
      label: "05",
      title: "Weekly Stock Rules and Report for the Team",
      text: "Limits, an owner for every decision and a report in Power BI or Excel that the team runs itself.",
    },
  ],
  results: [],
  toolsTitle: "Tools for Retail Inventory Analysis",
  tools: [
    { label: "BI", title: "Power BI Stock Report by Store and Size", text: "Weeks of stock, age and missing sizes, updated every week." },
    {
      label: "fx",
      title: "Excel Model for Transfers, Markdowns and Reorders",
      text: "The calculation from the example on your data, with limits you can change.",
    },
    { label: "PQ", title: "Power Query for Exports from ERP and Tills", text: "The same cleaning steps for every new export." },
  ],
  caseStudyKey: "womenswear-range-plan-rebuild",
  faqTitle: "Retail Inventory Consulting FAQ",
  faq: [
    {
      question: "What does a retail inventory consultant do?",
      answer: "A retail inventory consultant checks how much stock a retailer has, where it lies and how fast it sells, and turns this into decisions: what to mark down, move between stores, reorder or stop buying. In clothing the work is done by season and size, because a total hides both. A warehouse consultant does something else: storage, picking and transport.",
    },
    {
      question: "How is inventory analysis different from inventory management software?",
      answer: "Software keeps the records and can suggest reorders by the rules it was given. Analysis checks whether these rules and data are right for your goods and what to do with stock that is already there. The result can then be set up in the software you use.",
    },
    {
      question: "How long does an inventory analysis take?",
      answer: "The diagnostic takes two weeks for one category or market once the exports are ready. The full project takes 4–8 weeks, depending on the number of stores and the state of the data.",
    },
    {
      question: "Is inventory consulting useful for one store or a small online shop?",
      answer: "Often a free calculator is enough. With one place there is nothing to move, and stock age, weeks of cover and markdowns can be calculated with the tools on this site. A project makes sense when there are several stores, markets or warehouses, or when nobody has time for the calculation.",
    },
    {
      question: "Does inventory optimisation mean cutting stock?",
      answer: "Not always. In most clothing stores there is too much of one style and too little of another. In the example on this page stock is reduced in four styles and increased in two.",
    },
    {
      question: "Which systems do the data come from?",
      answer: "Any system that exports stock, sales and receipts to Excel or CSV: an ERP, a till system, Shopify or a warehouse program. Access to the system itself is not needed for the diagnostic.",
    },
    {
      question: "How much does an inventory analysis cost?",
      answer: "The price depends on the number of categories, stores and markets and on the state of the data. It is agreed before the work starts. The two-week diagnostic is the smallest step: after it you can stop, carry on yourself or order the full project.",
    },
    {
      question: "Is our stock and cost data safe?",
      answer: "An NDA can be signed before any data is shared. The analysis needs no customer data: names, e-mails and card numbers should be left out of the exports.",
    },
  ],
  ctaTitle: "Discuss an Inventory Analysis for Your Stores",
  ctaText: "Tell me how many stores you have and which goods worry you most. I will reply with the exports I would look at first and what they should show.",
  seo: {
    title: "Retail Inventory Consulting for Fashion Brands and Stores",
    description: "Retail inventory consulting for clothing brands: what to mark down, move, reorder or stop buying. Interactive example, deliverables and data needed.",
  },
};
