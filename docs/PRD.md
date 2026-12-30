# TextCommerce Agent Kit — Product Requirements Document

> **Portfolio Demo Project** — Not a commercial product. Built to demonstrate TypeScript/Node.js/Next.js proficiency for OneText job application purposes. MIT licensed.

---

## 1. Overview

TextCommerce Agent Kit is a small but production-quality demo that mirrors the core architecture of OneText: a text-based commerce system powered by AI agents with MCP (Model Context Protocol) exposure. It demonstrates a shopper agent that takes natural language requests, a checkout agent that simulates browser-based checkout, and an MCP server that exposes both capabilities to external agents.

### 1.1 At a Glance

| Area | Summary |
|---|---|
| Purpose | Portfolio demo proving TypeScript/Node.js/AI agent/MCP proficiency |
| Users | Developer/owner reviewing agent system architecture |
| Operating Posture | Self-hosted, single-user, local development |
| Tech Bet | TypeScript, Node.js, Next.js, AI agents, MCP, Playwright |
| OSS Posture | MIT license, demo-only, no production claims |

## 2. Problem Statement

When evaluating AI agent developers, hiring teams need to see:
- A demo that reflects their actual product domain (commerce + agents)
- Fluency in their exact stack (TypeScript, Node.js, Next.js, MCP)
- Understanding of how agents, MCP servers, and browser automation fit together
- Clean, production-quality code they can actually review

This project demonstrates how a small team can build a commerce agent system that mirrors real OneText architecture.

## 2.1 Project Values

- **Practicality**: Built with simple, maintainable code — not clever code. Small team, fast delivery.
- **Domain alignment**: This IS what OneText does, just on a tiny scale. No abstraction games.
- **Transparency**: All agent logic, tool definitions, and MCP protocols are visible and inspectable.
- **Open source**: MIT license. Designed to be useful to any small team evaluating AI agent commerce.

## 3. Goals and Non-Goals

### 3.1 Goals

- Demonstrate fluency in OneText's exact tech stack (TypeScript, Node.js, Next.js, Tailwind, PostgreSQL, Redis)
- Build a working shopper agent with natural language intent detection and product search
- Build a checkout agent with Playwright-based browser automation
- Expose both agents via a standard MCP server
- Create a clean Next.js + Tailwind chat UI as a demo front-end
- Ship clean, production-quality code that passes tests
- Prove understanding of AI agent architecture, MCP protocol, and browser automation

### 3.2 Non-Goals

- Real SMS/text messaging integration (mock the chat UI instead)
- Real payments or financial transactions (mock checkout)
- Real external website automation (use mock/simulated flows)
- User authentication or multi-tenancy
- Docker/Kubernetes deployment (local development only)
- CI/CD pipeline (single commit to push)
- Production-scale performance or throughput

## 4. User Experience and Primary Workflows

### 4.1 Chat Demo (Primary Flow)

User opens the chat UI and interacts with the Shopper Agent:

1. **Browse products** — "Show me wireless earbuds under $50"
2. **Compare options** — "What's the difference between the Anker and Sony options?"
3. **Place an order** — "I'll take the Sony ones"
4. **Check order status** — "Where's my order?"

All interactions are text-based, mirroring the OneText conversational commerce pattern.

### 4.2 Checkout Flow

The checkout agent simulates the OneCheckout wallet agent concept:

1. User requests checkout via the Shopper Agent
2. Checkout Agent uses Playwright to simulate navigating to a mock e-commerce site
3. Adds items to cart, fills checkout form with mock data
4. Simulates payment confirmation
5. Returns order confirmation to the chat UI

### 4.3 MCP Server

External agents can interact via standard MCP protocol:

1. Agent discovers available tools (searchProducts, createOrder, checkout)
2. Agent calls a tool with structured parameters
3. Agent receives structured result (products, order confirmation, checkout status)
4. No authentication needed — demo only

## 5. Feature Register and Acceptance Criteria

### FR-01: Product Catalog

A mock product database with search capability.

| AC | Acceptance Criteria |
|---|---|
| AC-1 | Catalog contains 10-20 realistic products across categories |
| AC-2 | Search supports natural language queries (not just keyword match) |
| AC-3 | Products have: name, price, category, description, availability |
| AC-4 | Search returns ranked results by relevance |

### FR-02: Shopper Agent

Natural language agent that handles product search, recommendations, and order creation.

