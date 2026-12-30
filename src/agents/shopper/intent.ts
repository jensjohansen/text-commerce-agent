// Intent classifier for shopper agent
import { z } from 'zod';

export type Intent = 'search' | 'buy' | 'compare' | 'order_status';

export interface IntentResult {
  intent: Intent;
  confidence: number;
  entities: Record<string, string>;
}

const intents = {
  search: /(?:find|search|look for|show me|recommend|suggest|browse)/i,
  buy: /(?:buy|purchase|order|get me|grab|take|checkout)/i,
  compare: /(?:compare|vs|versus|difference|better|which is)/i,
  order_status: /(?:status|track|where is|order #|shipping|delivery|tracking)/i,
} as const;

const entitySchema = z.object({
  product: z.string().optional(),
  category: z.string().optional(),
  priceRange: z.object({ min: z.number().optional(), max: z.number().optional() }).optional(),
  orderId: z.string().optional(),
});

export function classifyIntent(message: string): IntentResult {
  const scores: Record<Intent, number> = {
    search: 0,
    buy: 0,
    compare: 0,
    order_status: 0,
  };

  for (const [intent, pattern] of Object.entries(intents) as Array<[Intent, RegExp]>) {
    if (pattern.test(message)) {
      scores[intent] += 1;
    }
  }

  // Extract entities
  const entities: Record<string, string> = {};
  
  // Extract product name (first capitalized phrase or noun phrase)
  const productMatch = message.match(/(?:find|search|look for|buy|purchase|order)\s+(.+?)(?:\s+for\s|$|,|\?)/i);
  if (productMatch) {
    entities.product = productMatch[1].trim();
  }

  // Extract category hints
  const categoryPatterns = {
    electronics: /(?:electronics|tech|gadget|device|computer|phone|headphone|keyboard|monitor)/i,
    furniture: /(?:furniture|desk|chair|table|shelf|lamp)/i,
    accessories: /(?:accessories|cable|stand|rest|cover|case|bag)/i,
    audio: /(?:audio|speaker|microphone|sound|headphone|earbud)/i,
  };

  for (const [category, pattern] of Object.entries(categoryPatterns)) {
    if (pattern.test(message)) {
      entities.category = category;
      break;
    }
  }

  // Extract price range
  const priceMatch = message.match(/\$(\d+)(?:\s*-\s*\$(\d+))?/i);
  if (priceMatch) {
    entities.priceRange = JSON.stringify({
      min: priceMatch[1] ? parseInt(priceMatch[1], 10) : undefined,
      max: priceMatch[2] ? parseInt(priceMatch[2], 10) : undefined,
    });
  }

  // Extract order ID
  const orderIdMatch = message.match(/(?:order|tracking|#)\s*#?([A-Z0-9-]+)/i);
  if (orderIdMatch) {
    entities.orderId = orderIdMatch[1];
  }

  // Find highest score intent
  let bestIntent: Intent = 'search';
  let bestScore = 0;
  for (const [intent, score] of Object.entries(scores) as Array<[Intent, number]>) {
    if (score > bestScore) {
      bestIntent = intent;
      bestScore = score;
    }
  }

  const confidence = bestScore > 0 ? Math.min(bestScore / 2, 1.0) : 0.5;

  return {
    intent: bestIntent,
    confidence,
    entities,
  };
}
