// Single source of truth for Aditi Maurya's portfolio.
// All components read exclusively from this file.
// Hard rules: no location anywhere, no CGPA/marks, no phone number,
// no invented metrics/clients/testimonials/prices, no MentorMesh 35% claim,
// no demo login credentials.

export const siteMeta = {
  title: 'Aditi Maurya — AI, Data & Full-Stack Developer',
  description:
    'Portfolio of Aditi Maurya: machine learning, computer vision and full-stack projects.',
  footerTagline: 'Building AI and data products with clarity.',
  copyright: '© 2026 Aditi Maurya',
  // TODO: Check the Calenne template license / credit requirement before publishing.
  templateLicenseTodo:
    'TODO: Verify Calenne template license / credit requirement before publishing.',
};

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];

export const profile = {
  name: 'Aditi Maurya',
  initials: 'AM',
  roleLine: 'Aspiring Data Scientist & Backend Developer',
  email: 'aditim2k23@gmail.com',
  github: {
    label: 'GitHub',
    handle: '@AditiGitApex',
    url: 'https://github.com/AditiGitApex',
  },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/aditi-maurya-084724340/',
    todo: null,
  },
};

export const heroContent = {
  eyebrow: 'FINAL-YEAR COMPUTER ENGINEERING · OPEN TO ROLES',
  headlineLines: [
    "Hi, I'm Aditi —",
    'I build AI, data &',
    'full-stack products.',
  ],
  subtext:
    'Final-year Computer Engineering student building machine learning models, computer vision pipelines, analytics dashboards, and full-stack web apps.',
  primaryCta: { label: 'View my work', to: '/projects' },
  secondaryCta: { label: 'About me', to: '/about' },
  availabilityCard: {
    status: 'Open for internships & entry-level roles',
    // TODO: Confirm whether to include "Response within 24h" before publishing.
    responseTimeTodo: null,
    ctaLabel: 'Email me',
  },
};

export const techMarquee = [
  'Python',
  'SQL',
  'Pandas',
  'Scikit-learn',
  'TensorFlow',
  'OpenCV',
  'YOLOv8',
  'Streamlit',
  'Next.js',
  'React',
  'Node.js',
  'Prisma',
  'PostgreSQL',
  'MongoDB',
  'Power BI',
  'Git',
];

export const counters = [
  { value: 3, suffix: '', label: 'Hackathon finals' },
  { value: 10, suffix: '+', label: 'Projects built' },
  { value: 4, suffix: '', label: 'Certifications' },
  {
    value: 5000,
    suffix: '+',
    label: 'Records processed in internship project',
  },
];

export const aboutContent = {
  eyebrow: 'ABOUT',
  heading: 'Turning messy data and ambitious ideas into working products.',
  paragraph:
    "I'm a final-year Computer Engineering student who enjoys turning messy data and ambitious ideas into working products. My work spans machine learning, computer vision, and full-stack web apps, including projects that connect AI models to real hardware. I care about clean code, explainable results, and shipping things people can actually use.",
};

export const whatIDo = [
  {
    number: '01',
    title: 'Machine Learning',
    description:
      'Classification models, feature engineering and model evaluation.',
    tags: ['Scikit-learn', 'TensorFlow', 'Pandas'],
  },
  {
    number: '02',
    title: 'Computer Vision & IoT',
    description: 'Real-time detection pipelines connected to hardware.',
    tags: ['OpenCV', 'YOLOv8', 'ESP32'],
  },
  {
    number: '03',
    title: 'Data Analytics',
    description: 'Cleaning, validating and visualising data into dashboards.',
    tags: ['SQL', 'Power BI', 'Streamlit'],
  },
  {
    number: '04',
    title: 'Generative AI',
    description: 'LLM API integration and prompt design.',
    tags: ['LLM APIs', 'Prompt Engineering', 'Vertex AI'],
  },
  {
    number: '05',
    title: 'Full-Stack Development',
    description: 'Web apps with authentication, APIs and databases.',
    tags: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
  },
];

