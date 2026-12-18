export type PortfolioMode = 'dev' | 'qa';

export type ProjectFilter = 'All' | 'Java & Backend' | 'QA & Automation' | 'AI & Web';

export type SectionId =
  | 'about'
  | 'skills'
  | 'experience'
  | 'volunteering'
  | 'projects'
  | 'certifications'
  | 'education'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: string;
}

export interface SkillBadgeItem {
  id: string;
  label: string;
  category: 'Languages & Backend' | 'Web & QA Automation' | 'CS, Cloud & AI';
  accentColor: string;
  qaTag: string;
}

export interface GroupedExperienceRole {
  id: string;
  title: string;
  duration: string;
  skillsSummary: string;
  qaTag: string;
}

export interface GroupedExperienceCompany {
  company: string;
  employmentMeta: string;
  locationMeta: string;
  roles: GroupedExperienceRole[];
}

export interface VolunteeringEntry {
  id: string;
  role: string;
  organization: string;
  duration: string;
  cause: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  categories: Exclude<ProjectFilter, 'All'>[];
  summary: string;
  qaBadge: string;
  qaTestLog: string;
  devLayer: string;
  architectureNotes: string[];
  testScenarios: string[];
  validationMetrics: {
    label: string;
    value: string;
  }[];
  repoUrl: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  focus: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  cgpa: string;
}

export interface SocialLinkItem {
  id: 'linkedin' | 'github' | 'instagram' | 'x' | 'telegram';
  label: string;
  handle: string;
  href: string;
}

export const AP_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2025-09-02_at_21.59.31_d2db358d_b9fedae5.jpg';

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'volunteering', label: 'Volunteering', href: '#volunteering' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  name: 'Azmath Pasha',
  handle: '@myslfazz',
  location: 'Bengaluru, Karnataka, India',
  headline:
    'Aspiring SDET | AI-Enabled FullStack Developer | QA & Test Automation Engineer',
  socialReachHeadline: '5K+ Followers Across Social Media',
  socialPlatformsText: 'LinkedIn · Instagram · GitHub · X/Twitter · Telegram',
  linkedinUrl: 'https://www.linkedin.com/in/myslfazz',
  githubUrl: 'https://github.com/myslfazz',
  about: {
    leadLine:
      "Building software is half the job; making sure it doesn't break is the other half !!",
    body: 'As a Computer Science Engineering graduate certified in Java Full Stack Development and Software Testing, I bridge both worlds—building clean web applications and APIs, and verifying them through manual and automated testing.',
    coreSkills:
      'Core Skills: Java, SQL, REST APIs, Web UI, Manual & Automation Testing (Selenium/API testing), Git, and AI-assisted dev & QA workflows.',
    availability:
      'Open to SDET, QA Automation, Associate Software Engineer, and Java Full Stack roles—plus scoped freelance projects—in Bengaluru, hybrid, or remote.',
    email: 'azmathpasha003@gmail.com',
    githubUrl: 'https://github.com/myslfazz',
  },
};

