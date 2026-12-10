import { projectAssets } from "./projectAssets";

export const profile = {
  name: "Ravindu Dinushan",
  firstName: "Ravindu",
  title: "Software Engineer",
  subtitle: "Full-Stack Developer & Enterprise Systems Architect",
  availability: "Open to Senior / Full-Stack Engineering Opportunities",
  location: "Rathgama, Galle, Sri Lanka",
  workModes: "On-site · Hybrid · Remote",
  email: "ravindudinushan9966@gmail.com",
  phone: "+94 76 380 1197",
  phoneHref: "tel:+94763801197",
  whatsappHref: "https://wa.me/94763801197",
  github: "https://github.com/ravindudinushan",
  linkedin: "https://www.linkedin.com/in/ravindu-dinushan/",
  twitter: "https://x.com/Ravindu9966",
  facebook:
    "https://web.facebook.com/people/Ravindu-Dinushan/pfbid0A2QTtgYTDGJfQJADQtmtWWkiVYpXRSwVwbodBQGrMRDdN1QrtmHS9fBm7kE8tdDol/",
  portfolioUrl: "https://ravindudinushan.github.io/My-Portfolio-V2",
  summary:
    "Software Engineer with 2+ years of hands-on experience delivering full-stack and enterprise applications across financial services, business operations, system integrations, and AI-enabled solutions. Experienced in owning projects end-to-end — from requirements and UI/UX through frontend, backend, and database architecture to production deployment on Windows Server/IIS and cloud environments.",
  aboutParagraphs: [
    "I am a BSc (Hons) Computing graduate (Second Class Honours, 2:1) from Wrexham University and an IJSE Graduate Diploma in Software Engineering alumnus, currently serving as a Software Engineer at D.J. Group of Companies (DJ Trust).",
    "Operating as an end-to-end full-stack engineer, I take complex business problems from initial discovery and UI/UX design all the way to production deployment, server hardening, and enterprise integrations. My work spans institutional treasury platforms, real-time multi-division messaging gateways, banking receipting APIs (NDB Bank PLC), Active Directory SSO portals, and explainable AI credit-risk models.",
    "Previously at INTELLEON, I progressed from Intern to Associate Software Engineer — delivering full-stack financial and enterprise modules, collaborating through code reviews, and contributing to Central Bank-compliant gold pawning and collateral workflows.",
  ],
  highlights: [
    { value: "2+", label: "Years Experience", detail: "Enterprise & FinTech" },
    { value: "60+", label: "Projects Delivered", detail: "Web, Mobile, API & AI" },
    { value: "2:1", label: "BSc (Hons) Computing", detail: "Wrexham University" },
    { value: "20+", label: "Certifications", detail: "Google, Meta, IBM, UoM" },
  ],
  currentRole: {
    title: "Software Engineer",
    company: "D.J. Group of Companies (DJ Trust)",
    since: "Dec 2025 – Present",
    focus: "End-to-End Enterprise Systems, FinTech APIs & IIS Deployment",
  },
};

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  icon: "layers" | "shield" | "brain" | "smartphone";
}

