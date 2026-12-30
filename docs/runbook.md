# TextCommerce Agent Kit — Autonomous Build Runbook

## Objective
Build the TextCommerce Agent Kit demo project autonomously via Agent Manager. Produce a working full-stack app with product catalog API, shopper agent, checkout agent, MCP server, and Next.js chat UI. Each lane produces file-based evidence and commits to its branch.

## Team Structure
- Supervisor: Orchestrates lanes, discovers session IDs, assigns lanes, validates evidence, merges outputs
- Lane 0 (Backend/Infra): Project setup, Express server, PostgreSQL schema, product catalog API, Docker Compose
- Lane 1 (Shopper Agent): NLU intent detection, cart management, order creation, chat API, unit tests
- Lane 2 (Checkout Agent): Playwright mock store, checkout flow, chat integration, E2E tests
- Lane 3 (MCP/UI): MCP server with 3 tools, Next.js chat UI, integration tests, polish, docs

## State Contract
Shared files (written by lanes, read by supervisor/others):
- `runbook-evidence/l0-evidence.md`, `l1-evidence.md`, `l2-evidence.md`, `l3-evidence.md`
- `runbook-state.json` (supervisor tracks lane status)

Lane branches (worktrees):
- `l0-backend` (base: main)
- `l1-shopper` (base: l0-backend)
- `l2-checkout` (base: l0-backend)
- `l3-mcp-ui` (base: l1-shopper, depends on l2-checkout via file merge)

## Phases

### Phase 1: Supervisor Setup
1. Supervisor starts 4 lane sessions + 1 supervisor session
2. Supervisor calls `agent_manager` with `action: list` to discover IDs
3. Supervisor assigns each lane to a section via `action: move`
4. Supervisor sends initial prompts to each lane

### Phase 2: Lane Execution (Sequential by Phase)

#### Phase 2a: Lane 0 (Backend/Infra)
- Starts first, builds project skeleton, Express server, Postgres schema, catalog seed, health endpoint
- Model: local Qwen3.6 (lightweight setup)
- Verifies: `npm run dev` starts, `GET /api/health` returns 200, `npx tsc --noEmit` clean
- Writes evidence to `runbook-evidence/l0-evidence.md`

#### Phase 2b: Lanes 1+2 (Shopper + Checkout) — Run in parallel after L0
- Lane 1: Reads L0 types/config, builds shopper agent, intent classifier, cart, orders, chat endpoint
- Lane 2: Reads L0 types/config, builds Playwright mock store, checkout flow, chat integration
- Models: L1 → Qwen Coder (llai03), L2 → ACE Step (llai02)
- Stagger launches by 15 seconds
- Each writes evidence to its `runbook-evidence/*.md`

#### Phase 2c: Lane 3 (MCP/UI) — Sequential after L1+L2
- Reads L1 and L2 agent outputs, wraps in MCP server, builds Next.js chat UI
- Model: Qwen Coder for MCP (l0-backend branch initially, then merges L1/L2 outputs)
- Verifies: MCP tools/list, UI renders, `npm test` passes, `npm run lint` clean
- Writes evidence to `runbook-evidence/l3-evidence.md`

### Phase 3: Verification & Integration
Supervisor validates all evidence files exist, verifies completion criteria met, merges branches, creates final commit on main.

### Phase 4: Completion
Supervisor pushes all branches, merges to main, verifies `npm test` and `npm run lint` pass on main branch.

## Completion Criteria
- [ ] All 4 evidence files present with verification commands passing
- [ ] `npm run dev` starts both servers
- [ ] `GET /api/health` returns 200
- [ ] `GET /api/products` returns 15+ products
- [ ] `POST /api/chat` processes intents and returns responses
- [ ] MCP `/mcp` endpoint lists 3 tools via `tools/list`
- [ ] Next.js UI renders chat interface
- [ ] `npm test` passes, `npm run lint` clean
- [ ] All branches pushed, main branch has final integrated code

