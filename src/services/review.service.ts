import { getReviewsByProduct, getReviewStats } from '@/data/reviews';
import type { Review } from '@/types/product';
import type { ReviewInput } from '@/lib/validators';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const reviewService = {
  async getReviews(productId: string): Promise<Review[]> {
    await delay(300);
    return getReviewsByProduct(productId);
  },

  async getReviewStats(productId: string) {
    await delay(150);
    return getReviewStats(productId);
  },

  async createReview(productId: string, data: ReviewInput): Promise<Review> {
    await delay(500);
    return {
      id: `rev-${Date.now()}`,
      productId,
      userId: 'u-1',
      userName: 'You',
      rating: data.rating,
      title: data.title,
      body: data.body,
      date: new Date().toISOString(),
      verified: true,
      helpful: 0,
    };
  },
};
