export type CourseCategory = 'all' | 'computer-accounting' | 'tech-ai' | 'career-growth';

export interface CourseModule {
  topic: string;
  detail: string;
}

export interface Course {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  fee: string;
  level: string;
  about: string;
  modules: CourseModule[];
  whoCanJoin: string[];
  careerOpportunities: string[];
  afterCourse: string;
  note?: string;
  featured?: boolean;
}

export const COURSES: Course[] = [
  {
    id: 'basic-computer',
    number: '01',
    title: 'Basic Computer',
    tagline: 'Start your digital journey from zero',
    category: 'computer-accounting',
    categoryLabel: 'Computer & Accounting',
    duration: '6 Months',
    fee: 'Rs. 800',
    level: 'Beginner',
    about:
      'A complete foundation course for anyone who has never used a computer or wants to become confident with everyday computer work. Learn to operate a computer, type, make documents, spreadsheets, presentations, and get a first introduction to AI tools.',
    modules: [
      { topic: 'Computer Fundamentals', detail: 'Parts of a computer, hardware and software, operating system, files and folders, internet and email basics.' },
      { topic: 'English Typing', detail: 'Correct finger placement and daily practice to build typing speed and accuracy.' },
      { topic: 'MS Word', detail: 'Create and format letters, applications and resumes; tables, images, page setup and printing.' },
      { topic: 'MS Excel', detail: 'Enter and organise data, use basic formulas and functions, sort, filter and make charts.' },
      { topic: 'MS PowerPoint', detail: 'Design professional slides with text, images, animations and transitions.' },
      { topic: 'AI Basics', detail: 'Understand what AI is and how to use tools like ChatGPT in daily work and studies.' },
    ],
    whoCanJoin: ['School and college students', 'Job seekers and homemakers', 'Anyone starting with computers'],
    careerOpportunities: ['Office assistant / receptionist', 'Data entry and shop billing work', 'Base for all advanced courses'],
    afterCourse: 'You can independently handle all basic office computer work with confidence.',
  },
  {
    id: 'tally-with-gst',
    number: '02',
    title: 'Tally with GST',
    tagline: 'Accounting skills that every business needs',
    category: 'computer-accounting',
    categoryLabel: 'Computer & Accounting',
    duration: '6 Months',
    fee: 'Rs. 800',
    level: 'Beginner to Intermediate',
    about:
      'Learn accounting from the basics and do real company work in Tally with GST. The course focuses on practical job data so that you can start working in an office, shop, or CA firm after completing it.',
    modules: [
      { topic: 'Basic Accounting', detail: 'Debit and credit rules, types of accounts, ledgers and the basic accounting cycle.' },
      { topic: 'Company Creation & Entry', detail: 'Create a company in Tally, set up ledgers and groups, pass voucher entries.' },
      { topic: 'Account Book', detail: 'Cash book, bank book, day book, trial balance and final accounts.' },
      { topic: 'Invoice Billing', detail: 'Sales and purchase invoices with stock items, GST bills and print-ready formats.' },
      { topic: 'Payroll / BRS', detail: 'Salary processing, pay slips and Bank Reconciliation Statement.' },
      { topic: 'GST / TDS / EPF / ESI', detail: 'GST setup and returns basics, TDS entries, provident fund and ESI handling.' },
      { topic: 'Job Practical Data', detail: 'Real-company style data to practise, just like office work.' },
    ],
    whoCanJoin: ['Commerce students (12th / graduation)', 'Shop owners and small business people', 'Job seekers in accounts'],
    careerOpportunities: ['Accounts assistant / Tally operator', 'GST biller in shops and firms', 'Work in CA / tax consultant office'],
    afterCourse: 'You can maintain complete books of accounts and GST billing for a business in Tally.',
  },
  {
    id: 'hindi-english-typing',
    number: '03',
    title: 'Hindi & English Typing',
    tagline: 'Speed, accuracy and exam readiness',
    category: 'computer-accounting',
    categoryLabel: 'Computer & Accounting',
    duration: '3 Months',
    fee: 'Rs. 600',
    level: '35+ Words / Minute Target',
    about:
      'A focused typing course in both Hindi and English. With regular practice on three different typing software platforms, you will reach 35+ words per minute and be ready for government job typing tests.',
    modules: [
      { topic: 'English Typing', detail: 'Touch typing with proper posture and finger placement, speed and accuracy drills.' },
      { topic: 'Hindi Typing', detail: 'Hindi typing practice as required for office work and government typing tests.' },
      { topic: '35+ Words Per Minute', detail: 'Daily timed practice to reach and cross the target speed with fewer mistakes.' },
      { topic: '3 Software Practice', detail: 'Practice on three different typing software to be comfortable in any test.' },
      { topic: 'Government Job Preparation', detail: 'Typing test patterns, passage practice and mock tests for government exams.' },
    ],
    whoCanJoin: ['Students and exam aspirants', 'Candidates for government typing posts', 'Data entry and office job seekers'],
    careerOpportunities: ['Typist / clerk (government exams)', 'Data entry operator', 'Content and form-filling work'],
    afterCourse: 'You can type confidently in Hindi and English at 35+ WPM and face typing tests without fear.',
  },
  {
    id: 'advance-computer',
    number: '04',
    title: 'Advance Computer',
    tagline: 'Job-ready office and data entry skills',
    category: 'computer-accounting',
    categoryLabel: 'Computer & Accounting',
    duration: '8 Months',
    fee: 'Rs. 1000',
    level: 'Intermediate to Advanced',
    about:
      'A career-oriented course that takes you beyond the basics. Master advanced Word, Excel, and PowerPoint, learn 100+ Excel formulas with job practical work, use AI tools, and build a working website.',
    modules: [
      { topic: 'English & Hindi Typing', detail: 'Build speed and accuracy in both languages for professional work.' },
      { topic: 'MS Word (Advanced)', detail: 'Mail merge, styles, templates, long documents, forms and professional layouts.' },
      { topic: 'MS Excel (Advanced)', detail: 'Pivot tables, advanced charts, data validation, conditional formatting and dashboards.' },
      { topic: 'MS PowerPoint (Advanced)', detail: 'Master slides, custom animation, templates and impressive presentations.' },
      { topic: 'All Data Entry Operator Work', detail: 'Real data entry tasks, formats, speed work and accuracy checking.' },
      { topic: '100+ Excel Formulas', detail: 'Lookup, logical, text, date and financial formulas with job practical work.' },
      { topic: 'AI Toolkit', detail: 'ChatGPT, Copilot and 100 other AI tools to finish work faster.' },
      { topic: 'Website Making', detail: 'Plan and publish a simple, working website.' },
    ],
    whoCanJoin: ['Students who completed Basic Computer', 'Job seekers for office roles', 'Freelancers and small business owners'],
    careerOpportunities: ['Data entry operator / computer operator', 'MIS and office executive', 'Freelance typing and data work'],
    afterCourse: 'You are ready for office jobs with strong Excel, typing and AI skills plus a website of your own.',
  },
  {
    id: 'advance-tally',
    number: '05',
    title: 'Advance Tally (+4 Software)',
    tagline: 'Complete accounting career package',
    category: 'computer-accounting',
    categoryLabel: 'Computer & Accounting',
    duration: '8 Months',
    fee: 'Rs. 1000',
    level: 'Intermediate to Advanced',
    about:
      'The most complete accounting course at the institute. Along with advanced Tally, you learn four more accounting software tools (SAP Basic, Marg, Busy, Zoho) and the Income Tax portal, finishing with job practice on real-style company data.',
    modules: [
      { topic: 'Core & Final Accounts', detail: 'Basic accounting, journal entries, ledgers, cash/bank book, trial balance, BRS & PRS, partnership.' },
      { topic: 'GST, Payroll & Income Tax Portal', detail: 'GST billing & returns, ESI / EPF / TDS entries, and working on the Income Tax portal.' },
      { topic: 'Advanced Inventory & Budgets', detail: 'Stock, bill of materials, manufacturing entries, and business budget tracking.' },
      { topic: 'SAP (Basic)', detail: 'Introduction to SAP and its accounting module.' },
      { topic: 'Marg & Busy', detail: 'Billing and accounting in Marg and Busy software.' },
      { topic: 'Zoho', detail: 'Cloud accounting and invoicing with Zoho.' },
      { topic: 'Practical Work (Job Practice)', detail: 'Full company data work to build real job confidence.' },
    ],
    whoCanJoin: ['Commerce and accounts students', 'Accountants who want to upgrade', 'Business owners who manage their own books'],
    careerOpportunities: ['Accountant / senior accounts assistant', 'GST and tax filing executive', 'Inventory and manufacturing accounts'],
    afterCourse: 'You can work on Tally plus four other accounting software and handle complete accounts of a company.',
  },
  {
    id: 'python-programming',
    number: '06',
    title: 'Python Programming',
    tagline: "Learn the world's most popular beginner-friendly language",
    category: 'tech-ai',
    categoryLabel: 'Tech, Data & AI',
    duration: '3 Months',
    fee: 'Rs. 1000',
    level: 'Beginner',
    about:
      'Start coding with Python, one of the easiest and most in-demand programming languages. Learn the core building blocks step by step with simple examples and regular practice, creating a strong base for software, data, and AI.',
    modules: [
      { topic: 'Python Fundamentals', detail: 'Installing Python, variables, data types, input/output and operators.' },
      { topic: 'Strings', detail: 'Working with text: slicing, formatting and common string methods.' },
      { topic: 'Lists & Tuples', detail: 'Store and manage collections of data, indexing and useful methods.' },
      { topic: 'Dictionaries & Sets', detail: 'Key-value data, unique collections and set operations.' },
      { topic: 'Conditional Execution', detail: 'Decision making with if, elif and else.' },
      { topic: 'Loops', detail: 'Repeat tasks with for and while loops, plus simple practice programs.' },
    ],
    whoCanJoin: ['School and college students', 'Beginners with no coding background', 'Anyone planning AI or software learning'],
    careerOpportunities: ['Base for software development', 'Data analysis and automation', 'Pairs well with the AI Full Course'],
    afterCourse: 'You can write your own Python programs and understand how code solves problems.',
  },
  {
    id: 'data-analysis',
    number: '07',
    title: 'Data Analysis Course',
    tagline: 'Turn raw data into smart business decisions',
    category: 'tech-ai',
    categoryLabel: 'Tech, Data & AI',
    duration: '6 Months',
    fee: 'Rs. 14999',
    level: 'Beginner to Advanced',
    about:
      'A career-focused course that teaches you to collect, clean, analyse, and present data. Learn Excel, SQL, Python (Pandas/NumPy), Statistics, and Power BI step by step and finish with real-style projects.',
    modules: [
      { topic: 'Data Analysis & Cleaning', detail: 'Complete analysis process, fixing errors, removing duplicates and preparing messy data.' },
      { topic: 'Advanced Excel', detail: 'Formulas, pivot tables, charts and dashboards for everyday analysis.' },
      { topic: 'SQL for Databases', detail: 'Fetch, filter, join and summarise data from databases using queries.' },
      { topic: 'Python for Data', detail: 'Analyse data with Python, Pandas and NumPy.' },
      { topic: 'Statistics Basics', detail: 'Average, median, correlation and key concepts to understand data.' },
      { topic: 'Data Visualization & Reporting', detail: 'Create charts, interactive Power BI dashboards, and present insights clearly.' },
    ],
    whoCanJoin: ['Graduates and final-year students', 'Accounts, sales and office professionals', 'Anyone who likes working with numbers'],
    careerOpportunities: ['Data analyst / MIS analyst', 'Business and report analyst', 'Freelance data and dashboard work'],
    afterCourse: 'You can clean, analyse and present data, and build dashboards that help businesses decide.',
  },
  {
    id: 'ai-full-course',
    number: '08',
    title: 'AI Full Course',
    tagline: 'Master AI tools and build real projects',
    category: 'tech-ai',
    categoryLabel: 'Tech, Data & AI',
    duration: '4 Months',
    fee: 'Rs. 1500',
    level: 'Beginner Friendly',
    about:
      'A practical AI course for the new era. Understand how AI works, write powerful prompts, create text/image/video/audio/3D content, practice 50 popular AI tools, and build a website, app, or project using AI—even with zero coding.',
    modules: [
      { topic: 'Theory of AI & Prompt Engineering', detail: 'How AI, ML, and generative AI work; writing clear prompts for accurate results.' },
      { topic: 'Generative AI 360', detail: 'Complete view of text, image, video, audio, music, and 3D model generation tools.' },
      { topic: 'Zero Coding + AI Software', detail: 'Build useful software and automation without writing code.' },
      { topic: 'Website, Application, Project', detail: 'Use AI to build a website or app and complete a final project.' },
      { topic: '50 AI Tools', detail: 'Hands-on practice with 50 popular AI tools for work, study and business.' },
    ],
    whoCanJoin: ['Students and professionals', 'Business owners and content creators', 'Anyone curious about AI'],
    careerOpportunities: ['AI-assisted content creation', 'Freelancing with AI tools', 'Faster work in any job or business'],
    afterCourse: 'You can use AI tools confidently and build your own project without coding.',
  },
  {
    id: 'stock-market',
    number: '09',
    title: 'Stock Market Course',
    tagline: 'Understand the market before you step into it',
    category: 'career-growth',
    categoryLabel: 'Career & Growth',
    duration: '3 Months',
    fee: 'Rs. 8000',
    level: 'Knowledge Only',
    about:
      'A three-month, step-by-step course explaining how the share market works. Start with basics and demat account opening, move to fundamental and technical analysis, and study live charts and candlestick patterns.',
    modules: [
      { topic: '1st Month: Foundation', detail: 'Market basics, exchanges, indices, Demat A/C, Investor vs. Trader, Futures & Options intro.' },
      { topic: '2nd Month: Analysis', detail: 'Fundamental analysis of company financials and Technical analysis of trends, support and resistance.' },
      { topic: '3rd Month: Real World Data', detail: 'Reading live price graphs, candlestick patterns, and analysing real market data.' },
    ],
    whoCanJoin: ['Students and working professionals', 'Beginners who want to learn investing', 'Anyone who wants market knowledge'],
    careerOpportunities: ['Better personal investing knowledge', 'Base for further market learning', 'Understand finance news and markets'],
    afterCourse: 'You understand how the market works and can read charts and companies with confidence.',
    note: 'Note: This course is for knowledge purposes only (no risk work). Stock market investments are subject to market risk.',
  },
  {
    id: 'english-speaking',
    number: '10',
    title: 'English Speaking Course',
    tagline: 'Speak English fluently and confidently',
    category: 'career-growth',
    categoryLabel: 'Career & Growth',
    duration: '1, 3 or 6 Months',
    fee: 'From Rs. 1500',
    level: 'Beginner to Advanced',
    about:
      'A practical spoken English course helping you speak clearly, confidently, and correctly in daily life, at work, and in interviews. Overcome hesitation through daily conversation, group discussions, and mock interviews.',
    modules: [
      { topic: 'Grammar, Vocabulary & Accent', detail: 'Essential speaking tenses, daily-use idioms, pronunciation, and stress clarity.' },
      { topic: 'Daily Conversation & Reading', detail: 'Everyday situations (family, travel, office), reading aloud, and listening practice.' },
      { topic: 'Public Speaking & GD', detail: 'Group discussions, expressing views, and presenting before an audience.' },
      { topic: 'Interview Prep & Body Language', detail: 'Self-introduction, common interview questions, mock interviews, and confidence building.' },
      { topic: 'Flexible Fee Plans', detail: '1 Month: Rs. 1500 · 3 Months: Rs. 3500 (Save Rs. 1000) · 6 Months: Rs. 6000 (Save Rs. 3000).' },
    ],
    whoCanJoin: ['Students and job seekers', 'Working professionals', 'Anyone who hesitates to speak English'],
    careerOpportunities: ['Better chances in interviews', 'Customer service and office roles', 'Confidence in daily life and business'],
    afterCourse: 'You can speak English fluently and confidently in daily life, at work and in interviews.',
  },
  {
    id: 'digital-marketing',
    number: '11',
    title: 'Digital Marketing',
    tagline: 'Grow any business online',
    category: 'career-growth',
    categoryLabel: 'Career & Growth',
    duration: '2 Months',
    fee: 'Rs. 12000',
    level: '10 Chapters',
    about:
      'A complete 10-chapter digital marketing course covering every major channel—from building your own website to running Google and Meta paid ads, YouTube marketing, email campaigns, and affiliate marketing.',
    modules: [
      { topic: 'Ch. 1–2: Intro & Website Building', detail: 'Digital channels, domain, hosting, and building your own working website.' },
      { topic: 'Ch. 3–4: SEO & Content Marketing', detail: 'Rank on Google (on-page & off-page SEO) and write content that attracts customers.' },
      { topic: 'Ch. 5–6: Social Media & Email', detail: 'Grow social media pages and build email campaigns that convert leads.' },
      { topic: 'Ch. 7–8: Google Ads & Meta Ads', detail: 'Run pay-per-click campaigns on Google and targeted Facebook & Instagram ads.' },
      { topic: 'Ch. 9–10: YouTube & Affiliate', detail: 'Grow a video channel for business promotion and earn via affiliate marketing.' },
    ],
    whoCanJoin: ['Students and job seekers', 'Business owners and shopkeepers', 'Freelancers and content creators'],
    careerOpportunities: ['Digital marketing executive', 'SEO / social media / ads specialist', 'Freelancer or own agency'],
    afterCourse: 'You can plan and run online marketing for a business and start earning from digital skills.',
  },
  {
    id: 'mastery-in-computer',
    number: '12',
    title: 'Mastery in Computer',
    tagline: 'All-in-one pack: complete computer career course',
    category: 'computer-accounting',
    categoryLabel: 'Computer & Accounting',
    duration: '1 Year',
    fee: 'Rs. 15500',
    level: 'All-in-One Pack',
    about:
      'The most complete package at Himalyan Computer Institute. Five major courses are combined into one year—giving you office, accounting, AI, programming, and website skills under one roof.',
    modules: [
      { topic: 'Advance Computer', detail: 'Advanced Word, Excel and PowerPoint, typing, data entry, 100+ formulas and AI toolkit.' },
      { topic: 'Advance Tally', detail: 'Tally with GST, payroll, inventory and four more accounting software (SAP, Marg, Busy, Zoho).' },
      { topic: 'AI Full Course', detail: 'Prompt engineering, generative AI, 50 AI tools and real AI projects.' },
      { topic: 'Python Programming', detail: 'Core Python: strings, lists, dictionaries, conditions and loops.' },
      { topic: 'Website Making', detail: 'Plan, build and publish a professional website.' },
    ],
    whoCanJoin: ['Students who want one complete course', 'Job seekers who want maximum skills', 'Future freelancers and entrepreneurs'],
    careerOpportunities: ['Computer operator / MIS executive', 'Accountant and GST executive', 'Freelancer, web and AI-skilled professional'],
    afterCourse: 'You gain a full set of in-demand computer skills in one year under one roof.',
    featured: true,
  },
];

export const METHODOLOGY_STEPS = [
  {
    index: '01.',
    title: 'Step-by-Step Practical Training',
    description:
      'Whether starting from zero in Basic Computer or mastering Python, Tally, and AI tools, every session focuses on hands-on computer practice rather than passive theory.',
  },
  {
    index: '02.',
    title: 'Real Company & Job-Style Work',
    description:
      'Practice with real-company accounting data in Tally, timed Hindi & English typing tests on 3 software tools, live digital marketing campaigns, and real datasets in Power BI.',
  },
  {
    index: '03.',
    title: 'MSME Registered & ISO 9001:2015 Certified',
    description:
      'Learn at a center registered with the Govt. of India (Ministry of Micro, Small & Medium Enterprises) and certified to ISO 9001:2015 quality standards in Banjarawala, Dehradun.',
  },
];