## Failure Handling
- Lane fails → writes error details to evidence file, reports to supervisor
- Supervisor decides: retry lane with modified prompt, skip, or escalate
- No lane silently skips work

---

## Supervisor Initial Prompt
You are the supervisor for the TextCommerce Agent Kit autonomous build. Your job: coordinate 4 lane sessions, validate their work, and merge outputs. Do NOT do lane work yourself.

**Your first action:** Call `agent_manager` with `action: "list"` to discover all sessions. Then assign each lane to a section using `action: "move"`.

**Lane assignments:**
- L0 (Backend/Infra): worktree `text-commerce-agent`, branch `l0-backend`
- L1 (Shopper Agent): worktree `text-commerce-agent`, branch `l1-shopper`
- L2 (Checkout Agent): worktree `text-commerce-agent`, branch `l2-checkout`
- L3 (MCP/UI): worktree `text-commerce-agent`, branch `l3-mcp-ui`

**After assigning lanes, send each lane its initial prompt below. Start lanes sequentially with 15-second stagger.**

**Track progress** by reading lane evidence files at `runbook-evidence/l*-evidence.md`. Verify each lane meets its quality criteria before proceeding to the next phase.

**When all lanes complete:** Merge branches, verify `npm test` and `npm run lint` pass on main, push, and declare runbook complete.

## Lane 0 Initial Prompt
You are Lane 0: Backend and Infrastructure. Build the project skeleton for TextCommerce Agent Kit.

**Objective:** Create working project structure with Express API, PostgreSQL schema, product catalog, and health endpoint.

**Inputs:** None. Start from `text-commerce-agent/` on `main` branch.

**Outputs:**
- `package.json` with deps: express, pg, pino, zod, cors, helmet
- `tsconfig.json` with strict mode
- `.gitignore` (Node.js + Next.js standard)
- `src/server/index.ts` — Express app with health route, CORS, body parser, error middleware
- `src/server/routes/catalog.ts` — GET /api/products, GET /api/products/search
- `src/shared/types.ts` — Product, Order, CartItem interfaces
- `prisma/schema.prisma` — products table + orders table
- `prisma/seed.ts` — 15-20 realistic products
- `docker-compose.yml` — postgres + redis services
- `README.md` — project description, setup instructions
- `runbook-evidence/l0-evidence.md` — verification results

**Quality Criteria:**
- `npm install` succeeds
- `npx tsc --noEmit` compiles without errors
- `npm run dev` starts Express server
- `curl http://localhost:3000/api/health` returns 200 with JSON
- `docker compose up -d postgres redis` starts infrastructure

**Evidence format:** Write to `runbook-evidence/l0-evidence.md` with verification commands and outputs.

**Commit instruction:** When complete, commit all changes to branch `l0-backend` with message: "L0: Backend/Infra — project setup, express server, catalog API, postgres schema". Push to remote.

**Rules:** Do not summarize. Write files, verify, commit, push. Do not wait for approval.

## Lane 1 Initial Prompt
You are Lane 1: Shopper Agent. Build the NLU-powered shopper agent.

**Objective:** Implement intent classifier, cart management, order creation, and chat API endpoint.

**Inputs:** Read `src/shared/types.ts`, `package.json`, `docker-compose.yml` from L0 output on branch `l0-backend`.

**Outputs:**
- `src/agents/shopper/intent.ts` — intent classifier (search, buy, compare, order_status)
- `src/agents/shopper/cart.ts` — cart management (add, remove, view, clear)
- `src/agents/shopper/orders.ts` — order creation, persistence to Postgres
- `src/server/routes/chat.ts` — POST /api/chat endpoint processing user messages
- `test/agents/shopper/intent.test.ts` — intent tests
- `test/agents/shopper/cart.test.ts` — cart tests
- `test/agents/shopper/orders.test.ts` — order tests
- `runbook-evidence/l1-evidence.md` — verification results

**Quality Criteria:**
- Intent classifier handles all 4 intents correctly
- Cart add/remove/view works with session isolation
- Orders persist to PostgreSQL
- `POST /api/chat` with intent "search" returns ranked products
- `npm test` passes shopper tests
- Test coverage ≥75% on `src/agents/shopper/`

