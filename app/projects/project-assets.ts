export const projectAssets: Record<string, { images: string[]; tags: string[]; metrics: string[] }> = {
  "buff-scout-saas": {
    images: [
      "/projects/buff-scout-saas/thumbnail.png",
      "/projects/buff-scout-saas/buff-scout-hero-product.png",
      "/projects/buff-scout-saas/buff-scout-hero-home.png",
      "/projects/buff-scout-saas/website-pricing-20usd.png",
      "/projects/buff-scout-saas/extension-usage.png",
    ],
    tags: ["Chrome MV3", "Flask", "Stripe", "Steam auth"],
    metrics: ["200+ users", "€500 after launch", "$20/mo Pro plan"],
  },
  "etsy-ecommerce-automation": {
    images: [
      "/projects/etsy-ecommerce-automation/thumbnail.png",
      "/projects/etsy-ecommerce-automation/layered-dashboard-windows.png",
      "/projects/etsy-ecommerce-automation/portfolio-demo-listings.png",
      "/projects/etsy-ecommerce-automation/portfolio-demo-orders.png",
      "/projects/etsy-ecommerce-automation/portfolio-demo-metrics.png",
    ],
    tags: ["FastAPI", "React", "SQLite", "VPS ops"],
    metrics: ["35 API endpoints", "7 dashboard views", "1K+ active listings"],
  },
  "mobile-apps": {
    images: [
      "/projects/mobile-apps/thumbnail.png",
      "/projects/mobile-apps/eduka-lietuviu-combined.png",
      "/projects/mobile-apps/market-sectors.png",
      "/projects/mobile-apps/theta-app.png",
      "/projects/mobile-apps/whisperleaf.png",
    ],
    tags: ["Kotlin", "Java", "Flutter", "Firebase"],
    metrics: ["5 solo apps", "120 commits", "13 months of releases"],
  },
  "opensource-ai-dev-tools": {
    images: [
      "/projects/opensource-ai-dev-tools/thumbnail.png",
      "/projects/opensource-ai-dev-tools/imp-agent-hero.png",
      "/projects/opensource-ai-dev-tools/rag-sync-hero.png",
      "/projects/opensource-ai-dev-tools/mind-hero.png",
    ],
    tags: ["Python", "RAGFlow", "Agents", "Open source"],
    metrics: ["Public repos", "Agent workflow runner", "RAG sync pipeline"],
  },
  "agentic-setup": {
    images: [
      "/projects/agentic-setup/agentic-architecture-screenshot.png",
      "/projects/agentic-setup/agentic-architecture-excalidraw-screenshot.png",
      "/projects/agentic-setup/agents.png",
    ],
    tags: ["Hermes", "RAGFlow", "Supermemory", "MCP"],
    metrics: ["Private RAG", "Persistent memory", "Tool-connected agents"],
  },
  "quant-trading-web3-ml-etl": {
    images: [
      "/projects/quant-trading-web3-ml-etl/hero.png",
      "/projects/quant-trading-web3-ml-etl/product-screens.png",
      "/projects/quant-trading-web3-ml-etl/codebase-design.png",
      "/projects/quant-trading-web3-ml-etl/screener-clean.png",
    ],
    tags: ["Python", "ETL", "Backtesting", "Dashboards"],
    metrics: ["Custom screener", "Research pipeline", "Redacted strategy layer"],
  },
};

export function assetsFor(slug: string) {
  return projectAssets[slug] ?? { images: [], tags: [], metrics: [] };
}
