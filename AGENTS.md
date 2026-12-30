# TextCommerce Agent Kit — AGENTS.md

This is a web application written using Node.js, Express, and Next.js.

## Project guidelines

- Use `npm test` when you are done with all changes and fix any pending issues
- Use `npm run lint` for code quality checks — fix all issues before committing
- Use `npm run dev` to run both the Express API and Next.js frontend
- All code must be TypeScript with strict mode enabled

### TypeScript guidelines

- **Always** use strict mode (`"strict": true` in tsconfig.json)
- **Never** use `any` — use `unknown` with type guards when the type is truly unknown
- **Always** annotate function return types explicitly
- **Never** use implicit `any` — enable `"noImplicitAny": true`
- Use `zod` for runtime validation of external inputs (API request bodies, query params)
- Define shared types in `src/shared/types.ts` — import them, don't duplicate

### Express API guidelines

- **Always** validate request bodies and query parameters before processing
- **Always** use structured logging (`pino` or `winston`) — never `console.log` in production paths
- **Never** use inline error handlers — use a centralized error middleware
- Organize routes by domain in `src/server/routes/` — one file per domain
- Use Express middleware for common concerns (cORS, body parsing, rate limiting)

### Next.js guidelines

- **Always** use the App Router (Next.js 14+) — no Pages Router
- **Always** use Tailwind CSS for styling — no inline styles, no CSS modules unless absolutely necessary
- **Never** use `@apply` when writing raw CSS — use Tailwind utility classes directly
- **Always** use server components by default — only use `"use client"` when interactivity is required
- **Never** use `dangerouslySetInnerHTML` — render data safely
- **Always** add unique DOM IDs to key elements (forms, buttons, cards) for testing and accessibility

### UI/UX & design guidelines

- **Produce clean, modern UI designs** with focus on usability and clarity
- Implement **subtle micro-interactions** — button hover effects, smooth transitions, loading spinners
- Ensure **clean typography, spacing, and layout balance**
- Focus on **delightful details** — empty states, error states, loading states
- Color-blind friendly indicators — use icons + color, not just color

### MCP Server guidelines

- **Always** use `@modelcontextprotocol/sdk` — never implement MCP protocol from scratch
- **Always** define tool schemas with `zod` for parameter validation
- **Always** return structured results matching the tool's `outputSchema`
- **Never** expose internal state or implementation details in tool responses
- Tools should be idempotent where possible — same inputs should produce same outputs

### Testing guidelines

- **Always** write tests alongside code — not after
- Use `vitest` for unit and integration tests
- Use `playwright` for E2E checkout flow tests
- Mock external dependencies (AI model API, database) in unit tests
- Never test against real AI model APIs in automated tests — use stubs or a test API key
- Aim for 75%+ overall coverage, 80%+ on agent logic modules

### Code Review Checklist

Before marking a milestone complete:

- [ ] TypeScript compiles without errors: `npx tsc --noEmit`
- [ ] All tests pass: `npm test`
- [ ] Lint passes: `npm run lint`
- [ ] No `console.log` in production code paths
- [ ] No `any` types — replaced with `unknown` or proper type guards
- [ ] README updated with any new setup steps
- [ ] No uncommitted test files or temporary artifacts
- [ ] git diff is clean except for intended changes

### What This Demonstrates

This project demonstrates hands-on proficiency with:
- TypeScript/Node.js full-stack development
- AI agent architecture (NLU, intent detection, tool use)
- MCP (Model Context Protocol) server implementation
- Playwright browser automation
- PostgreSQL data modeling and querying
- Next.js + Tailwind frontend development
- Test-driven development practices
- Clean architecture and modular code organization
