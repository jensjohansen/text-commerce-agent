# TextCommerce Agent Kit — Implementation Plan

> **Portfolio Demo Project** — Not a commercial product. Built to demonstrate TypeScript/Node.js proficiency for OneText job application purposes. MIT licensed.

---

## 1. Overview

This plan tracks the phased implementation of TextCommerce Agent Kit from project initialization through final documentation. Each milestone has clear deliverables and acceptance criteria.

## 2. Milestones

### Milestone 0: Project Initialization

**Objective:** Set up the project structure, package.json, TypeScript config, and basic Express server.

| # | Task | Status |
|---|---|---|
| 0.1 | Initialize npm project with TypeScript, Express, Next.js dependencies | Not started |
| 0.2 | Configure `tsconfig.json` with strict mode | Not started |
| 0.3 | Set up Express API server with basic routes | Not started |
| 0.4 | Set up Next.js frontend with Tailwind CSS | Not started |
| 0.5 | Create `README.md` with project description, setup, and demo walkthrough | Not started |
| 0.6 | Create `.gitignore` (Node.js + Next.js standard) | Not started |
| 0.7 | Create `LICENSE` (MIT) | Not started |

**Time estimate: 3-4 hours**

**Acceptance Criteria:**
- AC-1: `npm run dev` starts both Express API and Next.js frontend
- AC-2: Express health check endpoint responds (GET /api/health)
- AC-3: Next.js frontend renders at root path
- AC-4: TypeScript compiles without errors

### Milestone 1: Product Catalog

**Objective:** Set up PostgreSQL, create product catalog schema, and implement catalog API.

| # | Task | Status |
|---|---|---|
| 1.1 | Create PostgreSQL schema: `products` table with id, name, price, category, description, available | Not started |
| 1.2 | Write migration to create the table | Not started |
| 1.3 | Seed catalog with 15-20 realistic products | Not started |
| 1.4 | Implement GET /api/products — returns all products | Not started |
| 1.5 | Implement GET /api/products/search?query=... — text-based search | Not started |
| 1.6 | Write unit tests for catalog API | Not started |

**Time estimate: 3-4 hours**

**Acceptance Criteria:**
- AC-1: Products table created and seeded
- AC-2: GET /api/products returns full catalog
- AC-3: GET /api/products/search returns ranked results by relevance
- AC-4: Tests pass for catalog search

### Milestone 2: Shopper Agent

**Objective:** Implement the NLU-powered shopper agent with intent detection, product search, cart management, and order creation.

| # | Task | Status |
|---|---|---|
| 2.1 | Implement intent classifier: search, buy, compare, order_status | Not started |
| 2.2 | Integrate Vercel AI SDK + Claude for natural language understanding | Not started |
| 2.3 | Implement product search within agent (calls catalog API) | Not started |
| 2.4 | Implement cart management (add, remove, view items in session) | Not started |
| 2.5 | Implement order creation with mock payment | Not started |
| 2.6 | Implement POST /api/chat endpoint — processes user messages | Not started |
| 2.7 | Store orders in PostgreSQL: `orders` table | Not started |
| 2.8 | Write unit tests for agent logic | Not started |

**Time estimate: 6-8 hours**

**Mentoring Notes:**
1. **Intent classification vs. full LLM** — For a demo, a simple LLM call with a system prompt is sufficient. Don't build a separate classifier model.
2. **Session management** — Use Redis or in-memory maps for cart state. Keep it simple.
3. **Agent responses should be conversational** — Not JSON dumps. The system prompt should instruct the model to respond naturally.

### Milestone 3: Checkout Agent

**Objective:** Implement Playwright-based checkout agent that simulates browser-based checkout.

| # | Task | Status |
|---|---|---|
| 3.1 | Create a mock e-commerce HTML page (the "store") served by Express | Not started |
| 3.2 | Implement Playwright script: navigate, add to cart, fill form | Not started |
| 3.3 | Implement Playwright script: fill checkout form with mock data | Not started |
| 3.4 | Implement mock payment confirmation | Not started |
| 3.5 | Integrate checkout agent with POST /api/chat | Not started |
| 3.6 | Write tests for checkout flow | Not started |

