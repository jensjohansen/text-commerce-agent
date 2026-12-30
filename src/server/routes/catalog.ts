// Product catalog API routes
import { Router, Request, Response } from 'express';
import pino from 'pino';
import { prisma } from '../shared/db';
import { z } from 'zod';

const logger = pino({ level: 'info' });
const router = Router();

const searchQuerySchema = z.object({
  query: z.string().min(1).max(100).optional().default(''),
  category: z.string().max(50).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  availableOnly: z.coerce.boolean().optional().default(false),
});

// GET /api/products
router.get('/products', async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      where: { available: true },
      orderBy: { name: 'asc' },
    });
    res.json(products);
  } catch (error) {
    logger.error({ error }, 'Failed to fetch products');
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/products/search
router.get('/products/search', async (req: Request, res: Response) => {
  try {
    const parsed = searchQuerySchema.safeParse(req.query);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid query parameters', details: parsed.error.errors });
      return;
    }

    const { query, category, minPrice, maxPrice, availableOnly } = parsed.data;
    
    const where: Record<string, unknown> = { available: true };
    if (category) {
      where.category = category;
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }
    if (availableOnly) {
      where.available = true;
    }
    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { category: { contains: query, mode: 'insensitive' } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: query ? [{ rating: 'desc' }, { name: 'asc' }] : { name: 'asc' },
    });

    // Rank by relevance if query provided
    const ranked = query
      ? products.map((p) => {
          const score =
            (p.name.toLowerCase().includes(query.toLowerCase()) ? 3 : 0) +
            (p.description.toLowerCase().includes(query.toLowerCase()) ? 2 : 0) +
            (p.category.toLowerCase().includes(query.toLowerCase()) ? 1 : 0) +
            (p.rating || 0) * 0.5;
          return { ...p, relevanceScore: score };
        })
        : products;

    res.json(ranked);
  } catch (error) {
    logger.error({ error }, 'Failed to search products');
    res.status(500).json({ error: 'Failed to search products' });
  }
});

export { router as catalogRouter };
