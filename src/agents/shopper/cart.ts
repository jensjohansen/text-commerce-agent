// Cart management with session isolation
import { Cart, CartItem } from '../../shared/types';

export class CartManager {
  private carts: Map<string, Cart> = new Map();

  getOrCreate(sessionId: string): Cart {
    const existing = this.carts.get(sessionId);
    if (existing) {
      return existing;
    }

    const cart: Cart = {
      sessionId,
      items: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.carts.set(sessionId, cart);
    return cart;
  }

  addItem(sessionId: string, item: Omit<CartItem, 'quantity'>): Cart {
    const cart = this.getOrCreate(sessionId);
    const existingIndex = cart.items.findIndex((i) => i.productId === item.productId);

    if (existingIndex >= 0) {
      cart.items[existingIndex].quantity += 1;
    } else {
      cart.items.push({ ...item, quantity: 1 });
    }

    cart.updatedAt = new Date();
    this.carts.set(sessionId, cart);
    return cart;
  }

  removeItem(sessionId: string, productId: string): Cart {
    const cart = this.getOrCreate(sessionId);
    const index = cart.items.findIndex((i) => i.productId === productId);

    if (index >= 0) {
      cart.items[index].quantity -= 1;
      if (cart.items[index].quantity <= 0) {
        cart.items.splice(index, 1);
      }
    }

    cart.updatedAt = new Date();
    this.carts.set(sessionId, cart);
    return cart;
  }

  removeItemCompletely(sessionId: string, productId: string): Cart {
    const cart = this.getOrCreate(sessionId);
    cart.items = cart.items.filter((i) => i.productId !== productId);
    cart.updatedAt = new Date();
    this.carts.set(sessionId, cart);
    return cart;
  }

  viewCart(sessionId: string): Cart {
    return this.getOrCreate(sessionId);
  }

  clearCart(sessionId: string): Cart {
    const cart = this.getOrCreate(sessionId);
    cart.items = [];
    cart.updatedAt = new Date();
    this.carts.set(sessionId, cart);
    return cart;
  }

  getCartTotal(sessionId: string): number {
    const cart = this.getOrCreate(sessionId);
    return cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }
}
