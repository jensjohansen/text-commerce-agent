<p align="center">
  <img src="https://jensjohansen.github.io/text-commerce-agent/images/tc-logo.svg" alt="TextCommerce Logo" width="150" height="150" />
</p>

# TextCommerce Agent Kit

A text-based commerce agent with MCP exposure, shopper/checkout agents, and Next.js chat UI.

## Quick Links

| Section | Link |
|---------|------|
| [Product Requirements](PRD.md) | PRD.md |
| [Technical Design](tech-design.md) | tech-design.md |
| [Implementation Plan](implementation-plan.md) | implementation-plan.md |
| [Test Plan](test-plan.md) | test-plan.md |
| [Coding Standards](coding-standards.md) | coding-standards.md |
| [Branding Guide](branding-guide.md) | branding-guide.md |
| [Code Reviews](reviews/) | reviews/ |

## Architecture Overview

```mermaid
graph TD
    UI[Next.js + Tailwind UI] --> API[Express.js API Server]
    API --> Shopper[Shopper Agent]
    API --> Checkout[Checkout Agent]
    API --> MCP[MCP Server]
    Shopper --> DB[(PostgreSQL)]
    Checkout --> DB
    MCP --> DB
    Shopper --> Cache[(Redis)]
```

## Skills Demonstrated

| Skill | Evidence |
|-------|----------|
| AI Agent Development | Multi-step agents, MCP tool definitions, stateful agent workflows |
| Full-Stack Engineering | TypeScript, Node.js, Express.js, Next.js, Tailwind, PostgreSQL |
| Browser Automation | Playwright-based checkout simulation |
| System Architecture | Event-driven design, agent routing, tool exposure via MCP |
| Open Source | MIT license, comprehensive documentation |

---

**Portfolio Demo** — Built to demonstrate AI agent architecture and full-stack engineering. MIT licensed.
