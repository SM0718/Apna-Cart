export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  isSeller: boolean;
  sellerSlug?: string;
  createdAt: string;
}

export interface Address {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
  type: 'home' | 'work';
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  type: 'order' | 'promotion' | 'system';
  createdAt: string;
}

export interface Seller {
  id: string;
  name: string;
  slug: string;
  logo: string;
  coverImage: string;
  description: string;
  rating: number;
  reviewCount: number;
  productCount: number;
  followers: number;
  joinedDate: string;
  responseTime: string;
  policies: {
    shipping: string;
    returns: string;
    payment: string;
  };
}