export const services: ServiceItem[] = [
  {
    id: "enterprise-fullstack",
    title: "Enterprise Full-Stack Engineering",
    description:
      "Designing and shipping resilient business systems end-to-end — from UI/UX and modular backends to relational schemas and production hosting.",
    deliverables: [
      ".NET 8 / ASP.NET MVC & Web API",
      "Node.js, NestJS & Express.js",
      "React, TypeScript & Tailwind CSS",
      "PostgreSQL & SQL Server Architecture",
    ],
    icon: "layers",
  },
  {
    id: "fintech-integrations",
    title: "FinTech & Banking Integrations",
    description:
      "Engineering secure financial workflows, institutional treasury tools, and banking-grade APIs with strict validation and auditability.",
    deliverables: [
      "Banking REST APIs & Facility Validation",
      "JWT Authentication & Active Directory SSO",
      "Role-Based Access Control (RBAC)",
      "Treasury, Leasing & Claim Workflows",
    ],
    icon: "shield",
  },
  {
    id: "ai-ml-solutions",
    title: "AI, Machine Learning & Automation",
    description:
      "Building practical predictive models and explainable risk-scoring applications that turn institutional data into clear decisions.",
    deliverables: [
      "XGBoost & Scikit-Learn Risk Models",
      "Explainable AI (SHAP) & SMOTE",
      "Flask ML APIs & AWS ECS Deployment",
      "Offline Local LLM Tools (Ollama / Gemma)",
    ],
    icon: "brain",
  },
  {
    id: "mobile-devops",
    title: "Mobile Apps & Production DevOps",
    description:
      "Crafting cross-platform offline-first mobile applications alongside reliable Windows Server/IIS, Docker, and cloud deployment pipelines.",
    deliverables: [
      "Flutter (Dart) & React Native (Expo)",
      "Offline-First SQLite Architecture",
      "Windows Server / IIS & PM2 Hosting",
      "Docker, AWS (S3/ECS) & CI/CD",
    ],
    icon: "smartphone",
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyTag?: string;
  employmentType: string;
  period: string;
  location: string;
  workMode: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  skills: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "dj-trust",
    role: "Software Engineer",
    company: "D.J. Group of Companies (DJ Trust)",
    companyTag: "Enterprise & Financial Services",
    employmentType: "Full-time",
    period: "Dec 2025 – Present",
    location: "Batapola, Galle, Sri Lanka",
    workMode: "On-site",
    current: true,
    summary:
      "Taking full solo ownership of the end-to-end software development lifecycle for mission-critical group applications — spanning requirements, UI/UX, full-stack architecture, database engineering, UAT, and production deployment.",
    achievements: [
      "Architected a self-hosted Multi-Division WhatsApp Communication Portal serving 20+ business units and 8+ concurrent WhatsApp sessions with real-time Socket.IO sync, Redis, AWS S3, and audit trails.",
      "Engineered TreasuryMate — an institutional Fixed-Income & Corporate Treasury platform managing T-Bills, T-Bonds, corporate debentures, FDs, and asset-backed loans.",
      "Built the NDB Bank PLC Loan Receipting Integration API (.NET 8, JWT) providing secure facility validation and transaction bridging.",
      "Delivered internal enterprise portals including MediClaim (synchronous email validation), LibManager (Active Directory SSO & accessible UI), SMS & Lease Management, Letter Management, and Courier Management.",
      "Independently manage Windows Server / IIS hosting, SSL/deployment pipelines, PM2 process management, and production stability.",
    ],
    skills: [
      "C#",
      ".NET 8",
      "ASP.NET MVC",
      "React",
      "TypeScript",
      "Node.js",
      "NestJS",
      "Socket.IO",
      "PostgreSQL",
      "SQL Server",
      "Redis",
      "IIS / Windows Server",
      "Active Directory",
    ],
  },
  {
    id: "intelleon-ase",
    role: "Associate Software Engineer",
    company: "INTELLEON",
    companyTag: "Software Solutions",
    employmentType: "Full-time",
    period: "May 2025 – Dec 2025",
    location: "Panadura, Western Province, Sri Lanka",
    workMode: "Hybrid",
    summary:
      "Delivered production full-stack features, API integrations, and database migrations while collaborating closely with senior engineers on scalable enterprise software.",
    achievements: [
      "Contributed to an enterprise Gold Pawning & Collateral Management System automating gold valuation, credit risk calculation, repayment schedules, and Central Bank compliance workflows.",
      "Built and maintained modular REST APIs, Prisma ORM schemas, and responsive TypeScript/React interfaces.",
      "Participated actively in peer code reviews, defect triage, and Agile sprint ceremonies to uphold clean code quality.",
    ],
    skills: [
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "JWT",
      "Git",
    ],
  },
  {
    id: "intelleon-intern",
    role: "Intern Software Engineer",
    company: "INTELLEON",
    companyTag: "Software Solutions",
    employmentType: "Full-time",
    period: "Oct 2024 – Apr 2025",
    location: "Panadura, Western Province, Sri Lanka",
    workMode: "Hybrid",
    summary:
      "Launched my commercial software engineering career building full-stack web applications in an Agile engineering team.",
    achievements: [
      "Developed core full-stack modules for a Quiz Management System with JWT RBAC, real-time schedule validation, and automated evaluation.",
      "Supported frontend and backend feature delivery, QA fixes, and collaborative Git workflows alongside senior developers.",
    ],
    skills: [
      "JavaScript",
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
    ],
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    subtitle: "Core programming & query languages",
    items: ["C#", "TypeScript", "JavaScript", "Java", "Python", "Dart", "SQL"],
  },
  {
    id: "backend",
    title: "Backend & Real-Time APIs",
    subtitle: "Scalable services & enterprise integrations",
    items: [
      ".NET 8",
      "ASP.NET MVC / Web API",
      "Node.js",
      "NestJS",
      "Express.js",
      "Spring Boot",
      "Socket.IO",
      "Flask",
      "Prisma ORM",
      "Hibernate / JPA",
      "Swagger / OpenAPI",
    ],
  },
  {
    id: "frontend-mobile",
    title: "Frontend & Mobile",
    subtitle: "Responsive interfaces & cross-platform apps",
    items: [
      "React.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Vite",
      "Bootstrap",
      "Flutter",
      "React Native (Expo)",
    ],
  },
  {
    id: "databases",
    title: "Databases & Caching",
    subtitle: "Relational, document, in-memory & offline stores",
    items: [
      "PostgreSQL",
      "Microsoft SQL Server",
      "MongoDB",
      "Redis",
      "MySQL",
      "SQLite",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud, DevOps & Hosting",
    subtitle: "Production deployment & infrastructure",
    items: [
      "Windows Server & IIS",
      "Docker",
      "AWS (S3, ECS)",
      "CI/CD Pipelines",
      "PM2",
      "Git & GitHub",
      "Linux",
      "Postman",
    ],
  },
  {
    id: "security-ai",
    title: "Security, Auth & AI / ML",
    subtitle: "Enterprise governance & predictive intelligence",
    items: [
      "JWT Authentication",
      "Active Directory (SSO)",
      "RBAC",
      "Webhooks",
      "XGBoost",
      "Explainable AI (SHAP)",
      "Scikit-Learn",
      "SMOTE / Feature Engineering",
      "Pandas & NumPy",
      "Ollama / Local LLMs",
    ],
  },
];

export type ProjectCategory =
  | "All"
  | "Enterprise & FinTech"
  | "AI & ML"
  | "Mobile"
  | "Full-Stack Web"
  | "Java & Desktop";

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle?: string;
  category: Exclude<ProjectCategory, "All">;
  period: string;
  featured?: boolean;
  organization?: string;
  tagline: string;
  description: string;
  highlights: string[];
  metrics?: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  images?: readonly string[];
  accent: "emerald" | "cyan" | "indigo" | "amber" | "violet";
  domainTag: string;
}

