import { currentUser } from '@/data/users';
import type { User } from '@/types/user';
import type { LoginInput, RegisterInput } from '@/lib/validators';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  async login(data: LoginInput): Promise<{ user: User; token: string }> {
    await delay(800);
    return { user: currentUser, token: 'mock-token-123' };
  },

  async register(data: RegisterInput): Promise<{ user: User; token: string }> {
    await delay(800);
    return {
      user: { ...currentUser, name: data.name, email: data.email },
      token: 'mock-token-456',
    };
  },

  async logout(): Promise<void> {
    await delay(200);
  },

  async forgotPassword(email: string): Promise<void> {
    await delay(500);
  },

  async verifyOtp(email: string, otp: string): Promise<{ token: string }> {
    await delay(500);
    return { token: 'otp-token-789' };
  },

  async resetPassword(token: string, password: string): Promise<void> {
    await delay(500);
  },

  async getCurrentUser(): Promise<User | null> {
    await delay(200);
    return currentUser;
  },
};