export const howIBuild = [
  {
    step: '01',
    title: 'Understand',
    description: 'Define the problem, the users and the data available.',
  },
  {
    step: '02',
    title: 'Prepare',
    description:
      'Clean, validate and explore the data or plan the architecture.',
  },
  {
    step: '03',
    title: 'Build',
    description:
      'Develop the model or app, test it, and iterate on what fails.',
  },
  {
    step: '04',
    title: 'Ship',
    description:
      'Deploy it, document it, and make the result easy to use and explain.',
  },
];

export const experienceSummary = '1 role · 3 mos';

export const experience = [
  {
    role: 'Data Analysis & Python Intern (Machine Learning)',
    organization: 'Exceleur Services Pvt. Ltd.',
    orgBadge: 'EXCELEUR',
    orgSub: 'Services Pvt. Ltd.',
    period: 'Jan 2026 – Mar 2026',
    durationBadge: '3 mos',
    focus: 'Machine Learning & Data Analytics',
    tech: [
      'Python',
      'Pandas',
      'Scikit-learn',
      'Streamlit',
      'EDA',
      'Classification',
    ],
    numberedHighlights: [
      {
        num: '01',
        title: 'Python data pipelines & EDA',
        detail:
          'Built Python data pipelines (Pandas, Scikit-learn) to clean and process 5,000+ customer records for the Customer Retention & Risk Analyzer project, automating EDA and feature engineering on tenure, billing and usage data to uncover churn drivers.',
      },
      {
        num: '02',
        title: 'Churn classification models',
        detail:
          'Developed and evaluated classification models to predict customer churn risk and probability scores.',
      },
      {
        num: '03',
        title: 'Interactive Streamlit dashboard',
        detail:
          'Deployed and iterated on an interactive Streamlit dashboard for churn-risk visualisation, cutting manual reporting time by 70% through continuous debugging and testing.',
      },
      {
        num: '04',
        title: 'Pipeline reliability & teamwork',
        detail:
          'Debugged data and model pipeline issues with the team to keep outputs reliable and explainable, writing clean, well-documented code.',
      },
    ],
    impact: {
      value: 70,
      suffix: '%',
      caption: 'less manual reporting time',
      beforeLabel: 'Manual reporting',
      afterLabel: 'Streamlit dashboard',
      afterWidthPercent: 30,
    },
    highlights: [
      'Built Python data pipelines (Pandas, Scikit-learn) to clean and process 5,000+ customer records, automating EDA and feature engineering on tenure, billing and usage data to find key churn drivers.',
      'Developed and evaluated classification models to predict customer churn risk and probability scores.',
      'Deployed an interactive Streamlit dashboard for churn-risk visualisation, cutting manual reporting time by 70%.',
      'Debugged data and model pipeline issues with the team to keep outputs reliable and explainable.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Engineering (Final Year)',
    institution: 'L.J. Institute of Engineering and Technology',
    period: '2023 – 2027',
  },
];

export const resumeContent = {
  eyebrow: 'RESUME',
  heading: 'Experience, education & skills at a glance',
  description:
    'Structured, print-ready CV covering my ML & data analytics internship, B.Tech coursework, technical stack, key projects, certifications, and hackathon finals.',
  profileSummary:
    'Final-year Computer Engineering student with hands-on experience across data analysis, AI/ML, and full-stack development — SQL, Python, Power BI data modelling, React.js, Node.js, Express.js, and MongoDB. Skilled in cleaning and validating large datasets, building star-schema models, and turning raw data into insights through dashboards, plus computer-vision pipelines, LLM-integrated web apps, and REST APIs. Three-time hackathon finalist.',
  pdfUrl: '/Aditi_Maurya_Resume.pdf',
  pdfAvailable: false,
  pdfTodo:
    'TODO: Export a redacted PDF (without phone/location/CGPA) to public/Aditi_Maurya_Resume.pdf if desired, or use Print / Save as PDF on /resume.',
  highlightedSlugs: [
    'ambulance-detection',
    'customer-retention-risk-analyzer',
    'mentormesh',
    'loan-approval-expert-system',
    'fake-news-detection',
  ],
};

export const achievements = [
  {
    title: 'Finalist — Fintech Hackathon',
    year: '2025',
  },
  {
    title: 'Finalist — Online Odoo Hackathon',
    year: '2025',
  },
  {
    title: 'Finalist — Online ISRO Hackathon, selected for the offline round',
    year: '2026',
  },
];

export const certifications = [
  {
    title: 'Prompt Design in Vertex AI',
    issuer: 'Google',
    year: '2025',
  },
  {
    title: 'Machine Learning with Python',
    issuer: 'Cognitive Class',
    year: '2025',
  },
  {
    title: 'Databases & SQL for Data Science with Python',
    issuer: 'IBM',
    year: '2024',
  },
  {
    title: 'Introduction to Data Science',
    issuer: 'Cisco',
    year: '2024',
  },
];

export const skillsGrouped = [
  {
    group: 'Languages & Databases',
    items: [
      'Python',
      'SQL',
      'Java',
      'JavaScript',
      'TypeScript',
      'PostgreSQL',
      'MySQL',
      'MongoDB',
    ],
  },
  {
    group: 'AI / Machine Learning',
    items: [
      'Scikit-learn',
      'TensorFlow',
      'OpenCV',
      'YOLOv8n',
      'Model Development',
    ],
  },
  {
    group: 'Generative AI',
    items: [
      'LLM API Integration (OpenAI, Anthropic Claude, Google Gemini)',
      'Prompt Engineering',
      'Vertex AI',
      'ChatGPT',
      'Gemini',
      'Grok',
    ],
  },
  {
    group: 'Data & Visualisation',
    items: [
      'Pandas',
      'NumPy',
      'Power BI (Data Modelling, DAX)',
      'Streamlit',
      'Matplotlib',
      'EDA',
      'Data Cleaning & Validation',
    ],
  },
  {
    group: 'Web, Backend & APIs',
    items: [
      'HTML5',
      'CSS3',
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Prisma',
      'Basic Authentication & Web Security',
    ],
  },
  {
    group: 'Tools & Soft Skills',
    items: [
      'Git / GitHub',
      'Jupyter Notebook',
      'Google Colab',
      'Roboflow',
      'Kaggle',
      'Debugging & Testing',
      'Problem-Solving',
      'Communication & Collaboration',
    ],
  },
];

export const faqs = [
  {
    question: 'What kind of roles are you looking for?',
    answer:
      'Internships and entry-level roles in AI/ML, data analytics and Python or backend development.',
  },
  {
    question: 'What tools do you use?',
    answer:
      'Python, SQL, Pandas, Scikit-learn, TensorFlow, OpenCV, Streamlit, Next.js, React, Node.js, PostgreSQL, MongoDB, Power BI and Git.',
  },
  {
    question: 'Have you worked in a team?',
    answer:
      'Yes. During my internship at Exceleur Services I debugged data and model pipelines collaboratively, and I have been a finalist in three hackathons.',
  },
  {
    question: 'Can I see your code?',
    answer: 'Yes, most projects link to their GitHub repository.',
  },
  {
    question: 'How do I contact you?',
    answer:
      'Use the Email button to open your mail app directly, or message me on LinkedIn.',
  },
];

export const ctaContent = {
  eyebrow: 'GET IN TOUCH',
  headingTop: 'Have a project in mind?',
  headingAccent: 'Get in touch.',
  emailLabel: 'Send an email',
};

export const featuredProjects = [
  {
    slug: 'ambulance-detection',
    title: 'AI-Powered Ambulance Detection with IoT',
    category: 'Computer Vision · IoT · 2026',
    short:
      'Real-time ambulance detection with YOLOv8n plus siren detection on an ESP32 that controls a 3-LED traffic light.',
    overview:
      'A real-time computer vision and hardware priority-signal pipeline combining YOLOv8n visual detection with frequency-selective FFT siren detection on an ESP32 microcontroller.',
    highlights: [
      'YOLOv8n trained on a custom ~1,800-annotation Roboflow dataset, reaching 80% mAP50 (precision 0.776, recall 0.754).',
      'Five training iterations to fix mislabelled data and class imbalance. Final model uses a balanced 2-class dataset (ambulance / non-ambulance).',
      'Frequency-selective siren detection using FFT (500–1800 Hz band) on the ESP32.',
      'Priority LED logic: green (ambulance) > yellow (siren) > red (idle); Python ↔ ESP32 over serial at 115200 baud.',
      'Runs on CPU at 4–10 FPS with under 200 ms end-to-end latency.',
    ],
    tech: [
      'Python',
      'OpenCV',
      'YOLOv8n',
      'Roboflow',
      'ESP32',
      'Arduino C++',
      'PySerial',
    ],
    githubUrl: 'https://github.com/AditiGitApex/Ambulance',
    liveUrl: null,
    gradient: 'from-stone-800 via-amber-900/70 to-stone-950',
    cover: '/images/projects/ambulance-detection/cover.webp',
    coverAlt:
      'AI-Powered Ambulance Detection with IoT live YOLOv8n detection and ESP32 traffic light setup',
    gallery: [
      {
        src: '/images/projects/ambulance-detection/1.webp',
        alt: 'YOLOv8n validation metrics, confusion matrix, and PR curve for ambulance detection',
      },
      {
        src: '/images/projects/ambulance-detection/2.webp',
        alt: 'ESP32 and 3-LED traffic-light hardware setup responding to ambulance detection',
      },
    ],
  },
  {
    slug: 'customer-retention-risk-analyzer',
    title: 'Customer Retention & Risk Analyzer',
    category: 'Machine Learning · Data Analytics · 2026',
    short:
      'Churn prediction app that gives a Yes/No result with churn probability and likely reasons.',
    overview:
      'Built as an internship project, this end-to-end churn analysis and prediction workflow cleans customer records, evaluates classification models, and serves explainable predictions through Streamlit.',
    highlights: [
      'Cleaned and processed 5,000+ customer records; automated EDA and feature engineering.',
      'Trained and saved a classification model; categorical data handled through a preprocessing pipeline.',
      'Streamlit dashboard shows churn probability (%) and possible churn reasons, cutting manual reporting time by 70%.',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Streamlit', 'Joblib'],
    githubUrl:
      'https://github.com/AditiGitApex/Customer-Retention-Risk-Analyzer',
    liveUrl: null,
    liveTodo: 'TODO: Add Live Demo URL from resume once confirmed.',
    gradient: 'from-zinc-800 via-stone-700 to-neutral-900',
    cover: '/images/projects/customer-retention-risk-analyzer/cover.webp',
    coverAlt:
      'Customer Retention & Risk Analyzer Streamlit app showing churn prediction and probability',
    gallery: [
      {
        src: '/images/projects/customer-retention-risk-analyzer/1.webp',
        alt: 'Streamlit churn probability and driver breakdown output',
      },
      {
        src: '/images/projects/customer-retention-risk-analyzer/2.webp',
        alt: 'Exploratory analysis and feature pipeline view for customer retention',
      },
    ],
  },
  {
    slug: 'mentormesh',
    title: 'MentorMesh — Campus Q&A Platform',
    category: 'Full-Stack · Generative AI · 2025–2026',
    short:
      'Campus Q&A platform where students ask questions, answer peers, follow tags and build reputation.',
    overview:
      'A full-stack Q&A web application enabling students to ask questions, answer peers, follow tags, and build reputation, paired with LLM API integration for AI-assisted answers.',
    highlights: [
      'Full-stack app with authentication, REST APIs, search and a seeded demo database.',
      'LLM API integration for AI-assisted answers.',
      'Deployed on Vercel with a Neon PostgreSQL database.',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'Prisma',
      'PostgreSQL',
      'Tailwind CSS',
      'Vercel',
    ],
    githubUrl: 'https://github.com/AditiGitApex/MentorMesh',
    liveUrl: 'https://mentormesh-sigma.vercel.app',
    gradient: 'from-neutral-800 via-orange-950/60 to-stone-950',
    cover: '/images/projects/mentormesh/cover.webp',
    coverAlt: 'MentorMesh Campus Q&A Platform home feed interface',
    gallery: [
      {
        src: '/images/projects/mentormesh/1.webp',
        alt: 'MentorMesh question detail view with peer and AI-assisted answers',
      },
      {
        src: '/images/projects/mentormesh/2.webp',
        alt: 'MentorMesh ask-question composer and tag selector',
      },
    ],
  },
  {
    slug: 'fake-news-detection',
    title: 'Fake News Detection System',
    category: 'Machine Learning · NLP · 2025',
    short:
      'Text classification model that flags fake news using patterns in the language.',
    overview:
      'An NLP classification pipeline developed to clean large text corpora, extract linguistic signals, and identify misinformation with high precision.',
    highlights: [
      'Cleaned and analysed large-scale text datasets and engineered features from textual patterns.',
      'Trained a classification model achieving 95% precision.',
    ],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Google Colab'],
    githubUrl: null,
    githubTodo:
      'TODO: Add GitHub link if public (currently notebook available on request).',
    liveUrl: null,
    gradient: 'from-stone-900 via-slate-800 to-zinc-950',
    cover: '/images/projects/fake-news-detection/cover.webp',
    coverAlt:
      'Fake News Detection System notebook results showing classification report and confusion matrix',
    gallery: [
      {
        src: '/images/projects/fake-news-detection/1.webp',
        alt: 'Fake News Detection classification report metrics in Google Colab',
      },
      {
        src: '/images/projects/fake-news-detection/2.webp',
        alt: 'Confusion matrix for the fake news text classifier',
      },
    ],
  },
  {
    slug: 'national-power-mix-dashboard',
    title: 'National Power Mix Dashboard',
    category: 'Data Analytics · Power BI · 2026',
    short:
      'Power BI dashboard on national electricity generation mix, backed by a cleaned and validated dataset.',
    overview:
      'A validated analytics pipeline and Power BI star-schema model analyzing national and state electricity generation across renewable and thermal sources.',
    highlights: [
      'Cleaned and validated a 238K-row monthly electricity dataset (Ember) in Python with 28 automated data checks.',
      'State totals matched the national total within 0.01%.',
      'Star-schema model: 3 fact tables, 3 dimension tables, 8 relationships, with DAX measures for renewable share, coal share, emissions intensity and capacity utilisation.',
      'Data-quality report documenting issues found.',
    ],
    tech: ['Python (pandas)', 'Power BI', 'DAX'],
    githubUrl: null,
    githubTodo: 'TODO: Add GitHub link if a public repository is published.',
    liveUrl: null,
    gradient: 'from-emerald-950 via-stone-800 to-neutral-950',
    cover: '/images/projects/national-power-mix-dashboard/cover.webp',
    coverAlt:
      'National Power Mix Power BI dashboard overview of electricity generation mix',
    gallery: [
      {
        src: '/images/projects/national-power-mix-dashboard/1.webp',
        alt: 'Power BI star-schema data model with 3 fact tables and 3 dimension tables',
      },
      {
        src: '/images/projects/national-power-mix-dashboard/2.webp',
        alt: 'Power BI renewable share, coal share, and emissions intensity report page',
      },
    ],
  },
  {
    slug: 'loan-approval-expert-system',
    title: 'Loan Approval Expert System',
    category: 'Rule-Based AI · Streamlit · 2025',
    short:
      'Explainable rule-based system that classifies loan applications using income, credit score and liabilities.',
    overview:
      'A transparent decision-support expert system built with a dedicated knowledge base, inference engine, and explanation generator so every loan outcome is auditable.',
    highlights: [
      'Modular design: knowledge base, inference engine, risk scoring, explanation generator and input validation.',
      'Gives a clear justification and an approval-confidence score for every decision.',
      'Interactive Streamlit interface with real-time results.',
    ],
    tech: ['Python', 'Rule-Based Logic', 'Streamlit'],
    githubUrl:
      'https://github.com/AditiGitApex/Loan_approval_expert_system',
    liveUrl: null,
    liveTodo: 'TODO: Add Live Demo URL from resume once confirmed.',
    gradient: 'from-stone-800 via-neutral-800 to-amber-950/70',
    cover: '/images/projects/loan-approval-expert-system/cover.webp',
    coverAlt:
      'Loan Approval Expert System Streamlit form and decision explanation output',
    gallery: [
      {
        src: '/images/projects/loan-approval-expert-system/1.webp',
        alt: 'Loan Approval Expert System input form for income, credit score, and liabilities',
      },
      {
        src: '/images/projects/loan-approval-expert-system/2.webp',
        alt: 'Loan approval decision justification and confidence score view',
      },
    ],
  },
  {
    slug: 'slot-optimizer',
    title: 'Slot Optimizer',
    category: 'Algorithms · Streamlit · 2026',
    short:
      'Picks the maximum number of non-overlapping activity slots using the Greedy Activity Selection algorithm.',
    overview:
      'An interactive scheduling tool demonstrating the Greedy Activity Selection algorithm to maximize non-overlapping bookings or tasks in real time.',
    highlights: [
      'Sorts activities by earliest finish time, then repeatedly selects the next compatible slot.',
      'Interactive Streamlit app: enter slots and instantly see the optimised schedule.',
    ],
    tech: ['Python', 'Streamlit', 'Pandas'],
    githubUrl: 'https://github.com/AditiGitApex/Slot-Optimizer',
    liveUrl: null,
    liveTodo: 'TODO: Add Live Demo URL from resume once confirmed.',
    gradient: 'from-neutral-900 via-stone-800 to-zinc-800',
    cover: '/images/projects/slot-optimizer/cover.webp',
    coverAlt:
      'Slot Optimizer Streamlit app showing sample inputs and optimised non-overlapping schedule',
    gallery: [
      {
        src: '/images/projects/slot-optimizer/1.webp',
        alt: 'Slot Optimizer input table of activity intervals',
      },
      {
        src: '/images/projects/slot-optimizer/2.webp',
        alt: 'Optimised non-overlapping activity selection timeline',
      },
    ],
  },
  {
    slug: 'neko-nation',
    title: 'Neko Nation — Anime Discovery Site',
    category: 'Frontend · Web Design · 2026',
    short:
      'Fully static anime discovery site with 51 titles, 8 genre pages, search, a watchlist and light/dark themes.',
    overview:
      'A fast, accessible static web application crafted with pure HTML, Tailwind CSS, and vanilla JavaScript featuring search, genre filtering, local watchlist persistence, and theme switching.',
    highlights: [
      'Pure HTML, Tailwind (CDN) and vanilla JavaScript. No build step, no backend.',
      'Search overlay, trending marquee, genre filter and sort, detail modals with per-device star ratings.',
      'Watchlist saved in the browser with a live count; accessible (focus rings, reduced-motion support, ARIA labels).',
      'All anime data lives in a single data.js file, so adding a title is one block of code.',
    ],
    tech: ['HTML', 'Tailwind CSS', 'JavaScript'],
    githubUrl: 'https://github.com/AditiGitApex/Neko_Nation',
    liveUrl: 'https://neko-nation.vercel.app',
    gradient: 'from-rose-950/80 via-stone-900 to-neutral-950',
    cover: '/images/projects/neko-nation/cover.webp',
    coverAlt: 'Neko Nation anime discovery site home page',
    gallery: [
      {
        src: '/images/projects/neko-nation/1.webp',
        alt: 'Neko Nation genre filtering and sorting page',
      },
      {
        src: '/images/projects/neko-nation/2.webp',
        alt: 'Neko Nation anime detail modal with star rating and watchlist button',
      },
    ],
  },
];

export const moreProjects = [
  {
    id: 'coinping',
    title: 'Coinping',
    badge: 'Work in progress',
    description:
      'Python CLI that watches crypto prices in the background and sends Telegram alerts when they cross your target.',
    tech: ['Python', 'Typer', 'CoinGecko API', 'SQLite', 'Telegram'],
    githubUrl: 'https://github.com/AditiGitApex/Coinping',
    liveUrl: null,
  },
  {
    id: 'library-management-system',
    title: 'Library Management System',
    description:
      'Terminal-based system with user and admin modules for issuing, returning and tracking books.',
    tech: ['Java', 'JDBC', 'MySQL'],
    githubUrl: 'https://github.com/AditiGitApex/Library-Management-System',
    liveUrl: null,
  },
  {
    id: 'ai-prompt-library',
    title: 'AI Prompt Library',
    description: 'Prompt library project with an authentication service.',
    descriptionTodo: 'TODO: Aditi to confirm the one-line description.',
    tech: [],
    techTodo: 'TODO: Confirm tech stack.',
    githubUrl: 'https://github.com/AditiGitApex/AI-Prompt-Library',
    liveUrl: 'https://ai-prompt-library-teal.vercel.app',
    liveVerifyTodo:
      'TODO: Verify ai-prompt-library-teal.vercel.app opens cleanly.',
  },
  {
    id: 'ip-route-manager',
    title: 'IP Route Manager',
    description: null,
    descriptionTodo: 'TODO: Repo has no README. Aditi to write a one-line summary.',
    tech: ['Python'],
    githubUrl: 'https://github.com/AditiGitApex/Ip-Route-Manager',
    liveUrl: null,
  },
  {
    id: 'currency-convertor',
    title: 'Currency Convertor',
    description: null,
    descriptionTodo:
      'TODO: Repo README is empty; confirm what it does or remove.',
    tech: ['Python'],
    githubUrl: 'https://github.com/AditiGitApex/Currency-Convertor',
    liveUrl: null,
  },
  {
    id: 'forage-midas',
    title: 'JPMorgan Midas (Forage)',
    description:
      'Project repo for the JPMorgan Chase Advanced Software Engineering virtual experience program.',
    tech: ['Java'],
    githubUrl: 'https://github.com/AditiGitApex/forage-midas',
    liveUrl: null,
  },
];

export const remainingTodos = [
  'Add Live Demo URLs for Customer Retention & Risk Analyzer, Loan Approval Expert System, and Slot Optimizer.',
  'Add GitHub repository links for Fake News Detection System and National Power Mix Dashboard (or keep hidden / on request).',
  'Confirm whether the MentorMesh "35% engagement increase" claim is real (kept removed until confirmed).',
  'Confirm whether to keep "Response within 24h" on the availability card (currently omitted).',
  'Confirm one-line descriptions (and tech stack for AI Prompt Library) for AI Prompt Library, IP Route Manager, and Currency Convertor.',
  'Verify ai-prompt-library-teal.vercel.app opens properly (mentormesh-sigma and neko-nation verified).',
  'Confirm Calenne template license / credit requirement before publishing.',
  'Optional: Export a redacted PDF (without phone, location, CGPA, or 35% claim) to public/Aditi_Maurya_Resume.pdf if you want a static file download (Save as PDF via Print already works on /resume).',
  'Optional: replace any generated UI/result previews with live local screenshots or ESP32 hardware photo if desired.',
];
