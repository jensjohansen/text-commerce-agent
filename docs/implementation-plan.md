# TextCommerce Agent Kit — Implementation Plan

> **Portfolio Demo Project** — Not a commercial product. Built to demonstrate TypeScript/Node.js proficiency for OneText job application purposes. MIT licensed.

---

## 1. Overview

This plan tracks the phased implementation of TextCommerce Agent Kit from project initialization through final documentation. Each milestone has clear deliverables and acceptance criteria.

The plan is organized into **4 parallel lanes** executed by an Agent Manager supervisor + lane team. Lanes run concurrently where dependencies allow, with explicit file-based contracts between them. See **Section 3** for the lane structure.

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
| 6.4 | Integration test: chat agent response | Not started |
| 6.5 | README cleanup — add demo walkthrough, screenshots | Not started |
| 6.6 | Code review pass — clean up TODOs, console.log, unused imports | Not started |

**Time estimate: 4-6 hours**

**Acceptance Criteria:**
- AC-1: All tests pass: `npm test`
- AC-2: README is clear and includes setup instructions
- AC-3: Demo walkthrough included
- AC-4: Clean clone runs without errors

## 3. Lane Structure and Parallelization

The implementation plan is organized into 4 parallel lanes. Lanes run concurrently where possible, with explicit file-based dependencies between them.

### 3.1 Lane Assignments

| Lane | Milestones | Domain |
|------|-----------|--------|
| **L0: Backend and Infra** | M0 (init), M1 (catalog) | Project setup, Express, PostgreSQL, product catalog API |
| **L1: Shopper Agent** | M2 (shopper agent) | NLU, intent detection, cart, order creation, chat API |
| **L2: Checkout Agent** | M3 (checkout agent) | Playwright mock store, checkout flow, chat integration |
| **L3: MCP and UI** | M4 (MCP), M5 (UI), M6 (test+polish) | MCP server, Next.js chat UI, integration tests, docs |

### 3.2 Dependency Graph

```mermaid
graph LR
    L0 --> L1
    L0 --> L2
    L1 --> L3
    L2 --> L3
```

- **L0** starts first — all lanes depend on its output (project structure, config, shared types)
- **L1** and **L2** start in parallel after L0 completes — they have independent code paths
- **L3** starts after L1 and L2 complete — MCP server wraps both agents, UI calls both APIs

### 3.3 Concurrency Plan

| Phase | Concurrent Lanes | Model Assignment |
|-------|-----------------|-----------------|
| Phase 1 (L0) | 1 lane | Local Qwen3.6 (lightweight: project setup, express config) |
| Phase 2 (L1+L2) | 2 lanes in parallel | L1 remote Qwen Coder (agent logic is heavy reasoning), L2 remote ACE Step (Playwright code gen) |
| Phase 3 (L3) | 1 lane (sequential) | L3 split: M4 remote Qwen Coder (MCP protocol), M5+M6 local Qwen3.6 (UI is simpler) |

### 3.4 State Contract — File-Level Dependencies

| Lane | Reads (inputs from other lanes) | Writes (outputs and deliverables) |
|------|--------------------------------|-----------------------------------|
| **L0** | None (starts from scratch) | `package.json`, `tsconfig.json`, `.gitignore`, `LICENSE`, `src/server/index.ts`, `src/shared/types.ts`, `src/server/routes/` structure, `docker-compose.yml` (postgres+redis), `README.md` |
| **L1** | L0 output: `src/shared/types.ts`, `package.json` | `src/agents/shopper/`, `src/server/routes/chat.ts`, `prisma/schema.prisma`, `prisma/seed.ts`, `src/agents/shopper/intent.ts`, `src/agents/shopper/cart.ts`, `src/agents/shopper/orders.ts`, `test/agents/shopper/` |
| **L2** | L0 output: `src/shared/types.ts`, `package.json` | `src/agents/checkout/`, `src/server/routes/checkout.ts`, `public/mock-store/index.html`, `test/agents/checkout/` |
| **L3** | L1 output: `src/agents/shopper/`, L2 output: `src/agents/checkout/` | `src/mcp/`, `src/ui/` (Next.js app), `test/integration/`, `test/mcp/`, `README.md` (updated), `docs/screenshots/` |

### 3.5 Lane-Level Verification Criteria

Each lane verifies its own work before reporting completion. Evidence format is specified per lane.

| Lane | Quality Criteria | Evidence Format |
|------|-----------------|-----------------|
| **L0** | `npm run dev` starts both servers; `GET /api/health` returns 200; TypeScript compiles; `docker compose up -d postgres redis` starts infra | Commit hash + curl output from health endpoint + `npx tsc --noEmit` passing output |
| **L1** | Intent classifier handles 4 intents correctly; cart add/remove works; order creation persists to Postgres; `npm test` passes shopper tests | Test coverage report for `src/agents/shopper/`; curl output showing POST /api/chat returns ranked products; commit hash |
| **L2** | Playwright navigates to mock store; adds to cart; fills form; returns confirmation to chat; `npm test` passes checkout tests | Playwright test screenshot + test output; commit hash |
| **L3** | MCP tools listed via `tools/list`; all 3 tools invocable; chat UI renders; integration tests pass; `npm test` passes all; `npm run lint` clean | MCP tools/list JSON output; `npm test --coverage` report; lint output; commit hash |

### 3.6 Shared State and Evidence Logging

All lanes write to shared files for supervisor tracking:

| File | Purpose | Written By |
|------|---------|-----------|
| `runbook-evidence/l0-evidence.md` | L0 completion evidence | L0 |
| `runbook-evidence/l1-evidence.md` | L1 completion evidence | L1 |
| `runbook-evidence/l2-evidence.md` | L2 completion evidence | L2 |
| `runbook-evidence/l3-evidence.md` | L3 completion evidence | L3 |
| `runbook-state.json` | Tracks lane completion status | Supervisor |

Each evidence file follows this format:
```markdown
# Lane Evidence: <lane-name>
Date: <ISO-8601>
Deliverables:
- <file-path>: <description>
Verification:
- <test-command>: <pass/fail>
- <curl-command>: <response>
Commit: <hash>
```

## 4. Complexity and Risk Assessment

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

## 5. Progress Tracking

Track progress by updating the "Status" column above as each task completes.

**Current Phase:** Not started
