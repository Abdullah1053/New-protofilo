export interface IdentityProfile {
  name: string;
  monogram: string;
  title: string;
  shortTitle: string;
  location: string;
  email: string;
  phone: string;
  githubUrl: string;
  githubUsername: string;
  linkedinUrl: string;
  resumeUrl: string;
  summary: string;
}

export interface HeroMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ExperienceBullet {
  id: string;
  text: string;
  highlights: string[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  contextLabel: string;
  bullets: ExperienceBullet[];
}

export interface CaseStudyBullet {
  id: string;
  text: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  headlineMetric: string;
  summary: string;
  bullets: CaseStudyBullet[];
  tech: string[];
  link: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  items: string[];
}

export interface EducationCertEntry {
  id: string;
  type: "degree" | "certification";
  title: string;
  institution: string;
  period: string;
  distinction?: string;
  rawText: string;
}

export interface CareerKnowledgeBase {
  identity: IdentityProfile;
  heroMetrics: HeroMetric[];
  experience: ExperienceEntry[];
  projects: CaseStudy[];
  skills: SkillCategory[];
  educationAndCerts: EducationCertEntry[];
}

export const careerData: CareerKnowledgeBase = {
  identity: {
    name: "Abdullah Ademi",
    monogram: "AA",
    title: "Full-Stack Software Engineer | Web, Mobile (Flutter) & Cloud Systems",
    shortTitle: "Full-Stack, Mobile & Cloud Engineer",
    location: "Sana'a, Yemen (Open to Remote / Relocation)",
    email: "abdullah.mughni1999@gmail.com",
    phone: "+967771882350",
    githubUrl: "https://github.com/Abdullah1053",
    githubUsername: "Abdullah1053",
    linkedinUrl: "https://linkedin.com/in/abdullah-ademi-788767257",
    resumeUrl:
      "https://drive.google.com/file/d/1Z6GuNrYPLibi-0LDAa1DZZbAWjXwu3En/view?usp=sharing",
    summary:
      "Full-Stack Software Engineer experienced in architecting and shipping production web, mobile, and cloud systems. Proven track record across TypeScript, React, Next.js, PHP/Laravel, Flutter, and AWS/Linux VPS infrastructure—delivering high-availability environments, low-latency indexed search, and real-time GPS telemetry. Specialized in secure payment and webhook integrations, bilingual Arabic (RTL)/English interfaces, and end-to-end delivery from database design to App Store and VPS deployment.",
  },

  heroMetrics: [
    {
      id: "metric_uptime",
      value: "99.9%",
      label: "AWS & VPS Uptime",
      detail: "EC2, RDS, S3, Docker, Nginx & PM2",
    },
    {
      id: "metric_latency",
      value: "<80ms",
      label: "Search & Telemetry",
      detail: "Redis caching, SQL indexing & WebSockets",
    },
    {
      id: "metric_apps",
      value: "Web + Mobile",
      label: "Full-Lifecycle Delivery",
      detail: "React, Next.js, Laravel & Flutter ecosystems",
    },
    {
      id: "metric_tenure",
      value: "Mar 2023 – Present",
      label: "Production Engineering",
      detail: "Doing Platform & Yalla Fast",
    },
  ],

  experience: [
    {
      id: "exp_doing_platform",
      company: "Doing Platform",
      role: "Full-Stack Software Engineer & Cloud Systems Architect",
      period: "Mar 2023 - Present",
      contextLabel: "Doing Platform (Mar 2023 - Present)",
      bullets: [
        {
          id: "cb_exp_doing_0",
          text: "Engineered secure multi-provider payment integrations, wallet/settlement workflows, and HMAC-SHA256 signed webhook pipelines using TypeScript, Next.js, PostgreSQL (Prisma), and Redis, including PKCS#12 mutual TLS (mTLS) and two-step OTP confirmation flows.",
          highlights: [
            "Payment Integrations",
            "HMAC-SHA256 Webhooks",
            "mTLS (PKCS#12)",
            "PostgreSQL & Prisma",
          ],
        },
        {
          id: "cb_exp_doing_1",
          text: "Built centralized multi-channel notification and background job pipelines (SMS, Email, Web Push) using Redis, BullMQ, and WebSockets, hardening public OTP/signup endpoints with carrier-prefix validation, throttling, IP rate limiting, and Cloudflare Turnstile bot protection.",
          highlights: [
            "Redis & BullMQ",
            "Multi-Channel Notifications",
            "OTP Rate Limiting",
            "Cloudflare Turnstile",
          ],
        },
        {
          id: "cb_exp_doing_2",
          text: "Architected reusable React and TypeScript component libraries and multi-tenant commerce portals using Next.js, tRPC, Prisma, and headless commerce APIs—delivering bilingual Arabic (RTL)/English interfaces, RBAC (CASL), and Arabic-safe PDF reporting.",
          highlights: [
            "Next.js & tRPC",
            "Arabic RTL / LTR",
            "CASL RBAC",
            "PDF Reporting",
          ],
        },
        {
          id: "cb_exp_doing_3",
          text: "Configured, hardened, and maintained AWS (EC2, RDS, S3, IAM) and Linux VPS production servers with Docker, Nginx, Caddy, and PM2 zero-downtime reloads—managing automated backups, SSL/TLS, Node.js runtime upgrades, and security remediation.",
          highlights: [
            "AWS (EC2, RDS, S3, IAM)",
            "Docker & Nginx / Caddy",
            "PM2 Zero-Downtime",
            "Linux VPS Security",
          ],
        },
      ],
    },
    {
      id: "exp_yalla_fast",
      company: "Yalla Fast Platform",
      role: "Mobile & Full-Stack Systems Engineer",
      period: "2024 - Present",
      contextLabel: "Yalla Fast Platform (2024 - Present)",
      bullets: [
        {
          id: "cb_exp_yalla_0",
          text: "Contributed to a 3-application Flutter & Dart commercial delivery ecosystem (Customer, Merchant, and Courier Driver apps) featuring dynamic catalogs, order acceptance dashboards, and turn-by-turn delivery workflows.",
          highlights: [
            "Flutter & Dart",
            "3-App Ecosystem",
            "Customer / Merchant / Driver",
          ],
        },
        {
          id: "cb_exp_yalla_1",
          text: "Implemented real-time GPS vehicle tracking and live dispatch dashboards using Google Maps SDK, React/TypeScript, and WebSockets, alongside modular PHP Laravel webhook integrations with regional e-commerce platforms and last-mile courier APIs.",
          highlights: [
            "Google Maps SDK",
            "WebSockets Telemetry",
            "Laravel Webhooks",
            "Logistics APIs",
          ],
        },
        {
          id: "cb_exp_yalla_2",
          text: "Built Laravel REST APIs, Arabic A6 PDF waybill generation, and AWS S3/RDS pipelines while managing end-to-end app releases and store compliance on Google Play Console and Apple App Store Connect (Xcode/TestFlight).",
          highlights: [
            "Laravel REST APIs",
            "AWS S3 & RDS",
            "Google Play & App Store",
          ],
        },
      ],
    },
  ],

  projects: [
    {
      id: "proj_doing_ecommerce",
      index: "01",
      title: "Doing Scalable E-Commerce & Cloud Platform",
      subtitle: "High-Availability Commerce, Indexing & VPS Automation",
      category: "Cloud Architecture / Full-Stack",
      headlineMetric: "Cloud & High-Throughput",
      summary:
        "High-throughput multi-tenant e-commerce architecture engineered with indexed MySQL/PostgreSQL schemas, Redis caching, TypeScript/Next.js services, and automated Docker/PM2/AWS deployments.",
      bullets: [
        {
          id: "cb_proj_0_0",
          text: "Optimized MySQL/PostgreSQL queries, schema indexing, and Redis caching to achieve low-latency product search across large multi-tenant catalogs.",
        },
        {
          id: "cb_proj_0_1",
          text: "Designed scalable backend services, webhook pipelines, and automated VPS/AWS deployment workflows using Docker, PM2, and Nginx reverse proxies.",
        },
      ],
      tech: [
        "TypeScript",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Redis",
        "Docker",
        "Nginx",
        "PM2",
        "AWS",
      ],
      link: "https://github.com/Abdullah1053",
    },
    {
      id: "proj_vetpulse",
      index: "02",
      title: "VetPulse — Offline-First Veterinary Clinic App",
      subtitle: "100% Arabic RTL Clinical Workstation in Flutter",
      category: "Mobile / Flutter Offline-First",
      headlineMetric: "Flutter · SQLite · RTL",
      summary:
        "Offline-first veterinary clinic and patient management mobile application engineered from the ground up in Flutter and Dart with GetX (MVVM), local SQLite persistence, and printable Arabic PDF prescriptions.",
      bullets: [
        {
          id: "cb_proj_vp_0",
          text: "Engineered an offline-first veterinary clinic and patient management mobile app from the ground up using Flutter, Dart, GetX (MVVM), and local SQLite persistence.",
        },
        {
          id: "cb_proj_vp_1",
          text: "Built a 100% Arabic RTL clinical UI with multi-role staff RBAC, SOAP consultation records, dual-storage pharmacy batch/expiry tracking, surgical scheduling, and printable Arabic PDF prescriptions.",
        },
      ],
      tech: ["Flutter", "Dart", "GetX", "SQLite", "MVVM", "Arabic RTL"],
      link: "https://github.com/Abdullah1053/vet_pulse",
    },
    {
      id: "proj_takder_ai",
      index: "03",
      title: "Takder-Ai — AI Project & Knowledge Platform",
      subtitle: "Retrieval-Augmented Generation & Vector Search Cockpit",
      category: "Full-Stack / AI & RAG",
      headlineMetric: "Next.js 15 · pgvector · RAG",
      summary:
        "Full-stack AI-powered project and knowledge management platform combining Next.js 15, React 19, Supabase (PostgreSQL + pgvector), LangChain, and Google Gemini Flash for grounded natural-language document querying.",
      bullets: [
        {
          id: "cb_proj_tk_0",
          text: "Built a full-stack AI-powered project and knowledge management platform with role-based User and Admin dashboards, Supabase Auth, and encrypted per-user API key storage.",
        },
        {
          id: "cb_proj_tk_1",
          text: "Implemented a Retrieval-Augmented Generation (RAG) pipeline using LangChain, Google Gemini Flash, pgvector, and pdf-parse to chunk, embed, and query project documents with grounded responses.",
        },
      ],
      tech: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Supabase",
        "PostgreSQL (pgvector)",
        "LangChain",
        "Google Gemini",
      ],
      link: "https://github.com/Abdullah1053",
    },
    {
      id: "proj_althuraya_yemen",
      index: "04",
      title: "Althuraya Yemen — Corporate CMS & Web Portal",
      subtitle: "Multilingual Laravel 10 Portal, Custom Editors & SEO",
      category: "Full-Stack / PHP Laravel",
      headlineMetric: "Laravel 10 · MySQL · Vite",
      summary:
        "Production multilingual corporate CMS and web portal built with Laravel 10, PHP, MySQL, and Vite—featuring dynamic banner and typography editors, configurable form routing, GeoIP localization, and optimized asset delivery.",
      bullets: [
        {
          id: "cb_proj_ay_0",
          text: "Customized and optimized a production multilingual Laravel 10 corporate web portal featuring dynamic banner field editors, live frontend typography controls, and topic carousels.",
        },
        {
          id: "cb_proj_ay_1",
          text: "Implemented configurable multi-form email routing, GeoIP localization, XML sitemaps, Excel data exports, and frontend asset optimization.",
        },
      ],
      tech: ["PHP", "Laravel 10", "MySQL", "Vite", "Bootstrap", "Sanctum"],
      link: "https://github.com/Abdullah1053",
    },
  ],