export const projects: ProjectItem[] = [
  {
    id: "whatsapp-portal",
    title: "Enterprise Multi-Division WhatsApp Communication Portal",
    category: "Enterprise & FinTech",
    period: "Jun 2026 – Present",
    featured: true,
    organization: "D.J. Group of Companies",
    tagline:
      "Self-hosted messaging gateway unifying 20+ business units into an audited real-time shared inbox.",
    description:
      "Architected and deployed an enterprise, self-hosted Multi-Division WhatsApp Communication Portal & Messaging Gateway that consolidates customer messaging across 20+ concurrent business units and 8+ WhatsApp sessions into a single secure, real-time workspace.",
    highlights: [
      "Isolated multi-division workspaces for 8+ concurrent WhatsApp sessions with live Socket.IO synchronization.",
      "Agent chat assignment, transfer/release handover flows, and real-time read/typing indicators.",
      "Enterprise security, audit trails, Webhook orchestration, Redis state management, and AWS S3 media storage.",
      "Containerized deployment with Docker for high availability and clean operational governance.",
    ],
    metrics: ["20+ Business Units", "8+ Live Sessions", "Real-Time Socket.IO"],
    technologies: [
      "NestJS",
      "React",
      "TypeScript",
      "Socket.IO",
      "Redis",
      "PostgreSQL",
      "AWS S3",
      "Webhooks",
      "Docker",
    ],
    accent: "emerald",
    domainTag: "Real-Time Messaging Gateway",
  },
  {
    id: "treasurymate",
    title: "TreasuryMate — Corporate Treasury & Fixed-Income Platform",
    category: "Enterprise & FinTech",
    period: "Sep 2026 – Nov 2026",
    featured: true,
    organization: "D.J. Group of Companies",
    tagline:
      "Institutional investment management platform centralizing debt instruments and liquidity workflows.",
    description:
      "An end-to-end Corporate Treasury and Fixed-Income Portfolio Management System engineered to centralize, track, and automate institutional portfolio lifecycle management across diversified debt instruments and liquidity facilities.",
    highlights: [
      "Multi-asset fixed-income lifecycle tracking: Treasury Bonds (T-Bonds), Treasury Bills (T-Bills), Corporate Debentures, Fixed Deposits (FDs), and Asset-Backed Loans.",
      "Automated maturity alerts, coupon/interest schedules, and liquidity visibility dashboards.",
      "Granular Role-Based Access Control (RBAC) and audited approval workflows.",
      "Production-hosted on Windows Server / IIS with PM2 process orchestration.",
    ],
    metrics: ["5 Asset Classes", "Automated Lifecycle", "RBAC Audited"],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "RBAC",
      "PM2",
      "IIS",
    ],
    accent: "cyan",
    domainTag: "Institutional FinTech",
  },
  {
    id: "vehicle-loan-ai",
    title: "AI-Powered Vehicle Loan Default Prediction & Risk System",
    category: "AI & ML",
    period: "Jun 2026 – Aug 2026",
    featured: true,
    tagline:
      "Explainable credit-risk web application combining XGBoost classification with transparent SHAP insights.",
    description:
      "Developed an end-to-end Machine Learning web application that evaluates credit default risk for vehicle loan applicants, empowering financial institutions and underwriters to make automated, transparent, data-driven lending decisions.",
    highlights: [
      "Trained and hyperparameter-tuned an XGBoost classification pipeline with domain feature engineering.",
      "Addressed severe real-world class imbalance using SMOTE resampling techniques.",
      "Integrated Explainable AI (SHAP) to surface per-applicant risk drivers for underwriter transparency.",
      "Served real-time predictions via a Python Flask inference backend with an intuitive risk dashboard.",
    ],
    metrics: ["XGBoost + SMOTE", "Explainable SHAP", "Real-Time Scoring"],
    technologies: [
      "Python",
      "XGBoost",
      "SHAP",
      "SMOTE",
      "Scikit-Learn",
      "Flask",
      "Pandas",
      "Feature Engineering",
    ],
    accent: "violet",
    domainTag: "Explainable Credit-Risk AI",
  },
  {
    id: "ndb-banking-api",
    title: "NDB Bank PLC — Loan Receipting Integration API",
    category: "Enterprise & FinTech",
    period: "Feb 2026 – Mar 2026",
    featured: true,
    organization: "D.J. Group of Companies",
    tagline:
      "Banking-grade .NET 8 REST API bridging loan receipting and facility validation with NDB Bank PLC.",
    description:
      "Developed a secure, high-performance RESTful integration API serving as the production bridge for processing real-time financial transactions, loan receipting, and facility validation with NDB Bank PLC.",
    highlights: [
      "Clean, scalable .NET 8 Web API architecture engineered for high-throughput financial transactions.",
      "Banking-grade JWT authentication, strict payload validation, and isolated processing pipelines.",
      "Comprehensive Swagger/OpenAPI documentation and Postman test suites for partner bank onboarding.",
    ],
    metrics: ["Banking-Grade JWT", ".NET 8 REST Bridge", "Production Live"],
    technologies: [
      "C#",
      ".NET 8",
      "ASP.NET Web API",
      "JWT",
      "Microsoft SQL Server",
      "Swagger API",
      "Postman",
    ],
    accent: "emerald",
    domainTag: "Core Banking Integration",
  },
  {
    id: "smart-expense-tracker",
    title: "Smart Expense Tracker & Subscription Manager",
    category: "Mobile",
    period: "Jul 2026",
    featured: true,
    tagline:
      "100% offline-first Flutter mobile application with real-time net-balance analytics and recurring liability tracking.",
    description:
      "A privacy-first, zero-latency cross-platform mobile application built in Flutter & Dart for daily personal finance discipline, visual spending analytics, and recurring subscription management without cloud dependency.",
    highlights: [
      "100% offline-first local storage powered by SQLite for instant startup and complete data privacy.",
      "Interactive net-balance summaries and category expense breakdown charts.",
      "Automated recurring subscription tracker highlighting monthly financial commitments.",
    ],
    metrics: ["100% Offline-First", "Zero-Latency SQLite", "Flutter & Dart"],
    technologies: ["Flutter", "Dart", "SQLite", "Mobile Analytics"],
    accent: "amber",
    domainTag: "Offline-First Mobile",
  },
  {
    id: "gold-pawning-system",
    title: "Automated Gold Pawning & Collateral Management System",
    category: "Enterprise & FinTech",
    period: "May 2025 – Nov 2025",
    featured: true,
    organization: "INTELLEON",
    tagline:
      "Central Bank-compliant enterprise platform digitizing the full pawned-asset lifecycle.",
    description:
      "Designed and developed a secure, enterprise-grade Gold Pawning & Collateral Management System that modernizes traditional banking workflows, minimizes manual calculation errors, and enforces Central Bank regulatory compliance.",
    highlights: [
      "End-to-end collateral digitization: real-time gold valuation, automated credit risk calculation, and ticket issuance.",
      "Flexible repayment schedules, automated accounting ledgers, interest accruals, and auction recovery workflows.",
      "Secured with JWT authentication and relational integrity via Prisma ORM and PostgreSQL.",
    ],
    metrics: ["Central Bank Compliant", "Automated Ledgers", "End-to-End Lifecycle"],
    technologies: [
      "TypeScript",
      "React",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "JWT",
    ],
    accent: "amber",
    domainTag: "Banking & Collateral",
  },
  {
    id: "mediclaim",
    title: "MediClaim — Medical Claim Management & Approval System",
    category: "Enterprise & FinTech",
    period: "Mar 2026 – May 2026",
    organization: "D.J. Group of Companies",
    tagline:
      "Resilient corporate medical claim workflow featuring synchronous email-delivery validation.",
    description:
      "Comprehensive internal Medical Management and Claim Approval system engineered for 100% communication reliability and transactional data integrity across HR and finance approval stages.",
    highlights: [
      "Synchronous Email Logging & Validation Mechanism that strictly blocks claim approval commits if notification delivery fails.",
      "Active Directory integration for seamless corporate identity verification.",
      "Clean Swagger-documented APIs paired with a modern Tailwind CSS user interface.",
    ],
    technologies: [
      "C#",
      ".NET",
      "Active Directory",
      "Tailwind CSS",
      "Swagger API",
      "PostgreSQL",
    ],
    accent: "cyan",
    domainTag: "Enterprise Workflow",
  },
  {
    id: "libmanager",
    title: "LibManager — Accessible Enterprise Library Management System",
    category: "Enterprise & FinTech",
    period: "Feb 2026 – Mar 2026",
    organization: "D.J. Group of Companies",
    tagline:
      "Full-stack .NET 8 & React 19 platform pairing Active Directory SSO with elderly-friendly accessibility.",
    description:
      "Built a secure, ultra-usable full-stack Library Management System combining enterprise identity governance with thoughtful inclusive design principles.",
    highlights: [
      "Active Directory (AD) Single Sign-On (SSO) and automated user provisioning.",
      "Designed with an 'Elder-App' accessibility philosophy featuring high-contrast visuals, large typography, and simplified navigation.",
      "Backed by .NET 8 Web API and PostgreSQL.",
    ],
    technologies: [
      ".NET 8",
      "React 19",
      "Active Directory SSO",
      "PostgreSQL",
      "MVC",
      "Accessibility",
    ],
    accent: "indigo",
    domainTag: "Enterprise SSO & Accessibility",
  },
  {
    id: "sms-lease-system",
    title: "SMS & Lease Operations Management System",
    category: "Enterprise & FinTech",
    period: "May 2026 – Jun 2026",
    organization: "D.J. Group of Companies",
    tagline:
      "ASP.NET MVC enterprise platform automating leasing SMS alerts, dealer routing, and arrears workflows.",
    description:
      "High-performance enterprise web application built on ASP.NET MVC to coordinate coordinator-dealer networks, automate customer SMS notifications, and streamline leasing arrears recovery.",
    highlights: [
      "Integrated SMS Gateway APIs for real-time payment reminders, receipts, and recovery team alerts.",
      "Location-aware dealer routing algorithms matching customers to nearest coordinators.",
      "Enterprise SQL Server reporting and operational tracking.",
    ],
    technologies: [
      "ASP.NET MVC",
      "C#",
      "Microsoft SQL Server",
      "SMS Gateway API",
      "Bootstrap",
      "jQuery",
      "AJAX",
    ],
    accent: "emerald",
    domainTag: "Leasing & Communications",
  },
  {
    id: "letter-management",
    title: "Corporate Insurance Letter Management System",
    category: "Enterprise & FinTech",
    period: "May 2026 – Jul 2026",
    organization: "D.J. Group of Companies",
    tagline:
      "Dynamic template engine and PDF compilation suite for official corporate insurance correspondence.",
    description:
      "Web-based document generation and correspondence management system streamlining creation, customization, versioning, and instant PDF export of official insurance letters.",
    highlights: [
      "Dynamic template engine with real-time live preview capabilities.",
      "High-fidelity client-side and server-side PDF generation for instant print-ready exports.",
      "Standardized corporate branding and audit logging.",
    ],
    technologies: ["ASP.NET MVC", "C#", "REST APIs", "PDF Engine", "SQL Server"],
    accent: "cyan",
    domainTag: "Document Automation",
  },
  {
    id: "courier-management",
    title: "Courier & Logistics Management System",
    category: "Enterprise & FinTech",
    period: "Dec 2025 – Jan 2026",
    organization: "D.J. Group of Companies",
    tagline:
      "Modern full-stack dispatch and delivery tracking platform with strict Role-Based Access Control.",
    description:
      "Full-stack logistics and internal courier tracking platform engineered with React, .NET Core API, and PostgreSQL to monitor dispatch lifecycles, handoffs, and branch deliveries.",
    highlights: [
      "End-to-end consignment lifecycle tracking across branches and dispatch teams.",
      "Granular Role-Based Access Control (RBAC) for admins, coordinators, and couriers.",
      "Clean React UI connected to a .NET Core REST API and PostgreSQL database.",
    ],
    technologies: ["React", ".NET Core", "C#", "PostgreSQL", "RBAC"],
    accent: "indigo",
    domainTag: "Logistics Platform",
  },
  {
    id: "ecommerce-stripe",
    title: "Full-Stack E-Commerce Platform with Stripe & COD",
    category: "Full-Stack Web",
    period: "Dec 2024 – Mar 2025",
    tagline:
      "Production MERN storefront with Stripe checkout, Cash on Delivery, JWT auth, and Admin CRUD panel.",
    description:
      "Feature-rich full-stack e-commerce platform built with the MERN stack delivering responsive product discovery, search/filtering, persistent cart management, dual Stripe & COD checkout flows, and a complete admin inventory & order dashboard.",
    highlights: [
      "Dual payment gateway support with Stripe checkout integration and Cash on Delivery (COD).",
      "JWT-secured customer accounts and dedicated Admin Panel with full CRUD & order status controls.",
      "Responsive Vite + React + Tailwind CSS storefront optimized for mobile and desktop shopping.",
    ],
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
      "JWT",
      "Tailwind CSS",
      "Vite",
    ],
    githubUrl: "https://github.com/ravindudinushan/E-Commerce-Website",
    images: projectAssets.ecommerceStripe,
    accent: "emerald",
    domainTag: "MERN E-Commerce",
  },
  {
    id: "uber-clone",
    title: "Uber Clone — Ride-Hailing Mobile App",
    category: "Mobile",
    period: "Nov 2024 – Dec 2024",
    tagline:
      "Cross-platform ride-hailing app featuring live Google Maps routing, Clerk auth, and Stripe payments.",
    description:
      "Full-stack React Native & Expo ride-hailing application delivering real-time map geolocation, route optimization, dynamic fare calculation, Clerk authentication, and Stripe payment integration backed by PostgreSQL.",
    highlights: [
      "Real-time geolocation, pickup/drop-off autocomplete, and route optimization via Google Maps, Directions & Geoapify APIs.",
      "Secure onboarding and session management using Clerk Authentication.",
      "In-app Stripe ride payments and PostgreSQL ride-history persistence.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "PostgreSQL",
      "Clerk",
      "Google Maps API",
      "Stripe",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/ravindudinushan/Uber-Clone-App",
    images: projectAssets.uberClone,
    accent: "cyan",
    domainTag: "Cross-Platform Mobile",
  },
  {
    id: "offline-ai-chatbot",
    title: "Offline Local LLM AI Chatbot Desktop App",
    category: "AI & ML",
    period: "Aug 2025",
    tagline:
      "100% private, zero-cloud desktop AI assistant powered by Ollama and Gemma 3 (1B).",
    description:
      "Modern Python desktop application integrating local Large Language Model inference via Ollama (Gemma 3 1B) into a clean Tkinter GUI, guaranteeing total data privacy with zero external API calls.",
    highlights: [
      "Runs completely offline after setup — ideal for private or air-gapped workflows.",
      "Responsive themed Tkinter interface streaming responses from local Ollama runtime.",
    ],
    technologies: ["Python", "Ollama", "Gemma 3 (1B)", "Tkinter GUI", "Local LLM"],
    accent: "violet",
    domainTag: "Private Local AI",
  },
  {
    id: "bank-marketing-ml-aws",
    title: "Bank Marketing Prediction — ML Pipeline & AWS ECS CI/CD",
    category: "AI & ML",
    period: "Mar 2025 – Apr 2025",
    tagline:
      "End-to-end SVM & Logistic Regression models containerized and deployed to AWS ECS via CI/CD.",
    description:
      "Trained and evaluated Support Vector Machine (SVM) and Logistic Regression classifiers to predict bank term-deposit subscriptions, then packaged and deployed the Flask inference web service to AWS ECS using Docker and automated CI/CD.",
    highlights: [
      "Exploratory data analysis and model benchmarking using Pandas, NumPy, Matplotlib, Seaborn, and Scikit-Learn.",
      "Containerized Flask prediction API deployed to AWS ECR & ECS with CI/CD automation.",
    ],
    technologies: [
      "Python",
      "Scikit-Learn",
      "Flask",
      "Docker",
      "AWS ECS",
      "CI/CD",
      "Pandas",
    ],
    accent: "violet",
    domainTag: "MLOps & Cloud",
  },
  {
    id: "quiz-management",
    title: "Full-Stack Quiz Management Platform",
    category: "Full-Stack Web",
    period: "Oct 2024 – Apr 2025",
    organization: "INTELLEON",
    tagline:
      "Role-based assessment platform with real-time schedule enforcement and automated grading.",
    description:
      "Full-stack Quiz Management System built with React, TypeScript, Node.js, Express, Prisma ORM, and PostgreSQL allowing administrators to author dynamic quizzes, enforce time-window availability, and monitor participant scores.",
    highlights: [
      "JWT authentication and strict Admin/Participant Role-Based Access Control.",
      "Real-time date/time availability validation and automated grading workflows.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "PostgreSQL",
      "JWT",
    ],
    accent: "indigo",
    domainTag: "EdTech Web App",
  },
  {
    id: "aora-mobile",
    title: "Aora — Social Media & Video Sharing App",
    category: "Mobile",
    period: "Jul 2024 – Aug 2024",
    tagline:
      "Cross-platform React Native social network powered by Appwrite authentication and media feeds.",
    description:
      "Cross-platform mobile social networking application built with React Native, Expo, and Appwrite featuring user profiles, real-time content feeds, media uploads, and search.",
    highlights: [
      "Seamless Android & iOS experience with NativeWind / Tailwind CSS styling.",
      "Managed cloud authentication, database queries, and media storage via Appwrite.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "Appwrite",
      "JavaScript",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/ravindudinushan/Aora-React-Native-App",
    images: projectAssets.aoraApp,
    accent: "amber",
    domainTag: "Mobile Social App",
  },
  {
    id: "hello-shoes",
    title: "Hello Shoes (PVT) LTD. — Retail & Inventory System",
    category: "Java & Desktop",
    period: "May 2024 – Jun 2024",
    tagline:
      "Spring Boot & JWT enterprise retail platform covering POS, inventory, HR, and analytics.",
    description:
      "Comprehensive Shoe Shop Management System backed by Spring Boot, Spring Security (JWT), Hibernate/JPA, and MySQL to manage customers, employees, suppliers, multi-size inventory, sales processing, and executive dashboards.",
    highlights: [
      "Role-based JWT security separating Admin and Cashier permissions.",
      "RESTful Spring Boot architecture with validation, reporting, and clean AJAX frontend.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "Hibernate / JPA",
      "MySQL",
      "Bootstrap",
    ],
    githubUrl: "https://github.com/ravindudinushan/Shoe-Shop-Management-System",
    images: projectAssets.shoeShop,
    accent: "emerald",
    domainTag: "Spring Boot Enterprise",
  },
  {
    id: "highway-microservices",
    title: "Highway Ticket Management System (Microservices)",
    category: "Java & Desktop",
    period: "Jul 2024",
    tagline:
      "Distributed Spring Boot microservices with Eureka service discovery for highway ticketing.",
    description:
      "Microservices-based ticketing architecture built with Java, Spring Boot, Spring Cloud Eureka Server, and Hibernate/JPA to handle violation issuance, automated fine calculation, and payment tracking across independent services.",
    highlights: [
      "Decoupled domain services registered dynamically via Netflix Eureka Server.",
      "Scalable JPA persistence and inter-service REST communication.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Eureka Server",
      "Hibernate / JPA",
    ],
    githubUrl:
      "https://github.com/ravindudinushan/Highway_Ticket_Management_System",
    images: projectAssets.highwayMicroservices,
    accent: "cyan",
    domainTag: "Distributed Systems",
  },
  {
    id: "pharmacy-pos",
    title: "Pharmacy POS & Inventory Management System",
    category: "Full-Stack Web",
    period: "Oct 2025 – Nov 2025",
    tagline:
      "Complete retail pharmacy POS with live inventory tracking, sales history, reporting, and user roles.",
    description:
      "Modern Point-of-Sale and operational dashboard engineered for pharmacy retail — featuring rapid billing, stock alerts, sales history analytics, role-based user management, and business reports.",
    highlights: [
      "Intuitive Point-of-Sale checkout engineered for high-frequency retail counter workflows.",
      "Integrated Dashboard, Inventory Management, Sales History, User Management, and Printable Reports.",
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "REST APIs"],
    accent: "emerald",
    domainTag: "Retail POS Suite",
  },
  {
    id: "nexa-labs",
    title: "Nexa Labs — Corporate Company Website",
    category: "Full-Stack Web",
    period: "Sep 2025 – Oct 2025",
    tagline:
      "High-converting responsive official corporate web presence designed for Nexa Labs.",
    description:
      "Designed and developed the official responsive company website for Nexa Labs, focusing on clean brand storytelling, mobile-first performance, and modern UI engineering.",
    highlights: [
      "Fast Vite + React + TypeScript architecture with crisp responsive breakpoints.",
      "Accessible navigation, service showcase, and conversion-oriented inquiry flow.",
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    accent: "cyan",
    domainTag: "Corporate Web",
  },
  {
    id: "duel-stopwatch",
    title: "Dual Stopwatch Industrial Timer (Continental Pvt. Ltd.)",
    category: "Full-Stack Web",
    period: "Apr 2025",
    organization: "Continental Pvt. Ltd.",
    tagline:
      "Precision split-screen timing tool built for simultaneous 100 KN & 200 KN industrial machine tracking.",
    description:
      "Custom-built Dual Stopwatch Web Application engineered specifically for Continental Pvt. Ltd. to monitor simultaneous machine cycle times across two independent production lines (100 KN Side & 200 KN Side).",
    highlights: [
      "Dual split-screen interface with independent Start, Pause, Reset, and Lap controls per machine.",
      "High-precision digital readout down to hundredths of a second with dedicated lap-time logs.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Industrial UX"],
    accent: "amber",
    domainTag: "Industrial Utility",
  },
  {
    id: "customer-gtts",
    title: "Customer Queue & Sinhala Voice Greeting Desktop App",
    category: "Java & Desktop",
    period: "Jul 2025 – Aug 2025",
    tagline:
      "Python Tkinter & SQLite customer tracker featuring real-time Sinhala voice greetings via gTTS.",
    description:
      "Modern Python desktop application managing daily customer intake with automated Customer IDs, daily sequence tracking, SQLite persistence, and real-time Sinhala voice announcements via Google Text-to-Speech (gTTS).",
    highlights: [
      "Auto-generated unique Customer IDs and daily sequence counters stored locally in SQLite.",
      "Real-time Sinhala voice greeting announcements powered by gTTS.",
    ],
    technologies: ["Python", "Tkinter GUI", "SQLite", "Google TTS (gTTS)"],
    accent: "violet",
    domainTag: "Desktop & Voice UX",
  },
  {
    id: "hostel-hibernate",
    title: "Hostel Management System (Hibernate ORM)",
    category: "Java & Desktop",
    period: "Aug 2023 – Sep 2023",
    tagline:
      "JavaFX & Hibernate ORM application managing student registrations, room allocations, and key money.",
    description:
      "Comprehensive Java desktop system powered by Hibernate ORM and MySQL to manage hostel operations including student onboarding, room inventory, reservations, and key-money fee tracking.",
    highlights: [
      "Full ORM entity mapping and transactional persistence via Hibernate & MySQL.",
      "Streamlined room allocation and student reservation lookup workflows.",
    ],
    technologies: ["Java", "JavaFX", "Hibernate ORM", "MySQL", "Maven"],
    githubUrl: "https://github.com/ravindudinushan/Hostel-Management-System",
    images: projectAssets.hostelHibernate,
    accent: "cyan",
    domainTag: "ORM Desktop Suite",
  },
  {
    id: "java-socket-chat",
    title: "Multi-Threaded Real-Time Chat App (Java Sockets)",
    category: "Java & Desktop",
    period: "Jun 2023 – Jul 2023",
    tagline:
      "Client-server JavaFX real-time messaging app supporting concurrent users and media sharing.",
    description:
      "Multi-threaded client-server chat application built from scratch using Java Sockets, Java Threads, and JavaFX supporting instant messaging and media exchange across local networks.",
    highlights: [
      "Concurrent multi-client broadcast architecture engineered with Java Threads & TCP Sockets.",
      "Clean JavaFX desktop messaging interface supporting text and image exchange.",
    ],
    technologies: ["Java", "JavaFX", "Java Sockets", "Multi-Threading"],
    githubUrl: "https://github.com/ravindudinushan/chatApp",
    images: projectAssets.javaChat,
    accent: "emerald",
    domainTag: "Network Programming",
  },
  {
    id: "rio-ice-cream",
    title: "Rio Ice-Cream Shop Management System",
    category: "Java & Desktop",
    period: "Apr 2023 – Jun 2023",
    tagline:
      "IJSE 1st Semester Final Project — Layered JavaFX desktop suite with Jasper Reports.",
    description:
      "Standalone layered-architecture desktop management suite built with JavaFX, JDBC, MySQL, and Jasper Reports covering inventory, suppliers, events, deliveries, employees, and point-of-sale billing.",
    highlights: [
      "Clean layered architecture separating presentation, business logic, and DAO layers.",
      "Automated printable invoices and business summaries via Jasper Reports.",
    ],
    technologies: ["Java", "JavaFX", "MySQL", "JDBC", "Jasper Reports", "Maven"],
    githubUrl: "https://github.com/ravindudinushan/Project-Rio-Layered-",
    images: projectAssets.rioIceCream,
    accent: "indigo",
    domainTag: "Desktop Application",
  },
];

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  grade?: string;
  description: string;
}

export const educationList: EducationItem[] = [
  {
    id: "wrexham",
    degree: "BSc (Hons) Computing",
    field: "Computer Software Engineering",
    institution: "Wrexham University",
    period: "Oct 2025 – Oct 2026",
    grade: "Second Class Honours (2:1)",
    description:
      "Focused on advanced software engineering, enterprise systems architecture, applied machine learning, and research-driven solution design.",
  },
  {
    id: "ijse",
    degree: "Graduate Diploma in Software Engineering (GDSE)",
    field: "Higher National Diploma in Software Engineering",
    institution: "IJSE — Institute of Software Engineering",
    period: "Aug 2022 – Apr 2025",
    grade: "Software Engineering Honours Track",
    description:
      "Intensive industry-aligned software engineering curriculum spanning OOP, Java/Spring Boot, MERN full-stack development, mobile apps, microservices, and cloud deployment.",
  },
];

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  credentialId?: string;
  featured?: boolean;
}

