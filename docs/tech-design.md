# TextCommerce Agent Kit — Technical Design

> **Portfolio Demo Project** — Not a commercial product. Built to demonstrate TypeScript/Node.js proficiency for OneText job application purposes. MIT licensed.

---

## 1. Overview

This document specifies the architecture, design decisions, tech stack, and implementation plan for TextCommerce Agent Kit. It serves as a reference for code review and a demonstration of architectural reasoning for TypeScript/Node.js/AI agent development.

## 2. Architecture

### 2.1 High-Level Architecture

```mermaid
graph TD
    subgraph UI["Next.js Chat UI"]
        direction LR
        CH[Chat Interface] --> PR[Product Cards]
        PR --> OC[Order Confirmation]
    end

    UI -->|REST API| API[Express/Node.js API Server]

    subgraph Agents["Agent Layer"]
        direction TB
        SA[Shopper Agent]
        CA[Checkout Agent]
    end

    API --> SA
    API --> CA

    subgraph MCP["MCP Server"]
        direction LR
        ML[Tools List] --> SE[searchProducts]
        SE --> CR[createOrder]
        CR --> CO[checkout]
    end

    SA --> MCP
    CA --> MCP

    subgraph Data["Persistence Layer"]
        PG[(PostgreSQL)]
        RD[(Redis)]
    end

    SA --> PG
    CA --> RD
```

### 2.2 Data Flow

```mermaid
graph LR
    subgraph User
        CH[Chat UI]
    end
    subgraph Server
        API[Express API]
        SA[Shopper Agent]
        CA[Checkout Agent]
    end
    subgraph Tools
        MCP[MCP Server]
        PL[Playwright]
    end
    subgraph Storage
        DB[(PostgreSQL)]
        RC[(Redis Cache)]
    end

    CH -->|POST /chat| API
    API --> SA
    SA -->|searchProducts| MCP
    SA -->|createOrder| MCP
    SA -->|checkout| CA
    CA --> PL
    SA --> PG
    CA --> RC
```

### 2.3 Process Model

| Component | Technology | Responsibility |
|---|---|---|
| API Server | Express/Node.js (latest LTS) | HTTP routes, request handling, auth (basic) |
| Shopper Agent | Vercel AI SDK / Claude SDK | NLU, product search, cart, order creation |
| Checkout Agent | Playwright | Browser-based checkout simulation |
| MCP Server | @modelcontextprotocol/sdk | Tool discovery and invocation |
| Frontend | Next.js 14+ (App Router) | Chat UI, product cards, order confirmation |
| Database | PostgreSQL 15+ | Product catalog, orders |
| Cache | Redis | Session state, rate limiting |

### 2.4 Key Patterns

| Pattern | Where | Purpose |
|---|---|---|
| MCP Protocol | MCP Server | Standard agent-to-agent tool interface |
| NLU Intent Detection | Shopper Agent | Classify user messages (search, buy, status) |
| Playwright Automation | Checkout Agent | Simulate browser checkout flow |
| REST API | Express routes | Client-server communication |
| In-Memory Cache | Redis | Session state, rate limiting |

## 3. Tech Stack

| Component | Choice | Rationale |
|---|---|---|
| Language | TypeScript (strict mode) | OneText's primary language |
| Runtime | Node.js LTS | OneText's backend runtime |
| Framework | Express.js | Lightweight, proven, standard for Node.js APIs |
| Frontend | Next.js 14+ (App Router) | OneText's frontend stack |
| Styling | Tailwind CSS | OneText's UI framework |
| AI SDK | Vercel AI SDK + Claude SDK | OneText mentions Anthropic models |
| Browser Automation | Playwright | OneText lists Playwright explicitly |
| MCP | @modelcontextprotocol/sdk | OneText lists MCP as part of their stack |
| Database | PostgreSQL | OneText's primary database |
| Cache | Redis | OneText's caching layer |
| Testing | Vitest | Standard for TypeScript projects |

## 4. Non-Functional Requirements

| NFR | Requirement |
|---|---|
| Performance | Demo runs on a laptop. No scale testing needed. |
| Simplicity | Single-process, single database. No microservices sprawl. |
| Code Quality | TypeScript strict mode, clean module boundaries, documented functions |
| Observability | Structured logging on all API requests |
| Security | No real payments, no real websites, no user data persistence beyond orders |

