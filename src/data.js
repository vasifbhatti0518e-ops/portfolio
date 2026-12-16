// ─────────────────────────────────────────────────────────────
//  EDIT EVERYTHING ABOUT VASIF HERE — the site updates automatically.
//  Replace placeholder email / social links / numbers with real ones.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Vasif Bhatti',
  initials: 'VB',
  role: 'Data Analyst',
  headline: 'I turn raw data into decisions leaders trust.',
  intro:
    "Data Analyst skilled in SQL, Python and Power BI. My flagship project is an Amazon Prime watch-time dashboard that turns viewing data into clear stories about genres, peak hours and binge behaviour — plus event analytics for my college festival. I clean messy datasets and build dashboards people actually open.",
  email: 'hello@vasifbhatti.com', // ← replace with your real email
  availability: 'Available for new opportunities',
  location: 'your location · Remote friendly', // ← edit
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' }, // ← your profile URL
    { label: 'GitHub', href: 'https://github.com/' }, // ← your profile URL
    { label: 'Kaggle', href: 'https://www.kaggle.com/' }, // ← your profile URL
  ],
};

// Hero stat counters (CountUp component)
export const stats = [
  { end: 25, suffix: '+', label: 'Dashboards & reports built' },
  { end: 15, suffix: '+', label: 'Analysis projects delivered' },
  { end: 40, suffix: '%', label: 'Avg. reporting time saved' },
  { end: 3, suffix: '+', label: 'Years of data experience' },
];

export const strengths = [
  {
    icon: '◈',
    title: 'Business-first analysis',
    text: 'Every query starts with a business question. I frame analysis around revenue, retention and cost — not just charts for their own sake.',
  },
  {
    icon: '⬢',
    title: 'Clean data, trusted numbers',
    text: 'Messy spreadsheets and broken joins are my home turf. Stakeholders get one version of the truth they can defend in a boardroom.',
  },
  {
    icon: '▦',
    title: 'Dashboards people open',
    text: 'Power BI and Tableau dashboards designed for busy executives: the KPI, the trend, the exception — in under ten seconds.',
  },
];

export const skills = [
  { name: 'SQL', detail: 'Joins · CTEs · Window functions · Query optimization', level: 92 },
  { name: 'Python (Pandas, NumPy)', detail: 'Cleaning · Exploratory analysis · Automation', level: 88 },
  { name: 'Power BI / Tableau', detail: 'DAX · Interactive dashboards · Data storytelling', level: 90 },
  { name: 'Excel & Google Sheets', detail: 'PivotTables · XLOOKUP · Financial models', level: 95 },
  { name: 'Data Cleaning & EDA', detail: 'Validation · Deduplication · Outlier handling', level: 93 },
  { name: 'Stakeholder Communication', detail: 'Executive summaries · Insight presentations', level: 89 },
];

export const toolsMarquee = ['SQL', 'Python', 'Pandas', 'Power BI', 'Tableau', 'Excel', 'Google Sheets', 'DAX', 'Statistical Analysis'];

// metric: { value, prefix, suffix } → animated CountUp
//         { text }                  → shown as-is (no invented numbers)
// ← Tell me the real tools/metrics for the Amazon Prime & college projects and I'll swap these in.
export const projects = [
  {
    title: 'Amazon Prime Watch-Time Dashboard',
    tools: ['Power BI', 'Excel', 'Data Visualization'], // ← confirm your actual tools
    metric: { value: 320, suffix: ' hrs' },
    metricLabel: 'top-genre watch time — sample',
    text: 'Flagship dashboard analysing Amazon Prime viewing data: watch time by genre, peak viewing hours, binge patterns and completion behaviour. Raw viewing logs cleaned in Excel/Python, then rebuilt as an interactive dashboard that answers "what do people watch, when, and for how long?" in seconds.',
  },
  {
    title: 'College Event Data Analytics',
    tools: ['Excel', 'Google Sheets', 'Reporting'], // ← confirm your actual tools
    metric: { text: '360°' },
    metricLabel: 'registrations · attendance · feedback',
    text: 'Data analytics for my college event/festival: cleaned registration data, tracked attendance and session footfall, and analysed participant feedback. Gave organisers a clear picture of what worked, what to schedule better next time, and where the crowd actually showed up.',
  },
  {
    title: 'More Data Analytics Projects',
    tools: ['SQL', 'Python', 'Power BI'],
    metric: { text: '15+' },
    metricLabel: 'projects across domains',
    text: 'A range of analysis projects beyond the two above — sales and operations reporting, churn-style customer analysis and KPI dashboards. Each one focused on the same thing: clean data in, a decision-ready answer out. (Add titles/links for each as you share them.)',
  },
];