export const certifications: CertificationItem[] = [
  {
    id: "google-cyber",
    title: "Google Cybersecurity Professional Certificate",
    issuer: "Google",
    issued: "Jan 2024",
    credentialId: "FQDVCXWKDKFS",
    featured: true,
  },
  {
    id: "google-data",
    title: "Google Data Analytics Professional Certificate",
    issuer: "Google",
    issued: "Jan 2024",
    credentialId: "UNYMMFQ6W7N7",
    featured: true,
  },
  {
    id: "uom-python",
    title: "Python Programming",
    issuer: "University of Moratuwa",
    issued: "Aug 2025",
    credentialId: "jZL0a31ma9",
    featured: true,
  },
  {
    id: "meta-react",
    title: "React Basics",
    issuer: "Meta",
    issued: "Jan 2024",
    credentialId: "C2U68SLSUGTT",
    featured: true,
  },
  {
    id: "ibm-frontend",
    title: "Front-End and Web Development",
    issuer: "IBM",
    issued: "Jan 2024",
    credentialId: "8NHUM7NHNKL7",
    featured: true,
  },
  {
    id: "ibm-uiux",
    title: "Designing User Interfaces and Experiences (UI/UX)",
    issuer: "IBM",
    issued: "Jan 2024",
    credentialId: "GEHKDTTBFDB5",
    featured: true,
  },
  {
    id: "uom-frontend",
    title: "Front-End Web Development",
    issuer: "University of Moratuwa",
    issued: "Jan 2024",
    credentialId: "wUkXqHkegS",
  },
  {
    id: "meta-interview",
    title: "Coding Interview Preparation",
    issuer: "Meta",
    issued: "Jan 2024",
    credentialId: "994W67R2X9JZ",
  },
  {
    id: "meta-frontend-intro",
    title: "Introduction to Front-End Development",
    issuer: "Meta",
    issued: "Jan 2024",
    credentialId: "BPSZT4SA5SCC",
  },
  {
    id: "ibm-se",
    title: "Introduction to Software Engineering",
    issuer: "IBM",
    issued: "Jan 2024",
    credentialId: "KZXQ3H6QDVAV",
  },
  {
    id: "ibm-html-css-js",
    title: "Introduction to HTML, CSS, & JavaScript",
    issuer: "IBM",
    issued: "Jan 2024",
    credentialId: "VP3DF696BYDP",
  },
  {
    id: "ibm-career",
    title: "Software Developer Career Guide and Interview Preparation",
    issuer: "IBM",
    issued: "Jan 2024",
    credentialId: "UZ3BLQKJBBR2",
  },
  {
    id: "uom-python-beg",
    title: "Python for Beginners",
    issuer: "University of Moratuwa",
    issued: "Jan 2024",
    credentialId: "8da9kqgbkU",
  },
  {
    id: "uom-web-beg",
    title: "Web Design for Beginners",
    issuer: "University of Moratuwa",
    issued: "Jan 2024",
    credentialId: "Za8OoVO4Jz",
  },
  {
    id: "ijse-1st-sem",
    title: "Professional Software Project in IT — First Semester Final Project",
    issuer: "IJSE",
    issued: "May 2023",
  },
  {
    id: "ijse-innovesta",
    title: "Software Engineering Final Project (Innovesta '23)",
    issuer: "IJSE",
    issued: "Jan 2023",
  },
  {
    id: "sololearn-html",
    title: "Introduction to HTML",
    issuer: "Sololearn",
    issued: "Jan 2023",
    credentialId: "CC-MUFKC1SM",
  },
  {
    id: "sololearn-css",
    title: "Introduction to CSS",
    issuer: "Sololearn",
    issued: "Jan 2023",
    credentialId: "CC-RFPJ6RAG",
  },
];

