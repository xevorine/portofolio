export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  role: string;
  client: string;
  timeline: string;
  description: string;
  tech: string[];
  link: string;
  image?: string;
  challenge: string;
  solution: string;
}

export const projects: Project[] = [
  {
    id: "amanah-dashboard",
    number: "01",
    title: "AMANAH — Audit Management System",
    category: "Enterprise Full-Stack (BSI Pusat)",
    role: "Full-Stack Developer Intern",
    client: "Bank Syariah Indonesia (SKAI)",
    timeline: "Oct – Dec 2026",
    description:
      "Full ground-up revamp of Bank Syariah Indonesia's legacy PHP/Laravel audit system into a unified Next.js & TypeScript platform. Consolidated all 4 SKAI audit groups (previously only 1 group was covered) into one end-to-end system covering AAP, KKA, CAT/KKPT, LHA, DMTL, and 5-phase IVA fraud investigation.",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "MySQL 8"],
    link: "https://github.com/xevorine",
    challenge:
      "Replacing a fragmented legacy system that only served 1 of 4 audit groups, while unifying complex multi-stage audit workflows, 23 user roles, and 85 API route handlers.",
    solution:
      "Rebuilt the platform from scratch using Next.js App Router, MySQL 8 connection pooling, HMAC session authentication, 23-role RBAC guards, automated audit_trail_log tracking, and an integrated AI Copilot."
  },
  {
    id: "skai-sertifikasi",
    number: "02",
    title: "SKAI Certification & Manning Monitor",
    category: "Enterprise Analytics (BSI Pusat)",
    role: "Full-Stack Developer Intern",
    client: "Bank Syariah Indonesia (SKAI)",
    timeline: "Aug – Oct 2026",
    description:
      "Unified compliance and workforce manning dashboard for Internal Audit (SKAI) at Bank Syariah Indonesia. Tracks mandatory banking certifications (MR, CBIA, ISO, international) and analyzes vacancy gaps across 5 audit groups (WCA, RDA, ITA, IVA, QMA).",
    tech: ["Next.js 16", "TypeScript", "Drizzle ORM", "Better Auth", "MySQL 8", "Recharts"],
    link: "https://github.com/xevorine",
    challenge:
      "Accurately separating mandatory vs. non-mandatory certification cohorts (94 of 98 employees) while providing real-time expiry alerts and manning gap analytics.",
    solution:
      "Implemented Drizzle ORM schemas with Better Auth RBAC and automated activity logging, paired with interactive Recharts visualizations and automated compliance status rules."
  },
  {
    id: "srawuna-ticketing",
    number: "03",
    title: "Srawuna — Event Ticketing Platform",
    category: "Full-Stack Web / Laravel + Vue",
    role: "Full-Stack Developer",
    client: "Personal Product",
    timeline: "Jul – Sep 2026",
    description:
      "Modular monolith event management and ticketing platform supporting global roles, contextual event staff, Midtrans Snap payments, hashed QR tickets, real-time check-in, and financial reporting exports.",
    tech: ["Laravel", "Vue 3", "TypeScript", "Inertia.js", "PostgreSQL", "Laravel Reverb"],
    link: "https://github.com/xevorine/Srawuna-Event-Ticketing",
    challenge:
      "Preventing ticket overselling, duplicate check-ins, and duplicate webhook processing during concurrent checkout and payment callbacks.",
    solution:
      "Engineered 15-minute stock reservations with database row locking and unique constraints, idempotent Midtrans webhook verification, real-time check-in via Laravel Reverb, and 93 automated tests (273 assertions)."
  },
  {
    id: "color-of-anima",
    number: "04",
    title: "The Color of Anima — Game Backend & Dashboard",
    category: "Backend .NET & Game Analytics",
    role: "Backend & Web Developer",
    client: "Cat & Coffee Studio",
    timeline: "Jul – Nov 2026",
    description:
      "Backend scoring engine and psychometric analytics dashboard for the Unity RPG 'The Color of Anima: Village Ekatva' (Cat & Coffee Studio), mapping gameplay telemetry to Big Five (O-C-E-A-N) personality profiles.",
    tech: ["ASP.NET Core (.NET 10)", "PostgreSQL", "Redis", "React", "TypeScript", "Vite"],
    link: "https://github.com/xevorine/dashboard-game-the-color-of-anima",
    image: "screenshots/color-of-anima.png",
    challenge:
      "Handling high-frequency RPG telemetry and psychometric question banks while keeping player saves and analytics dashboards responsive.",
    solution:
      "Built an ASP.NET Core (.NET 10) API with EF Core, PostgreSQL, and Redis caching for cloud saves and scoring, paired with a React + TypeScript + Recharts admin dashboard."
  },
  {
    id: "analisis-saham",
    number: "05",
    title: "StockWABot — AI Stock & Portfolio Assistant",
    category: "AI Automation / Python",
    role: "Backend & AI Developer",
    client: "Personal Project",
    timeline: "Nov 2026",
    description:
      "WhatsApp-integrated Indonesian stock (IDX) assistant that extracts tickers from natural chat, fetches market data and news, generates candlestick charts, and tracks portfolio trades and price alerts.",
    tech: ["Python", "FastAPI", "Google Gemini", "yfinance", "mplfinance", "APScheduler"],
    link: "https://github.com/xevorine",
    challenge:
      "Providing contextual, multi-turn stock analysis and portfolio calculations directly inside WhatsApp without losing conversation history.",
    solution:
      "Combined FastAPI with dual-layer conversation memory, automated candlestick chart rendering via mplfinance, Gemini-powered news impact analysis, and scheduled price alert monitoring."
  },
  {
    id: "whatsapp-bot",
    number: "06",
    title: "WhatsApp AI Moderation Bot",
    category: "AI Automation / Thesis",
    role: "System Architect & Developer",
    client: "Undergraduate Thesis (UMS)",
    timeline: "Sep 2025 – Feb 2026",
    description:
      "AI-powered WhatsApp group moderation system that detects Indonesian toxic and slang messages using a hybrid database + Gemini filter, issues 3-tier progressive warnings, and auto-kicks repeat offenders.",
    tech: ["n8n", "WAHA", "Google Gemini", "MySQL", "Docker"],
    link: "https://github.com/xevorine/chatbot_whatsapp",
    challenge:
      "Handling real-time group messages while accurately identifying Indonesian slang and abusive context without high latency or false positives.",
    solution:
      "Built a containerized n8n + WAHA pipeline backed by MySQL infraction history and Google Gemini classification, achieving 100% label accuracy across a 30-message test set (4.39s average response)."
  }
];
