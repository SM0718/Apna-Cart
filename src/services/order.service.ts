import { orders } from '@/data/orders';
import type { Order } from '@/types/order';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const orderService = {
  async getOrders(): Promise<Order[]> {
    await delay(400);
    return orders;
  },

  async getOrder(id: string): Promise<Order | null> {
    await delay(200);
    return orders.find((o) => o.id === id) || null;
  },

  async createOrder(data: Partial<Order>): Promise<Order> {
    await delay(800);
    return {
      id: `ORD-${Date.now()}`,
      userId: 'u-1',
      items: data.items || [],
      shippingAddress: data.shippingAddress!,
      paymentMethod: data.paymentMethod || 'UPI',
      subtotal: data.subtotal || 0,
      shipping: data.shipping || 0,
      discount: data.discount || 0,
      total: data.total || 0,
      status: 'pending',
      paymentStatus: 'pending',
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
    };
  },
};
