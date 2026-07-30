import type { User, Address, Seller } from '@/types/user';

export const currentUser: User = {
  id: 'u-1',
  name: 'Arjun Mehta',
  email: 'arjun@example.com',
  phone: '+91 98765 43210',
  avatar: '',
  isSeller: false,
  createdAt: '2025-01-15',
};

export const addresses: Address[] = [
  {
    id: 'addr-1',
    userId: 'u-1',
    fullName: 'Arjun Mehta',
    phone: '+91 98765 43210',
    address: '42, Indiranagar, 100 Feet Road',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true,
    type: 'home',
  },
  {
    id: 'addr-2',
    userId: 'u-1',
    fullName: 'Arjun Mehta',
    phone: '+91 98765 43210',
    address: '7th Floor, Wing B, Manyata Tech Park',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560045',
    isDefault: false,
    type: 'work',
  },
];

export const sellers: Record<string, Seller> = {
  aether: {
    id: 's-1',
    name: 'Aether',
    slug: 'aether',
    logo: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80',
    description:
      'Aether was born from a simple belief: technology should enhance life without complicating it. We design audio and accessories that blend seamlessly into your daily routine, with a focus on exceptional build quality and timeless aesthetics.',
    rating: 4.8,
    reviewCount: 1245,
    productCount: 3,
    followers: 28450,
    joinedDate: '2023-06-01',
    responseTime: 'Within 24 hours',
    policies: {
      shipping:
        'Free shipping on all orders above ₹999. Standard delivery within 3-5 business days.',
      returns: '30-day hassle-free returns. Items must be unused with original packaging.',
      payment: 'We accept all major credit/debit cards, UPI, and net banking.',
    },
  },
  nova: {
    id: 's-2',
    name: 'Nova',
    slug: 'nova',
    logo: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?w=200&q=80',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80',
    description:
      'Nova creates wearable technology that feels like a natural extension of yourself. Every product is crafted at the intersection of cutting-edge innovation and thoughtful design.',
    rating: 4.9,
    reviewCount: 876,
    productCount: 2,
    followers: 19200,
    joinedDate: '2023-09-15',
    responseTime: 'Within 12 hours',
    policies: {
      shipping: 'Complimentary express shipping on all orders.',
      returns: '15-day return window for smartwatches. 1-year warranty included.',
      payment: 'All payment methods accepted. EMI options available on orders above ₹5,000.',
    },
  },
};
