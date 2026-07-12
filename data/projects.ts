export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  role: string;
  category: string;
  year: string;
  status: string;
  description: string;
  impact: string[];
  stack: string[];
  deliverables: string[];
  images: string[];
  links?: { label: string; href: string }[];
  privateNote?: string;
};

export const projects: Project[] = [
  {
    slug: "buff-scout-saas",
    title: "Buff Scout SaaS Browser Extension",
    shortTitle: "Buff Scout",
    role: "Full stack developer, Chrome extension builder, SaaS backend developer",
    category: "SaaS, Browser Extension, Payments",
    year: "2024",
    status: "Launched, later shut down",
    description:
      "A paid Chrome MV3 extension and Flask SaaS site for CS skin traders. It overlays market context directly on trading pages, then connects the extension to Steam login, Stripe subscriptions, account dashboards, license activation, documentation, and downloads.",
    impact: ["200+ users", "About €500 earned after launch", "$20 monthly Pro plan", "Real product website, auth, payments, docs, and extension UI"],
    stack: ["Chrome MV3", "JavaScript", "Flask", "MySQL", "Steam OpenID", "Stripe"],
    deliverables: ["Browser extension overlays", "Flask SaaS backend", "Stripe checkout", "Steam sign in", "Product website and docs"],
    images: ["/projects/buff-scout-saas/thumbnail.png", "/projects/buff-scout-saas/buff-scout-hero-product.png", "/projects/buff-scout-saas/buff-scout-hero-home.png"],
    links: [{ label: "buffscout.com", href: "https://buffscout.com/" }],
  },
  {
    slug: "etsy-ecommerce-automation",
    title: "Etsy Store Management System",
    shortTitle: "Store Ops Dashboard",
    role: "Solo full stack developer, Python, FastAPI, React, VPS deployment",
    category: "Automation, Dashboard, DevOps",
    year: "2025-2026",
    status: "Private production system",
    description:
      "A private operations dashboard for store management: listings, orders, supplier costs, storefront metrics, scheduler control, deactivations, and live logs. The public version is sanitized and focuses on the dashboard, backend workflows, and deployment architecture.",
    impact: ["1K+ active shop listings", "2K+ managed items", "5K+ USD revenue", "35 API endpoints across 7 dashboard views"],
    stack: ["Python", "FastAPI", "React", "TypeScript", "SQLite", "systemd", "Prometheus", "Loki"],
    deliverables: ["Internal dashboard", "Scheduler controls", "Order and supplier views", "Metrics APIs", "Private VPS deployment"],
    images: ["/projects/etsy-ecommerce-automation/thumbnail.png", "/projects/etsy-ecommerce-automation/layered-dashboard-windows.png"],
    privateNote: "Private project. Screens and copy are sanitized for portfolio use.",
  },
  {
    slug: "mobile-apps",
    title: "Native Android App Portfolio",
    shortTitle: "Mobile Apps",
    role: "Solo Android developer, architecture, backend integration, UI, release",
    category: "Mobile Apps, Android, Flutter",
    year: "2020-2026",
    status: "Mixed shipped, retired, and newer builds",
    description:
      "Five solo built mobile projects: an Eduka school diary client, a Lithuanian language helper, a stock sector tracker, a sleep audiobook timer, and a voice journaling app. The set shows long term Android work, native integrations, scraping, release work, and newer Flutter product builds.",
    impact: ["5 solo built apps", "120 commits over about 2 years on Eduka", "13 months of releases on Lithuanian Language Helper", "Kotlin, Java, Compose, Flutter, Firebase"],
    stack: ["Kotlin", "Java", "Flutter", "Jetpack Compose", "Firebase", "Room", "Jsoup", "Riverpod"],
    deliverables: ["Native Android apps", "Custom HTTP clients", "Scraped service integrations", "Crashlytics and Analytics", "Flutter product prototypes"],
    images: ["/projects/mobile-apps/thumbnail.png", "/projects/mobile-apps/eduka-lietuviu-combined.png", "/projects/mobile-apps/market-sectors.png", "/projects/mobile-apps/theta-app.png"],
  },
  {
    slug: "opensource-ai-dev-tools",
    title: "Open Source AI Developer Tools",
    shortTitle: "AI Dev Tools",
    role: "Python tool builder and open source contributor",
    category: "AI Agents, RAG, CLI Tools",
    year: "2026",
    status: "Public repositories and contributions",
    description:
      "A set of public AI developer tools around agent workflows, RAG document sync, voice dictation improvements, and shared project memory. These came from real friction in daily AI coding workflows and are built as practical local tools, not demo apps.",
    impact: ["IMP Agent graph workflow runner", "RAG Sync document pipeline for RAGFlow", "Public MySuperWhisper PRs", "Shared context tool for AI coding agents"],
    stack: ["Python", "FastAPI", "React", "SQLite", "RAGFlow", "Claude Code", "Codex CLI"],
    deliverables: ["Agent workflow runner", "RAGFlow sync app", "Local dashboards", "Open source PRs", "Shared memory/context tooling"],
    images: ["/projects/opensource-ai-dev-tools/thumbnail.png", "/projects/opensource-ai-dev-tools/imp-agent-hero.png", "/projects/opensource-ai-dev-tools/rag-sync-hero.png", "/projects/opensource-ai-dev-tools/mind-hero.png"],
    links: [
      { label: "IMP Agent", href: "https://github.com/SauliusDev/imp-agent" },
      { label: "RAG Sync", href: "https://github.com/SauliusDev/rag-sync" },
      { label: "MySuperWhisper", href: "https://github.com/OlivierMary/MySuperWhisper" },
    ],
  },
  {
    slug: "agentic-setup",
    title: "Advanced AI Agent Workspace",
    shortTitle: "Agent Workspace",
    role: "AI agent systems engineer, private RAG, persistent memory, MCP tools",
    category: "AI Infrastructure, RAG, Memory",
    year: "2026",
    status: "Working private infrastructure",
    description:
      "A local first AI agent environment connecting Hermes, Codex, RAGFlow, Supermemory, MCP tools, custom skills, Obsidian notes, and private networking. It gives agents memory, document retrieval, reusable workflows, and real tool access while keeping private services off the public internet.",
    impact: ["Persistent memory and graph recall", "Private document retrieval through RAGFlow", "MCP tool access", "Repeatable skills and setup runbooks"],
    stack: ["Hermes", "Codex", "RAGFlow", "Supermemory", "MCP", "Obsidian", "Tailscale"],
    deliverables: ["Agent workspace architecture", "RAG setup", "Memory integration", "MCP tools", "Private networking and runbooks"],
    images: ["/projects/agentic-setup/agentic-architecture-screenshot.png"],
    privateNote: "Internal infrastructure. Public copy avoids private IPs, tokens, machine paths, and personal memory contents.",
  },
  {
    slug: "quant-trading-web3-ml-etl",
    title: "Quant Trading Research System",
    shortTitle: "Quant Research",
    role: "Solo builder, data engineering, screener UI, backtesting, risk layer",
    category: "Quant Research, Data Engineering, ML",
    year: "2026",
    status: "Personal WIP, redacted strategy details",
    description:
      "A personal research system covering market data collection, preprocessing, factor research, backtesting, risk metrics, monitoring, execution research, and a custom market screener. The public case study shows the system shape without exposing strategy logic.",
    impact: ["Custom market screener", "Data pipeline and validation architecture", "Backtesting and risk research loop", "Redacted strategy safe public presentation"],
    stack: ["Python", "ETL", "ML research", "Backtesting", "Web3 data", "Custom dashboards"],
    deliverables: ["Market data pipeline", "Research loop", "Backtest architecture", "Screener UI", "Risk and execution design"],
    images: ["/projects/quant-trading-web3-ml-etl/hero.png", "/projects/quant-trading-web3-ml-etl/product-screens.png"],
    privateNote: "Personal research project. Strategy details are intentionally omitted.",
  },
];

export const featuredProjects = ["buff-scout-saas", "etsy-ecommerce-automation", "mobile-apps"];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
