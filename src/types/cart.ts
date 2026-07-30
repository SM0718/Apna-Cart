import type { Product } from './product';

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  color?: string;
  size?: string;
  savedForLater: boolean;
}

export interface Coupon {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  minAmount: number;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  couponDiscount: number;
  total: number;
  itemCount: number;
}
