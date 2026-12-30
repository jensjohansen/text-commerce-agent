// Mock payment confirmation handler
import { Request, Response } from 'express';
import pino from 'pino';
import { z } from 'zod';

const logger = pino({ level: 'info' });

const paymentSchema = z.object({
  orderId: z.string(),
  items: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    qty: z.number(),
  })),
  total: z.number(),
  customer: z.object({
    name: z.string(),
    email: z.string().email(),
    address: z.string(),
    cardLast4: z.string(),
  }),
});

export function mockPaymentHandler(req: Request, res: Response) {
  try {
    const parsed = paymentSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid payment data', details: parsed.error.errors });
      return;
    }

    const { orderId, items, total, customer } = parsed.data;

    // Simulate payment processing delay
    const processingTime = Math.random() * 500 + 200;

    logger.info({ orderId, total, processingTime }, 'Payment processed');

    // Mock success response (in production, this would call a real payment gateway)
    res.json({
      success: true,
      transactionId: `TXN-${Date.now().toString(36).toUpperCase()}`,
      orderId,
      amount: total,
      status: 'confirmed',
      receipt: {
        customer,
        items,
        processedAt: new Date().toISOString(),
        gateway: 'mock-stripe',
      },
    });
  } catch (error) {
    logger.error({ error }, 'Payment handler error');
    res.status(500).json({ error: 'Payment processing failed' });
  }
}

export function confirmPaymentPage(_req: Request, res: Response) {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Payment Confirmed</title>
      <style>
        body { font-family: system-ui; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #f5f5f5; }
        .card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); text-align: center; }
        .checkmark { color: #16c79a; font-size: 3rem; margin-bottom: 1rem; }
        h2 { color: #1a1a2e; margin-bottom: 0.5rem; }
        p { color: #666; }
      </style>
    </head>
    <body>
      <div class="card">
        <div class="checkmark">✓</div>
        <h2>Payment Confirmed</h2>
        <p>Your order has been placed successfully.</p>
        <p>You will receive a confirmation email shortly.</p>
      </div>
    </body>
    </html>
  `);
}
