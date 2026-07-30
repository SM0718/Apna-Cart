import { currentUser, addresses, sellers } from '@/data/users';
import type { User, Address, Seller } from '@/types/user';
import type { AddressInput } from '@/lib/validators';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const userService = {
  async getProfile(): Promise<User> {
    await delay(200);
    return currentUser;
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    await delay(400);
    return { ...currentUser, ...data };
  },

  async getAddresses(): Promise<Address[]> {
    await delay(200);
    return addresses;
  },

  async addAddress(data: AddressInput): Promise<Address> {
    await delay(400);
    return {
      id: `addr-${Date.now()}`,
      userId: 'u-1',
      ...data,
      type: 'home',
    };
  },

  async getSeller(slug: string): Promise<Seller | null> {
    await delay(300);
    return sellers[slug] || null;
  },
};
