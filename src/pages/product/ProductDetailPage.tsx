import { useState, useEffect } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  GitCompare,
  Truck,
  Shield,
  RotateCcw,
  Minus,
  Plus,
  ChevronLeft,
  ChevronRight,
  Star,
  Check,
} from 'lucide-react';
import { useProduct, useRelatedProducts, useReviews } from '@/hooks/useQueryHooks';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useCompareStore } from '@/store/compare-store';
import { useUIStore } from '@/store/ui-store';
import { useRecentlyViewed } from '@/hooks/useCountdown';
import { formatPrice, getEstimatedDelivery, calculateDiscount } from '@/lib/formatters';
import Breadcrumb from '@/components/custom/Breadcrumb';
import Badge from '@/components/custom/Badge';
import Rating from '@/components/custom/Rating';
import Price from '@/components/custom/Price';
import ScrollReveal from '@/components/custom/ScrollReveal';
import ProductGrid from '@/features/product/ProductGrid';
import { cn } from '@/lib/utils';

export default function ProductDetailPage() {
  const { slug } = useParams({ from: '/product/$slug' });
  const { data: product, isLoading } = useProduct(slug || '');
  const { data: related } = useRelatedProducts(product?.id || '');
  const { data: reviews } = useReviews(product?.id || '');
  const { addItem } = useCartStore();
  const { isInWishlist, toggleItem } = useWishlistStore();
  const { isInCompare, toggleItem: toggleCompare } = useCompareStore();
  const setCartDrawerOpen = useUIStore((s) => s.setCartDrawerOpen);
  const { addRecentlyViewed } = useRecentlyViewed();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews'>('description');

  useEffect(() => {
    if (slug) addRecentlyViewed(slug);
  }, [slug, addRecentlyViewed]);

  if (isLoading) {
    return (
      <div className="pt-20 md:pt-24 container py-12">
        <div className="animate-pulse grid gap-8 lg:grid-cols-2">
          <div className="aspect-[4/5] rounded-xl bg-muted" />
          <div className="space-y-4">
            <div className="h-4 w-24 rounded bg-muted" />
            <div className="h-8 w-3/4 rounded bg-muted" />
            <div className="h-6 w-32 rounded bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-full rounded bg-muted" />
            <div className="h-4 w-2/3 rounded bg-muted" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-20 md:pt-24 container py-20 text-center">
        <p className="text-muted-foreground font-medium">Product not found</p>
        <Link to="/products" className="mt-2 text-sm text-accent hover:underline inline-block">
          Browse products
        </Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const discount = product.compareAtPrice
    ? calculateDiscount(product.price, product.compareAtPrice)
    : 0;

  const handleAddToCart = () => {
    addItem({
      id: `ci-${product.id}-${Date.now()}`,
      product,
      quantity,
      color: product.colors?.[selectedColor]?.name,
      size: selectedSize || undefined,
      savedForLater: false,
    });
    setCartDrawerOpen(true);
  };

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-6">
        <Breadcrumb
          items={[
            { label: product.category, href: `/category/${product.categorySlug}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className="container pb-12 md:pb-20">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Gallery */}
          <div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={product.images[selectedImage]?.src}
                  alt={product.images[selectedImage]?.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 group-hover:bg-black/5 transition-colors pointer-events-none" />
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setSelectedImage((i) => (i > 0 ? i - 1 : product.images.length - 1))
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 dark:bg-foreground/10 text-foreground hover:bg-white dark:hover:bg-foreground/20 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() =>
                      setSelectedImage((i) => (i < product.images.length - 1 ? i + 1 : 0))
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 dark:bg-foreground/10 text-foreground hover:bg-white dark:hover:bg-foreground/20 transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto hide-scrollbar">
                {product.images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      'h-16 w-16 shrink-0 rounded-lg overflow-hidden border-2 transition-all',
                      selectedImage === i
                        ? 'border-foreground'
                        : 'border-transparent hover:border-foreground/30',
                    )}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div>
              <Link
                to={`/brand/${product.brandSlug}`}
                className="text-xs text-muted-foreground uppercase tracking-wider hover:text-foreground transition-colors"
              >
                {product.brand}
              </Link>
              <h1 className="mt-1 text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mt-3">
                <Rating value={product.rating} count={product.reviewCount} size="md" />
              </div>
              <div className="flex items-center gap-3 mt-4">
                <Price amount={product.price} originalAmount={product.compareAtPrice} size="xl" />
                {product.onSale && discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
                {product.freeShipping && <Badge variant="free-shipping">Free Shipping</Badge>}
              </div>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                {product.shortDescription}
              </p>
            </div>

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-medium mb-2">
                  Color:{' '}
                  <span className="text-muted-foreground font-normal">
                    {product.colors[selectedColor]?.name}
                  </span>
                </p>
                <div className="flex gap-2">
                  {product.colors.map((color, i) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(i)}
                      className={cn(
                        'h-8 w-8 rounded-full ring-offset-2 ring-offset-background transition-all',
                        selectedColor === i
                          ? 'ring-2 ring-foreground scale-110'
                          : 'ring-1 ring-border/50 hover:ring-foreground/30',
                      )}
                      style={{ backgroundColor: color.hex }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-medium mb-2">Size</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        'px-4 py-2 rounded-lg border text-sm font-medium transition-all',
                        selectedSize === size
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border/50 hover:border-foreground/30',
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Actions */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-border/50 rounded-full">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-foreground/5 transition-colors rounded-l-full"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-foreground/5 transition-colors rounded-r-full"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-all"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Add to Cart — {formatPrice(product.price * quantity)}
                </button>
                <button
                  onClick={() => toggleItem(product)}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-all',
                    inWishlist
                      ? 'border-error text-error'
                      : 'border-border/50 hover:border-foreground/30',
                  )}
                >
                  <Heart className={cn('h-4 w-4', inWishlist && 'fill-current')} />
                </button>
                <button
                  onClick={() => toggleCompare(product)}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-all',
                    inCompare
                      ? 'border-accent text-accent'
                      : 'border-border/50 hover:border-foreground/30',
                  )}
                >
                  <GitCompare className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Delivery & Trust */}
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Truck className="h-4 w-4" />
                Free delivery by{' '}
                <span className="text-foreground font-medium">{getEstimatedDelivery(5)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <RotateCcw className="h-4 w-4" />
                Easy 30-day returns
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                Secure checkout
              </div>
            </div>

            <p className={cn('mt-4 text-sm', product.stock < 20 ? 'text-error' : 'text-success')}>
              {product.stock < 20 ? `Only ${product.stock} left in stock` : 'In Stock'}
            </p>
          </div>
        </div>

        {/* Tabs: Description / Reviews */}
        <div className="mt-12 md:mt-20">
          <div className="flex gap-6 border-b border-border/50">
            {['description', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={cn(
                  'pb-3 text-sm font-medium transition-colors relative',
                  activeTab === tab
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {tab === 'description' ? 'Description' : `Reviews (${reviews?.length || 0})`}
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
                  />
                )}
              </button>
            ))}
          </div>
          <div className="py-6">
            {activeTab === 'description' ? (
              <div className="max-w-prose">
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                {product.material && (
                  <p className="mt-4 text-sm">
                    <span className="font-medium">Material:</span> {product.material}
                  </p>
                )}
                {product.careInstructions && (
                  <p className="mt-1 text-sm">
                    <span className="font-medium">Care:</span> {product.careInstructions}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {reviews?.map((review) => (
                  <div key={review.id} className="rounded-xl border border-border/50 p-4 md:p-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium">{review.userName}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Rating value={review.rating} showCount={false} />
                          {review.verified && <Badge variant="success">Verified</Badge>}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                    <h4 className="font-medium mt-3">{review.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {review.body}
                    </p>
                    <p className="text-xs text-muted-foreground mt-3">
                      {review.helpful} people found this helpful
                    </p>
                  </div>
                ))}
                {(!reviews || reviews.length === 0) && (
                  <p className="text-muted-foreground text-sm">
                    No reviews yet. Be the first to review this product.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related && related.length > 0 && (
          <div className="mt-12 md:mt-20">
            <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-6">
              You May Also Like
            </h2>
            <ProductGrid products={related} columns={4} />
          </div>
        )}
      </div>
    </div>
  );
}
