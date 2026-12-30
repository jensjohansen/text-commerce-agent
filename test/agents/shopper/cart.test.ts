// Tests for cart manager
import { describe, it, expect } from 'vitest';
import { CartManager } from '../../../src/agents/shopper/cart';

describe('CartManager', () => {
  const manager = new CartManager();

  it('should create a new cart on first access', () => {
    const cart = manager.viewCart('session-1');
    expect(cart.sessionId).toBe('session-1');
    expect(cart.items).toEqual([]);
  });

  it('should add item to cart', () => {
    const cart = manager.addItem('session-2', {
      productId: 'prod-1',
      name: 'Headphones',
      price: 99.99,
    });
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].quantity).toBe(1);
  });

  it('should increment quantity for duplicate item', () => {
    manager.addItem('session-3', { productId: 'prod-2', name: 'Keyboard', price: 149.99 });
    manager.addItem('session-3', { productId: 'prod-2', name: 'Keyboard', price: 149.99 });
    const cart = manager.viewCart('session-3');
    expect(cart.items[0].quantity).toBe(2);
  });

  it('should remove one quantity', () => {
    manager.addItem('session-4', { productId: 'prod-3', name: 'Mouse', price: 59.99 });
    manager.addItem('session-4', { productId: 'prod-3', name: 'Mouse', price: 59.99 });
    const cart = manager.removeItem('session-4', 'prod-3');
    expect(cart.items[0].quantity).toBe(1);
  });

  it('should remove item completely when quantity reaches zero', () => {
    const cart = manager.removeItem('session-4', 'prod-3');
    expect(cart.items).toHaveLength(0);
  });

  it('should clear entire cart', () => {
    manager.addItem('session-5', { productId: 'prod-4', name: 'Monitor', price: 399.99 });
    const cleared = manager.clearCart('session-5');
    expect(cleared.items).toHaveLength(0);
  });

  it('should calculate cart total correctly', () => {
    manager.addItem('session-6', { productId: 'a', name: 'A', price: 10.0 });
    manager.addItem('session-6', { productId: 'b', name: 'B', price: 20.0 });
    const total = manager.getCartTotal('session-6');
    expect(total).toBe(30.0);
  });

  it('should isolate carts by session', () => {
    manager.addItem('session-a', { productId: 'x', name: 'X', price: 50.0 });
    const cartA = manager.viewCart('session-a');
    const cartB = manager.viewCart('session-b');
    expect(cartA.items).toHaveLength(1);
    expect(cartB.items).toHaveLength(0);
  });
});
