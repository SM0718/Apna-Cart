import { useParams } from '@tanstack/react-router';
import { Star, Package, Clock, Users } from 'lucide-react';
import { useSeller } from '@/hooks/useQueryHooks';
import { products } from '@/data/products';
import ProductGrid from '@/features/product/ProductGrid';

export default function SellerPage() {
  const { slug } = useParams({ from: '/seller/$slug' });
  const { data: seller, isLoading } = useSeller(slug || '');
  const sellerProducts = products.filter((p) => p.brandSlug === slug);

  if (isLoading)
    return (
      <div className="pt-20 md:pt-24 container py-20 text-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/20 border-t-foreground mx-auto" />
      </div>
    );

  if (!seller)
    return (
      <div className="pt-20 md:pt-24 container py-20 text-center">
        <p className="text-muted-foreground">Seller not found</p>
      </div>
    );

  return (
    <div className="pt-20 md:pt-24">
      <div className="h-48 md:h-64 bg-muted overflow-hidden">
        <img src={seller.coverImage} alt={seller.name} className="h-full w-full object-cover" />
      </div>

      <div className="container pb-12 md:pb-20">
        <div className="flex flex-col md:flex-row items-start gap-6 -mt-16 md:-mt-20 relative z-10">
          <div className="h-24 w-24 md:h-32 md:w-32 rounded-2xl border-4 border-background bg-muted overflow-hidden shadow-lg">
            <img src={seller.logo} alt={seller.name} className="h-full w-full object-cover" />
          </div>
          <div className="flex-1 pt-4 md:pt-12">
            <h1 className="text-2xl md:text-3xl font-semibold">{seller.name}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {seller.rating} (
                {seller.reviewCount})
              </span>
              <span className="flex items-center gap-1">
                <Package className="h-4 w-4" /> {seller.productCount} Products
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-4 w-4" /> {seller.followers.toLocaleString()} Followers
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" /> {seller.responseTime}
              </span>
            </div>
          </div>
        </div>

        <p className="mt-8 text-muted-foreground leading-relaxed max-w-3xl">{seller.description}</p>

        <div className="grid gap-4 md:grid-cols-3 mt-8">
          <div className="rounded-xl border border-border/50 p-4">
            <h3 className="text-sm font-semibold mb-1">Shipping</h3>
            <p className="text-xs text-muted-foreground">{seller.policies.shipping}</p>
          </div>
          <div className="rounded-xl border border-border/50 p-4">
            <h3 className="text-sm font-semibold mb-1">Returns</h3>
            <p className="text-xs text-muted-foreground">{seller.policies.returns}</p>
          </div>
          <div className="rounded-xl border border-border/50 p-4">
            <h3 className="text-sm font-semibold mb-1">Payment</h3>
            <p className="text-xs text-muted-foreground">{seller.policies.payment}</p>
          </div>
        </div>

        <h2 className="text-xl font-semibold mt-12 mb-6">Products by {seller.name}</h2>
        <ProductGrid products={sellerProducts} columns={4} />
      </div>
    </div>
  );
}
