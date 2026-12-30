// Product, Order, CartItem interfaces shared across server and agents

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  available: boolean;
  rating?: number;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Cart {
  sessionId: string;
  items: CartItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  sessionId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant';
  content: string;
  type: 'text' | 'product_card' | 'order_confirmation' | 'error';
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

export interface ChatResponse {
  message: ChatMessage;
  actions?: Array<{
    type: 'open_url' | 'add_to_cart' | 'checkout';
    payload: Record<string, unknown>;
  }>;
}
