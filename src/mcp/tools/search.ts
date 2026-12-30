// MCP searchProducts tool implementation
import { prisma } from '../shared/db';

export interface SearchParams {
  query: string;
  category?: string;
  maxResults?: number;
}

export interface SearchResult {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  rating: number;
  relevanceScore: number;
}

export async function searchProducts(params: SearchParams): Promise<SearchResult[]> {
  const { query, category, maxResults = 10 } = params;
  
  const where: Record<string, unknown> = { available: true };
  if (category) {
    where.category = category;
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
    take: maxResults,
    orderBy: query ? [{ rating: 'desc' }, { name: 'asc' }] : { rating: 'desc' },
  });

  return products.map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    category: p.category,
    description: p.description,
    rating: p.rating || 0,
    relevanceScore: query ? calculateRelevance(p, query) : 0,
  }));
}

function calculateRelevance(product: { name: string; description: string; category: string }, query: string): number {
  const q = query.toLowerCase();
  let score = 0;
  if (product.name.toLowerCase().includes(q)) score += 3;
  if (product.description.toLowerCase().includes(q)) score += 2;
  if (product.category.toLowerCase().includes(q)) score += 1;
  score += (product.rating || 0) * 0.5;
  return score;
}
