// Site content as data — drives the homepage cards AND the dynamic /work/[slug] pages.
// Edit here (or swap for a free headless CMS later) and the whole site updates.

export const services = [
  {
    icon: "◧",
    title: "BI Dashboards",
    text: "Interactive dashboards in Power BI, Tableau or Looker Studio that answer the questions leadership actually asks.",
    points: ["Executive & team dashboards", "Filters, drill-downs, mobile views", "Refresh automation"],
  },
  {
    icon: "∑",
    title: "Data Analysis & Reporting",
    text: "Ad-hoc analysis that finds the “why” behind the number — trends, segments, cohorts and drivers.",
    points: ["Revenue, churn & cohort analysis", "Funnel and retention studies", "Clear written findings"],
  },
  {
    icon: "⌘",
    title: "SQL & Data Modelling",
    text: "Clean, documented queries and models so every report starts from data you can defend.",
    points: ["SQL reports & reusable models", "Data cleaning in Python", "Metric definitions that stick"],
  },
  {
    icon: "◎",
    title: "KPI & Executive Reporting",
    text: "A regular KPI pack that replaces manual spreadsheet builds with a scheduled, reliable delivery.",
    points: ["Weekly / monthly KPI packs", "Target vs actual tracking", "Board-ready summaries"],
  },
];

export const projects = [
  {
    slug: "revenue-sales-dashboard",
    title: "Revenue & Sales Performance Dashboard",
    problem: "Six sales sources, six different revenue numbers, one untrustworthy Monday report.",
    summary:
      "Built a single SQL model feeding a BI dashboard with rep, region and product views — plus a documented metric definition agreed with Finance.",
    result: "One trusted revenue view; leadership retired the spreadsheet pack.",
    tags: ["SQL", "Power BI", "Data modelling"],
    chartClass: "",
    bars: [38, 55, 47, 70, 82, 100],
    metrics: [
      { value: "6 → 1", label: "Sales sources consolidated into one model" },
      { value: "1 definition", label: "Revenue metric agreed with Finance" },
      { value: "Daily", label: "Refresh replacing the manual Monday pack" },
    ],
    body: [
      "The starting point was familiar: every team had its own revenue extract, its own adjustments, and its own number. The Monday meeting spent more time arguing about whose figure was right than deciding what to do about it.",
      "Sigma Analytics consolidated the six sources into a single SQL model with one documented definition of revenue, then built a BI dashboard on top — rep, region and product views with drill-downs to the underlying orders. Finance signed off on the metric definition before build, so the dashboard was trusted from day one.",
      "The spreadsheet pack was retired within a month. Leadership meetings now start from the same numbers, and the conversation is about decisions instead of data quality.",
    ],
  },
  {
    slug: "customer-churn-analysis",
    title: "Customer Churn & Retention Analysis",
    problem: "Churn was reported as one flat percentage — hiding which customers were actually leaving.",
    summary:
      "Cohort and segment analysis in Python isolated the plan types and usage patterns driving cancellations, quantified by revenue at risk.",
    result: "Retention effort focused on the two segments carrying most of the risk.",
    tags: ["Python", "SQL", "Cohort analysis"],
    chartClass: " amber",
    bars: [90, 78, 64, 52, 41, 30],
    metrics: [
      { value: "2 segments", label: "Carrying most of the churn risk" },
      { value: "Revenue-weighted", label: "Findings sized by value, not just logos" },
      { value: "Save plays", label: "Retention effort targeted, not broadcast" },
    ],
    body: [
      "A single churn percentage looks calm even while valuable customers quietly leave. Segmentation by plan, tenure and product usage told a different story: most cancellations came from a narrow slice of the base, and they were not the cheapest customers to lose.",
      "The analysis combined SQL extracts with Python cohort modelling to identify the usage patterns that precede cancellation, then sized each segment by revenue at risk so the retention team could prioritise.",
      "Instead of a blanket discount campaign, retention effort focused on the two highest-risk segments with the usage triggers built into the dashboard as early-warning flags.",
    ],
  },
  {
    slug: "operations-kpi-pack",
    title: "Operations KPI Reporting Pack",
    problem: "Ops reporting took a full day of manual spreadsheet assembly every week.",
    summary:
      "Automated the weekly pack: scheduled refresh, target-vs-actual views and exception flags for the metrics drifting off plan.",
    result: "Weekly reporting cycle cut from a day to a scheduled, same-morning delivery.",
    tags: ["Tableau", "Automation", "Excel"],
    chartClass: " violet",
    bars: [45, 45, 62, 62, 84, 84],
    metrics: [
      { value: "1 day → minutes", label: "Weekly pack assembly time" },
      { value: "Weekly", label: "Scheduled delivery before the ops meeting" },
      { value: "Exceptions first", label: "Off-plan metrics flagged automatically" },
    ],
    body: [
      "Every week, someone rebuilt the same operating picture by hand — pulling exports, fixing formulas, chasing last-minute corrections. By the time it landed, the numbers described a week that was already over.",
      "Sigma Analytics automated the pack end to end: source extracts on a schedule, a single chart of accounts for operational metrics, and views that lead with target-vs-actual and exception flags rather than raw tables.",
      "The weekly pack now arrives before the ops meeting without anyone touching it, and the meeting starts with the exceptions instead of the arithmetic.",
    ],
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Discover",
    text: "Agree the decisions the numbers must support, find the sources, and define each metric.",
  },
  {
    num: "02",
    title: "Model",
    text: "Clean and join the data in SQL or Python. Every figure traceable back to its source.",
  },
  {
    num: "03",
    title: "Visualize",
    text: "Build the dashboard or report around the decision — not every chart that is possible.",
  },
  {
    num: "04",
    title: "Hand over",
    text: "Documentation, a walkthrough for your team, and support as questions evolve.",
  },
];

export const tools = [
  "SQL",
  "Python · pandas",
  "Power BI",
  "Tableau",
  "Looker Studio",
  "Excel & Google Sheets",
];

export const principles = [
  { strong: "Clarity over clutter.", rest: "Fewer charts, each earning its place." },
  { strong: "Decisions over dashboards.", rest: "Every report starts from a decision it must support." },
  { strong: "Honest numbers.", rest: "Definitions documented, assumptions stated, limits flagged." },
];