export const experience = [
  {
    period: 'College Event',
    role: 'Data Analytics — College Event / Festival',
    org: 'College', // ← replace with college & event name
    text: 'Analysed registration, attendance and feedback data for the college event. Built reports showing peak sessions, turnout patterns and participant satisfaction so organisers could plan the next edition better.',
  },
  {
    period: '2023 — Present',
    role: 'Data Analyst',
    org: 'Your Company Name', // ← replace
    text: 'Own end-to-end reporting: data pipelines from SQL and spreadsheets into Power BI dashboards used daily by leadership. Leading the switch from manual Excel packs to automated reporting.',
  },
  {
    period: '2022 — 2023',
    role: 'Data Analyst / BI Contributor',
    org: 'Your Company Name', // ← replace
    text: 'Built sales and marketing KPI dashboards, ran funnel and cohort analysis, and presented weekly insights to non-technical stakeholders.',
  },
  {
    period: '2021 — 2022',
    role: 'Freelance & Project Work',
    org: 'Independent',
    text: 'Delivered Excel models, data-cleaning and analysis projects for small businesses — from inventory forecasting to customer segmentation.',
  },
];

// Dashboard preview (About section) — modelled on the Amazon Prime
// watch-time project. Single-series bars, labelled sample values.
// ← Swap in the real genre/hour numbers from your dashboard anytime.
export const sampleChart = {
  title: 'Amazon Prime watch time by genre',
  badge: 'Sample data',
  unit: 'hrs',
  kpis: [
    { value: '320 hrs', label: 'Drama — top genre' },
    { value: '1,390', label: 'Total hrs (sample)' },
    { value: '8–11 PM', label: 'Peak viewing window' },
  ],
  bars: [
    { label: 'Drama', value: 320 },
    { label: 'Action', value: 285 },
    { label: 'Comedy', value: 260 },
    { label: 'Thriller', value: 215 },
    { label: 'Sci-Fi', value: 170 },
    { label: 'Romance', value: 140 },
  ],
};

// ── Work With Me pricing (HorizonX-style tiers) ──────────────────
// ← Swap in your real rates. Toggle switches once ↔ monthly prices.
export const plans = [
  {
    name: 'Sprint',
    tag: 'One dashboard, done right',
    once: 490,
    monthly: 290,
    features: [
      '1 Power BI / Tableau dashboard',
      'SQL + Python data cleaning included',
      '1 revision round',
      'Delivered in ~1 week',
      'Email support',
    ],
    cta: 'Start a sprint',
  },
  {
    name: 'Retainer',
    tag: 'Your on-call data analyst',
    once: 1490,
    monthly: 990,
    popular: true,
    features: [
      'Everything in Sprint',
      'Up to 5 dashboards / month',
      'Weekly insight summaries',
      'Priority support within 24 hours',
      'Monthly strategy call',
    ],
    cta: 'Book a retainer',
  },
  {
    name: 'Full-time',
    tag: 'Embedded in your team',
    once: 2400,
    monthly: 2400,
    features: [
      'Everything in Retainer',
      'Unlimited requests queue',
      'Daily async updates',
      'Team workshops & documentation',
      'Hiring support if you scale the data team',
    ],
    cta: "Let's talk",
  },
];

// ── FAQ ──────────────────────────────────────────────────────────
// ← Edit answers to sound like you.
export const faqs = [
  {
    q: 'Are you open to freelance or full-time roles?',
    a: 'Both. I take on freelance sprints and monthly retainers, and I am also open to full-time Data Analyst roles. Remote-friendly either way — the dashboards travel well over Slack and Zoom.',
  },
  {
    q: 'Which tools do you actually work in?',
    a: 'SQL for extraction and modelling, Python (Pandas/NumPy) for cleaning and automation, Power BI and Tableau for dashboards, and Excel / Google Sheets for everything in between. If your stack is different, I adapt — the thinking transfers.',
  },
  {
    q: 'How fast can you deliver a dashboard?',
    a: 'A focused sprint dashboard ships in about a week once data is accessible. Timelines mostly depend on how messy the sources are — during kickoff I will tell you honestly, including if week one is mostly cleaning.',
  },
  {
    q: 'Can you work with confidential data?',
    a: 'Yes. Portfolio numbers here are sample data, but real client work happens under NDA with anonymised extracts where needed. Clean data in, decisions out — nobody else needs to see the raw rows.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'Three things: access (or an export) of the data, the business questions you actually need answered, and one kickoff call with whoever will use the dashboard. I bring the queries, the cleaning and the charts.',
  },
];
