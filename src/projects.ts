export type Report = {
  /** File in /public/reports/ (served at /reports/<name>.pdf) */
  file: string
  title: string
  kind: 'Report' | 'Slides'
  lang: 'FR' | 'EN'
  /** What a visitor will find inside */
  summary: string
}

export type Project = {
  id: string
  num: string
  /** short name used on tabs */
  short: string
  type: string
  title: string
  /** e.g. '2024/25 · IGL4 · team of 3' */
  context: string
  area: 'DevOps & cloud' | 'Mobile & AI' | 'Data' | 'Product design' | 'Java & databases'
  blurb: string
  tags: string[]
  icon: 'terminal' | 'pill' | 'leaf' | 'phone' | 'chart' | 'database'
  visual: 'visual-terminal' | 'visual-pink' | 'visual-yellow' | 'visual-green' | 'visual-blue' | 'visual-lilac'
  visualLabel: string
  visualSub: string
  links?: { label: string; href: string }[]
  report?: Report
}

// ✏️  EDIT THIS FILE to update projects and reports.
// To add a report: put the PDF in /public/reports/ and fill the `report` field.
export const projects: Project[] = [
  {
    id: 'student-management', area: 'DevOps & cloud', num: '01', short: 'DevOps pipeline', type: 'FULL-STACK · DEVOPS · CLOUD',
    title: 'Student Management — DevOps Pipeline', context: '2026/27 · IGL5 · Student module',
    blurb: 'A Spring Boot REST application industrialised end to end: Maven build, JUnit/Mockito tests, Log4j2 logging, SonarQube quality gate, Nexus artifacts, Docker images, and an 11-stage Jenkins pipeline deploying to Kubernetes on AWS EKS provisioned with Terraform.',
    tags: ['Spring Boot', 'Jenkins', 'SonarQube', 'Nexus', 'Docker', 'Terraform', 'AWS EKS', 'Kubernetes'],
    icon: 'terminal', visual: 'visual-terminal', visualLabel: 'student-management', visualSub: 'BUILD · TEST · DEPLOY',
    links: [{ label: 'GitHub', href: 'https://github.com/THEasmatamarni/student-management' }],
    report: {
      file: 'student-management-devops.pdf', kind: 'Slides', lang: 'FR',
      title: 'Projet DevOps Spring Boot — presentation',
      summary: 'Walk-through of the full toolchain with real screenshots: unit tests with and without mocks, SonarQube analysis, Nexus snapshots, Jenkins stages, Docker/ECR, Terraform plan for the EKS cluster, and the running Kubernetes deployment.',
    },
  },
  {
    id: 'pharmabot', area: 'Mobile & AI', num: '02', short: 'PharmaBot', type: 'MOBILE · AI',
    title: 'PharmaBot — Pharmacy App with an AI Chatbot', context: '2024/25 · IGL4 · team of 3',
    blurb: 'A Flutter + Firebase mobile app for pharmacies: searchable medicine catalogue, role-based admin space, and an NLP chatbot answering questions on usage, side effects, composition and price from a medical dataset.',
    tags: ['Flutter', 'Firebase', 'NLP chatbot', 'Scrum', 'UML'],
    icon: 'phone', visual: 'visual-lilac', visualLabel: 'pharma-bot', visualSub: 'ASK · SEARCH · MANAGE',
    report: {
      file: 'pharmabot-report.pdf', kind: 'Report', lang: 'FR',
      title: 'PharmaBot — rapport de projet',
      summary: 'Context and competitor study (Pharmao, Doctipharma), use-case and class diagrams, product backlog and 3-sprint plan, technology choices, app screens, chatbot design and roadmap (push notifications, pharmacist replies).',
    },
  },
  {
    id: 'hadoop', area: 'Data', num: '03', short: 'Hadoop · Stock market', type: 'BIG DATA · ANALYTICS',
    title: 'Tunisian Stock Market with Hadoop', context: 'academic project',
    blurb: 'Large-scale analysis of historical Tunis Stock Exchange (BVMT) data stored in Hadoop: 7-day moving averages, sector volatility and performance, and simple returns, computed with Pig and Hive and visualised in Power BI.',
    tags: ['Hadoop', 'MapReduce', 'Pig', 'HiveQL', 'Power BI'],
    icon: 'database', visual: 'visual-blue', visualLabel: 'bvmt-analytics', visualSub: 'STORE · QUERY · VISUALISE',
    report: {
      file: 'hadoop-mapreduce-bourse-tunis.pdf', kind: 'Slides', lang: 'FR',
      title: 'Hadoop & MapReduce — analyse du marché boursier tunisien',
      summary: 'Environment setup, data storage, the business questions, indicator formulas, why Pig and Hive were chosen, query results and Power BI dashboards for performance, volatility and returns.',
    },
  },
  {
    id: 'r-unemployment', area: 'Data', num: '04', short: 'R · Unemployment', type: 'DATA ANALYSIS · R',
    title: 'Unemployment: Maghreb vs Western Europe', context: 'academic project · team of 2',
    blurb: 'A comparative data study (2000–2023) of unemployment, employment, inflation, GDP per capita and trade balance, with charts, linear regression and projections up to 2043.',
    tags: ['R', 'Data visualisation', 'Regression', 'Forecasting'],
    icon: 'chart', visual: 'visual-yellow', visualLabel: 'maghreb-vs-europe', visualSub: 'CLEAN · MODEL · PREDICT',
    report: {
      file: 'r-unemployment-maghreb-europe.pdf', kind: 'Slides', lang: 'FR',
      title: 'Projet R — manipulation des données économiques',
      summary: 'Key finding: in the Maghreb, GDP per capita explains about 64% of the variation in unemployment (R² ≈ 0.64); in Western Europe it explains almost none (R² ≈ 0.01). Includes the full charts, regression summaries and forecasts.',
    },
  },
  {
    id: 'ecowin', area: 'Product design', num: '05', short: 'EcoWin', type: 'PRODUCT DESIGN · SOCIAL IMPACT',
    title: 'EcoWin — Recycling Rewards Platform', context: 'academic project · team of 4',
    blurb: 'Concept and design of a web + mobile platform that turns recycling into rewards: users list items for collection, earn points, and redeem them with partners. Requirements, user flows, UI mockups, a 2-year roadmap and a budget.',
    tags: ['Requirements', 'UI mockups', 'Product design', 'Planning'],
    icon: 'leaf', visual: 'visual-green', visualLabel: 'ecowin', visualSub: 'COLLECT · SORT · EARN',
    report: {
      file: 'ecowin-presentation.pdf', kind: 'Slides', lang: 'FR',
      title: 'EcoWin — présentation du projet',
      summary: 'The waste problem in Tunisia, limits of existing systems, functional and non-functional requirements, how the platform works for users, collectors, delivery workers and partners, app mockups, timeline and budget.',
    },
  },
  {
    id: 'pharmacy', area: 'Java & databases', num: '06', short: 'Pharmacy desktop app', type: 'JAVA · DATABASE',
    title: 'Pharmacy Management System', context: '2022/23 · pre-engineering (MI2) · team of 2',
    blurb: 'A Java desktop application over a MySQL database for pharmacy staff, with employee/manager login and screens for medicines, patients, sales, suppliers and orders, backed by SQL queries and stored procedures.',
    tags: ['Java', 'Swing', 'MySQL', 'UML / ER', 'Stored procedures'],
    icon: 'pill', visual: 'visual-pink', visualLabel: 'pharmacy-app', visualSub: 'DESKTOP APPLICATION',
    report: {
      file: 'pharmacy-management-report.pdf', kind: 'Report', lang: 'FR',
      title: 'Gestion de pharmacie — rapport de mini-projet',
      summary: 'Use-case diagram, entity-association and relational models, role-based access rules, screenshots of every interface, and the SQL (tables, queries, stored procedures) behind them.',
    },
  },
]
