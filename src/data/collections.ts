import type { Collection } from '@/types/product';

export const collections: Collection[] = [
  {
    id: 'col-1',
    name: 'Summer Essentials',
    slug: 'summer-essentials',
    description:
      'Everything you need for the warmer months — lightweight fabrics, portable tech, and sun-ready accessories.',
    image: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=1200&q=80',
    products: ['prod-4', 'prod-10', 'prod-12', 'prod-14'],
  },
  {
    id: 'col-2',
    name: 'Minimalist Picks',
    slug: 'minimalist-picks',
    description:
      'Our curation of the cleanest, most thoughtfully designed products for the minimalist lifestyle.',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&q=80',
    products: ['prod-1', 'prod-3', 'prod-6', 'prod-13', 'prod-21'],
  },
  {
    id: 'col-3',
    name: 'Tech Essentials',
    slug: 'tech-essentials',
    description:
      'The gadgets and gear that power your daily life — from audio to wearables to smart home.',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1200&q=80',
    products: ['prod-1', 'prod-2', 'prod-5', 'prod-8', 'prod-9'],
  },
  {
    id: 'col-4',
    name: 'Wellness Edit',
    slug: 'wellness-edit',
    description: 'Products designed to help you look, feel, and perform at your best.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=80',
    products: ['prod-7', 'prod-8', 'prod-14', 'prod-19', 'prod-22'],
  },
  {
    id: 'col-5',
    name: 'Gift Guide',
    slug: 'gift-guide',
    description:
      'Curated gifts for every occasion — from birthdays to celebrations to just because.',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=1200&q=80',
    products: ['prod-5', 'prod-9', 'prod-20', 'prod-21'],
  },
  {
    id: 'col-6',
    name: 'Home Refresh',
    slug: 'home-refresh',
    description: 'Transform your space with our carefully selected home and living essentials.',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=80',
    products: ['prod-13', 'prod-18', 'prod-20', 'prod-6'],
  },
];
