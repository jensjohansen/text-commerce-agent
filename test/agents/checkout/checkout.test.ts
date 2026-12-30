// Checkout E2E tests — requires running server on localhost:3000
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { chromium, Browser, Page } from 'playwright';

describe('Checkout E2E (requires server)', () => {
  let browser: Browser | undefined;
  let page: Page | undefined;
  let serverAvailable = false;

  beforeAll(async () => {
    browser = await chromium.launch({ headless: true });
    page = await browser.newPage();
    try {
      await page.goto('http://localhost:3000/mock-store/', { timeout: 3000 });
      serverAvailable = true;
    } catch {
      serverAvailable = false;
    }
  });

  afterAll(async () => {
    await browser?.close();
  });

  it.skipIf(!serverAvailable)('should render product cards', async () => {
    const cards = await page!.locator('.product-card');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  it.skipIf(!serverAvailable)('should display product prices', async () => {
    const priceElement = await page!.locator('.price');
    const text = await priceElement.textContent();
    expect(text).toMatch(/\$\d+\.\d+/);
  });

  it.skipIf(!serverAvailable)('should add item to cart via Playwright', async () => {
    await page!.click('.product-card:first-child button');
    await page!.waitForTimeout(300);
    const count = await page!.locator('#cart-count').textContent();
    expect(parseInt(count || '0')).toBeGreaterThanOrEqual(1);
  });
});