| AC | Acceptance Criteria |
|---|---|
| AC-1 | Agent detects intent: search, buy, compare, order status |
| AC-2 | Product search with recommendation ranking |
| AC-3 | Cart management (add, remove, view items) |
| AC-4 | Order creation with mock payment |
| AC-5 | Handles edge cases: out of stock, invalid quantity, ambiguous requests |
| AC-6 | Responses are conversational, not JSON dumps |

### FR-03: Checkout Agent

Playwright-based browser automation for checkout simulation.

| AC | Acceptance Criteria |
|---|---|
| AC-1 | Agent simulates navigating to a mock e-commerce site |
| AC-2 | Adds items to cart via Playwright |
| AC-3 | Fills checkout form with mock data (name, address, card) |
| AC-4 | Simulates payment confirmation |
| AC-5 | Returns order confirmation to Shopper Agent |
| AC-6 | No real transactions, no real website automation |

### FR-04: MCP Server

Standard MCP protocol exposing shopper and checkout capabilities.

| AC | Acceptance Criteria |
|---|---|
| AC-1 | MCP server implements standard MCP protocol |
| AC-2 | Tools discoverable via MCP `tools/list` |
| AC-3 | `searchProducts(query)` returns ranked product list |
| AC-4 | `createOrder(productId, quantity)` returns order confirmation |
| AC-5 | `checkout(url, items)` returns checkout status |
| AC-6 | Standard MCP transport (SSE or stdio) |

### FR-05: Chat UI

Next.js + Tailwind front-end showing the conversational commerce flow.

| AC | Acceptance Criteria |
|---|---|
| AC-1 | Chat UI renders with message history |
| AC-2 | Messages display with user/agent distinction |
| AC-3 | Product cards render in agent responses |
| AC-4 | Order confirmation renders as a structured card |
| AC-5 | Input field sends messages, shows loading state |
| AC-6 | Responsive layout (works on mobile) |

### FR-06: API Layer

Express/Node.js API serving the agents and UI.

| AC | Acceptance Criteria |
|---|---|
| AC-1 | POST /chat endpoint processes user messages |
| AC-2 | GET /products endpoint returns product catalog |
| AC-3 | GET /orders/:id returns order details |
| AC-4 | Request validation on all endpoints |
| AC-5 | Structured logging on all requests |
| AC-6 | Error handling with descriptive messages |

## 6. Success Metrics

- **Demo completeness**: All 6 features implemented and working
- **Code quality**: Clean, readable, well-documented TypeScript
- **Agent quality**: Shopper agent handles edge cases gracefully
- **MCP compliance**: Standard MCP tools list and invoke correctly
- **Portfolio value**: Code is reviewable and demonstrates real TypeScript/AI agent proficiency

## 7. What This Demonstrates

| Feature | JD Skill Demonstrated | OneText Relevance |
|---|---|---|
| Shopper Agent + NLU | AI agent development | Core OneText product (shopper agent) |
| Checkout Agent + Playwright | Browser automation | OneCheckout wallet agent concept |
| MCP Server | MCP-compatible tool definitions | External agent integration |
| TypeScript/Node.js | OneText primary stack | Direct tech stack match |
| Next.js + Tailwind | Frontend stack | OneText's web stack |
| PostgreSQL | Database layer | OneText's data persistence |
| Redis | Caching/session | OneText's rate limiting/state |
| Ship MVP fast | Practical delivery | OneText's build-and-deploy-in-2-weeks ethos |

### 7.1 Skills Demonstrated

| Feature | JD Skill Demonstrated | Engineering Leader Relevance |
|---|---|---|
| TypeScript/Node.js full-stack | OneText primary stack | Hands-on with their exact tech |
| AI agent orchestration | Agent design and evaluation | Pushing the company further on AI |
| MCP server implementation | Open agent protocols | External agent integration |
| Playwright browser automation | Commercial automation | OneCheckout concept |
| Small team delivery | Ship MVP in 1-2 weeks | OneText's development ethos |
| Clean architecture | Production code quality | Engineering leadership |
| Open source (MIT) | OSS culture | OneText's developer-facing approach |

## 8. Risks and Mitigations

- **Scope creep** — Keep it small. 10 products, 3 MCP tools, single chat UI. No real payments, no real websites.
- **Over-engineering** — This is a demo. Single-process, no Docker, no microservices sprawl.
- **Playwright reliability** — Use mock sites only. No real browser automation on real websites.
- **MCP protocol complexity** — Use `@modelcontextprotocol/sdk` — it handles the protocol. Don't reinvent it.

## 9. Deployment

- Local development only via `npm run dev`
- No CI/CD, no production deployment, no hosting
- README includes setup instructions for cloning and running locally
