import type { CalculatorPage, ListingPage } from "../../types";
import { calculatorPlan } from "../registry";

export const calculatorsPage: ListingPage = {
  seo: {
    title: "Free Retail Calculators: Margin, Sell-Through, GMROI",
    description:
      "Free retail calculators for fashion and retail teams: margin and markup, sell-through rate, stock turn and weeks of cover, GMROI and open-to-buy.",
  },
  eyebrow: "Retail calculators",
  h1: "Free Retail Calculators for Margin, Sell-Through and Stock",
  intro:
    "Five free retail calculators for buyers, planners and analysts: margin and markup, sell-through rate, stock turn and weeks of cover, GMROI and open-to-buy. Each one shows the formula under the result, a worked example and the mistakes I see most often in fashion retail files.",
  faqTitle: "Free Retail Calculators FAQ",
  faq: [
    {
      question: "Are the retail calculators free to use?",
      answer:
        "Yes. All five calculators are free and need no sign-up. The numbers you type stay in your browser and are not sent or stored anywhere.",
    },
    {
      question: "Which formulas do the retail calculators use?",
      answer:
        "Each calculator uses the standard retail formula and prints it under the result: gross margin on the selling price, markup on cost, sell-through on available stock, stock turn on cost of goods sold, GMROI on average inventory at cost and open-to-buy from planned sales, markdowns and stock. Every page explains the formula with a worked example.",
    },
    {
      question:
        "Can I use the calculators for a whole category, not just one product?",
      answer:
        "Yes. Enter category or season totals instead of unit values and the result is the category figure. Use totals rather than averaging product results, because an average of percentages overweights small styles.",
    },
  ],
  ctaTitle: "Need These Retail KPIs in a Power BI or Excel Model?",
  ctaText:
    "A calculator answers one question at a time. If you need margin, sell-through and stock cover calculated every week for every category and market, I can build the model with your team.",
};

