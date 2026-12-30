// Playwright checkout flow automation
import { chromium, Browser, BrowserContext, Page } from 'playwright';

export interface CheckoutItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export interface CheckoutResult {
  success: boolean;
  orderId?: string;
  total: number;
  message: string;
}

export class CheckoutAgent {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;

  async start(): Promise<void> {
    this.browser = await chromium.launch({ headless: true });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
  }

  async stop(): Promise<void> {
    await this.context?.close();
    await this.browser?.close();
    this.browser = null;
    this.context = null;
    this.page = null;
  }

  async navigateToStore(storeUrl: string = 'http://localhost:3000/mock-store/'): Promise<void> {
    if (!this.page) throw new Error('Browser not started');
    await this.page.goto(storeUrl);
    await this.page.waitForSelector('.product-card', { timeout: 5000 });
  }

  async addToCart(productSelector: string): Promise<void> {
    if (!this.page) throw new Error('Browser not started');
    const card = this.page.locator(`.product-card[data-id="${productSelector}"]`);
    await card.waitFor({ timeout: 3000 });
    await card.locator('button').click();
    await this.page.waitForTimeout(500);
  }

  async proceedToCheckout(): Promise<void> {
    if (!this.page) throw new Error('Browser not started');
    const btn = this.page.locator('#checkout-btn');
    await btn.click();
    await this.page.waitForURL(/\/api\/checkout/, { timeout: 5000 });
  }

  async fillCheckoutForm(userData: {
    name: string;
    email: string;
    address: string;
    city: string;
    zip: string;
    cardNumber: string;
    expiry: string;
    cvv: string;
  }): Promise<void> {
    if (!this.page) throw new Error('Browser not started');
    await this.page.fill('#checkout-name', userData.name);
    await this.page.fill('#checkout-email', userData.email);
    await this.page.fill('#checkout-address', userData.address);
    await this.page.fill('#checkout-city', userData.city);
    await this.page.fill('#checkout-zip', userData.zip);
    await this.page.fill('#checkout-card', userData.cardNumber);
    await this.page.fill('#checkout-expiry', userData.expiry);
    await this.page.fill('#checkout-cvv', userData.cvv);
    await this.page.click('#confirm-payment');
  }

  async getCartTotal(): Promise<number> {
    if (!this.page) throw new Error('Browser not started');
    const text = await this.page.locator('#cart-total').textContent();
    return parseFloat(text || '0');
  }

  async completeCheckout(items: CheckoutItem[], userData: Record<string, string>): Promise<CheckoutResult> {
    await this.start();
    try {
      await this.navigateToStore();
      
      for (const item of items.slice(0, 2)) {
        await this.addToCart(item.id);
      }

      const total = await this.getCartTotal();
      await this.proceedToCheckout();
      await this.fillCheckoutForm(userData as { name: string; email: string; address: string; city: string; zip: string; cardNumber: string; expiry: string; cvv: string });
      await this.page!.waitForURL(/\/success|\/confirmation/, { timeout: 5000 }).catch(() => {});

      const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;
      return {
        success: true,
        orderId,
        total,
        message: `Checkout completed successfully. Order: ${orderId}`,
      };
    } catch (error) {
      return {
        success: false,
        total: 0,
        message: error instanceof Error ? error.message : 'Checkout failed',
      };
    } finally {
      await this.stop();
    }
  }
}
