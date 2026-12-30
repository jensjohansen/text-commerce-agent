// Order creation with PostgreSQL persistence
import { prisma } from '../../shared/db';
import { Order } from '../../shared/types';
import { v4 as uuidv4 } from 'uuid';

export async function createOrder(
  sessionId: string,
  items: Array<{ productId: string; name: string; price: number; quantity: number }>,
): Promise<Order> {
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
    items: JSON.parse(order.items) as typeof items,
    total: order.total,
    status: order.status as Order['status'],
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

export async function getOrder(orderId: string): Promise<Order | null> {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
  });

  if (!order) return null;

  return {
    id: order.id,
    sessionId: order.sessionId,
    items: JSON.parse(order.items) as Order['items'],
    total: order.total,
    status: order.status as Order['status'],
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
  };
}

export async function getUserOrders(sessionId: string): Promise<Order[]> {
  const orders = await prisma.order.findMany({
    where: { sessionId },
    orderBy: { createdAt: 'desc' },
  });

  return orders.map((o) => ({
    id: o.id,
    sessionId: o.sessionId,
    items: JSON.parse(o.items) as Order['items'],
    total: o.total,
    status: o.status as Order['status'],
    createdAt: o.createdAt,
    updatedAt: o.updatedAt,
  }));
}