export const SKILLS_LIST: SkillBadgeItem[] = [
  // Row 1: Languages, Data & Backend
  {
    id: 'java',
    label: 'Java',
    category: 'Languages & Backend',
    accentColor: '#F59E0B',
    qaTag: 'Core OOP & JUnit Ready',
  },
  {
    id: 'python',
    label: 'Python',
    category: 'Languages & Backend',
    accentColor: '#38BDF8',
    qaTag: 'Automation & NLP Scripting',
  },
  {
    id: 'sql',
    label: 'SQL',
    category: 'Languages & Backend',
    accentColor: '#60A5FA',
    qaTag: 'Query & Integrity Checks',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    category: 'Languages & Backend',
    accentColor: '#0EA5E9',
    qaTag: 'ACID & Schema Verified',
  },
  {
    id: 'jdbc',
    label: 'JDBC',
    category: 'Languages & Backend',
    accentColor: '#FB923C',
    qaTag: 'Prepared Statements Guarded',
  },
  {
    id: 'servlets',
    label: 'Servlets',
    category: 'Languages & Backend',
    accentColor: '#F97316',
    qaTag: 'HTTP Lifecycle Tested',
  },
  {
    id: 'jsp',
    label: 'JSP',
    category: 'Languages & Backend',
    accentColor: '#FBBF24',
    qaTag: 'Server-Side Views Checked',
  },
  {
    id: 'rest-apis',
    label: 'REST APIs',
    category: 'Languages & Backend',
    accentColor: '#38BDF8',
    qaTag: 'Status & Contract Verified',
  },

  // Row 2: Web & QA Automation
  {
    id: 'html5',
    label: 'HTML5',
    category: 'Web & QA Automation',
    accentColor: '#F97316',
    qaTag: 'Semantic DOM Checked',
  },
  {
    id: 'css3',
    label: 'CSS3',
    category: 'Web & QA Automation',
    accentColor: '#38BDF8',
    qaTag: 'Responsive Layout Audited',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    category: 'Web & QA Automation',
    accentColor: '#FACC15',
    qaTag: 'Client Logic Validated',
  },
  {
    id: 'bootstrap',
    label: 'Bootstrap',
    category: 'Web & QA Automation',
    accentColor: '#A78BFA',
    qaTag: 'Cross-Viewport UI Checked',
  },
  {
    id: 'selenium',
    label: 'Selenium',
    category: 'Web & QA Automation',
    accentColor: '#10B981',
    qaTag: 'WebDriver Flows Green',
  },
  {
    id: 'manual-testing',
    label: 'Manual Testing',
    category: 'Web & QA Automation',
    accentColor: '#34D399',
    qaTag: 'Boundary Cases Covered',
  },
  {
    id: 'test-automation',
    label: 'Test Automation',
    category: 'Web & QA Automation',
    accentColor: '#10B981',
    qaTag: 'Regression Suites Automated',
  },
  {
    id: 'api-testing',
    label: 'API Testing',
    category: 'Web & QA Automation',
    accentColor: '#2DD4BF',
    qaTag: 'Payload Assertions Verified',
  },

  // Row 3: CS, Cloud & AI
  {
    id: 'oop',
    label: 'OOP',
    category: 'CS, Cloud & AI',
    accentColor: '#38BDF8',
    qaTag: 'Modular Contracts Clean',
  },
  {
    id: 'dbms',
    label: 'DBMS',
    category: 'CS, Cloud & AI',
    accentColor: '#60A5FA',
    qaTag: 'Normalized Keys Verified',
  },
  {
    id: 'data-structures',
    label: 'Data Structures',
    category: 'CS, Cloud & AI',
    accentColor: '#818CF8',
    qaTag: 'Edge Complexity Audited',
  },
  {
    id: 'git',
    label: 'Git',
    category: 'CS, Cloud & AI',
    accentColor: '#F97316',
    qaTag: 'Branch Hygiene Checked',
  },
  {
    id: 'github',
    label: 'GitHub',
    category: 'CS, Cloud & AI',
    accentColor: '#F8FAFC',
    qaTag: 'PR Reviews & Actions Ready',
  },
  {
    id: 'vs-code',
    label: 'VS Code',
    category: 'CS, Cloud & AI',
    accentColor: '#38BDF8',
    qaTag: 'Lint & Debug Configured',
  },
  {
    id: 'aws',
    label: 'AWS',
    category: 'CS, Cloud & AI',
    accentColor: '#F59E0B',
    qaTag: 'Cloud Architecture Basics',
  },
  {
    id: 'ai-dev-qa',
    label: 'AI-Assisted Dev & QA',
    category: 'CS, Cloud & AI',
    accentColor: '#10B981',
    qaTag: 'AI Test & Triage Workflows',
  },
];

export const EXPERIENCE_GROUP: GroupedExperienceCompany = {
  company: 'QSpiders - Software Testing Training Institute',
  employmentMeta: 'Internship · 1 yr',
  locationMeta: 'Bengaluru, Karnataka, India · On-site',
  roles: [
    {
      id: 'qa-test-automation',
      title: 'QA & Test Automation',
      duration: 'Jul 2026 - Dec 2026 · 6 mos',
      skillsSummary: 'QA Automation, Sql and +4 skills',
      qaTag: 'UI, API & SQL Validation Verified',
    },
    {
      id: 'full-stack-development',
      title: 'Full Stack Development',
      duration: 'Jan 2026 - Jun 2026 · 6 mos',
      skillsSummary: 'Full-Stack Development, Java and +8 skills',
      qaTag: 'Core Java, JDBC & Web Stack Verified',
    },
  ],
};