  skills: [
    {
      id: "cb_skill_0",
      index: "01",
      name: "Languages",
      subtitle: "Core Systems, Web & Mobile",
      items: [
        "TypeScript",
        "JavaScript (ES6+)",
        "PHP",
        "Dart",
        "SQL",
        "C++",
        "HTML5/CSS3",
      ],
    },
    {
      id: "cb_skill_1",
      index: "02",
      name: "Frameworks & Libraries",
      subtitle: "Full-Stack & Cross-Platform",
      items: [
        "React",
        "Next.js",
        "Laravel",
        "Flutter (GetX, Riverpod, BLoC)",
        "Node.js",
        "Express",
        "Vue.js",
        "TailwindCSS",
        "Vite",
      ],
    },
    {
      id: "cb_skill_2",
      index: "03",
      name: "Databases & Caching",
      subtitle: "Persistence, Vectors & Indexing",
      items: [
        "PostgreSQL (pgvector)",
        "MySQL",
        "Redis",
        "SQLite (better-sqlite3, sqflite)",
        "MongoDB",
        "Prisma ORM",
        "Query & Index Optimization",
      ],
    },
    {
      id: "cb_skill_3",
      index: "04",
      name: "DevOps & Cloud",
      subtitle: "High-Availability Infrastructure",
      items: [
        "AWS (EC2, RDS, S3, IAM)",
        "Linux VPS Administration",
        "Docker",
        "Nginx",
        "Caddy",
        "PM2",
        "Supabase",
        "CI/CD Pipelines",
        "SSL/TLS",
      ],
    },
    {
      id: "cb_skill_4",
      index: "05",
      name: "Architecture & Concepts",
      subtitle: "Security, Real-Time, AI & Store Ops",
      items: [
        "RESTful APIs & tRPC",
        "Webhook Architectures (HMAC-SHA256)",
        "OAuth 2.0 / Sanctum / JWT (jose)",
        "mTLS & RBAC (CASL)",
        "WebSockets & Real-Time GPS (Google Maps SDK)",
        "BullMQ & Trigger.dev",
        "Google Gemini API & LangChain (RAG)",
        "Arabic RTL / English LTR Localization",
        "Google Play Console & App Store Connect",
        "Git & Agile/Scrum",
      ],
    },
  ],

  educationAndCerts: [
    {
      id: "cb_edu_0",
      type: "degree",
      title: "Bachelor's Degree in Computer Science & Software Engineering",
      institution: "University of Science and Technology, Faculty of Computer Science",
      period: "Jan 2018 – Jan 2022",
      distinction: "Grade: Very Good",
      rawText:
        "Bachelor's Degree in Computer Science & Software Engineering (Jan 2018 - Jan 2022) — Grade: Very Good.",
    },
    {
      id: "cb_cert_0",
      type: "certification",
      title: "Full-Stack Web Development & System Architecture",
      institution: "Professional Certification",
      period: "2023",
      rawText:
        "Full-Stack Web Development & System Architecture (Professional Certification, 2023).",
    },
  ],
};
