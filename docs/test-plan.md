# TextCommerce Agent Kit — Test Plan

> **Portfolio Demo Project** — Not a commercial product. Built to demonstrate TypeScript/Node.js proficiency for OneText job application purposes. MIT licensed.

---

## 1. Overview

This test plan defines the testing strategy for TextCommerce Agent Kit. It covers unit tests, integration tests, and review procedures. The goal is meaningful test coverage with cases that prove each feature works correctly.

## 2. Testing Strategy

### 2.1 Test Levels

| Level | Scope | Tool | Target |
|---|---|---|---|
| Unit | Single module functions | Vitest | Core agent logic, catalog search |
| Integration | Multi-module flows (chat → agent → response) | Vitest + Supertest | Key user journeys |
| E2E | Playwright browser tests | Playwright | Checkout flow |
| MCP | Tool discovery and invocation | Vitest + MCP SDK | MCP compliance |

### 2.2 Test Categories

#### Unit Tests

Test individual module functions in isolation.

| Module | Test Focus |
|---|---|
| Catalog search | Returns products matching query, ranked by relevance |
| Shopper Agent — intent classifier | Correctly classifies: search, buy, compare, order_status |
| Shopper Agent — cart | Add item, remove item, view items, empty cart |
| Shopper Agent — order creation | Creates order with correct items, returns confirmation |
| Shopper Agent — edge cases | Out of stock, invalid quantity, ambiguous request |
| Checkout Agent | Playwright mock flow: navigate, add to cart, fill form, confirm |
| MCP Server | Tools listed, tools invoked, tools return correct types |

#### Integration Tests

Test multi-module flows end-to-end.

| Scenario | Steps | Expected Result |
|---|---|---|
| Chat flow | POST /api/chat with search query | Agent returns product list |
| Order flow | POST /api/chat "buy product 3" | Order created, confirmation returned |
| Checkout flow | POST /api/chat "checkout order 1" | Checkout agent simulates browser, returns confirmation |
| MCP invocation | Call MCP tool `searchProducts(query)` | Returns ranked product list |

#### Playwright E2E Tests

Test the checkout agent's browser automation.

| Test | Steps | Expected Result |
|---|---|---|
| Mock store navigation | Playwright opens mock store page | Page loads, product visible |
| Add to cart | Click "Add to Cart" on a product | Cart count increments |
| Fill checkout form | Fill name, address, card fields | Form submits without errors |
| Mock payment confirmation | Click "Pay" button | Confirmation page displayed |

### 3. Coverage Targets

| Category | Target |
|---|---|
| Shopper Agent modules | 80%+ |
| Checkout Agent modules | 70%+ (Playwright tests are inherently slower) |
| MCP Server modules | 80%+ |
| Overall | 75%+ |

## 3. Test Environment

### 3.1 Infrastructure

All tests run against local development PostgreSQL and Redis.

| Resource | Configuration |
|---|---|
| Database | PostgreSQL 15 (local, Docker or k8s) |
| Test Database | `textcommerce_test` (separate from development) |
| Cache | Redis (local, in-memory for tests) |
| AI Model | Claude (test API key) |

### 3.2 Test Setup

```bash
# Setup test database
npm run db:migrate -- --env test

# Run all tests
npm test

# Run with coverage report
npm test -- --coverage
```

### 3.3 Test Data

#### Mock Products

| ID | Name | Price | Category |
|---|---|---|---|
| 1 | Anker Wireless Earbuds | $29.99 | Electronics |
| 2 | Sony Wireless Earbuds | $49.99 | Electronics |
| 3 | Apple AirPods (2nd Gen) | $99.99 | Electronics |
| 4 | Samsung Galaxy Buds | $59.99 | Electronics |
| 5 | Bose QuietComfort Earbuds | $149.99 | Electronics |
| 6 | Cotton T-Shirt | $19.99 | Clothing |
| 7 | Denim Jeans | $49.99 | Clothing |
| 8 | Running Shoes | $79.99 | Footwear |
| 9 | Leather Belt | $24.99 | Accessories |
| 10 | Wool Scarf | $29.99 | Accessories |
| 11 | USB-C Hub (7-in-1) | $34.99 | Electronics |
| 12 | Laptop Stand | $39.99 | Electronics |
| 13 | Mechanical Keyboard | $69.99 | Electronics |
| 14 | Wireless Mouse | $24.99 | Electronics |
| 15 | 4K Monitor (27 inch) | $299.99 | Electronics |

#### Mock Checkout Data

| Field | Value |
|---|---|
| Name | John Test |
| Address | 123 Test Street, Test City, CA 90001 |
| Card | 4111 1111 1111 1111 (Visa test number) |
| Expiry | 12/28 |
| CVV | 123 |

## 4. Property-Based Testing

| Property | Specification |
|---|---|
| Cart consistency | Given N add/remove operations, the cart state matches expected items |
| Order totals | Given a set of items, the order total equals sum of item prices |
| MCP tool contracts | Given valid tool parameters, the tool returns the expected shape |

## 5. Test Scripts

### 5.1 Quick Smoke Test

```bash
# Run all tests
npm test

# Run with coverage report
npm test -- --coverage
```

### 5.2 E2E Checkout Test

```bash
# Run only Playwright E2E tests
npx playwright test
```

### 5.3 MCP Tool Test

```bash
# Run MCP-specific tests
npm test -- --grep mcp
```