## 5. Important Technical Decisions (ITDs)

### ITD-01: Simulated Product Catalog (Strategic)

| Item | Detail |
|---|---|
| **Problem** | Use real product data or mock catalog? |
| **Options** | (A) Real product data via API — more realistic, requires external API keys. (B) Mock catalog — self-contained, fast, focuses on agent logic. |
| **Decision** | (B) Mock catalog with 10-20 realistic products. |
| **Rationale** | This is a portfolio demo. External API dependencies add setup friction and rate limit risks. A well-crafted mock catalog is sufficient to demonstrate agent capabilities. |

### ITD-02: Vercel AI SDK + Claude (Strategic)

| Item | Detail |
|---|---|
| **Problem** | Which AI SDK and models for the shopper agent? |
| **Options** | (A) Vercel AI SDK + Anthropic Claude — matches OneText's stack. (B) OpenAI SDK — more common, but misaligned with OneText. (C) Custom NLU — reinventing, more code, less realistic. |
| **Decision** | (A) Vercel AI SDK + Anthropic Claude. |
| **Rationale** | OneText explicitly lists Vercel AI SDK and Anthropic Claude in their stack. Using the same tools demonstrates fluency with their exact choices. |

### ITD-03: Playwright for Checkout Simulation (High)

| Item | Detail |
|---|---|
| **Problem** | How to simulate the checkout agent's browser automation? |
| **Options** | (A) Playwright against a mock site — realistic, demonstrates the skill they want. (B) Mock the entire checkout flow — simpler, but doesn't show browser automation. (C) Playwright against a real site — risky, unreliable, not demo-worthy. |
| **Decision** | (A) Playwright against a mock site served locally. |
| **Rationale** | Demonstrates Playwright fluency (which OneText explicitly wants) without relying on external websites. A simple mock HTML page serves as the "store." |

### ITD-04: MCP via @modelcontextprotocol/sdk (High)

| Item | Detail |
|---|---|
| **Problem** | Which MCP implementation to use? |
| **Options** | (A) @modelcontextprotocol/sdk — official, well-maintained, handles protocol. (B) Custom MCP server — reinventing, more bugs. |
| **Decision** | (A) @modelcontextprotocol/sdk. |
| **Rationale** | OneText lists MCP as part of their stack. Using the official SDK demonstrates familiarity with the standard protocol, not a custom implementation. |

### ITD-05: Single-Process Architecture (Medium)

| Item | Detail |
|---|---|
| **Problem** | Monolith vs. microservices for the demo? |
| **Options** | (A) Single process — Express serves API, agents, and MCP server. (B) Separate services — more realistic, but more setup complexity. |
| **Decision** | (A) Single process. |
| **Rationale** | OneText values MVP-first thinking. A single process demonstrates that small teams can ship real value without infrastructure sprawl. |

## 6. Acceptance Criteria for Implementation

| ID | Acceptance Criterion |
|---|---|
| AC-1 | `npm run dev` starts the development server without errors |
| AC-2 | Chat UI renders and accepts user messages |
| AC-3 | Shopper Agent responds to search, buy, and status queries |
| AC-4 | Checkout Agent simulates a full checkout flow |
| AC-5 | MCP tools are discoverable and invocable |
| AC-6 | Product catalog stores and retrieves products from PostgreSQL |
| AC-7 | Tests pass: `npm test` |
| AC-8 | README includes setup instructions and demo walkthrough |
| AC-9 | No real payments, no real websites, no user data beyond orders |

## 7. Architecture Evolution

If this were a production system, the following enhancements would be added:

- **Real SMS integration** — Twilio or similar for actual text message handling
- **Payment gateway** — Stripe integration for real checkout
- **Real browser automation** — Proxy rotation, residential proxies for reliable checkout on real e-commerce sites
- **User accounts** — Auth, order history, saved addresses
- **Monitoring** — OpenTelemetry for request tracing, agent execution metrics
- **CI/CD** — Automated testing and deployment pipeline
- **Scaling** — Horizontal scaling of agent processes, database replication
