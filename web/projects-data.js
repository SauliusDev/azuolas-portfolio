window.portfolioProjects = [
  {
    "number": "01",
    "slug": "agentic-setup",
    "handle": "agent_workspace",
    "title": "Advanced AI Agent Workspace",
    "description": "Local-first AI agent environment with Hermes, Codex, RAGFlow, Supermemory, MCP tools, skills, notes, and private networking.",
    "year": "2026",
    "type": "AI systems",
    "tags": [
      "Hermes",
      "RAGFlow",
      "Supermemory",
      "MCP"
    ],
    "thumbnail": "/assets/agentic.png",
    "gallery": [
      "/assets/agentic.png",
      "/assets/agentic-original.png"
    ],
    "body": [
      "This project is a private AI-agent workspace for development, research, writing, and automation.",
      "I built it because normal AI chats are too isolated: they forget context, cannot reliably search private documents, and need repeated setup. This system lets agents remember durable facts, retrieve private knowledge, use real tools, and follow reusable workflows.",
      "The setup connects Hermes/Codex-style agents with self-hosted RAGFlow for document retrieval, Supermemory for persistent memory and graph recall, MCP servers for tool access, and an Obsidian/Atlas knowledge vault for notes and runbooks.",
      "Privacy is built in. RAG and memory services stay behind a private Tailscale network instead of being exposed publicly.",
      "The result is an agentic workbench: agents can search documents, recall context, use tools, and support repeatable coding, research, documentation, and automation workflows."
    ]
  },
  {
    "number": "02",
    "slug": "opensource-ai-dev-tools",
    "handle": "open_source",
    "title": "Open Source AI Developer Tools",
    "description": "Public AI developer tools for agent workflows, RAG document sync, voice dictation improvements, and shared project memory.",
    "year": "2026",
    "type": "Open source",
    "tags": [
      "Python",
      "RAGFlow",
      "Agents"
    ],
    "thumbnail": "/assets/tools.png",
    "gallery": [
      "/assets/tools.png",
      "/assets/imp.png",
      "/assets/rag-sync.png",
      "/assets/mind.png"
    ],
    "body": [
      "These projects came from real friction in my own AI coding setup.",
      "IMP Agent is a local workflow runner for agentic development work. It takes a graph-style workflow, breaks it into durable run files, and runs each node through Claude Code, Codex CLI, or local commands. The control plane shows the workflow board, selected node details, attempt logs, quality gates, and pause/resume controls, so a run is not just a black box terminal session.",
      "RAG Sync keeps source documents aligned with RAGFlow. It scans configured folders, converts PDFs or Markdown through Marker, MinerU, GLM OCR, or passthrough mode, uploads the results to datasets, and tracks job state in SQLite. The UI makes the boring parts visible: files, jobs, datasets, parser state, sync actions, and chunk inspection.",
      "I also contributed to MySuperWhisper, a Linux voice dictation app built on local Whisper. My public PRs added configurable transcription language/task settings and configurable hotkeys for recording and history. Later clipboard/paste work also helped shape the app's direct typing behavior.",
      "A related tool, mind, keeps shared project context across Claude Code, Gemini, Cursor, Codex, and Copilot.",
      "Source links: IMP Agent, RAG Sync, MySuperWhisper contributions, and mind are public GitHub work under the linked profile."
    ]
  },
  {
    "number": "03",
    "slug": "quant-trading-web3-ml-etl",
    "handle": "quant_research",
    "title": "Quant Trading Research System",
    "description": "Personal research system for market data, factor research, backtesting, risk metrics, monitoring, and a custom screener.",
    "year": "2026",
    "type": "Data systems",
    "tags": [
      "Python",
      "ETL",
      "Backtesting"
    ],
    "thumbnail": "/assets/quant.png",
    "gallery": [
      "/assets/quant.png",
      "/assets/quant-screens.png"
    ],
    "body": [
      "This is a personal quant research project, so the actual strategy details stay private. The public part is the system shape: adapters for market data, cleaning and validation, factor testing, backtests, risk checks, monitoring, and a path toward execution.",
      "The custom screener is part of the broader work. It scores and filters a large stock universe, gives a quick view of market state, and acts as a front end for finding candidates worth deeper research.",
      "Waves Trading is the public shell around that work. The private side is the research pipeline and execution logic.",
      "I can build similar systems for clients who need market data collection, scoring, dashboards, research tooling, crypto or Web3 data pipelines, and backtest reports without turning the whole thing into a messy notebook that only works once.",
      "Stack: Python data engineering, ETL, quantitative research, backtesting, ML signal research, custom screener UI, and trading risk architecture."
    ]
  },
  {
    "number": "04",
    "slug": "etsy-ecommerce-automation",
    "handle": "store_ops",
    "title": "Etsy Store Management System",
    "description": "Private store operations dashboard with listings, orders, supplier costs, scheduler controls, live logs, metrics APIs, and VPS deployment.",
    "year": "2025",
    "type": "Commerce",
    "tags": [
      "FastAPI",
      "React",
      "SQLite"
    ],
    "thumbnail": "/assets/etsy.png",
    "gallery": [
      "/assets/etsy.png",
      "/assets/etsy-windows.png"
    ],
    "body": [
      "This project is a private Etsy store management system I built to make day-to-day store operations easier to run from one dashboard.",
      "The dashboard includes seven focused views: listings, orders, suppliers, metrics, deactivations, scheduler control, and logs. It supports 1K+ active listings, has been in production for over a year, and is backed by 35 API endpoints.",
      "The backend is Python and FastAPI, with SQLite used for catalog and order/supplier data. The frontend is React, TypeScript, and Tailwind.",
      "The deployment runs on a private VPS with systemd services, Docker Compose, Prometheus, Loki, and private remote access.",
      "The work was focused on practical store operations: checking inventory, reviewing order status, seeing cost/profit data, refreshing listings, monitoring logs, and giving the system a clean control surface without needing to SSH into the server."
    ]
  },
  {
    "number": "05",
    "slug": "buff-scout-saas",
    "handle": "buff_scout",
    "title": "Buff Scout SaaS Browser Extension",
    "description": "Paid Chrome MV3 extension and Flask SaaS backend for CS skin traders, with Steam login, Stripe subscriptions, account dashboard, docs, and market overlays.",
    "year": "2024",
    "type": "SaaS product",
    "tags": [
      "Chrome MV3",
      "Flask",
      "Stripe"
    ],
    "thumbnail": "/assets/buff.png",
    "gallery": [
      "/assets/buff-home.png",
      "/assets/buff.png"
    ],
    "body": [
      "Buff Scout is a Chrome extension and SaaS website I built for CS skin traders who need faster market context while browsing trading pages. Instead of making users open Buff163 separately and compare prices by hand, the extension adds the key market numbers directly onto CSGORoll and CSGOEmpire item cards.",
      "The extension shows Buff ask price, available supply, and coin ratio inside the page. Pro users can also filter out items below their chosen ratio or supply threshold, which makes it easier to scan large trading pages without wasting time on weak offers.",
      "I built the extension, backend, website, authentication flow, payment flow, and portfolio demo setup. The web app includes Steam sign in, a dashboard, pricing page, Chrome download page, documentation, Stripe subscription checkout, and subscription management.",
      "The backend connects the extension to user accounts, subscription status, license activation, and cached market data.",
      "The product launched with a $20 monthly Pro plan, reached 200+ users, and generated €1K+ in revenue after launch. The portfolio gallery shows the product experience with safe demo data.",
      "I later shut the product down because I moved focus to other projects, but it remains a strong full-stack case study: browser extension, SaaS backend, payments, auth, product website, and a real launch."
    ]
  },
  {
    "number": "06",
    "slug": "mobile-apps",
    "handle": "mobile_apps",
    "title": "Native Android App Portfolio",
    "description": "Five solo-built mobile apps across Android, Kotlin, Java, Jetpack Compose, Flutter, Firebase, scraping, and release work.",
    "year": "2023",
    "type": "Mobile",
    "tags": [
      "Kotlin",
      "Java",
      "Flutter"
    ],
    "thumbnail": "/assets/mobile.png",
    "gallery": [
      "/assets/mobile.png",
      "/assets/whisperleaf.png",
      "/assets/theta-app.png",
      "/assets/market.png",
      "/assets/lithuanian-helper.png",
      "/assets/eduka.png"
    ],
    "body": [
      "Five native Android apps I designed, built, and shipped solo over 4+ years.",
      "Eduka Dienynas is a custom school e-diary client built around a service with no public API. I built the HTTP client, AES-encrypted login, UI, long-term fixes, and production maintenance over roughly two years.",
      "Lietuvių Kalbos Pagalbininkas is a Lithuanian grammar and morphology helper that aggregates four scraped linguistics services into one Android app. It had real users, AdMob monetization, Firebase Crashlytics/Analytics, and 13 months of releases.",
      "Market Sectors is a Kotlin and Jetpack Compose stock-sector tracker with Clean Architecture, built solo in 8 days. It surfaces GICS sector performance and major index moves in a clean mobile dashboard.",
      "Theta and WhisperLeaf are newer personal tools. Theta is a sleep audio app that switches from audiobook playback to soft background noise after dozing off. WhisperLeaf is a voice journaling app for quick spoken entries.",
      "The work covers native Android development, Kotlin, Java, Jetpack Compose, Flutter, custom HTTP clients, scraped integrations, Firebase Crashlytics/Analytics, release work, and practical UI/UX across production-style apps."
    ]
  }
];
