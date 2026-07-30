import {
  products,
  featuredProducts,
  trendingProducts,
  bestSellerProducts,
  newProducts,
  saleProducts,
  flashSaleProducts,
} from '@/data/products';
import { collections } from '@/data/collections';
import type { Product, Collection } from '@/types/product';
import type { FilterState } from '@/types/common';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const productService = {
  async getProducts(filters?: FilterState): Promise<{ data: Product[]; total: number }> {
    await delay(300);
    let filtered = [...products];

    if (filters?.category) {
      filtered = filtered.filter((p) => p.categorySlug === filters.category);
    }
    if (filters?.brand) {
      filtered = filtered.filter((p) => p.brandSlug === filters.brand);
    }
    if (filters?.minPrice !== undefined) {
      filtered = filtered.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters?.maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
    }
    if (filters?.rating) {
      filtered = filtered.filter((p) => p.rating >= filters.rating!);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }

    if (filters?.sort) {
      switch (filters.sort) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          filtered.sort(
            (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          );
          break;
      }
    }

    return { data: filtered, total: filtered.length };
  },

  async getProduct(slug: string): Promise<Product | null> {
    await delay(200);
    return products.find((p) => p.slug === slug) || null;
  },

  async getFeatured(): Promise<Product[]> {
    await delay(300);
    return featuredProducts;
  },

  async getTrending(): Promise<Product[]> {
    await delay(200);
    return trendingProducts;
  },

  async getBestSellers(): Promise<Product[]> {
    await delay(300);
    return bestSellerProducts;
  },

  async getNewArrivals(): Promise<Product[]> {
    await delay(200);
    return newProducts;
  },

  async getFlashSales(): Promise<Product[]> {
    await delay(200);
    return flashSaleProducts;
  },

  async getRelated(productId: string): Promise<Product[]> {
    await delay(300);
    const product = products.find((p) => p.id === productId);
    if (!product) return [];
    return products
      .filter((p) => p.id !== productId && p.category === product.category)
      .slice(0, 4);
  },

  async getCollections(): Promise<Collection[]> {
    await delay(300);
    return collections;
  },

  async getCollection(slug: string): Promise<Collection | null> {
    await delay(200);
    return collections.find((c) => c.slug === slug) || null;
  },

  async getCollectionProducts(collectionSlug: string): Promise<Product[]> {
    await delay(300);
    const collection = collections.find((c) => c.slug === collectionSlug);
    if (!collection) return [];
    return collection.products
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is Product => p !== undefined);
  },

  async search(query: string): Promise<Product[]> {
    await delay(200);
    const q = query.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  },
};