export const VOLUNTEERING_ENTRY: VolunteeringEntry = {
  id: 'gdg-coordinator',
  role: 'Coordinator of Volunteers',
  organization: 'Google Developers Group',
  duration: 'Mar 2024 - Present · 2 yrs 10 mos',
  cause: 'Science and Technology',
  description:
    'Coordinating Student volunteers and community logistics for developer events.',
};

export const PROJECT_FILTERS: ProjectFilter[] = [
  'All',
  'Java & Backend',
  'QA & Automation',
  'AI & Web',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'finedge-banking',
    title: 'FinEdge Banking System',
    subtitle: 'Secure Banking Accounts & SQL Transaction Analytics',
    stack: ['Java', 'MySQL'],
    categories: ['Java & Backend'],
    summary:
      'Implemented optimized SQL queries for a secure banking application to store, retrieve, and analyze customer account and transaction data.',
    qaBadge: 'SQL & Txn Checked',
    qaTestLog: 'SQL & Txn Checked · ACID Rollback Verified',
    devLayer: 'Core Java · Optimized SQL · Relational Ledger',
    architectureNotes: [
      'Built modular Core Java service and DAO layers separating banking rules from MySQL database persistence.',
      'Implemented optimized indexed SQL queries for storing, retrieving, and analyzing customer account histories.',
      'Enforced prepared statements and atomic transaction boundaries to protect account balances.',
    ],
    testScenarios: [
      'Verified atomic rollback on insufficient funds or interrupted transfer transactions.',
      'Validated negative/zero amount boundaries, duplicate account creation, and statement totals.',
      'Audited relational SQL query accuracy and execution efficiency across multi-table joins.',
    ],
    validationMetrics: [
      { label: 'Data Integrity', value: 'ACID Checked' },
      { label: 'SQL Verification', value: '100% Pass' },
      { label: 'Critical Defects', value: '0 Found' },
    ],
    repoUrl: 'https://github.com/myslfazz',
  },
  {
    id: 'hostelease',
    title: 'HostelEase - Hostel Management System',
    subtitle: 'Automated Allocation & Fee Validation Workflows',
    stack: ['Python', 'Selenium'],
    categories: ['QA & Automation'],
    summary:
      'Automated collection and validation of hostel allocation and fee-related data to reduce manual data handling and duplication.',
    qaBadge: 'Selenium Flow Validated',
    qaTestLog: 'Selenium Flow Validated · Duplication Eliminated',
    devLayer: 'Python · Selenium WebDriver · Automated Validation',
    architectureNotes: [
      'Engineered Python + Selenium automation scripts to gather, process, and reconcile hostel room allocations and fee records.',
      'Designed automated validation checks that detect duplicate student entries and missing fee fields immediately.',
      'Separated element locators from verification assertions for cleaner maintenance across UI updates.',
    ],
    testScenarios: [
      'Validated end-to-end room allocation and fee reconciliation flows across multiple student profiles.',
      'Verified duplicate record rejection and mandatory form input alerts prior to submission.',
      'Stabilized dynamic browser transitions using deterministic explicit wait conditions.',
    ],
    validationMetrics: [
      { label: 'Selenium Suite', value: 'Flow Validated' },
      { label: 'Manual Handling', value: 'Automated' },
      { label: 'Duplication', value: '0 Allowed' },
    ],
    repoUrl: 'https://github.com/myslfazz',
  },
  {
    id: 'intellichat',
    title: 'IntelliChat - AI Chatbot System',
    subtitle: 'NLP Text Processing & Automated Query Engine',
    stack: ['Python', 'NLP'],
    categories: ['AI & Web'],
    summary:
      'Built an NLP-based chatbot to process and analyze user text data and provide automated query responses.',
    qaBadge: 'NLP Edge Cases Tested',
    qaTestLog: 'NLP Edge Cases Tested · Fallback Guarded',
    devLayer: 'Python · NLP Text Pipeline · Automated Responses',
    architectureNotes: [
      'Created a Python NLP preprocessing pipeline performing tokenization, normalization, and intent extraction.',
      'Mapped analyzed user text queries to structured automated response workflows.',
      'Implemented deterministic fallback handling for low-confidence or unrecognized prompts.',
    ],
    testScenarios: [
      'Tested ambiguous queries, typos, mixed casing, and special-character inputs across intents.',
      'Verified empty prompts, long strings, and out-of-domain questions trigger safe fallback responses.',
      'Confirmed repeatable intent classification accuracy across regression test cases.',
    ],
    validationMetrics: [
      { label: 'Edge-Case Suite', value: '100% Tested' },
      { label: 'Fallback Guard', value: 'Verified' },
      { label: 'Query Routing', value: 'Deterministic' },
    ],
    repoUrl: 'https://github.com/myslfazz',
  },
  {
    id: 'pharmalink',
    title: 'PharmaLink',
    subtitle: 'Data-Driven Pharmacy Inventory & Billing System',
    stack: ['PHP', 'MySQL', 'Bootstrap'],
    categories: ['AI & Web'],
    summary:
      'Developed a data-driven pharmacy management system to automate inventory tracking, billing, and customer records, improving data accuracy and operational efficiency.',
    qaBadge: 'CRUD & Billing Verified',
    qaTestLog: 'CRUD & Billing Verified · Stock Sync OK',
    devLayer: 'PHP · MySQL · Responsive Bootstrap UI',
    architectureNotes: [
      'Built relational PHP + MySQL CRUD workflows managing medicine stock levels, customer profiles, and invoices.',
      'Automated real-time inventory deduction during billing to preserve stock accuracy.',
      'Crafted responsive Bootstrap dashboards for fast counter search and streamlined operations.',
    ],
    testScenarios: [
      'Verified immediate stock updates on invoice generation and blocking of out-of-stock checkouts.',
      'Validated multi-item billing calculations, customer updates, and search filter edge cases.',
      'Checked input validation and responsive behavior across desktop and mobile viewports.',
    ],
    validationMetrics: [
      { label: 'CRUD Matrix', value: 'Verified' },
      { label: 'Billing Totals', value: 'Exact Match' },
      { label: 'Data Accuracy', value: 'Validated' },
    ],
    repoUrl: 'https://github.com/myslfazz',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-forage',
    title: 'AWS APAC - Solutions Architecture Job Simulation',
    issuer: 'Forage',
    date: 'Jun 2025',
    focus: 'Cloud architecture trade-offs, scalable hosting strategies, and AWS design patterns.',
  },
  {
    id: 'ibm-ml',
    title: 'Machine Learning Course',
    issuer: 'IBM SkillsBuild',
    date: 'Sep 2025',
    focus: 'Core supervised learning workflows, model evaluation metrics, and data pipelines.',
  },
  {
    id: 'genai-learnersbyte',
    title: 'Generative AI for Software Development Course',
    issuer: 'LearnersBYTE',
    date: 'Dec 2025',
    focus: 'AI-assisted development, prompt-driven test generation, and debugging acceleration.',
  },
  {
    id: 'qspiders-tracks',
    title: 'Java Full Stack & QA Automation Tracks',
    issuer: 'QSpiders',
    date: '2026',
    focus: 'Core Java, JDBC, Servlets, JSP, MySQL, Selenium automation, API verification, and SQL testing.',
  },
];

export const EDUCATION_ENTRY: EducationItem = {
  id: 'kns-it',
  institution: 'KNS Institute Of Technology',
  degree: 'Bachelor of Engineering - BE, Computer and Information Sciences, General',
  cgpa: '8.1',
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/myslfazz',
    href: 'https://www.linkedin.com/in/myslfazz',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/myslfazz',
    href: 'https://github.com/myslfazz',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@myslfazz',
    href: 'https://www.instagram.com/myslfazz',
  },
  {
    id: 'x',
    label: 'X / Twitter',
    handle: '@myslfazz',
    href: 'https://x.com/myslfazz',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: 't.me/myslfazz',
    href: 'https://t.me/myslfazz',
  },
];

export const CONTACT_DATA = {
  email: 'azmathpasha003@gmail.com',
  phone: '+91 7204340361',
  phoneHref: 'tel:+917204340361',
  location: 'Bengaluru, India',
  socialReachHeadline: '5K+ Followers Across Social Media',
  linkedinUrl: 'https://www.linkedin.com/in/myslfazz',
  linkedinLabel: 'linkedin.com/in/myslfazz',
  githubUrl: 'https://github.com/myslfazz',
  githubLabel: 'github.com/myslfazz',
};