**Evidence format:** Write test outputs, coverage report path, and curl verification to `runbook-evidence/l1-evidence.md`.

**Commit instruction:** Commit to branch `l1-shopper` with message: "L1: Shopper Agent — intent detection, cart, orders, chat API". Push to remote.

**Rules:** Do not summarize. Write files, verify, commit, push. Use AI SDK for intent processing. Mock external APIs in tests.

## Lane 2 Initial Prompt
You are Lane 2: Checkout Agent. Build Playwright-based checkout automation.

**Objective:** Create mock e-commerce store, Playwright checkout flow, and chat integration.

**Inputs:** Read `src/shared/types.ts`, `package.json` from L0 output on branch `l0-backend`.

**Outputs:**
- `public/mock-store/index.html` — mock product page with add-to-cart buttons
- `src/agents/checkout/checkout.ts` — Playwright script (navigate, add cart, fill form, confirm)
- `src/agents/checkout/mock-payment.ts` — mock payment confirmation handler
- `src/server/routes/checkout.ts` — POST /api/checkout endpoint
- `test/agents/checkout/checkout.test.ts` — Playwright E2E tests
- `test/agents/checkout/checkout.test.ts` — mock store navigation tests
- `runbook-evidence/l2-evidence.md` — verification results

**Quality Criteria:**
- Playwright navigates to mock store page
- Playwright adds item to cart successfully
- Playwright fills checkout form with mock data
- Checkout flow returns order confirmation to chat
- `npm test` passes checkout tests
- `npx playwright test` passes E2E suite

**Evidence format:** Write Playwright test outputs, screenshots path, and curl verification to `runbook-evidence/l2-evidence.md`.

**Commit instruction:** Commit to branch `l2-checkout` with message: "L2: Checkout Agent — Playwright mock store, checkout flow, E2E tests". Push to remote.

**Rules:** Do not summarize. Write files, verify, commit, push. Install Playwright with deps in Dockerfile or README instructions.

## Lane 3 Initial Prompt
You are Lane 3: MCP Server and Chat UI. Build the MCP server and Next.js frontend.

**Objective:** Wrap shopper and checkout agents in MCP server, build Next.js chat UI, run integration tests.

**Inputs:** Read `src/agents/shopper/` from L1 branch `l1-shopper`, `src/agents/checkout/` from L2 branch `l2-checkout`, `src/shared/types.ts` from L0 branch `l0-backend`.

**Outputs:**
- `src/mcp/server.ts` — MCP server with 3 tools: searchProducts, createOrder, checkout
- `src/mcp/tools/search.ts` — searchProducts tool implementation
- `src/mcp/tools/order.ts` — createOrder tool implementation
- `src/mcp/tools/checkout.ts` — checkout tool implementation
- `src/ui/` — Next.js app with chat interface, product cards, order confirmations
- `test/integration/chat.test.ts` — integration test for chat agent
- `test/mcp/mcp.test.ts` — MCP tool discovery and invocation tests
- `README.md` — updated with demo walkthrough, screenshots, setup
- `runbook-evidence/l3-evidence.md` — verification results

**Quality Criteria:**
- MCP `/mcp` endpoint lists 3 tools via `tools/list`
- All 3 tools invocable and return correct results
- Next.js UI renders chat interface with message input
- Product cards and order confirmations render as structured UI elements
- `npm test` passes all tests
- `npm run lint` clean
- Responsive design (mobile viewport)

**Evidence format:** Write MCP tools/list JSON, `npm test --coverage` output, lint output, and UI verification to `runbook-evidence/l3-evidence.md`.

**Commit instruction:** Commit to branch `l3-mcp-ui` with message: "L3: MCP/UI — MCP server, Next.js chat UI, integration tests, polish". Push to remote.

**Rules:** Do not summarize. Write files, verify, commit, push. Use `@modelcontextprotocol/sdk` for MCP. Use Tailwind CSS for UI.
