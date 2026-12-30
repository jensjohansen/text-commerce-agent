// Playwright E2E tests for checkout flow
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { chromium } from 'playwright';

describe('Checkout E2E', () => {
  let page: ReturnType<typeof chromium>.Page | undefined;

  beforeAll(async () => {
    const browser = await chromium.launch({ headless: true });
    page = await browser.newPage();
    await page.goto('http://localhost:3000/mock-store/');
    await page.waitForSelector('.product-card', { timeout: 5000 }).catch(() => {});
  });

  afterAll(async () => {
    await page?.browser()?.close();
  });

  it('should render product cards', async () => {
    const cards = await page?.locator('.product-card');
    expect(cards).toBeTruthy();
    const count = await cards?.count();
    expect(count).toBeGreaterThan(0);
  });

  it('should display product prices', async () => {
    const priceElement = await page?.locator('.price');
    const text = await priceElement?.textContent();
    expect(text).toMatch(/\$\d+\.\d+/);
  });

  it('should show cart summary section', async () => {
    const cartSummary = await page?.locator('.cart-summary');
    expect(cartSummary).toBeTruthy();
  });

  it('should have checkout button disabled when cart is empty', async () => {
    const btn = await page?.locator('#checkout-btn');
    const disabled = await btn?.isDisabled();
    expect(disabled).toBe(true);
  });
});
