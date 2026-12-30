<p align="center">
  <img src="https://jensjohansen.github.io/text-commerce-agent/images/tc-logo.svg" alt="TextCommerce Logo" width="120" height="120" />
</p>

[![GitHub Pages](https://img.shields.io/badge/github%20pages-live-blue?style=flat-square)](https://jensjohansen.github.io/text-commerce-agent/)

# TextCommerce Agent Kit

> Text-based commerce agent with MCP exposure

> **Portfolio Demo** — Not a commercial product. Built to demonstrate AI agent architecture, MCP server design, and full-stack engineering (TypeScript/Node.js/Next.js/Tailwind/PostgreSQL) for learning and job application purposes. MIT licensed.

A demo project mirroring text-based commerce architectures — a shopper agent that takes natural language requests, searches products, recommends items, and creates orders; a checkout agent simulating browser-based checkout with Playwright; an MCP server exposing both capabilities to external agents; and a Next.js + Tailwind chat UI as a demo front-end.

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js + Tailwind UI                 │
│                   (Chat Interface)                       │
└────────────────────────┬────────────────────────────────┘
                          │ HTTP/WebSocket
┌────────────────────────▼────────────────────────────────┐
│              Express.js API Server                       │
│          (Agent Routing & State Management)              │
├──────────────────┬──────────────────┬───────────────────┤
│  Shopper Agent   │  Checkout Agent  │   MCP Server      │
│  (Search, Recs)  │ (Playwright)     │  (Tool Exposure)  │
└──────────────────┴──────────────────┴───────────────────┘
                          │
┌────────────────────────▼────────────────────────────────┐
│              PostgreSQL + Redis                           │
│         (Product Catalog, Sessions, Cache)               │
└─────────────────────────────────────────────────────────┘
```

## Quick Start

```bash
# 1. Start infrastructure
docker compose up -d postgres redis

# 2. Install dependencies
npm install

# 3. Set up database
export DATABASE_URL="postgresql://postgres:postgres@localhost:5432/textcommerce"
npx prisma migrate dev
npx prisma db seed

# 4. Run dev server (Express API + Next.js)
npm run dev
```

Open `http://localhost:3000` for the API. The chat UI will be available at `http://localhost:3001` once L3 (MCP/UI) is built.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/products` | List all available products |
| GET | `/api/products/search?query=...` | Search products with relevance ranking |

## What This Demonstrates

| Pattern | Where | Purpose |
|---------|-------|---------|
| MCP Server | `src/mcp/` | Tool definitions for external agent consumption |
| Agent Orchestration | `src/agents/` | Multi-step agent workflows with state management |
| Browser Automation | `src/agents/checkout/` | Playwright-powered checkout simulation |
| Full-Stack | `src/` + Next.js UI | TypeScript/Node.js/PostgreSQL/Tailwind stack |
| Event-Driven | `src/events/` | Event sourcing for agent decisions and user interactions |

## Project Values

- **Accessibility**: Clear state indicators, readable interfaces
- **Transparency**: All agent decisions and tool calls are logged and visible
- **Practicality**: Simple, maintainable code — not clever code
- **Community**: Open source under MIT license

## Skills Demonstrated

| Skill | Evidence |
|-------|----------|
| AI Agent Development | Multi-step agents, MCP tool definitions, stateful agent workflows |
| Full-Stack Engineering | TypeScript, Node.js, Express.js, Next.js, Tailwind, PostgreSQL |
| Browser Automation | Playwright-based checkout simulation with reliability patterns |
| System Architecture | Event-driven design, agent routing, tool exposure via MCP |
| Code review practices | Structured review checklist, definition of done |
| Practical engineering | Convention over configuration, boring technology choices |
| Agentic development | Agent lifecycle (discover → act → verify → respond) |
| Open source | MIT license, comprehensive documentation |

## Documentation

| Document | Purpose |
|----------|---------|
| [PRD](docs/PRD.md) | Product Requirements — goals, features, acceptance criteria |
| [Tech Design](docs/tech-design.md) | Technical Design — architecture, patterns, tech stack decisions |
| [Implementation Plan](docs/implementation-plan.md) | Milestone breakdown with task tracking |
| [Test Plan](docs/test-plan.md) | Test strategy, coverage goals, acceptance criteria |
| [Coding Standards](docs/coding-standards.md) | Style conventions, architecture guidelines |
| [Branding Guide](docs/branding-guide.md) | Visual identity, color palette, typography |

## License

MIT — see `LICENSE` for details.