const marginCalculator: CalculatorPage = {
  ...calculatorPlan("margin-calculator", "en"),
  cardTitle: "Margin Calculator",
  cardText:
    "Margin, markup, price and maximum cost, with VAT, plus the margin left after a discount.",
  breadcrumb: "Margin calculator",
  h1: {
    before: "Margin Calculator: Gross Margin and",
    accent: "Markup for Retail",
  },
  lead: "This margin calculator answers four questions: the gross margin and markup at a given price, the price for a target margin, the price for a given markup, and the highest cost you can accept. It works with prices including or excluding VAT and shows what a discount leaves. A product bought at 20 and sold at 50 before VAT has a 60% margin and a 150% markup.",
  body: [
    {
      type: "calculator",
      kind: "marginMarkup",
      title: "Margin and Markup Calculator",
      note: "Margin = (price − cost) ÷ price. Markup = (price − cost) ÷ cost. Both use the price excluding VAT.",
    },
    { type: "h2", id: "how-to-use", text: "How to Use the Margin Calculator" },
    {
      type: "list",
      items: [
        "Margin from price: enter the cost and the selling price to get the gross margin, the markup and the gross profit per unit.",
        "Price from margin: enter the cost and the target margin to get the selling price, with and without VAT.",
        "Price from markup: enter the cost and the markup you add to it.",
        "Maximum cost: enter the selling price and the target margin to get the highest cost per unit that still gives that margin. Buyers need this figure before they negotiate with a supplier.",
        "Cost means landed cost: the purchase price plus freight, duty and agent fees, excluding recoverable VAT.",
        "Select “incl. VAT” if the price you type is the one on the price tag. The calculator removes the tax at the rate you set.",
        "Enter a discount to see the margin after it and how many more units have to be sold to earn the same gross profit.",
      ],
    },
    { type: "h2", id: "formulas", text: "Gross Margin and Markup Formulas" },
    {
      type: "formula",
      text: "gross margin % = (selling price − cost) ÷ selling price × 100",
    },
    { type: "formula", text: "markup % = (selling price − cost) ÷ cost × 100" },
    {
      type: "formula",
      text: "price for target margin = cost ÷ (1 − target margin)",
    },
    { type: "formula", text: "price from markup = cost × (1 + markup)" },
    {
      type: "formula",
      text: "maximum cost = selling price × (1 − target margin)",
    },
    {
      type: "p",
      text: "Margin and markup describe the same gross profit. Margin divides it by the selling price, markup divides it by the cost. When a product sells above cost, the markup is the higher of the two. Below cost both are negative. Markup has no upper limit, while gross margin stays below 100% as long as the product costs anything.",
    },
    {
      type: "h2",
      id: "worked-example",
      text: "Margin Calculator Worked Example for a Jacket",
    },
    {
      type: "p",
      text: "An illustrative jacket has a landed cost of 20 and sells for 50 excluding VAT, which is 60 on the price tag at 20% VAT. The gross profit is 30, the margin is 30 ÷ 50 = 60% and the markup is 30 ÷ 20 = 150%. For a 65% margin at the same cost the price before VAT has to be 20 ÷ 0.35 = 57.14, or 68.57 with VAT. A buyer would round that to 69 and check the margin again: 69 ÷ 1.2 = 57.50, so the margin is 65.2%.",
    },
    {
      type: "h2",
      id: "price-from-margin",
      text: "How to Calculate a Price With a 20%, 30%, 50% or 60% Margin",
    },
    {
      type: "p",
      text: "Multiply the cost by the number in the second column. The result is the price excluding VAT.",
    },
    {
      type: "table",
      caption: "Price multipliers for common gross margins",
      columns: [
        { label: "Gross margin", kind: "text" },
        { label: "Multiply cost by", kind: "number" },
        { label: "Equal to a markup of", kind: "text" },
        { label: "Price at a cost of 20", kind: "number" },
      ],
      rows: [
        { cells: ["20%", 1.25, "25%", 25] },
        { cells: ["30%", 1.43, "42.9%", 28.57] },
        { cells: ["40%", 1.67, "66.7%", 33.33] },
        { cells: ["50%", 2, "100%", 40] },
        { cells: ["60%", 2.5, "150%", 50] },
        { cells: ["65%", 2.86, "185.7%", 57.14] },
        { cells: ["70%", 3.33, "233.3%", 66.67] },
      ],
    },
    {
      type: "h2",
      id: "vat",
      text: "How to Calculate Margin When the Price Includes VAT",
    },
    {
      type: "formula",
      text: "price excl. VAT = price incl. VAT ÷ (1 + VAT rate)",
    },
    {
      type: "p",
      text: "VAT collected from the customer is not the shop's revenue, so margin is calculated on the price without it. The jacket above costs 60 on the price tag. Calculated on that price, the margin would be (60 − 20) ÷ 60 = 66.7%, which is 6.7 points more than the real 60%.",
    },
    {
      type: "list",
      items: [
        "United Kingdom: the standard rate is 20%. Children's clothes that qualify for the zero rate need 0% in the VAT field, so the same price tag gives a higher margin.",
        "Businesses not registered for VAT: set the rate to 0% and enter the cost including the VAT paid to suppliers, because it cannot be reclaimed.",
        "United States: prices are normally shown before sales tax. Set the rate to 0%.",
      ],
    },
    {
      type: "h2",
      id: "discount",
      text: "Gross Margin After a Discount and Extra Units to Sell",
    },
    {
      type: "p",
      text: "A discount reduces the price while the cost stays the same, so the whole discount comes out of the gross profit. With a 60% margin, a 20% discount cuts the gross profit per unit from 30 to 20. The margin falls to 50%, and the shop has to sell 50% more units to earn the same gross profit.",
    },
    {
      type: "formula",
      text: "extra units needed = discount ÷ (margin before discount − discount)",
    },
    {
      type: "table",
      caption: "Extra units needed to earn the same gross profit",
      columns: [
        { label: "Margin before discount", kind: "text" },
        { label: "10% off", kind: "text" },
        { label: "20% off", kind: "text" },
        { label: "30% off", kind: "text" },
        { label: "50% off", kind: "text" },
      ],
      rows: [
        { cells: ["70%", "+16.7%", "+40%", "+75%", "+250%"] },
        { cells: ["60%", "+20%", "+50%", "+100%", "+500%"] },
        { cells: ["50%", "+25%", "+66.7%", "+150%", "impossible"] },
        { cells: ["40%", "+33.3%", "+100%", "+300%", "impossible"] },
      ],
    },
    {
      type: "p",
      text: "“Impossible” means the reduced price only covers the cost or falls below it. The table suits a promotion on stock you can reorder. For seasonal stock that has to be cleared, compare the discount with what you would get for the leftover units later, not with the full price.",
    },
    {
      type: "h2",
      id: "good-margin",
      text: "What Is a Good Gross Margin for a Clothing Store",
    },
    {
      type: "p",
      text: "Clothing stores in the United States kept 47.7% of sales as gross margin in 2024, down from 50.1% in 2022, according to US Census Bureau data. Large listed fashion companies ranged from 40.8% to 61.5% in financial year 2025. These figures are the result after markdowns, not the margin planned at full price.",
    },
    {
      type: "figure",
      src: "/images/blog/gross-margin-fashion-companies.svg",
      alt: "What is left of every 100 of net sales at five fashion companies in financial year 2025. Gross margin: Abercrombie & Fitch 61.5, Inditex 58.3, LPP 55.6, H&M 53.4, Gap 40.8. Operating profit after operating costs: Inditex 20.1, Abercrombie & Fitch 13.3, LPP 10.8, H&M 8.1, Gap 7.3. The company with the highest gross margin does not have the highest operating profit.",
      width: 960,
      height: 452,
      caption:
        "Financial year 2025. H&M's year ends in November, the other four in January 2026.",
    },
    {
      type: "table",
      caption: "Gross and operating margin · financial year 2025",
      columns: [
        { label: "Company", kind: "text" },
        { label: "Net sales", kind: "text" },
        { label: "Gross margin", kind: "number", format: "bars", suffix: "%" },
        { label: "Operating margin", kind: "number", suffix: "%" },
      ],
      rows: [
        { cells: ["Abercrombie & Fitch", "$5,266m", 61.5, 13.3] },
        { cells: ["Inditex", "€39,864m", 58.3, 20.1] },
        { cells: ["LPP", "PLN 23,109m", 55.6, 10.8] },
        { cells: ["H&M", "SEK 228,285m", 53.4, 8.1] },
        { cells: ["Gap Inc.", "$15,366m", 40.8, 7.3] },
      ],
    },
    {
      type: "p",
      text: "The gross margins are not strictly comparable. Gap includes store occupancy costs in its cost of goods sold, which lowers its figure. Abercrombie & Fitch leaves depreciation out of cost of sales, and I calculated its margin from net sales and cost of sales because it does not report a gross profit line. LPP's operating profit includes a PLN 823m write-off linked to its exit from Russia. Without it the operating margin would be 14.3%.",
    },
    {
      type: "p",
      text: "A good margin for your own store is the one that pays for its operating costs and target profit. If costs take 45% of net sales and the target profit is 8%, the store needs an achieved gross margin of 53%.",
    },
    {
      type: "h2",
      id: "keystone-imu",
      text: "Keystone Pricing and Initial Markup (IMU) Formula",
    },
    {
      type: "p",
      text: "Keystone pricing means doubling the wholesale cost: a 100% markup, or a 50% margin at full price. Cotton Incorporated's retail math guide notes that it is less common than it used to be. Any markdown takes the achieved margin below 50%.",
    },
    {
      type: "p",
      text: "Initial markup, or IMU, is the margin on the original price. It has to cover operating costs, profit and the price reductions planned for the season:",
    },
    {
      type: "formula",
      text: "initial markup % = (operating costs + profit + reductions) ÷ (net sales + reductions) × 100",
    },
    {
      type: "p",
      text: "With costs of 45, a profit of 8 and reductions of 15 for every 100 of net sales, the initial markup has to be 68 ÷ 115 = 59.1%. Keystone would not be enough for this store. Note that IMU is a share of the price, so 59.1% goes into the “Target gross margin” field, not into “Markup on cost”.",
    },
    { type: "h2", id: "excel", text: "Margin Formula in Excel" },
    {
      type: "p",
      text: "Put the cost excluding VAT in column A, the price including VAT in B, the target margin in C, the discount in D and the VAT rate in cell $M$1. Format the rate, the margins and the discount as percentages.",
    },
    {
      type: "code",
      caption: "Margin, markup, price, maximum cost and discount in Excel.",
      code: 'E2  =B2/(1+$M$1)                       price excl. VAT\nF2  =(E2-A2)/E2                        gross margin\nG2  =(E2-A2)/A2                        markup\nH2  =A2/(1-C2)*(1+$M$1)                price incl. VAT for the target margin\nI2  =E2*(1-C2)                         maximum cost\nJ2  =(E2*(1-D2)-A2)/(E2*(1-D2))        margin after the discount\nK2  =IF(F2>D2,D2/(F2-D2),"impossible")  extra units needed\n\nMargin of a category (units sold in column L):\n=SUMPRODUCT(E2:E200-A2:A200,L2:L200)/SUMPRODUCT(E2:E200,L2:L200)',
    },
    {
      type: "p",
      text: "Use the last formula for a category or a season. An average of the percentages in column F gives a product that sold ten units the same weight as one that sold a thousand.",
    },
    {
      type: "h2",
      id: "difference",
      text: "How This Margin Calculator Differs From Other Free Calculators",
    },
    {
      type: "p",
      text: "A comparison made in December 2026 covered seven free margin calculators in English, Polish and Russian. Each function below exists in at least one of them. None of the seven had all of them in one form.",
    },
    {
      type: "list",
      items: [
        "Four calculations in one place, including the maximum cost for a target margin.",
        "Prices can be entered including or excluding VAT, at any rate.",
        "The discount block shows the new margin and the extra units needed to earn the same gross profit.",
        "All formulas are on the page, there is no sign-up, and the numbers stay in your browser.",
      ],
    },
    {
      type: "p",
      text: "It does not include marketplace commission, payment fees, delivery, returns, advertising or fixed costs, and it does not calculate a break-even point. If you sell mainly through marketplaces, you also need a contribution margin calculator that has those fields.",
    },
    {
      type: "h2",
      id: "mistakes",
      text: "Common Mistakes with Margin and Markup Calculations",
    },
    {
      type: "list",
      items: [
        "Adding the target margin to the cost: 20 plus 60% is 32, which is a 37.5% margin, not 60%.",
        "Calculating margin on a price that includes VAT.",
        "Using the supplier price instead of landed cost, so freight and duty are missing from the calculation.",
        "Writing “60%” in a pricing file without saying whether it is margin or markup.",
        "Averaging product margins instead of dividing total gross profit by total sales.",
        "Comparing a planned full-price margin with the published margin of another company, which already includes markdowns.",
      ],
    },
    {
      type: "h2",
      id: "sources",
      text: "Sources for the Margin Figures, VAT Rates and Definitions",
    },
    {
      type: "sources",
      items: [
        {
          label:
            "US Census Bureau via FRED, clothing stores: gross margin (divided by sales, series AIES4481RCTUS)",
          url: "https://fred.stlouisfed.org/series/AIES4481GMAUS",
        },
        {
          label:
            "Abercrombie & Fitch Co., fourth quarter and full year 2025 results",
          url: "https://www.sec.gov/Archives/edgar/data/1018840/000101884026000006/q42025pressrelease.htm",
        },
        {
          label: "Inditex, FY2025 results",
          url: "https://www.inditex.com/itxcomweb/api/media/1da2c9d1-dbca-49fb-9563-982a8a27fae6/INDITEXFullYear2025.pdf",
        },
        {
          label: "LPP Group, consolidated annual report 2025 (in Polish)",
          url: "https://www.lpp.com/wp-content/uploads/2026/03/GK_LPP-Skonsolidowany-roczny-raport-za-2025.pdf",
        },
        {
          label: "H&M Group, full-year report 2025",
          url: "https://hmgroup.com/wp-content/uploads/2026/01/H-M-Hennes-Mauritz-AB-Full-year-report-2025.pdf",
        },
        {
          label: "Gap Inc., fourth quarter and fiscal 2025 results",
          url: "https://www.sec.gov/Archives/edgar/data/39911/000162828026015208/q42025eprexhibit991.htm",
        },
        { label: "GOV.UK, VAT rates", url: "https://www.gov.uk/vat-rates" },
        {
          label:
            "Cotton Incorporated, Retail Math for Profit: keystone and initial markup",
          url: "https://cottonworks.com/wp-content/uploads/2024/10/CottonInc_RetailMath_FullBooklet.pdf",
        },
        {
          label:
            "Illinois State Board of Education, Business Math lesson: initial markup formula",
          url: "https://www.isbe.net/CTEDocuments/FCS-L720030.pdf",
        },
      ],
    },
  ],
  faqTitle: "Margin Calculator FAQ",
  faq: [
    {
      question: "How do I calculate a 30% margin?",
      answer:
        "Divide the cost by 0.7. A product with a cost of 20 needs a price of 20 ÷ 0.7 = 28.57 before VAT. Adding 30% to the cost gives 26, and that is a margin of only 23.1%.",
    },
    {
      question: "Is a 20% margin the same as a 25% markup?",
      answer:
        "Yes. A product with a cost of 20 and a price of 25 has a gross profit of 5: 5 ÷ 25 = 20% margin and 5 ÷ 20 = 25% markup. In the same way a 50% margin equals a 100% markup, and a 60% margin equals a 150% markup.",
    },
    {
      question: "What is a good margin for a retail clothing store?",
      answer:
        "One that covers the store's operating costs and target profit. For reference, US clothing stores had a gross margin of 47.7% in 2024, and five large fashion companies ranged from 40.8% to 61.5% in financial year 2025. All of these are results after markdowns.",
    },
    {
      question: "What is a typical markup on clothing?",
      answer:
        "The traditional rule is keystone: double the wholesale cost, a 100% markup at full price. After markdowns the average is lower. The 47.7% gross margin of US clothing stores in 2024 equals a markup of about 91% on cost.",
    },
    {
      question: "Is a 50% profit margin too much?",
      answer:
        "Not if it is gross margin. It still has to pay for rent, staff, marketing and markdowns. H&M had a gross margin of 53.4% in 2025 and an operating margin of 8.1%. A 50% operating margin would be unusual in fashion retail.",
    },
    {
      question: "Why is my markup higher than my margin?",
      answer:
        "Both divide the same profit, but markup divides it by the cost and margin by the selling price. When a product sells above cost, the cost is the smaller number, so the markup percentage is higher. If the price is below cost, both percentages are negative.",
    },
    {
      question: "Should I calculate margin with or without VAT?",
      answer:
        "Without VAT, because the tax is passed on to the tax authority. Choose “incl. VAT” in the calculator if you only know the price on the tag. If your business is not registered for VAT, set the rate to 0% and enter the cost including the VAT you paid.",
    },
  ],
  relatedPostKey: "markup-vs-margin",
  seo: {
    title: "Margin Calculator for Retail: Markup, VAT and Discounts",
    description:
      "Free margin calculator: margin, markup, price and maximum cost with VAT, and the margin after a discount. Formulas, Excel and 2025 fashion margins.",
  },
};

