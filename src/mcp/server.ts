// MCP Server setup using @modelcontextprotocol/sdk
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { searchProducts, SearchParams } from './tools/search.js';
import { createOrder, OrderParams } from './tools/order.js';
import { checkout, CheckoutParams } from './tools/checkout.js';

const server = new McpServer({
  name: 'text-commerce-agent',
  version: '1.0.0',
});

// Tool: searchProducts
server.tool(
  'searchProducts',
  'Search the product catalog by query, category, or price range. Returns ranked results with relevance scores.',
  {
    query: z.string().describe('Search query text'),
    category: z.string().optional().describe('Filter by category'),
    maxResults: z.number().optional().default(10).describe('Max results to return'),
  },
  async ({ query, category, maxResults }: SearchParams) => {
    const results = await searchProducts({ query, category, maxResults });
    return {
      content: [{ type: 'text', text: JSON.stringify(results, null, 2) }],
    };
  },
);

// Tool: createOrder
server.tool(
  'createOrder',
  'Create an order from a list of product IDs and quantities. Returns order confirmation with total.',
  {
    items: z.array(z.object({
      productId: z.string(),
      name: z.string(),
      price: z.number(),
      quantity: z.number(),
    })).describe('List of items to order'),
    sessionId: z.string().describe('Session identifier for order tracking'),
  },
  async ({ items, sessionId }: OrderParams) => {
    const order = await createOrder(sessionId, items);
    return {
      content: [{ type: 'text', text: JSON.stringify(order, null, 2) }],
    };
  },
);

// Tool: checkout
server.tool(
  'checkout',
  'Simulate browser-based checkout for external store. Navigate to URL, add items, fill form, confirm payment.',
  {
    url: z.string().url().describe('Store URL to checkout from'),
    items: z.array(z.object({
      selector: z.string(),
      name: z.string(),
      price: z.number(),
    })).describe('Items to add to cart'),
    customerInfo: z.object({
      name: z.string(),
      email: z.string().email(),
      address: z.string(),
    }).describe('Customer shipping information'),
  },
  async ({ url, items, customerInfo }: CheckoutParams) => {
    const result = await checkout({ url, items, customerInfo });
    return {
      content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
    };
  },
);

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('TextCommerce MCP Server running on stdio');
}

main().catch((error) => {
  console.error('MCP Server error:', error);
  process.exit(1);
});
