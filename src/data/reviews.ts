import type { Review } from '@/types/product';

export const reviews: Record<string, Review[]> = {
  'prod-1': [
    {
      id: 'rev-1-1',
      productId: 'prod-1',
      userId: 'u-1',
      userName: 'Arjun M.',
      userAvatar: '',
      rating: 5,
      title: "Best headphones I've ever owned",
      body: 'The sound quality is phenomenal. The noise cancellation works flawlessly on my commute, and the battery easily lasts me a full work week. The build quality feels incredibly premium.',
      date: '2025-12-10',
      verified: true,
      helpful: 47,
    },
    {
      id: 'rev-1-2',
      productId: 'prod-1',
      userId: 'u-2',
      userName: 'Priya K.',
      userAvatar: '',
      rating: 5,
      title: 'Worth every rupee',
      body: "I was hesitant about the price, but after using these for a month, I'm completely sold. The comfort is unmatched — I can wear them for hours without any discomfort.",
      date: '2025-12-05',
      verified: true,
      helpful: 32,
    },
    {
      id: 'rev-1-3',
      productId: 'prod-1',
      userId: 'u-3',
      userName: 'Rahul S.',
      userAvatar: '',
      rating: 4,
      title: 'Excellent but bulky case',
      body: "Sound and comfort are perfect. The only thing I'd improve is the carrying case — it's a bit bulkier than I'd like. But that's a minor complaint for such great headphones.",
      date: '2025-11-28',
      verified: true,
      helpful: 15,
    },
  ],
  'prod-2': [
    {
      id: 'rev-2-1',
      productId: 'prod-2',
      userId: 'u-4',
      userName: 'Vikram P.',
      userAvatar: '',
      rating: 5,
      title: 'The ultimate smartwatch',
      body: 'Upgraded from a previous generation and the difference is night and day. The display is stunning, the health tracking is accurate, and I only charge it once a week.',
      date: '2025-12-12',
      verified: true,
      helpful: 56,
    },
    {
      id: 'rev-2-2',
      productId: 'prod-2',
      userId: 'u-5',
      userName: 'Ananya R.',
      userAvatar: '',
      rating: 5,
      title: 'Beautiful design, incredible battery',
      body: "I wanted a smartwatch that looks like a real watch, and this delivers. It's elegant enough for formal settings but packed with all the fitness features I need.",
      date: '2025-12-01',
      verified: true,
      helpful: 28,
    },
  ],
  'prod-3': [
    {
      id: 'rev-3-1',
      productId: 'prod-3',
      userId: 'u-6',
      userName: 'Karan D.',
      userAvatar: '',
      rating: 5,
      title: 'Perfect everyday backpack',
      body: 'I\'ve been using this for my daily commute and weekend trips. The magnetic clasp is so satisfying, the laptop compartment fits my 16" perfectly, and it looks great.',
      date: '2025-11-20',
      verified: true,
      helpful: 41,
    },
    {
      id: 'rev-3-2',
      productId: 'prod-3',
      userId: 'u-7',
      userName: 'Neha G.',
      userAvatar: '',
      rating: 4,
      title: 'Minimalist perfection',
      body: "The design is exactly what I was looking for — clean, minimal, functional. Would love if it had a water bottle pocket on the outside, but otherwise it's perfect.",
      date: '2025-11-15',
      verified: true,
      helpful: 19,
    },
  ],
  'prod-4': [
    {
      id: 'rev-4-1',
      productId: 'prod-4',
      userId: 'u-8',
      userName: 'Siddharth N.',
      userAvatar: '',
      rating: 5,
      title: "Best running shoes I've owned",
      body: 'I run about 50km a week and these shoes have held up amazingly well. The cushioning is responsive, the fit is true to size, and they look great for casual wear too.',
      date: '2025-11-10',
      verified: true,
      helpful: 38,
    },
  ],
  'prod-5': [
    {
      id: 'rev-5-1',
      productId: 'prod-5',
      userId: 'u-9',
      userName: 'Meera J.',
      userAvatar: '',
      rating: 5,
      title: 'Sounds as good as it looks',
      body: 'The Luma speaker is genuinely a conversation starter. Everyone who visits asks about it. The sound fills my entire living room and the multi-room setup was seamless.',
      date: '2025-12-15',
      verified: true,
      helpful: 23,
    },
  ],
  'prod-7': [
    {
      id: 'rev-7-1',
      productId: 'prod-7',
      userId: 'u-10',
      userName: 'Isha T.',
      userAvatar: '',
      rating: 5,
      title: 'My skin has never looked better',
      body: "I've tried countless skincare routines, but this trio simplified everything. My skin is clearer, brighter, and feels incredible. The moisturizer is particularly amazing.",
      date: '2025-10-20',
      verified: true,
      helpful: 67,
    },
    {
      id: 'rev-7-2',
      productId: 'prod-7',
      userId: 'u-11',
      userName: 'Rhea M.',
      userAvatar: '',
      rating: 4,
      title: 'Great starter set',
      body: "Perfect introduction to the brand. The serum is lightweight and absorbs quickly. The only reason I'm giving 4 stars is that I wish the cleanser was a bit larger.",
      date: '2025-10-15',
      verified: true,
      helpful: 31,
    },
  ],
};

export function getReviewsByProduct(productId: string): Review[] {
  return reviews[productId] || [];
}

export function getReviewStats(productId: string) {
  const productReviews = getReviewsByProduct(productId);
  const total = productReviews.length;
  if (total === 0) return { average: 0, total, distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };

  const sum = productReviews.reduce((acc, r) => acc + r.rating, 0);
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  productReviews.forEach((r) => {
    distribution[r.rating as keyof typeof distribution]++;
  });

  return { average: sum / total, total, distribution };
}
