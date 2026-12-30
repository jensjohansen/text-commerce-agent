// Checkout API route
import { Router, Request, Response } from 'express';
import pino from 'pino';
import { z } from 'zod';
import { mockPaymentHandler } from '../checkout/mock-payment';

const logger = pino({ level: 'info' });
const router = Router();

const checkoutSchema = z.object({
  items: z.array(z.object({
    id: z.string(),
    name: z.string(),
    price: z.number(),
    qty: z.number(),
  })),
  customer: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    address: z.string().min(1),
    city: z.string().min(1),
    zip: z.string().min(1),
    cardLast4: z.string(),
  }),
});

// POST /api/checkout
router.post('/checkout', async (req: Request, res: Response) => {
  try {
    const parsed = checkoutSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid checkout data', details: parsed.error.errors });
      return;
    }

    const { items, customer } = parsed.data;
    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}`;

    // Process mock payment
    const paymentResult = mockPaymentHandler(
      { body: { orderId, items, total, customer } } as unknown as Request,
      { json: (data) => data } as unknown as Response
    );

    const response = `Checkout completed!\n\nOrder: ${orderId}\nTotal: $${total.toFixed(2)}\nItems: ${items.map((i) => `${i.name} x${i.qty}`).join(', ')}\nConfirmation sent to ${customer.email}`;

    res.json({
      success: true,
      orderId,
      total,
      message: response,
      confirmationUrl: '/confirmation',
    });
  } catch (error) {
    logger.error({ error }, 'Checkout error');
    res.status(500).json({ error: 'Checkout failed' });
  }
});

export { router as checkoutRouter };
