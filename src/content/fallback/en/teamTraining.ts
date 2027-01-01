import type { Service } from "../../types";

/** Team training (`parentKey`: Power BI). Online only, in English and Russian (owner, 2026-12-31). The level check is SkillCheck.tsx. */
export const teamTraining: Service = {
  key: "power-bi-excel-training",
  slug: "power-bi-excel-training-retail-teams",
  parentKey: "power-bi-dashboards",
  number: "03",
  cardTitle: "Power BI and Excel Training for Retail Teams",
  cardText:
    "Four online sessions for buying, merchandising and sales teams, with tasks on your own reports in between. With a free eight-question level check.",
  chart: "dashboard",
  chartCaption: "dashboard layout · schematic",
  breadcrumb: "Power BI and Excel training",
  h1: { before: "Power BI and Excel Training", accent: "for Retail Buying, Merchandising and Sales Teams" },
  intro:
    "Online training for teams that already have reports and want to trust them, update them and use them in decisions. The sessions work with sell-through, margin, stock and store sales, and between sessions everyone improves a report they use at work. The training is held in English or Russian.",
  factsTitle: "Power BI and Excel training at a glance",
  facts: [
    { label: "Format", value: "online, live" },
    { label: "Length", value: "4 sessions of 2–3 hours" },
    { label: "Pace", value: "one session a week" },
    { label: "Languages", value: "English or Russian" },
    { label: "Practice", value: "tasks on your own reports" },
    { label: "Trainer", value: "10+ years in fashion retail" },
  ],
  factsNote: "The programme, the group and the price are agreed before the first session.",
  problemsTitle: "Why General Excel and Power BI Courses Do Not Fix Retail Reports",
  problems: [
    {
      title: "Course Files Do Not Look Like Retail Data",
      text: "A sample table usually has no returns, sizes, sold-out weeks or old seasons. The real export has all of them.",
    },
    {
      title: "Everyone Knows the Formula, but Not the Same Definition",
      text: "One person counts margin with VAT, another without it. Both files work, and the results differ.",
    },
    {
      title: "One Person Can Update the Report",
      text: "When that person is on holiday, the Monday meeting has no figures or has last week’s.",
    },
    {
      title: "The Report Is Read Out, Not Used",
      text: "The meeting goes through the numbers and ends without a decision on what to mark down, move or reorder.",
    },
  ],
  body: [
    { type: "h2", id: "excel-power-bi-level-check", text: "Excel and Power BI Skills Test for Retail Teams: Eight Questions" },
    {
      type: "p",
      text: "Two questions for each session. The answer is explained at once, and at the end you see which sessions matter most for you. Let everyone in the team take it separately and compare the results.",
    },
    {
      type: "calculator",
      kind: "skillCheck",
      title: "Level check for buying, merchandising and sales teams",
      note: "Eight questions show where to begin. They are not an exam and do not measure everything a person can do. The answers stay in your browser and are not sent anywhere.",
    },
    { type: "h2", id: "power-bi-excel-training-programme", text: "Power BI and Excel Training Programme for Retail: Four Sessions" },
    {
      type: "table",
      caption: "Topics of each session and the task on your own report",
      columns: [
        { label: "Session", kind: "text" },
        { label: "Topics", kind: "text" },
        { label: "Task on your own report", kind: "text" },
      ],
      rows: [
        {
          cells: [
            "1. Data and definitions",
            "Retail math: sales with and without VAT, returns, margin and markup, sell-through, stock in weeks. Why averages of percentages mislead",
            "Write down how each figure in your report is calculated and find one that two people calculate differently",
          ],
        },
        {
          cells: [
            "2. Excel",
            "Power Query for exports, tables, SUMIFS and pivot tables, product codes stored as text, checks that catch a wrong total",
            "Replace one manual copy-and-paste step in the weekly report",
          ],
        },
        {
          cells: [
            "3. Power BI",
            "An introduction on a prepared data model: sales, product, store and calendar tables, a sell-through measure, comparison with the same weekday last year, how totals are calculated",
            "Change one page of your report, or build a simple one, so that it answers one question from the weekly meeting",
          ],
        },
        {
          cells: [
            "4. Decisions",
            "What to mark down, move, reorder or leave, how much a small sample can show, how to write a conclusion in two sentences",
            "At the session itself: present your own report with one proposed decision",
          ],
        },
      ],
    },
    {
      type: "p",
      text: "The programme changes after the first call. A team that works only in Excel can replace the Power BI session with a second Excel one. One Power BI session is an introduction: general beginner courses usually take two days. If the team has to build reports itself, two or three sessions are planned for Power BI.",
    },
    {
      type: "p",
      text: "The topics are covered in free articles on this site. The Power BI article goes further than one introductory session:",
    },
    {
      type: "list",
      items: [
        "Excel: a [store sales dashboard with a free template](post:excel-store-dashboard).",
        "Power BI: [five DAX measures for a retail KPI report](post:dax-measures).",
        "Decisions: [what changed store sales](post:store-kpis), split into traffic, conversion and basket.",
      ],
    },
    { type: "h2", id: "retail-excel-training-example", text: "Retail Excel Training Example: One Jumper, Two Margins" },
    {
      type: "p",
      text: "A task from the first session. A jumper costs 22 and sells for 62.40 in the shop, including 20% VAT. Two reports show its margin:",
    },
    {
      type: "table",
      caption: "The same jumper in two reports",
      columns: [
        { label: "Report", kind: "text" },
        { label: "Calculation", kind: "text" },
        { label: "Margin", kind: "text" },
      ],
      rows: [
        { cells: ["Sales team", "(62.40 − 22) ÷ 62.40", "64.7%"] },
        { cells: ["Buying team", "(52 − 22) ÷ 52", "57.7%"] },
      ],
    },
    {
      type: "p",
      text: "Neither formula contains a typing error. The first report took the shelf price, and VAT does not belong to the company, so 57.7% is right. In the United States shelf prices do not include sales tax, and the two margins more often differ because of returns or discounts. The team then looks for the same difference in its own files and writes down one definition. No Excel function helps until that is done.",
    },
    { type: "h2", id: "online-training-series-or-one-day", text: "Why Online Excel and Power BI Training Is Split into Four Sessions" },
    {
      type: "p",
      text: "A week between sessions leaves time to try the method on a real report and come back with questions. Research points the same way: a 2025 review of 22 studies found that learning spread over several days gives better results than the same material in one go (average effect 0.54, a medium one). Gaps of a week gave the most consistent results. The studies were done with school and university students, the results varied widely, and small studies may have raised the average. They support the format and do not promise a result for a particular team.",
    },
    {
      type: "p",
      text: "Allow one or two hours a week for the task: about 11–18 hours per person in total, over three to four weeks. Without that time the sessions turn into a lecture, and it is better to move the dates.",
    },
    { type: "h2", id: "what-to-prepare-power-bi-training", text: "What to Prepare for Power BI and Excel Training" },
    {
      type: "table",
      caption: "What the company prepares before the first session",
      columns: [
        { label: "What", kind: "text" },
        { label: "Details", kind: "text" },
      ],
      rows: [
        { cells: ["One or two reports the team uses", "As they are, with their errors and manual steps"] },
        { cells: ["Data exports", "Sales, stock and product list in Excel or CSV. Customer names, addresses and e-mails are removed"] },
        { cells: ["Excel", "Microsoft 365, or Excel 2016 and newer for Windows. On a Mac, Power Query works only in Microsoft 365 and with fewer data sources"] },
        { cells: ["Power BI Desktop", "Free, but only for Windows. Sharing reports online usually needs a paid Power BI Pro licence for the author and for each reader"] },
        { cells: ["A person who decides", "Someone who can approve one definition of margin or sell-through for the whole team"] },
      ],
    },
    {
      type: "p",
      text: "If real data cannot be shared, the sessions run on invented retail data, and the team does the tasks on its own files and brings only its questions. In that case there is no review of the files themselves.",
    },
    { type: "h2", id: "results-of-power-bi-excel-training", text: "What the Team Can Do after Power BI and Excel Training" },
    {
      type: "list",
      items: [
        "Explain how every figure in the weekly report is calculated.",
        "Update the report without its author, using written steps.",
        "Notice a wrong total before the meeting.",
        "Read a Power BI report, change its page and build a simple one on a prepared data model.",
        "End the report with a proposed decision: mark down, move, reorder or leave.",
      ],
    },
    {
      type: "p",
      text: "This assumes that the tasks between sessions are done. Four sessions do not make a BI developer. Complex data models, automatic refresh from an ERP system and access rights remain work for a specialist. If the company needs a finished report, that is a separate service: [Power BI dashboards](service:power-bi-dashboards) or [Excel planning models](service:excel-retail-planning-models).",
    },
    { type: "h2", id: "measure-training-results", text: "How to Measure the Results of Excel and Power BI Training" },
    {
      type: "p",
      text: "Write down three figures before the first session and check them again a month after the last one:",
    },
    {
      type: "list",
      items: [
        "How many hours a week the report takes.",
        "How many people can update it without help.",
        "How many figures in it two people calculate differently.",
      ],
    },
    {
      type: "p",
      text: "If the figures have not changed, the reason is usually visible: the task was not done, one definition was not approved or the export changed.",
    },
    { type: "h2", id: "training-or-ready-report", text: "Power BI Training, a Ready-Made Report or Self-Study: What to Choose" },
    {
      type: "table",
      caption: "When each option makes sense",
      columns: [
        { label: "Situation", kind: "text" },
        { label: "Better choice", kind: "text" },
      ],
      rows: [
        { cells: ["The team updates reports every week and will go on doing it", "Team training"] },
        { cells: ["One report is needed once, or nobody has time to maintain it", "Order a finished report"] },
        { cells: ["One person wants to learn the basics", "Free lessons on Microsoft Learn"] },
        { cells: ["Stock or sales are recorded wrongly in the system", "Correct the records first: training will not repair them"] },
      ],
    },
    { type: "h2", id: "not-included-in-training", text: "What the Power BI and Excel Training Does Not Include" },
    {
      type: "list",
      items: [
        "Preparation for Microsoft exams such as PL-300.",
        "Excel from zero. Participants should already be able to filter a table and write a simple formula.",
        "Google Sheets, Looker Studio and Tableau.",
        "Classroom sessions at your office: the training is online only.",
        "Courses for individuals. For them there is a [waiting list for Power BI and Excel courses](page:courses).",
      ],
    },
    { type: "h2", id: "power-bi-excel-trainer", text: "Who Teaches the Power BI and Excel Training" },
    {
      type: "p",
      text: "The sessions are led by me, Tatsiana Bandziuk. I have worked in fashion retail analytics for more than ten years: assortment, prices, stock and reporting. I have trained colleagues and my own team, written instructions and KPI definitions, and run external training. More is on the [page about me](page:about).",
    },
    { type: "h2", id: "research-on-spaced-learning", text: "Sources on Learning in Several Sessions, Power BI Licences and Excel" },
    {
      type: "sources",
      items: [
        {
          label: "The Distributed Practice Effect on Classroom Learning: A Meta-Analytic Review of Applied Research, Behavioral Sciences, 2025",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12189222/",
        },
        {
          label: "Microsoft: Power BI service features by license type",
          url: "https://learn.microsoft.com/en-us/power-bi/fundamentals/service-features-license-type",
        },
        {
          label: "Microsoft: About Power Query in Excel",
          url: "https://support.microsoft.com/en-US/Excel/about-power-query-in-excel",
        },
      ],
    },
  ],
  postKeys: ["excel-store-dashboard", "store-kpis", "dax-measures"],
  includesTitle: "What Is Included in the Power BI and Excel Training",
  includesLead: "Five steps, from the first look at your report to written steps the team keeps.",
  includes: [
    { label: "01", title: "A Call and a Look at Your Current Report", text: "What the team does by hand, which figures cause arguments and what the report should help decide." },
    { label: "02", title: "A Training Programme for Your Team", text: "Topics, dates, participants and the price in writing before the start." },
    { label: "03", title: "Four Live Online Sessions", text: "Short explanations, then work in Excel and Power BI with questions along the way." },
    { label: "04", title: "Review of the Tasks between Sessions", text: "From the second session on, we begin with the participants’ own files: what works and what to correct." },
    { label: "05", title: "Definitions and Update Steps in Writing", text: "One page of KPI definitions and a step list for updating the report, so that it does not depend on one person." },
  ],
  results: [],
  toolsTitle: "Tools Used in the Training",
  tools: [
    { label: "XL", title: "Excel: Tables, SUMIFS and Pivot Tables", text: "The part of the report that most teams already use, with checks for wrong totals." },
    { label: "PQ", title: "Power Query for Weekly Exports", text: "Cleaning steps are recorded once and repeated with every new file." },
    { label: "BI", title: "Power BI: Report Pages on a Prepared Data Model", text: "Sell-through, comparison with last year and correct totals." },
  ],
  faqTitle: "Questions about Power BI and Excel Training for Teams",
  faq: [
    {
      question: "How much does Power BI training for a team cost?",
      answer: "The price depends on the number of sessions, the size of the group and how much of the work is done on your own data. It is agreed in writing before the start. For a quote, write how many people will take part and what report they use now.",
    },
    {
      question: "How long does it take to learn Power BI?",
      answer: "It depends on the goal. Reading a report and changing a page can be learned in the first sessions by people who are confident with pivot tables. Building a data model and writing DAX takes months of regular use. The standard programme gives the first part, not the second.",
    },
    {
      question: "Is Power BI hard for people who work in Excel?",
      answer: "The buttons are not the hard part. What is new is the data model: separate tables for sales, products, stores and dates instead of one wide sheet. That is why the training starts with data and definitions, and Power BI comes third.",
    },
    {
      question: "Does the team need Power BI, or is Excel enough?",
      answer: "Excel is often enough for one store or for a planning file that one or two people edit. Power BI helps when several people need the same up-to-date figures or when the exports have become too heavy. If Excel is enough, the training can cover Excel only.",
    },
    {
      question: "In which languages is the training held?",
      answer: "In English or Russian. One group has one language. Excel functions can be shown under their names in your version of Excel.",
    },
    {
      question: "Is Excel and Power BI training still useful when AI writes formulas?",
      answer: "Yes, but the emphasis changes. An AI assistant writes a formula in seconds. It does not know which of the two margins your company uses, and its answer still has to be checked. Definitions, checks and decisions therefore take more of the programme than formulas. Company data should go into an AI tool only if the company allows it.",
    },
    {
      question: "Is the training suitable for retailers outside fashion?",
      answer: "Partly. Margin, VAT, stock, conversion and Excel work the same way in other shops. The examples come from clothing: seasons, sizes and markdowns. Food with expiry dates or goods sold by weight is not covered.",
    },
    {
      question: "What if the participants have different levels?",
      answer: "Everyone takes the test on this page before the start. If the gap is large, two groups or a separate Excel session work better than one common pace.",
    },
    {
      question: "What happens if someone misses a session?",
      answer: "The task and the written steps remain available, and so does the recording if it was agreed. If several people cannot come, it is better to move the date.",
    },
    {
      question: "How many people can take part?",
      answer: "The size is agreed after the first call. The rule is simple: there has to be time to look at every participant’s task. A large department is divided into groups, for example buying separately from store sales.",
    },
    {
      question: "Can the sessions be recorded?",
      answer: "This is agreed before the start. If the sessions run in your own Teams or Zoom, the recording stays in your company.",
    },
    {
      question: "Is it safe to use our own sales data?",
      answer: "A non-disclosure agreement can be signed before you share any files. Customer data is not needed. Product names and prices can be changed, because the training is about the method.",
    },
  ],
  ctaTitle: "Discuss Power BI and Excel Training for Your Team",
  ctaText: "Write how many people are in the team, which report they update every week and what annoys them most about it. I will reply with a proposed programme.",
  seo: {
    title: "Power BI and Excel Training for Retail Teams, Online",
    description:
      "Online Power BI and Excel training for retail buying, merchandising and sales teams: four sessions, tasks on your own reports and a free level check.",
  },
};
