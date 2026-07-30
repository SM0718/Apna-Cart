import { useQuery, useMutation } from '@tanstack/react-query';
import { productService } from '@/services/product.service';
import { categoryService } from '@/services/category.service';
import { reviewService } from '@/services/review.service';
import { orderService } from '@/services/order.service';
import { userService } from '@/services/user.service';
import type { FilterState } from '@/types/common';
import type { ReviewInput } from '@/lib/validators';

// Product hooks
export function useProducts(filters?: FilterState) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => productService.getProducts(filters),
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => productService.getProduct(slug),
    enabled: !!slug,
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () => productService.getFeatured(),
  });
}

export function useTrendingProducts() {
  return useQuery({
    queryKey: ['products', 'trending'],
    queryFn: () => productService.getTrending(),
  });
}

export function useBestSellers() {
  return useQuery({
    queryKey: ['products', 'best-sellers'],
    queryFn: () => productService.getBestSellers(),
  });
}

export function useNewArrivals() {
  return useQuery({
    queryKey: ['products', 'new-arrivals'],
    queryFn: () => productService.getNewArrivals(),
  });
}

export function useFlashSales() {
  return useQuery({
    queryKey: ['products', 'flash-sale'],
    queryFn: () => productService.getFlashSales(),
  });
}

export function useRelatedProducts(productId: string) {
  return useQuery({
    queryKey: ['products', 'related', productId],
    queryFn: () => productService.getRelated(productId),
    enabled: !!productId,
  });
}

export function useSearchProducts(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => productService.search(query),
    enabled: query.length > 1,
  });
}

// Category hooks
export function useCategories() {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getCategories(),
  });
}

export function useBrands() {
  return useQuery({
    queryKey: ['brands'],
    queryFn: () => categoryService.getBrands(),
  });
}

// Collection hooks
export function useCollections() {
  return useQuery({
    queryKey: ['collections'],
    queryFn: () => productService.getCollections(),
  });
}

export function useCollection(slug: string) {
  return useQuery({
    queryKey: ['collection', slug],
    queryFn: () => productService.getCollection(slug),
    enabled: !!slug,
  });
}

export function useCollectionProducts(slug: string) {
  return useQuery({
    queryKey: ['collection-products', slug],
    queryFn: () => productService.getCollectionProducts(slug),
    enabled: !!slug,
  });
}

// Review hooks
export function useReviews(productId: string) {
  return useQuery({
    queryKey: ['reviews', productId],
    queryFn: () => reviewService.getReviews(productId),
    enabled: !!productId,
  });
}

export function useReviewStats(productId: string) {
  return useQuery({
    queryKey: ['review-stats', productId],
    queryFn: () => reviewService.getReviewStats(productId),
    enabled: !!productId,
  });
}

export function useCreateReview(productId: string) {
  return useMutation({
    mutationFn: (data: ReviewInput) => reviewService.createReview(productId, data),
  });
}

// Order hooks
export function useOrders() {
  return useQuery({
    queryKey: ['orders'],
    queryFn: () => orderService.getOrders(),
  });
}

// User hooks
export function useUserProfile() {
  return useQuery({
    queryKey: ['user-profile'],
    queryFn: () => userService.getProfile(),
  });
}

export function useUserAddresses() {
  return useQuery({
    queryKey: ['user-addresses'],
    queryFn: () => userService.getAddresses(),
  });
}

// Seller hooks
export function useSeller(slug: string) {
  return useQuery({
    queryKey: ['seller', slug],
    queryFn: () => userService.getSeller(slug),
    enabled: !!slug,
  });
}