const sellThroughCalculator: CalculatorPage = {
  ...calculatorPlan("sell-through-calculator", "en"),
  cardTitle: "Sell-Through Rate Calculator",
  cardText:
    "Sell-through on available stock and on receipts, with returns taken out of sales.",
  breadcrumb: "Sell-through calculator",
  h1: {
    before: "Sell-Through Rate Calculator for",
    accent: "Fashion and Retail",
  },
  lead: "This sell-through calculator shows what share of the available stock has sold, net of returns: units sold minus returns, divided by opening stock plus units received. It also gives the rate on receipts only, the version many buying teams quote for a new delivery.",
  body: [
    {
      type: "calculator",
      kind: "sellThrough",
      title: "Sell-Through Rate Calculator",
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
      id: "how-to-use",
      text: "How to Use the Sell-Through Calculator",
    },
    {
      type: "list",
      items: [
        "Choose the period and the scope: one style, a category or a whole season.",
        "Enter the stock at the start of the period and the units received during it.",
        "Enter the units sold and the units returned in the same period.",
        "Read the sell-through on available stock; use the receipts-only rate when the product had no opening stock or when you compare deliveries.",
      ],
    },
    { type: "h2", id: "formulas", text: "Sell-Through Rate Formulas" },
    {
      type: "formula",
      text: "sell-through % = (units sold − units returned) ÷ (opening stock + units received) × 100",
    },
    {
      type: "formula",
      text: "sell-through on receipts % = (units sold − units returned) ÷ units received × 100",
    },
    {
      type: "p",
      text: "The first formula is the one I use for seasonal fashion, because it counts every unit the business could have sold. The second is common for a single delivery or a new style. Both are only comparable if everyone agrees which one the report shows, so write the definition next to the number. My [sell-through rate article](post:sell-through-rate) covers typical ranges by category and how to build the measure in Excel and Power BI.",
    },
    {
      type: "h2",
      id: "worked-example",
      text: "Sell-Through Rate Worked Example",
    },
    {
      type: "p",
      text: "An illustrative knitwear style starts the month with 200 units and receives 800 more, so 1,000 units are available. The stores and the website sell 640 units and 40 come back, which leaves 600 net sales. Sell-through on available stock is 600 ÷ 1,000 = 60%. Sell-through on receipts is 600 ÷ 800 = 75%. The fifteen-point gap is simply the opening stock, which is why two teams using different formulas can both be right and still disagree.",
    },
    {
      type: "h2",
      id: "mistakes",
      text: "Common Mistakes in Sell-Through Rate Calculations",
    },
    {
      type: "list",
      items: [
        "Leaving returns in sales, which inflates sell-through in categories with high online returns.",
        "Dividing by closing stock instead of the stock that was available to sell.",
        "Comparing a four-week sell-through with a full-season one.",
        "Mixing the receipts-only rate and the available-stock rate in one report.",
        "Reading a high sell-through as success when the product sold out early and lost sales.",
      ],
    },
  ],
  faqTitle: "Sell-Through Calculator FAQ",
  faq: [
    {
      question: "How do you calculate sell-through rate?",
      answer:
        "Divide the units sold, minus returns, by the units that were available to sell: opening stock plus units received. 600 net units sold from 1,000 available is a 60% sell-through. Always state the period.",
    },
    {
      question: "Should returns be deducted from sell-through?",
      answer:
        "Yes, for fashion I always deduct them. A unit that comes back is available to sell again, and online return rates can be high enough to distort the figure. If a report does not deduct returns, the definition should say so.",
    },
    {
      question: "What is a good sell-through rate?",
      answer:
        "It depends on the category, the season length and the markdown plan, so there is no single benchmark. Compare a style with its own category and with the plan for the same week of the season. A very high rate early in the season can mean the buy was too shallow.",
    },
    {
      question: "What is the difference between sell-through and stock turn?",
      answer:
        "Sell-through is the share of available units that sold in a period. Stock turn shows how many times the average inventory was sold over a period, usually at cost. Sell-through suits seasonal products, stock turn suits continuous ranges.",
    },
  ],
  relatedPostKey: "sell-through-rate",
  seo: {
    title: "Sell-Through Rate Calculator for Fashion Retail",
    description:
      "Free sell-through rate calculator: net sales divided by available stock, with returns deducted and a receipts-only rate. Formula and worked example.",
  },
};

