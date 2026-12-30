// Chat API endpoint for shopper agent
import { Router, Request, Response } from 'express';
import pino from 'pino';
import { z } from 'zod';
import { prisma } from '../../shared/db';
import { classifyIntent, Intent } from '../shopper/intent';
import { CartManager } from '../shopper/cart';
import { createOrder } from '../shopper/orders';

const logger = pino({ level: 'info' });
const router = Router();

const chatSchema = z.object({
  message: z.string().min(1).max(500),
  sessionId: z.string().min(1).max(100),
});

const cartManager = new CartManager();

router.post('/chat', async (req: Request, res: Response) => {
  try {
    const parsed = chatSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid request', details: parsed.error.errors });
      return;
    }

    const { message, sessionId } = parsed.data;
    const intentResult = classifyIntent(message);

    switch (intentResult.intent) {
      case 'search': {
        const products = await prisma.product.findMany({
          where: { available: true },
          take: 5,
          orderBy: [{ rating: 'desc' }, { name: 'asc' }],
        });

        const response = `I found some great options for you:\n\n${products
          .map(
            (p) =>
              `- **${p.name}** - $${p.price.toFixed(2)} (Rating: ${p.rating?.toFixed(1)}/5) - ${p.description}`,
          )
          .join('\n')}\n\nType "buy [product name]" to add to cart!`;

        await saveMessage(sessionId, 'assistant', response, 'text');
        res.json({ message: { content: response, type: 'text', sessionId } });
        break;
      }

      case 'buy': {
        // Extract product name from entities or message
        const productName = intentResult.entities.product || '';
        const product = await prisma.product.findFirst({
          where: {
            name: { contains: productName, mode: 'insensitive' },
            available: true,
          },
        });

        if (!product) {
          await saveMessage(sessionId, 'assistant', `Sorry, I couldn't find "${productName}" in our catalog. Try "search [product]" to browse.`, 'text');
          res.json({ message: { content: `Product not found: ${productName}`, type: 'text', sessionId } });
          break;
        }

        const cart = cartManager.addItem(sessionId, {
          productId: product.id,
          name: product.name,
          price: product.price,
        });

        const response = `Added **${product.name}** ($${product.price.toFixed(2)}) to your cart.\n\nCurrent cart:\n${cart.items.map((i) => `- ${i.name} x${i.quantity} - $${(i.price * i.quantity).toFixed(2)}`).join('\n')}\n\n**Total: $${cartManager.getCartTotal(sessionId).toFixed(2)}**`;

        await saveMessage(sessionId, 'assistant', response, 'product_card');
        res.json({ message: { content: response, type: 'product_card', sessionId } });
        break;
      }

      case 'order_status': {
        const orderId = intentResult.entities.orderId;
        if (orderId) {
          const order = await prisma.order.findFirst({
            where: { id: orderId },
          });

          if (order) {
            const response = `Order **${order.id}** is currently **${order.status}**. Total: $${order.total.toFixed(2)}.`;
            await saveMessage(sessionId, 'assistant', response, 'order_confirmation');
            res.json({ message: { content: response, type: 'order_confirmation', sessionId } });
            break;
          }
        }

        const userOrders = await prisma.order.findMany({
          where: { sessionId },
          orderBy: { createdAt: 'desc' },
          take: 3,
        });

        if (userOrders.length === 0) {
          const response = "You don't have any orders yet. Try searching for products first!";
          await saveMessage(sessionId, 'assistant', response, 'text');
          res.json({ message: { content: response, type: 'text', sessionId } });
          break;
        }

        const response = `Your recent orders:\n${userOrders.map((o) => `- **${o.id}** — $${o.total.toFixed(2)} (${o.status})`).join('\n')}`;
        await saveMessage(sessionId, 'assistant', response, 'order_confirmation');
        res.json({ message: { content: response, type: 'order_confirmation', sessionId } });
        break;
      }

      default: {
        const response = "I can help you search for products, add items to cart, or check order status. Try saying 'search for headphones' or 'buy keyboard'!";
        await saveMessage(sessionId, 'assistant', response, 'text');
        res.json({ message: { content: response, type: 'text', sessionId } });
      }
    }
  } catch (error) {
    logger.error({ error }, 'Chat endpoint error');
    res.status(500).json({ error: 'Internal server error' });
  }
});

async function saveMessage(sessionId: string, role: string, content: string, type: string): Promise<void> {
  await prisma.chatMessage.create({
    data: { sessionId, role, content, type },
  });
}

export { router as chatRouter };
