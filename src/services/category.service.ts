import { categoryList } from '@/data/categories';
import { brands } from '@/data/brands';
import type { Category, Brand } from '@/types/product';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const categoryService = {
  async getCategories(): Promise<Category[]> {
    await delay(200);
    return categoryList;
  },

  async getCategory(slug: string): Promise<Category | null> {
    await delay(150);
    return categoryList.find((c) => c.slug === slug) || null;
  },

  async getBrands(): Promise<Brand[]> {
    await delay(200);
    return brands;
  },

  async getBrand(slug: string): Promise<Brand | null> {
    await delay(150);
    return brands.find((b) => b.slug === slug) || null;
  },
};