const stockTurnCalculator: CalculatorPage = {
  ...calculatorPlan("stock-turn-calculator", "en"),
  cardTitle: "Stock Turn Calculator",
  cardText:
    "Stock turn, stock days and weeks of cover, with average stock from monthly balances.",
  breadcrumb: "Stock turn calculator",
  h1: { before: "Stock Turn Calculator:", accent: "Ratio, Stock Days and Weeks of Cover" },
  lead: "The stock turn calculator shows how many times a year a shop sells its average stock, how many days that takes and how many weeks the current stock will last. Stock turn is the cost of goods sold divided by the average stock at cost.",
  body: [
    {
      type: "calculator",
      kind: "stockTurn",
      title: "Stock Turn Calculator",
      labels: {
        cogs: "Cost of goods sold (cost of sales)",
        avgInventory: "Average stock at cost",
        periodDays: "Days in the period",
        stock: "Current stock (units)",
        weeklySales: "Average weekly sales (units)",
        turns: "Stock turn",
        days: "Stock days",
        weeksCover: "Weeks of cover",
      },
      note: "Any currency works, as long as every amount is in the same one and excludes VAT.",
    },
    { type: "h2", id: "how-to-use", text: "How to Use the Stock Turn Calculator" },
    {
      type: "list",
      items: [
        "If you know the average stock, stay on the first tab. Enter the cost of goods sold, the average stock at cost and the days in the period: 365 for a year, 91 for a quarter.",
        "If you have month-end stock figures, open the second tab. The calculator works out the average from the opening balance and each month end.",
        "If you only know sales and margin, open the third tab. The cost of goods sold is worked out from sales excluding VAT and the gross margin.",
        "For weeks of cover, enter the stock in units and the average weekly sales of the last four to six weeks.",
      ],
    },
    { type: "h2", id: "formulas", text: "Stock Turn Formula: Turnover Ratio, Stock Days and Weeks of Cover" },
    { type: "formula", text: "Stock turn = Cost of goods sold ÷ Average stock at cost" },
    { type: "formula", text: "Stock days = Average stock at cost × Days in the period ÷ Cost of goods sold" },
    { type: "formula", text: "Weeks of cover = Current stock in units ÷ Average weekly units sold" },
    { type: "p", text: "Stock turn, stock turnover ratio, inventory turnover and inventory turns are names for the same figure: how many times the average stock was sold in a period. Stock days, also called inventory days or days inventory outstanding, express it as time." },
    { type: "p", text: "Both parts of the formula must be at cost and exclude VAT. Sales include the margin, so dividing sales by stock at cost makes the turn look faster than it is." },
    { type: "h2", id: "worked-example", text: "How to Calculate Stock Turn Step by Step: Example in Pounds" },
    { type: "p", text: "A clothing shop had sales of £1,200,000 excluding VAT and a gross margin of 50%. Its average stock was £150,000 at cost. The figures are illustrative." },
    {
      type: "list",
      items: [
        "Cost of goods sold: £1,200,000 × (1 − 50%) = £600,000.",
        "Stock turn: £600,000 ÷ £150,000 = 4 times a year.",
        "Stock days: £150,000 × 365 ÷ £600,000 = 91 days.",
        "Weeks of cover: the shop holds 1,200 units and sells 150 a week, so the stock will last 1,200 ÷ 150 = 8 weeks.",
      ],
    },
    { type: "p", text: "If the season ends in five weeks, about three weeks of sales, or 450 units, will be left over. Stock turn shows the past year and cannot reveal this. Weeks of cover can." },
    { type: "p", text: "If the accounts do not show the cost of goods sold, use opening stock plus purchases minus closing stock." },
    { type: "h2", id: "average-stock", text: "How to Calculate Average Stock from Monthly Balances" },
    { type: "p", text: "The quick method is opening stock plus closing stock, divided by two. It fails in seasonal retail, because the year often starts and ends with low stock after a sale." },
    { type: "formula", text: "Average stock = (First balance ÷ 2 + All balances in between + Last balance ÷ 2) ÷ Number of months" },
    { type: "p", text: "In the example shop, stock was £110,000 at the start of the year. At the month ends it was £120,000, £155,000, £170,000, £160,000, £145,000, £135,000, £140,000, £165,000, £180,000, £170,000, £145,000 and £120,000. The average is £150,000." },
    { type: "p", text: "From the first and last balance alone, the average is £115,000 and the result is 70 days instead of 91. The stock looks three weeks faster than it is." },
    { type: "h2", id: "units", text: "Stock Turn in Units for One Product, Size or Colour" },
    { type: "formula", text: "Stock turn in units = Units sold ÷ Average stock in units" },
    { type: "p", text: "One style sold 730 units in a year, with 200 in stock on average. The turn is 730 ÷ 200 = 3.65, or 100 days. Units suit a single product, where every piece costs the same. For a category or a shop, use cost: otherwise a £3 sock counts as much as an £80 coat." },
    { type: "p", text: "Calculate it by size as well. A style that turns four times in total can have size M sold out and size XS still on the rail." },
    { type: "h2", id: "different-results", text: "Why Stock Turn Figures Differ: Six Methods for the Same Shop" },
    { type: "p", text: "There is no single binding formula. HMRC inspectors divide purchases, not the cost of goods sold, by the average of opening and closing stock. The LexisNexis glossary divides sales by year-end stock. Here is what each method gives for the example shop." },
    {
      type: "figure",
      src: "/images/blog/stock-turn-six-methods.svg",
      alt: "Bar chart of stock turn for the same shop by six methods, from 4.0 to 10.0 turns a year",
      width: 720,
      height: 430,
      caption: "The shop: sales £1,200,000, cost of goods sold £600,000, purchases £610,000, opening stock £110,000, closing stock £120,000, average of 13 balances £150,000.",
    },
    {
      type: "table",
      caption: "Stock turn and stock days of one shop by calculation method",
      columns: [
        { label: "Method", kind: "text" },
        { label: "Stock turn", kind: "text" },
        { label: "Stock days", kind: "text" },
        { label: "Where it is used", kind: "text" },
      ],
      rows: [
        { cells: ["Cost of goods sold ÷ average of 13 balances", "4.0", "91", "This calculator"] },
        { cells: ["Cost of goods sold ÷ closing stock", "5.0", "73", "Dr. Martens reports up to March 2024"] },
        { cells: ["Cost of goods sold ÷ average of opening and closing stock", "5.2", "70", "Accounting textbooks, company comparisons"] },
        { cells: ["Purchases ÷ average of opening and closing stock", "5.3", "69", "HMRC Enquiry Manual"] },
        { cells: ["Sales ÷ average of 13 balances", "8.0", "46", "Guides that use sales instead of cost"] },
        { cells: ["Sales ÷ closing stock", "10.0", "37", "LexisNexis glossary"] },
      ],
    },
    { type: "p", text: "The shop did not change, but the result runs from 4 to 10. Before comparing your stock turn with someone else’s, find out what was divided by what." },
    { type: "h2", id: "conversion", text: "Stock Turn Converted to Stock Days and Weeks: What 1.5, 3 or 6 Means" },
    { type: "formula", text: "Stock days = 365 ÷ Annual stock turn" },
    { type: "formula", text: "Average weeks of cover = 52 ÷ Annual stock turn" },
    {
      type: "table",
      caption: "Annual stock turn in days, weeks and months",
      columns: [
        { label: "Stock turn", kind: "text" },
        { label: "Days", kind: "text" },
        { label: "Weeks", kind: "text" },
        { label: "Months", kind: "text" },
      ],
      rows: [
        { cells: ["1", "365", "52", "12"] },
        { cells: ["1.5", "243", "35", "8"] },
        { cells: ["2", "183", "26", "6"] },
        { cells: ["2.5", "146", "21", "4.8"] },
        { cells: ["3", "122", "17", "4"] },
        { cells: ["4", "91", "13", "3"] },
        { cells: ["5", "73", "10", "2.4"] },
        { cells: ["6", "61", "9", "2"] },
        { cells: ["8", "46", "6.5", "1.5"] },
        { cells: ["12", "30", "4", "1"] },
      ],
    },
    { type: "p", text: "A stock turn of 1.5 means the average stock takes eight months to sell, longer than a fashion season. A stock turn of 3 means four months. To compare a quarter with a year, multiply the quarterly turn by four." },
    { type: "h2", id: "good-stock-turn", text: "What Is a Good Stock Turn for a Clothing Store?" },
    { type: "p", text: "Clothing stores usually turn their stock two to three times a year, measured at cost. This is a typical level, not a target. Two sets of data point to it." },
    {
      type: "list",
      items: [
        "US clothing and accessories stores, 1993–2025: 2.6 to 3.1 turns, or 118 to 143 days. The exception was 2020, at 153 days. Calculated from Census Bureau figures.",
        "New Zealand clothing retailers, 2024: the middle business turned its stock twice a year in the two smaller size groups and three times in the two larger ones. Stats NZ rounds the figures and calls them indicative.",
      ],
    },
    { type: "p", text: "We found no similar public figure for UK clothing shops." },
    {
      type: "figure",
      src: "/images/blog/stock-days-clothing-stores.svg",
      alt: "Line chart of stock days in US clothing stores from 1993 to 2025, divided by cost and divided by sales",
      width: 760,
      height: 460,
      caption: "The same stock takes 118 to 143 days when divided by cost and 58 to 83 days when divided by sales. Both ranges leave out 2020.",
    },
    { type: "p", text: "Guides give very different answers. Ecwid recommends 2 to 4 for retail. Shopify quotes 8.12, but that figure covers the whole retail sector, not clothing. Many guides give 4 to 6 for clothing. That is what the same US stores show if sales, not cost, are divided by stock." },
    { type: "p", text: "Food shops turn stock far faster and jewellers far slower, so compare clothing only with clothing." },
    { type: "h2", id: "uk-companies", text: "Stock Turn of NEXT, ASOS, JD Sports and Burberry" },
    {
      type: "table",
      caption: "Stock turn from the latest annual results, cost of goods ÷ average of opening and closing stock",
      columns: [
        { label: "Company", kind: "text" },
        { label: "Year ending", kind: "text" },
        { label: "Cost of goods", kind: "text" },
        { label: "Average stock", kind: "text" },
        { label: "Stock turn a year", kind: "text" },
        { label: "Stock days", kind: "text" },
      ],
      rows: [
        { cells: ["JD Sports", "31 January 2026", "£6,711m", "£2,019m", "3.3", "110"] },
        { cells: ["ASOS", "30 August 2026", "£1,108m", "£385m", "2.9", "127"] },
        { cells: ["NEXT", "31 January 2026", "£2,286m", "£907m", "2.5", "147"] },
        { cells: ["Burberry", "28 March 2026", "£742m", "£413m", "1.8", "202"] },
      ],
    },
    { type: "p", text: "Outside the UK, the same calculation for 2025 gives 72 days for Inditex, the owner of Zara, 130 for H&M and 165 for LPP, the owner of Reserved and Sinsay." },
    { type: "p", text: "Take the cost of goods from the notes to the accounts, not from the income statement. NEXT reports cost of sales of £3,848m, but only £2,286m of it is stock sold or written down. With the larger figure, stock days fall from 147 to 87." },
    { type: "p", text: "Year-end balances can also make the result look better. NEXT closes its year at the end of January, after the winter sale. With the July balance of £1,030m included, the result is 157 days." },
    { type: "h2", id: "low-stock-turn", text: "Low Stock Turn Example: Dr. Martens, 2022–2026" },
    { type: "p", text: "Dr. Martens publishes its own stock turn and weeks of cover, so five years can be compared." },
    {
      type: "figure",
      src: "/images/blog/stock-turn-dr-martens.svg",
      alt: "Bar chart of Dr. Martens weeks of cover at the year end: 19, 35, 44, 35 and 32 weeks from March 2022 to March 2026",
      width: 720,
      height: 412,
      caption: "Reported stock turn: 2.7 in 2022, 1.5 in 2023, 1.2 in 2024, 1.5 in 2025 and 1.5 in 2026. From the half-year to September 2024 the company divides by average stock instead of closing stock.",
    },
    {
      type: "list",
      items: [
        "Too little stock. The company said that 20 weeks of cover in September 2021 was too low, partly because its stock includes goods still at sea.",
        "Too much stock. By March 2023 stock had doubled to £257.8m and the turn fell from 2.7 to 1.5. The new Los Angeles warehouse could not cope. Its extra costs, including temporary warehouses, came to about £15m in that year.",
        "Same stock, slower turn. By March 2024 stock was almost unchanged at £254.6m, but the turn fell to 1.2 because the company sold less.",
        "Recovery. The company bought less, and by March 2026 stock was down to £160.8m.",
      ],
    },
    { type: "p", text: "The same happens in a smaller shop. Stock turn drops when purchases grow faster than sales, and also when sales fall and purchases have not yet been cut." },
    { type: "h2", id: "target", text: "How to Set a Target Stock Turn from Your Margin" },
    { type: "p", text: "The lower the margin, the faster the stock has to turn to earn the same return. The link is GMROI, the gross margin earned on each pound held in stock." },
    { type: "formula", text: "Target stock turn = Target GMROI × (1 − Gross margin) ÷ Gross margin" },
    {
      type: "table",
      caption: "Stock turn needed for a GMROI of 2 and 3",
      columns: [
        { label: "Gross margin", kind: "text" },
        { label: "GMROI of 2", kind: "text" },
        { label: "GMROI of 3", kind: "text" },
      ],
      rows: [
        { cells: ["40%", "3.0", "4.5"] },
        { cells: ["50%", "2.0", "3.0"] },
        { cells: ["60%", "1.3", "2.0"] },
      ],
    },
    { type: "p", text: "A shop with a 50% margin needs three turns a year to earn £3 of margin on every £1 of average stock. With a 40% margin, it needs four and a half." },
    { type: "p", text: "Then compare each category with its own result in the same season last year. That comparison is more useful than any industry figure." },
    { type: "h2", id: "improve", text: "How to Improve Stock Turn and How Much Cash It Releases" },
    { type: "formula", text: "Cash released = Cost of goods sold a year ÷ 365 × Reduction in stock days" },
    { type: "p", text: "With a cost of goods sold of £600,000, every ten days of stock hold about £16,400. Going from 91 to 73 days, or from four to five turns, releases £30,000. This happens once, not every year." },
    {
      type: "list",
      items: [
        "Split the order. Bring in part of the season’s stock at the start and the rest when sales confirm it.",
        "Mark down slow styles earlier, when weeks of cover exceed the weeks left in the season.",
        "Move broken sizes between shops or to the website before reordering.",
        "Cut styles that repeat each other. Each one needs its own set of sizes.",
        "Stop automatic reorders of products with more cover than the supplier’s lead time and a safety margin require.",
        "Agree smaller minimum orders, or sale or return, with suppliers.",
      ],
    },
    { type: "p", text: "A faster turn is not always better. If popular sizes sell out, the turn rises and sales are lost. Deep discounts also speed up the turn, but at the expense of margin. Read stock turn together with availability and GMROI." },
    { type: "h2", id: "compare", text: "Stock Turn, Stock Cover and Sell-Through: What Is the Difference" },
    {
      type: "table",
      caption: "Three stock measures and the question each one answers",
      columns: [
        { label: "Measure", kind: "text" },
        { label: "Question", kind: "text" },
        { label: "When to use it", kind: "text" },
      ],
      rows: [
        { cells: ["Stock turn and stock days", "How fast did the average stock sell?", "Annual or seasonal review, comparing categories"] },
        { cells: ["Stock cover, or weeks of cover", "How long will the current stock last?", "Every week: reorders, transfers, markdowns"] },
        { cells: ["Sell-through", "What share of the delivered stock is sold?", "During the season, for one collection or delivery"] },
      ],
    },
    { type: "h2", id: "excel", text: "Stock Turn Formula in Excel" },
    { type: "p", text: "Use one row per category. Put the annual cost of goods sold in column B, the opening stock in C and the twelve month-end balances in D to O." },
    {
      type: "code",
      caption: "Excel and Google Sheets formulas for a full year.",
      code: "P2  =(SUM(C2:O2)-(C2+O2)/2)/(COUNT(C2:O2)-1)    average stock\nQ2  =B2/P2                                      stock turn\nR2  =P2*365/B2                                  stock days\n\nTotal for all categories:\nQ20 =SUM(B2:B19)/SUM(P2:P19)",
    },
    {
      type: "table",
      caption: "Example: stock turn by category, £ thousand",
      columns: [
        { label: "Category", kind: "text" },
        { label: "Cost of goods sold", kind: "text" },
        { label: "Average stock", kind: "text" },
        { label: "Stock turn", kind: "text" },
        { label: "Stock days", kind: "text" },
      ],
      rows: [
        { cells: ["Basic T-shirts", "300", "50", "6.0", "61"] },
        { cells: ["Knitwear", "600", "150", "4.0", "91"] },
        { cells: ["Jeans", "450", "180", "2.5", "146"] },
        { cells: ["Outerwear", "400", "200", "2.0", "183"] },
        { cells: ["Accessories", "120", "80", "1.5", "243"] },
        { cells: ["Total", "1,870", "660", "2.8", "129"] },
      ],
    },
    { type: "p", text: "The total of 2.8 hides a fourfold gap between T-shirts and accessories. Calculate the total from the sums. A simple average of the five turns would give 3.2." },
    { type: "h2", id: "mistakes", text: "Common Mistakes in Stock Turn Calculations" },
    {
      type: "list",
      items: [
        "Dividing sales by stock at cost.",
        "Including VAT in one of the figures.",
        "Using only year-end stock in a seasonal business.",
        "Counting goods that you do not own, such as concession or sale-or-return stock, on one side of the formula only.",
        "Comparing a quarterly turn with an annual one.",
        "Leaving out written-off stock. It took up money, even though it was never sold.",
        "Looking only at the company total.",
      ],
    },
    { type: "h2", id: "sources", text: "Sources for Stock Turn Benchmarks and Company Figures" },
    {
      type: "sources",
      items: [
        { label: "HMRC, Enquiry Manual EM3087: stock ratios", url: "https://www.gov.uk/hmrc-internal-manuals/enquiry-manual/em3087" },
        { label: "LexisNexis UK, definition of stock turn", url: "https://www.lexisnexis.co.uk/legal/glossary/stock-turn" },
        { label: "FRED, monthly inventories of US clothing and accessories stores", url: "https://fred.stlouisfed.org/data/MRTSIM448USN" },
        { label: "FRED, monthly sales of US clothing and accessories stores", url: "https://fred.stlouisfed.org/data/MRTSSM448USN" },
        { label: "FRED, gross margin of US clothing and accessories stores", url: "https://fred.stlouisfed.org/series/AIES448GMAUS" },
        { label: "Figure.NZ and Stats NZ, stock turnover of clothing retailers, 2024", url: "https://figure.nz/chart/a2k7SNAI9TZ4kpfF-0jUddXdXIcsMRISY" },
        { label: "Ecwid, inventory turnover for retail businesses", url: "https://ecwid.com/blog/good-inventory-turnover-ratio-for-retail-businesses.amp" },
        { label: "Shopify, inventory turnover ratio (quotes CSIMarket)", url: "https://www.shopify.com/retail/inventory-turnover-ratio" },
        { label: "NEXT, annual report January 2026, notes on operating profit and inventories", url: "https://www.nextplc.co.uk/~/media/Files/N/next-plc-v4/about-next/annual-report-and-accounts-jan-2026.pdf" },
        { label: "NEXT, half-year results July 2026 (stock at July 2025)", url: "https://www.rns-pdf.londonstockexchange.com/rns/0972V_1-2026-9-16.pdf" },
        { label: "ASOS, final results 2026", url: "https://www.asosplc.com/media/duwjosx5/fy26-results-rns-final.pdf" },
        { label: "JD Sports, annual report 2026", url: "https://www.jdplc.com/wp-content/uploads/2026/07/2026-Annual-Report-and-Accounts.pdf" },
        { label: "Burberry, preliminary results 2025/26", url: "https://www.rns-pdf.londonstockexchange.com/rns/2411E_1-2026-5-13.pdf" },
        { label: "Dr. Martens, results for the year to March 2023", url: "https://www.drmartensplc.com/application/files/3216/8559/9358/Dr._Martens_plc_FY23_Results_statement.pdf" },
        { label: "Dr. Martens, results for the year to March 2024", url: "https://www.proactiveinvestors.com.au/rns/details/1478267" },
        { label: "Dr. Martens, half-year results September 2024 (new definition of stock turn)", url: "https://www.drmartensplc.com/application/files/6317/3279/9439/Dr._Martens_plc_FY25_H1_Results_Statement.pdf" },
        { label: "Dr. Martens, results for the year to March 2025", url: "https://www.drmartensplc.com/application/files/7417/4910/3326/Dr._Martens_plc_FY25_prelim_results.pdf" },
        { label: "Dr. Martens, results for the year to March 2026", url: "https://www.drmartensplc.com/application/files/6117/7917/0496/Dr._Martens_plc_FY26_Results_Statement.pdf" },
        { label: "Dr. Martens, half-year results September 2022", url: "https://www.drmartensplc.com/application/files/9516/6927/3180/Dr._Martens_plc_-_FY23_H1_Statement.pdf" },
        { label: "Dr. Martens, trading statement April 2023 (warehouse costs)", url: "https://www.investegate.co.uk/announcement/rns/dr-martens--docs/trading-statement/7489851" },
        { label: "Inditex, FY2025 results", url: "https://www.inditex.com/itxcomweb/api/media/1da2c9d1-dbca-49fb-9563-982a8a27fae6/INDITEXFullYear2025.pdf" },
        { label: "H&M Group, full-year report 2025", url: "https://hmgroup.com/wp-content/uploads/2026/01/H-M-Hennes-Mauritz-AB-Full-year-report-2025.pdf" },
        { label: "LPP Group, consolidated annual report 2025", url: "https://www.lpp.com/wp-content/uploads/2026/03/Consolidated-annual-report-of-LPP-SA-Group-for-2025.pdf" },
      ],
    },
  ],
  faqTitle: "Stock Turn Questions and Answers",
  faq: [
    {
      question: "What is the stock turn formula?",
      answer:
        "Stock turn is the cost of goods sold divided by the average stock at cost, for the same period. If goods that cost £600,000 were sold from an average stock of £150,000, the stock turn is 4.",
    },
    {
      question: "What is a good stock turn ratio for a clothing shop?",
      answer:
        "Clothing stores usually turn their stock two to three times a year when both figures are at cost. US clothing stores stayed between 2.6 and 3.1 in every year from 1993 to 2025 except 2020. The right level for one shop depends on its margin and supplier lead times.",
    },
    {
      question: "What does a stock turn of 1.5 mean?",
      answer:
        "The average stock was sold one and a half times in a year, so it takes about 243 days, or eight months, to sell. For seasonal clothing that is slow. For luxury goods it can be normal: Burberry turned its stock about 1.8 times in 2025/26.",
    },
    {
      question: "Is stock turn the same as stock turnover or inventory turnover?",
      answer:
        "Yes. All three names mean the same ratio. In the UK, stock turn is common in retail and inventory turnover in company accounts. Stock turnover should not be confused with turnover, which in the UK means sales.",
    },
    {
      question: "How do I calculate stock turn if I do not know the cost of goods sold?",
      answer:
        "Multiply sales excluding VAT by one minus the gross margin. With sales of £1,200,000 and a margin of 50%, the cost of goods sold is £600,000. You can also add purchases to opening stock and subtract closing stock.",
    },
    {
      question: "What is the difference between stock turn and stock cover?",
      answer:
        "Stock turn shows how fast stock sold in the past. Stock cover shows how many weeks the current stock will last at the current rate of sale. On average over a year, weeks of cover equal 52 divided by the stock turn.",
    },
  ],
  relatedPostKey: "retail-kpis",
  seo: {
    title: "Stock Turn Calculator: Ratio, Stock Days and Formula",
    description:
      "Calculate stock turn, stock days and weeks of cover. Formula, example in pounds, Excel, and figures for clothing shops, NEXT, ASOS and Burberry.",
  },
};

