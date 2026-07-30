import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, GitCompare, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatPrice, calculateDiscount } from '@/lib/formatters';
import { useWishlistStore } from '@/store/wishlist-store';
import { useCompareStore } from '@/store/compare-store';
import { useCartStore } from '@/store/cart-store';
import { useUIStore } from '@/store/ui-store';
import Badge from '@/components/custom/Badge';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { isInWishlist, toggleItem } = useWishlistStore();
  const { isInCompare, toggleItem: toggleCompare } = useCompareStore();
  const { addItem } = useCartStore();
  const setCartDrawerOpen = useUIStore((s) => s.setCartDrawerOpen);
  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const discount = product.compareAtPrice
    ? calculateDiscount(product.price, product.compareAtPrice)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: `ci-${product.id}-${Date.now()}`,
      product,
      quantity: 1,
      color: product.colors?.[0]?.name,
      savedForLater: false,
    });
    setCartDrawerOpen(true);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleCompare(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.slug}`} className="block">
        {/* Image container */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
          {!imgError ? (
            <>
              <img
                src={product.images[0]?.src}
                alt={product.images[0]?.alt || product.name}
                className={cn(
                  'h-full w-full object-cover transition-all duration-700 ease-out',
                  isHovered ? 'scale-105' : 'scale-100',
                )}
                loading="lazy"
                onError={() => setImgError(true)}
              />
              {product.images[1] && (
                <img
                  src={product.images[1].src}
                  alt={product.images[1].alt}
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out',
                    isHovered ? 'opacity-100' : 'opacity-0',
                  )}
                  loading="lazy"
                />
              )}
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground/50">
              <div className="text-center">
                <ShoppingBag className="mx-auto h-8 w-8 mb-2" />
                <span className="text-xs">Image</span>
              </div>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.onSale && discount > 0 && <Badge variant="sale">-{discount}%</Badge>}
            {product.isNew && !product.onSale && <Badge variant="new">New</Badge>}
            {product.soldOut && <Badge variant="sold-out">Sold Out</Badge>}
            {product.freeShipping && !product.onSale && !product.isNew && (
              <Badge variant="free-shipping">Free Shipping</Badge>
            )}
          </div>

          {/* Quick actions overlay */}
          <div
            className={cn(
              'absolute right-3 top-3 flex flex-col gap-1.5 transition-all duration-300',
              isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2',
            )}
          >
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleWishlist}
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-colors',
                inWishlist
                  ? 'bg-error/90 text-white'
                  : 'bg-white/80 dark:bg-foreground/10 text-foreground hover:bg-white dark:hover:bg-foreground/20',
              )}
              aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={cn('h-3.5 w-3.5', inWishlist && 'fill-current')} />
            </motion.button>
            <button
              onClick={handleCompare}
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-colors',
                inCompare
                  ? 'bg-accent/90 text-white'
                  : 'bg-white/80 dark:bg-foreground/10 text-foreground hover:bg-white dark:hover:bg-foreground/20',
              )}
              aria-label={inCompare ? 'Remove from compare' : 'Add to compare'}
            >
              <GitCompare className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Quick add to cart button on hover */}
          <div
            className={cn(
              'absolute bottom-3 left-3 right-3 transition-all duration-300',
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2',
            )}
          >
            <button
              onClick={handleAddToCart}
              disabled={product.soldOut}
              className="w-full rounded-full bg-foreground/90 backdrop-blur-sm text-background py-2.5 text-xs font-medium hover:bg-foreground transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              {product.soldOut ? 'Sold Out' : 'Add to Cart'}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="mt-3 md:mt-4 space-y-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{product.brand}</p>
          <h3 className="text-sm md:text-base font-medium line-clamp-1 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-xs text-muted-foreground">
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
