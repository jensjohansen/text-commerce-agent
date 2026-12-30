// MCP createOrder tool implementation
import { v4 as uuidv4 } from 'uuid';
import { prisma } from '../../shared/db';

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderParams {
  items: OrderItem[];
  sessionId: string;
}

export interface OrderResult {
  id: string;
  sessionId: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
}

export async function createOrder(params: OrderParams): Promise<OrderResult> {
  const { items, sessionId } = params;
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
  const order = await prisma.order.create({
    data: {
      id: uuidv4(),
      sessionId,
      items: JSON.stringify(items),
      total,
      status: 'pending',
    },
  });

  return {
    id: order.id,
    sessionId: order.sessionId,
    items: JSON.parse(order.items) as OrderItem[],
    total: order.total,
    status: order.status,
    createdAt: order.createdAt.toISOString(),
  };
}
