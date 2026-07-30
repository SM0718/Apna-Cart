import { Heart } from 'lucide-react';
import { useWishlistStore } from '@/store/wishlist-store';
import EmptyState from '@/components/custom/EmptyState';
import ProductGrid from '@/features/product/ProductGrid';

export default function WishlistPage() {
  const { items } = useWishlistStore();

  if (items.length === 0) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        description="Save your favorite items here."
      />
    );
  }

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">My Wishlist ({items.length})</h2>
      <ProductGrid products={items} columns={3} />
    </div>
  );
}