const gmroiCalculator: CalculatorPage = {
  ...calculatorPlan("gmroi-calculator", "en"),
  cardTitle: "GMROI Calculator",
  cardText:
    "Gross margin return on inventory investment from gross margin and average inventory at cost.",
  breadcrumb: "GMROI calculator",
  h1: {
    before: "GMROI Calculator: Gross Margin Return on",
    accent: "Inventory Investment",
  },
  lead: "This GMROI calculator shows how much gross margin each unit of money invested in stock earned: gross margin divided by average inventory at cost. A GMROI of 1.5 means every 1 held in inventory returned 1.50 of gross margin over the period.",
  body: [
    {
      type: "calculator",
      kind: "gmroi",
      title: "GMROI Calculator",
      labels: {
        grossMargin: "Gross margin in the period",
        avgInventory: "Average inventory at cost",
        gmroi: "GMROI",
      },
      note: "GMROI = gross margin ÷ average inventory at cost. Use the same period for both inputs.",
    },
    { type: "h2", id: "how-to-use", text: "How to Use the GMROI Calculator" },
    {
      type: "list",
      items: [
        "Choose the period. Use a full year to compare the result with an annual target, or a season to compare it with the same season last year.",
        "Enter the gross margin for that period in money: net sales minus cost of goods sold.",
        "Enter the average inventory at cost over the same period.",
        "Compare the GMROI with the target calculated from your own costs, described below, and between categories measured the same way.",
      ],
    },
    { type: "h2", id: "formula", text: "GMROI Formula and How to Read It" },
    {
      type: "formula",
      text: "GMROI = gross margin ÷ average inventory at cost",
    },
    {
      type: "formula",
      text: "GMROI = gross margin % × (net sales ÷ average inventory at cost)",
    },
    {
      type: "p",
      text: "The second line shows why GMROI is useful: it combines margin and stock productivity in one number. A category can reach the same GMROI with a high margin and slow stock, or a lower margin and fast stock. The result can be written as a multiple or a percentage: 2.5 and 250% are the same GMROI.",
    },
    {
      type: "p",
      text: "An annual GMROI below 1 means the stock earned less gross margin in the year than the money invested in it. That is not the break-even point of the business: rent, payroll and the cost of holding stock are outside the formula, so the real break-even is usually higher.",
    },
    {
      type: "h2",
      id: "worked-example",
      text: "GMROI Calculation Worked Example",
    },
    {
      type: "p",
      text: "Take two illustrative categories over the same year. Knitwear made a gross margin of 120,000 on an average inventory of 80,000 at cost, so its GMROI is 120,000 ÷ 80,000 = 1.5. Outerwear made 150,000 of gross margin but held 150,000 of stock on average, so its GMROI is 1.0. Outerwear earned more margin in total, yet knitwear used its stock money better. That is the conversation GMROI starts: whether the extra outerwear depth is worth the money tied up in it.",
    },
    {
      type: "table",
      caption: "Illustrative GMROI by category · one year",
      columns: [
        { label: "Category", kind: "text" },
        { label: "Gross margin", kind: "number" },
        { label: "Average inventory at cost", kind: "number" },
        { label: "GMROI", kind: "number", format: "scale" },
      ],
      rows: [
        { cells: ["Knitwear", 120000, 80000, 1.5] },
        { cells: ["Outerwear", 150000, 150000, 1] },
      ],
    },
    {
      type: "h2",
      id: "benchmarks",
      text: "What Is a Good GMROI in Retail: Published Benchmarks Compared",
    },
    {
      type: "p",
      text: "There is no official standard for a good GMROI. Published targets for retail in general run from 2.0 to 3.2, and ranges for apparel run from 1.5 to 15. None of the five guides below names a source for its number.",
    },
    {
      type: "table",
      caption: "Published GMROI targets · checked December 2026",
      columns: [
        { label: "Guide", kind: "text" },
        { label: "Retail in general", kind: "text" },
        { label: "Apparel", kind: "text" },
      ],
      rows: [
        { cells: ["Toolio", "2.0 or more", "not given"] },
        {
          cells: ["Retail Ops Toolkit", "2.0 to 3.5 is good", "2.5 to 4.5"],
        },
        { cells: ["Lightspeed", "3.0", "2.5 to 3.5, with footwear"] },
        {
          cells: [
            "Modanomics",
            "above 3.0 is strong",
            "luxury 2.5–4, mid-market 4–7, fast fashion 8–15",
          ],
        },
        { cells: ["Iris Finance", "3.2 or more", "1.5 to 3.0"] },
      ],
    },
    {
      type: "p",
      text: "Wikipedia gives a source for its rule that a typical retailer is above 3.0: a PwC survey from 2013. That survey covers 72 retailers in Canada, so it is not a standard for retail in general, and not for fashion.",
    },
    {
      type: "h2",
      id: "fashion-retailers",
      text: "GMROI of Inditex, H&M, Gap and Abercrombie & Fitch",
    },
    {
      type: "p",
      text: "These companies do not report GMROI in the results used here, so I calculated it from their published accounts for financial year 2025: full-year gross profit divided by the average of opening and closing inventory. The results for Gap and Abercrombie & Fitch match the ones Toolio calculated by the same method.",
    },
    {
      type: "figure",
      src: "/images/blog/gmroi-fashion-retailers.svg",
      alt: "GMROI of four listed fashion retailers for financial year 2025, calculated as full-year gross profit divided by the average of opening and closing inventory. Inditex 7.07, Abercrombie & Fitch 5.50, H&M 3.22, Gap 2.93. A shaded band marks the published targets for retail in general, from 2.0 to 3.2: Gap is inside it, H&M is just above its upper edge, Abercrombie & Fitch and Inditex are far above it.",
      width: 960,
      height: 404,
      caption:
        "Financial year 2025. H&M's year ends in November, the other three in January 2026.",
    },
    {
      type: "table",
      caption: "GMROI calculated from published accounts · financial year 2025",
      columns: [
        { label: "Company", kind: "text" },
        { label: "Gross profit", kind: "text" },
        { label: "Average of opening and closing inventory", kind: "text" },
        { label: "GMROI", kind: "number", format: "scale" },
      ],
      rows: [
        { cells: ["Inditex", "€23,222m", "€3,285m", 7.07] },
        { cells: ["Abercrombie & Fitch", "$3,237m", "$588m", 5.5] },
        { cells: ["H&M", "SEK 121,821m", "SEK 37,888m", 3.22] },
        { cells: ["Gap Inc.", "$6,268m", "$2,137m", 2.93] },
      ],
    },
    {
      type: "p",
      text: "Abercrombie & Fitch prints no gross profit line, so its figure is net sales minus cost of sales. Use the table as a reference, not a target: these are company-wide results that mix categories, channels and clearance, and the companies do not put the same costs into cost of sales.",
    },
    {
      type: "h2",
      id: "target",
      text: "How to Calculate a Target GMROI From Your Own Costs",
    },
    {
      type: "p",
      text: "A target that means something for your business comes from the costs the gross margin has to pay for and the stock budget you have.",
    },
    {
      type: "formula",
      text: "Target GMROI = (operating costs + target operating profit) ÷ average inventory at cost",
    },
    {
      type: "p",
      text: "Take an illustrative brand with annual net sales of 6,000,000, operating costs of 2,700,000, a target operating profit of 300,000 and an average inventory of 1,200,000 at cost. Break-even GMROI is 2,700,000 ÷ 1,200,000 = 2.25. Target GMROI is 3,000,000 ÷ 1,200,000 = 2.5. A result of 2.0 would pass the common rule of thumb and still leave this brand with an operating loss.",
    },
    {
      type: "p",
      text: "Count each cost once. If rent or logistics is already in your cost of goods sold, leave it out of operating costs here. The target then converts into the stock turn each category needs at its own margin:",
    },
    {
      type: "formula",
      text: "Stock turn needed = target GMROI × (1 − gross margin %) ÷ gross margin %",
    },
    {
      type: "table",
      caption: "Stock turn and weeks of cover needed for a GMROI of 2.5",
      columns: [
        { label: "Gross margin", kind: "text" },
        { label: "Stock turn needed per year", kind: "number" },
        { label: "Average weeks of cover", kind: "number" },
      ],
      rows: [
        { cells: ["60%", 1.67, 31] },
        { cells: ["50%", 2.5, 21] },
        { cells: ["40%", 3.75, 14] },
        { cells: ["30%", 5.83, 9] },
      ],
    },
    {
      type: "p",
      text: "The target is an average for the whole business, not a minimum for every category. A category with low selling costs can sit below it, and one that needs more space, staff or returns handling has to sit above it. The average inventory in the formula is your stock budget: if the plan for stock changes, recalculate the target.",
    },
    {
      type: "h2",
      id: "buying-decisions",
      text: "What Buyers and Merchandisers Use GMROI For",
    },
    {
      type: "list",
      items: [
        "Splitting the buying budget: a category with a higher GMROI earns more margin from the same stock money, so it is the first candidate for a larger share.",
        "Choosing between depth and width: compare the extra gross margin with the extra stock it needs, not only the category average.",
        "Reviewing slow lines: a good margin percentage can hide a style that ties up stock for most of the year.",
        "Agreeing one number with finance: GMROI puts the buyer's margin and the finance team's working capital in the same formula.",
      ],
    },
    {
      type: "h2",
      id: "improve",
      text: "How to Improve GMROI: Margin, Stock and Sales Compared",
    },
    {
      type: "p",
      text: "GMROI rises when the same stock earns more margin or the same margin needs less stock. The illustrative category below starts with net sales of 1,000,000, a 50% gross margin and an average inventory of 250,000 at cost.",
    },
    {
      type: "table",
      caption: "Effect of each change on GMROI · illustrative category",
      columns: [
        { label: "Change", kind: "text" },
        { label: "Gross margin", kind: "number" },
        { label: "Average inventory", kind: "number" },
        { label: "GMROI", kind: "number", format: "scale" },
      ],
      rows: [
        { cells: ["Starting point", 500000, 250000, 2] },
        { cells: ["Stock down 10%, sales unchanged", 500000, 225000, 2.22] },
        { cells: ["Stock down 10%, sales down 5%", 475000, 225000, 2.11] },
        {
          cells: [
            "Margin up 2 points, sales value and stock unchanged",
            520000,
            250000,
            2.08,
          ],
        },
        { cells: ["Stock up 10%, sales up 5%", 525000, 275000, 1.91] },
      ],
    },
    {
      type: "p",
      text: "The two rows where sales change show the trap. Cutting stock raises GMROI to 2.11 while the category loses 25,000 of gross margin, and adding stock lowers it to 1.91 while the category earns 25,000 more. Before cutting or adding, check the extra stock on its own: here 25,000 of margin on 25,000 of stock is a GMROI of 1.0, below this category's average and well below the 2.5 target in the example above.",
    },
    {
      type: "h2",
      id: "annualise",
      text: "How to Annualise GMROI for a Season, Quarter or Month",
    },
    {
      type: "p",
      text: "GMROI grows with the length of the period, because margin accumulates and average stock does not. A 13-week result is roughly a quarter of an annual one, so convert it before comparing it with an annual target.",
    },
    {
      type: "formula",
      text: "Annualised GMROI = GMROI for the period × 52 ÷ weeks in the period",
    },
    {
      type: "p",
      text: "A season with a gross margin of 75,000 on an average stock of 120,000 has a GMROI of 0.625 over 13 weeks, or 2.5 annualised. The conversion assumes the rest of the year trades like this season, which fashion rarely does. For a seasonal category, a rolling 52 weeks or the same season last year is the safer comparison, and the season has to include its markdown weeks.",
    },
    {
      type: "h2",
      id: "not-comparable",
      text: "Why GMROI Differs Between Companies and Reports",
    },
    {
      type: "list",
      items: [
        "Cost of sales is not the same line in every set of accounts. Gap reports cost of goods sold and occupancy expenses as one line, so store occupancy reduces its gross profit. Abercrombie & Fitch reports cost of sales excluding depreciation and amortisation. The more costs a company includes in that line, the lower its gross profit and its GMROI, whatever the stock is doing.",
        "Average inventory is calculated differently. An internal report can use thirteen month-end values. The calculation above uses two balance sheet dates. When both fall at a seasonal low, the average misses the peak months and GMROI looks higher.",
        "The business model differs. A company that designs and sells its own brand keeps margin that a multi-brand retailer shares with its suppliers.",
      ],
    },
    {
      type: "h2",
      id: "limitations",
      text: "GMROI Limitations: What the Formula Does Not Show",
    },
    {
      type: "list",
      items: [
        "Lost sales. Empty shelves lower average stock, so GMROI can rise while customers leave without their size. Read it next to availability.",
        "Holding costs. Storage, insurance, financing and shrinkage are not in the formula unless your cost of goods sold includes them.",
        "Stock write-downs. Writing down old stock lowers inventory at cost and makes later GMROI look better without any improvement in buying.",
        "Consignment and concession stock. Stock you sell but do not own is not in your inventory, so its GMROI cannot be compared with owned stock.",
        "Returns still on their way back. Until returns are booked, sales and margin are overstated, which matters most for online categories.",
      ],
    },
    { type: "h2", id: "excel", text: "How to Calculate GMROI in Excel" },
    {
      type: "p",
      text: "Put the annual gross margin in B2 and thirteen stock values at cost in C2:C14: the opening balance and twelve month-ends.",
    },
    {
      type: "code",
      caption: "GMROI in Excel from thirteen stock values.",
      code: "=B2 / AVERAGE(C2:C14)",
    },
    {
      type: "p",
      text: "If only an opening and a closing balance exist, the calculation still works. State which method was used whenever the number is compared with another one.",
    },
    {
      type: "h2",
      id: "power-bi",
      text: "How to Calculate GMROI in Power BI With DAX",
    },
    {
      type: "p",
      text: "Stock is a snapshot, so it has to be averaged over weeks, not summed. The measures assume a weekly stock snapshot with a cost value, a marked date table with a week key, and an existing [Gross Margin] measure.",
    },
    {
      type: "code",
      caption:
        "Closing stock at cost, then its average over the weeks in the selected period.",
      code: "Closing Stock at Cost =\nVAR LastSnapshot =\n    CALCULATE (\n        MAX ( Stock[Date] ),\n        ALLEXCEPT ( Stock, 'Date' )\n    )\nRETURN\n    CALCULATE (\n        SUM ( Stock[Cost Value] ),\n        'Date'[Date] = LastSnapshot\n    )\n\nAverage Stock at Cost =\nAVERAGEX (\n    VALUES ( 'Date'[Week Key] ),\n    [Closing Stock at Cost]\n)",
    },
    {
      type: "code",
      caption:
        "GMROI for the last 52 weeks, comparable with an annual target on any report page.",
      code: "GMROI 52W =\nVAR LastSnapshot =\n    CALCULATE (\n        MAX ( Stock[Date] ),\n        ALLEXCEPT ( Stock, 'Date' )\n    )\nVAR Window =\n    DATESINPERIOD ( 'Date'[Date], LastSnapshot, -364, DAY )\nRETURN\n    CALCULATE (\n        DIVIDE ( [Gross Margin], [Average Stock at Cost] ),\n        Window\n    )",
    },
    {
      type: "p",
      text: "AVERAGEX skips weeks with no value. If your snapshot leaves out items with zero stock, a category that was sold out for ten weeks is averaged over the other 42, and its GMROI comes out too low. Write zero rows into the snapshot, or divide the sum by the number of weeks.",
    },
    {
      type: "h2",
      id: "gmroii",
      text: "GMROI, GMROII, GMROS and GMROL: What the Acronyms Mean",
    },
    {
      type: "list",
      items: [
        "GMROII: gross margin return on inventory investment. The same calculation as GMROI, with the second I written out.",
        "GMROS or GMROF: gross margin return on space or footage. Gross margin divided by selling area.",
        "GMROL: gross margin return on labour. Gross margin divided by staff cost or hours.",
      ],
    },
    {
      type: "h2",
      id: "mistakes",
      text: "Common Mistakes in GMROI Calculations",
    },
    {
      type: "list",
      items: [
        "Using inventory at retail price, which makes GMROI look lower than it is.",
        "Taking closing stock instead of average stock for the period.",
        "Mixing a quarterly gross margin with an annual average inventory, or comparing a season with an annual target.",
        "Using the margin percentage instead of gross margin in money.",
        "Ranking categories by GMROI without checking sell-through and availability.",
        "Multiplying gross margin percentage by stock turn. Stock turn uses cost of goods sold, not net sales, so that version understates GMROI: at a 40% margin and a turn of 3.0 it returns 1.20 where the correct calculation returns 2.00.",
      ],
    },
    {
      type: "h2",
      id: "sources",
      text: "Sources for the GMROI Benchmarks and Company Figures",
    },
    {
      type: "sources",
      items: [
        {
          label: "Inditex, FY2025 results: income statement and balance sheet",
          url: "https://www.inditex.com/itxcomweb/api/media/1da2c9d1-dbca-49fb-9563-982a8a27fae6/INDITEXFullYear2025.pdf",
        },
        {
          label: "H&M Group, full-year report 2025",
          url: "https://hmgroup.com/wp-content/uploads/2026/01/H-M-Hennes-Mauritz-AB-Full-year-report-2025.pdf",
        },
        {
          label: "Gap Inc., fourth quarter and fiscal 2025 results",
          url: "https://www.sec.gov/Archives/edgar/data/39911/000162828026015208/q42025eprexhibit991.htm",
        },
        {
          label:
            "Abercrombie & Fitch Co., fourth quarter and full year 2025 results",
          url: "https://www.sec.gov/Archives/edgar/data/1018840/000101884026000006/q42025pressrelease.htm",
        },
        {
          label: "Toolio, guide to GMROI for retail brands",
          url: "https://www.toolio.com/post/the-complete-guide-to-gmroi-for-retail-brands",
        },
        {
          label: "Retail Ops Toolkit, GMROI guide",
          url: "https://www.retailopstoolkit.com/blog/gmroi-guide",
        },
        {
          label: "Lightspeed, GMROI in retail",
          url: "https://www.lightspeedhq.com/blog/gmroi-in-retail/",
        },
        {
          label: "Modanomics, GMROI formula",
          url: "https://modanomics.com/2026/06/15/gmroi-formula/",
        },
        {
          label: "Iris Finance, GMROI formula and benchmarks",
          url: "https://www.irisfinance.co/blog/gmroi-formula-and-benchmarks",
        },
        {
          label: "Wikipedia, gross margin return on inventory investment",
          url: "https://en.wikipedia.org/wiki/Gross_margin_return_on_inventory_investment",
        },
        {
          label:
            "PwC and Retail Council of Canada, Measuring up: Retail Benchmarking Survey (preview)",
          url: "https://silo.tips/download/measuring-up-retail-benchmarking-survey",
        },
      ],
    },
  ],
  faqTitle: "GMROI Calculator FAQ",
  faq: [
    {
      question: "What is the GMROI formula?",
      answer:
        "GMROI equals gross margin in money divided by average inventory at cost for the same period. A gross margin of 120,000 on an average inventory of 80,000 gives a GMROI of 1.5. It can also be written as gross margin percentage multiplied by sales-to-stock ratio.",
    },
    {
      question: "How do you do a GMROI calculation for a category?",
      answer:
        "Add up the category’s net sales minus cost of goods sold for the period to get gross margin. Average the category’s stock at cost over the same period, for example from month-end values. Divide the first figure by the second.",
    },
    {
      question: "What is a good GMROI in retail?",
      answer:
        "One that covers your operating costs and target profit: add the two and divide by average inventory at cost. There is no official standard. Published targets for retail in general run from 2.0 to 3.2, usually without a source. Calculated from published accounts for financial year 2025, four listed fashion retailers ranged from 2.93 (Gap) to 7.07 (Inditex).",
    },
    {
      question: "What is a good GMROI percentage?",
      answer:
        "The percentage is the same number multiplied by 100: a GMROI of 2.5 is 250%. Published targets of 2.0 to 3.2 are therefore 200% to 320%. Do not confuse it with gross margin percentage, which is a share of sales.",
    },
    {
      question: "Is GMROI the same as GMROII?",
      answer:
        "Yes. GMROII stands for gross margin return on inventory investment, and GMROI is the shorter spelling of the same calculation.",
    },
    {
      question: "Is GMROI calculated monthly or annually?",
      answer:
        "Targets are normally annual. A result for a shorter period has to be annualised first: multiply it by 52 and divide by the number of weeks. For seasonal categories, a rolling 52 weeks or the same season last year is a safer comparison.",
    },
    {
      question: "Why use average inventory at cost for GMROI?",
      answer:
        "Because GMROI measures the return on money invested in stock, and that money is the cost value. Inventory at retail price would include margin that has not been earned yet. The average smooths out seasonal peaks.",
    },
  ],
  relatedPostKey: "retail-kpis",
  seo: {
    title: "GMROI Calculator: Formula, Benchmarks and Target",
    description:
      "Free GMROI calculator with the formula, a target from your own costs, Excel and DAX, and GMROI calculated for Inditex, H&M, Gap and Abercrombie & Fitch.",
  },
};