**Time estimate: 4-6 hours**

**Acceptance Criteria:**
- AC-1: Playwright navigates to mock store page
- AC-2: Playwright adds item to cart successfully
- AC-3: Playwright fills checkout form
- AC-4: Checkout flow returns order confirmation to chat

### Milestone 4: MCP Server

**Objective:** Implement standard MCP server exposing shopper and checkout tools.

| # | Task | Status |
|---|---|---|
| 4.1 | Set up @modelcontextprotocol/sdk | Not started |
| 4.2 | Implement `searchProducts(query)` tool | Not started |
| 4.3 | Implement `createOrder(productId, quantity)` tool | Not started |
| 4.4 | Implement `checkout(url, items)` tool | Not started |
| 4.5 | Enable MCP transport (SSE endpoint or stdio) | Not started |
| 4.6 | Test tool discovery and invocation with an MCP client | Not started |

**Time estimate: 3-4 hours**

**Acceptance Criteria:**
- AC-1: MCP tools listed via `tools/list`
- AC-2: All three tools are invocable and return correct results
- AC-3: Standard MCP protocol compliance verified

### Milestone 5: Chat UI

**Objective:** Build the Next.js + Tailwind chat interface.

| # | Task | Status |
|---|---|---|
| 5.1 | Create chat page with message input and message list | Not started |
| 5.2 | Implement message sending to POST /api/chat | Not started |
| 5.3 | Render product cards in agent responses | Not started |
| 5.4 | Render order confirmation cards | Not started |
| 5.5 | Add loading states, error handling | Not started |
| 5.6 | Responsive design (mobile-friendly) | Not started |

**Time estimate: 4-6 hours**

**Acceptance Criteria:**
- AC-1: Chat UI renders and accepts messages
- AC-2: User messages and agent responses display correctly
- AC-3: Product cards and order confirmations render as structured UI elements
- AC-4: Loading states visible during API calls
- AC-5: Works on mobile viewport

### Milestone 6: Testing and Polish

**Objective:** Comprehensive tests, cleanup, documentation.

| # | Task | Status |
|---|---|---|
| 6.1 | Unit tests for Shopper Agent (intent, search, cart, order) | Not started |
| 6.2 | Unit tests for Checkout Agent (playwright flow) | Not started |
| 6.3 | Unit tests for MCP Server (tool discovery, invocation) | Not started |
| 6.4 | Integration test: chat → agent → response | Not started |
| 6.5 | README cleanup — add demo walkthrough, screenshots | Not started |
| 6.6 | Code review pass — clean up TODOs, console.log, unused imports | Not started |

**Time estimate: 4-6 hours**

**Acceptance Criteria:**
- AC-1: All tests pass: `npm test`
- AC-2: README is clear and includes setup instructions
- AC-3: Demo walkthrough included
- AC-4: Clean clone runs without errors

## 3. Complexity & Risk Assessment

| Risk | Mitigation |
|---|---|
| Playwright setup on new machine | Pre-verify Playwright installation. Use `npx playwright install --with-deps` in README. |
| Anthropic API key required | Use a test API key. Document how to get one. |
| PostgreSQL setup | Document Docker Compose option for local Postgres. |
| Scope creep | Keep it to 10 products, 3 MCP tools, single chat UI. No extras. |

```mermaid
flowchart LR
    A[Initialize Project] --> B[Product Catalog]
    B --> C[Shopper Agent]
    C --> D[Checkout Agent]
    D --> E[MCP Server]
    E --> F[Chat UI]
    F --> G[Test + Polish]
    G --> H[Push to GitHub]
```

## 4. Progress Tracking

Track progress by updating the "Status" column above as each task completes.

**Current Phase:** Not started
