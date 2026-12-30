# TextCommerce Agent Kit — Coding Standards

> **Portfolio Demo Project** — Not a commercial product. Built to demonstrate TypeScript/Node.js proficiency for OneText job application purposes. MIT licensed.

---

## Key Principles

- **Clarity over cleverness**: TypeScript is readable first, concise second. Prefer explicit types and named functions over arrow functions with implicit returns.
- **Code is written for humans first, machines second**: Documentation, naming, and structure matter more than clever one-liners.
- **Fail fast, fail explicitly**: Always throw typed errors with meaningful messages. Never silently swallow errors.
- **One responsibility per module**: Each file owns a single concept. If a file grows beyond ~200 lines, split it.
- **Tests are first-class**: Every public function needs a test. 75%+ coverage is the floor, not a target to optimize for.
- **This is a demo**: Code must look production-quality but no production requirements apply. No auth, no scaling, no CI/CD.

---

## 1. Overview

These standards define the coding conventions and quality expectations for TextCommerce Agent Kit. This is a portfolio demo — code should be clean, readable, and reviewable. No production-grade requirements apply, but the code should look like production-quality TypeScript.

## 2. Coding Standards

### 2.1 TypeScript Style Guide

Follow [TS Style Guide](https://typescript-eslint.io/linting/) with the following specifics:

| Rule | Standard |
|---|---|
| Function names | `camelCase` |
| Module/file names | `camelCase.ts` for modules, `camelCase.test.ts` for tests |
| Type names | `PascalCase` for interfaces/types, `camelCase` for variable names |
| Constants | `UPPER_SNAKE_CASE` (module-level `const` primitives) |
| Arrow functions | Use for simple callbacks and single-expression returns |
| Named functions | Use for complex logic, exports, and when debugging call stacks matter |
| Optional chaining | Use `?.` instead of manual null checks |
| Nullish coalescing | Use `??` for default values, not `||` |
| String templates | Use template literals for interpolation, not `+` concatenation |
| Destructuring | Use for function parameters and imports when reading 2+ properties |

### 2.2 File Structure

```
text-commerce-agent/
├── src/
│   ├── server/
│   │   ├── index.ts              # Express app entry point
│   │   ├── routes/               # Route handlers by domain
│   │   │   ├── chat.ts           # POST /api/chat
│   │   │   ├── products.ts       # GET /api/products, search
│   │   │   └── orders.ts         # GET /api/orders/:id
│   │   ├── middleware/           # Express middleware
│   │   │   ├── error.ts          # Centralized error handler
│   │   │   └── logger.ts         # Structured logging
│   │   └── mcp/                  # MCP server
│   │       └── server.ts         # MCP tool definitions
│   ├── agents/                   # Agent logic
│   │   ├── shopper.ts            # Shopper agent (NLU, cart, orders)
│   │   └── checkout.ts           # Checkout agent (Playwright)
│   ├── products/                 # Product catalog
│   │   └── catalog.ts            # Mock catalog + search
│   ├── ui/                       # Next.js frontend
│   │   ├── app/                  # App Router pages
│   │   │   ├── page.tsx          # Chat UI
│   │   │   └── globals.css       # Tailwind styles
│   │   └── components/           # React components
│   │       └── ChatUI.tsx        # Main chat component
│   └── shared/
│       └── types.ts              # Shared TypeScript types
├── prisma/                       # Database schema
│   └── schema.prisma
├── tests/                        # Test files
│   ├── agents/                   # Agent unit tests
│   ├── server/                   # API integration tests
│   ├── mcp/                      # MCP tool tests
│   └── e2e/                      # Playwright E2E tests
├── package.json
├── tsconfig.json
└── README.md
```

### 2.3 Module Conventions

| Aspect | Rule |
|---|---|
| File naming | `camelCase.ts` for modules, `camelCase.test.ts` for tests |
| File header comment | First line is a `/** ... */` describing the module's responsibility |
| Public functions | Documented with JSDoc `@description`, `@param`, `@returns` |
| Private functions | Prefix with `_` or keep in closure, no JSDoc needed |
| Type exports | Use `export interface` or `export type` — never export `any` |
| Init function | Must handle errors gracefully — never crash on startup |
| Error types | Custom error classes extending `Error` with typed `name` property |

### 2.4 Express API Conventions

| Aspect | Rule |
|---|---|
| Route handlers | One handler per endpoint, no inline logic — delegate to service functions |
| Request validation | Use `zod` for all request body and query parameter validation |
| Response format | Always return `{ success: boolean, data?: T, error?: string }` |
| Error handling | Use centralized error middleware — never `try/catch` in route handlers |
| Middleware order | Body parser → Logger → Routes → Error handler |
| Async handlers | Use `asyncHandler` wrapper to catch promise rejections |

### 2.5 Next.js Conventions

| Aspect | Rule |
|---|---|
| Component style | Function components with named exports |
| Props | Define as `interface` with JSDoc, use `React.FC` only when `children` needed |
| Server vs Client | Default to server components — only add `"use client"` when interactivity required |
| Data fetching | Use server-side `fetch` or Server Actions — no client-side data fetching in server components |
| Styling | Tailwind utility classes only — no CSS modules, no inline styles |
| File naming | `page.tsx` for routes, `ComponentName.tsx` for components, `useHook.ts` for hooks |

### 2.6 Database Conventions

| Aspect | Rule |
|---|---|
| Schema naming | Singular table names (`product`, `order`), plural column names for arrays |
| Column naming | `snake_case` for columns, `camelCase` for TypeScript interfaces |
| Prisma | Use Prisma Client for type-safe database access — no raw SQL in application code |
| Migrations | Run `prisma migrate dev` after schema changes — never edit migrated SQL manually |
| Indexes | Index on foreign keys and frequently queried columns |
| Seed data | Use Prisma seed scripts — never hardcoded in migration files |

### 2.7 Error Handling Convention

Always throw typed errors with meaningful messages. Define custom error classes:

```typescript
class AgentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AgentError';
  }
}

class NotFoundError extends Error {
  constructor(resource: string, id: string) {
    super(`${resource} not found: ${id}`);
    this.name = 'NotFoundError';
  }
}
```

Use `Error` subclasses for expected failures. Use `throw new Error()` for programmer errors. Never return `null` or `undefined` — use proper error types or Option/Monad patterns.

### 2.8 Naming Conventions

| Element | Convention | Example |
|---|---|---|
| Module | `camelCase` | `shopperAgent`, `checkoutAgent` |
| Function | `camelCase` | `searchProducts`, `createOrder` |
| Type/Interface | `PascalCase` | `Product`, `OrderItem`, `AgentResponse` |
| Environment variable | `UPPER_SNAKE_CASE` | `DATABASE_URL`, `ANTHROPIC_API_KEY` |
| File | `camelCase` | `shopperAgent.ts`, `chatUI.test.ts` |
| Directory | `camelCase` | `server/routes`, `agents/checkout` |
| Test file | `camelCase.test.ts` | `shopper.test.ts`, `mcpServer.test.ts` |

### 2.9 Accessibility in Code

- **Status indicators must include text labels** — Never convey status by color alone. Every status badge uses both a color class and a text label (e.g., `class="text-green-600" aria-label="Healthy"`).
- **React components must have proper ARIA attributes** — `aria-live="polite"` for auto-updating regions, `role="status"` for status badges, `aria-label` on interactive elements.
- **Error messages should be human-readable and actionable** — Return descriptive messages: `"Product search failed — no results matched your query"` not `"search_error"`.

### 2.10 Logging Conventions

| Level | Usage |
|---|---|
| `info` | Successful API requests, agent tool invocations, order creation |
| `warn` | Degraded agent performance, retry attempts, cache misses |
| `error` | Unhandled exceptions, database connection failures, Playwright crashes |
| `debug` | Internal agent state, query execution details (development only) |

Use structured logging (JSON format) with: timestamp, level, message, and contextual fields (userId, orderId, agentName). Never log API keys or sensitive data.

## 3. Code Quality Requirements

### 3.1 Mandatory Rules

All of the following must be true for code to be reviewable:

| # | Rule | Enforcement |
|---|---|---|
| 1 | All public functions have JSDoc | Manual review |
| 2 | All types are explicitly annotated (no `any`) | TypeScript compiler (`"strict": true`) |
| 3 | No hardcoded values in business logic | Use constants or config |
| 4 | No `console.log` in production paths | ESLint rule (`no-console`) |
| 5 | No commented-out code | Remove during review |
| 6 | No unused imports or variables | TypeScript compiler + ESLint |
| 7 | Prettier format passes | `npx prettier --check` |
| 8 | All tests pass | `npm test` (required) |

### 3.2 Recommended Rules

| # | Rule | Enforcement |
|---|---|---|
| 1 | ESLint passes with zero warnings | `npm run lint` |
| 2 | No nested conditionals deeper than 3 levels | Code review |
| 3 | Module files never exceed 200 lines | Code review |
| 4 | Test files have 1:1 ratio with source files | Code review |
| 5 | Each file has a one-line JSDoc summary | Code review |

## 4. Definition of Done

A feature or module is "done" when ALL of the following are true:

### 4.1 Code Complete

| # | Requirement | Status |
|---|---|---|
| 1 | TypeScript compiles without errors: `npx tsc --noEmit` | Not done |
| 2 | Code is formatted: `npx prettier --write` shows no changes | Not done |
| 3 | All public functions have JSDoc | Not done |
| 4 | Module has header comment describing its responsibility | Not done |
| 5 | No dead code, no commented-out code, no `console.log` | Not done |

### 4.2 Tests Complete

| # | Requirement | Status |
|---|---|---|
| 1 | Unit tests for all public functions exist and pass | Not done |
| 2 | Integration tests for key user flows | Not done |
| 3 | MCP tool tests prove tool discovery and invocation | Not done |
| 4 | Coverage meets target: 75%+ overall | Not done |
| 5 | Tests are deterministic (no flaky timing dependencies) | Not done |

### 4.3 Documentation Complete

| # | Requirement | Status |
|---|---|---|
| 1 | README updated with feature description | Not done |
| 2 | Feature explained in implementation plan with status updated | Not done |
| 3 | Demo walkthrough updated if the feature changes user experience | Not done |
| 4 | README includes project purpose, tech stack, and setup instructions | Not done |
| 5 | README includes "What This Demonstrates" section listing skills | Not done |

### 4.4 Review Checklist

When reviewing a feature at milestone completion:

1. Run `npx tsc --noEmit` — if any errors, fix before review
2. Run `npm test` — if any test fails, fix before review
3. Run `npm run lint` — if any warnings, fix before review
4. Verify all Definition of Done criteria above are satisfied
5. Update `implementation-plan.md` with completion timestamp
6. If issues found, fix and repeat steps 1-5
7. If all checks pass, mark milestone as complete