const openToBuyCalculator: CalculatorPage = {
  ...calculatorPlan("open-to-buy-calculator", "en"),
  cardTitle: "Open-to-Buy Calculator",
  cardText: "The buying budget for each month of the season, at retail value and at cost.",
  breadcrumb: "Open-to-buy calculator",
  h1: { before: "Open-to-Buy Calculator for", accent: "Retail Buying Budgets" },
  lead: "This open-to-buy calculator shows how much stock you can still order for each month of a season, up to 12 months. It adds planned sales, markdowns and closing stock, then subtracts opening stock and orders. The result is shown at retail value and at cost.",
  body: [
    {
      type: "calculator",
      kind: "openToBuy",
      title: "Open-to-Buy Calculator",
      note: "All amounts are at retail value and in the same currency. The figures are an example in thousands. Stock ordered above plan opens the next month and lowers its budget.",
    },
    { type: "h2", id: "how-to-use", text: "How to Use the Open-to-Buy Calculator" },
    {
      type: "list",
      items: [
        "Enter the stock at the start of month 1 and the weeks of cover you want at each month end. If you already have closing stock figures, switch to the second tab and type them in.",
        "Fill in planned sales, markdowns and orders for each month, or copy the columns in Excel and paste them into the first cell. Orders go into the month in which the goods arrive.",
        "Enter the monthly sales you expect after the last month. The calculator needs them for the closing stock at the end of the plan.",
        "Set the planned intake margin. If your prices include VAT, enter the rate, for example 20 in the UK. In the US leave zero.",
        "Change sales against plan to 85 or 110 to see how the budget reacts before you place an order.",
      ],
    },
    { type: "h2", id: "reading", text: "How to Read Open-to-Buy by Month" },
    { type: "p", text: "A positive figure is the value of stock you can still order for delivery in that month. A negative figure means the month is overbought. The excess opens the next month and lowers its budget, so the first negative month is the one to fix first." },
    { type: "p", text: "The total adds up only the positive months. It is not one pot of money: a large budget in month 6 does not allow more deliveries in month 1. Run the calculator separately for each category and market, because spare budget in dresses does not cover too many coats." },
    { type: "h2", id: "formula", text: "Open-to-Buy Formula" },
    { type: "formula", text: "open-to-buy = planned sales + planned markdowns + planned closing stock − opening stock − stock on order" },
    { type: "p", text: "In month 1 of the example it is 100 + 8 + 230 − 215 − 110 = 13. The closing stock of 230 is 8 weeks of cover: all sales of month 2 and 85% of month 3. Some websites leave stock on order out of the formula and get 123. That is the total stock that must arrive, not the budget for new orders." },
    { type: "p", text: "The budget at cost is the retail figure without VAT, multiplied by 1 minus the intake margin. Month 4 has 63 at retail value. With a 60% margin that is 25 at cost." },
    { type: "h2", id: "worked-example", text: "Open-to-Buy Example: What a 15% Drop in Sales Does" },
    { type: "p", text: "In the six-month example the budget is 379 at retail value, or 152 at cost. Change sales against plan to 85%, and it falls to 252. Sales are 15% lower, but the budget is 34% lower, and the first three months become overbought. Orders have not changed, while less stock is sold and less is needed for the next months." },
    { type: "p", text: "What to do with a negative month, how to choose closing stock and how to build the same plan in Excel is explained in the article on [open to buy](post:open-to-buy)." },
    { type: "h2", id: "mistakes", text: "Common Mistakes in Open-to-Buy Calculations" },
    {
      type: "list",
      items: [
        "Mixing retail value and cost in one calculation.",
        "Leaving out markdowns, which makes the budget too low.",
        "Entering an order in the month it was placed instead of the month it arrives.",
        "Leaving out orders that have not arrived, which leads to buying the same stock twice.",
        "Calculating the budget once before the season and not updating it with actual sales.",
      ],
    },
  ],
  faqTitle: "Open-to-Buy Calculator FAQ",
  faq: [
    {
      question: "What is the open-to-buy formula?",
      answer: "Open-to-buy equals planned sales plus planned markdowns plus planned closing stock, minus opening stock and stock on order. The result is the budget still available for new orders. All items must be on the same basis, retail value or cost.",
    },
    {
      question: "How do you calculate open to buy at retail or at cost?",
      answer: "Work at retail value first, because sales and markdowns are planned that way. Then remove VAT if prices include it and multiply by 1 minus the planned intake margin. With a 60% margin, 100 at retail value is 40 at cost.",
    },
    {
      question: "Can I calculate open-to-buy for one month?",
      answer: "Yes. Remove the other months, open the second tab and type in the closing stock you need. The calculator then shows the budget for that single month.",
    },
    {
      question: "What does a negative open-to-buy mean?",
      answer: "The stock you have and have ordered is higher than the month needs. Check the data, then move, reduce or cancel deliveries before you plan markdowns. The excess also lowers the budget of the following months.",
    },
  ],
  relatedPostKey: "open-to-buy",
  seo: {
    title: "Open-to-Buy Calculator: Budget by Month, Retail and Cost",
    description: "Free open-to-buy calculator for up to 12 months: paste your plan from Excel and get the buying budget by month at retail value and at cost.",
  },
};

export const calculators: CalculatorPage[] = [
  marginCalculator,
  sellThroughCalculator,
  stockTurnCalculator,
  gmroiCalculator,
  openToBuyCalculator,
];
