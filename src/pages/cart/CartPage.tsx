import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ShoppingBag, Minus, Plus, Trash2, ArrowLeft, Tag } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/formatters';
import EmptyState from '@/components/custom/EmptyState';
import Breadcrumb from '@/components/custom/Breadcrumb';

export default function CartPage() {
  const { items, removeItem, updateQuantity, toggleSaveForLater, getSummary } = useCartStore();
  const { subtotal, total, itemCount } = getSummary();
  const activeItems = items.filter((i) => !i.savedForLater);
  const savedItems = items.filter((i) => i.savedForLater);

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-6">
        <Breadcrumb items={[{ label: 'Cart' }]} />
      </div>

      <div className="container pb-12 md:pb-20">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">
          Shopping Cart ({itemCount})
        </h1>

        {activeItems.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your cart is empty"
            description="Looks like you haven't added anything yet."
            action={
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-all"
              >
                Browse Products
              </Link>
            }
          />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            {/* Items */}
            <div className="space-y-4">
              {activeItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className="flex gap-4 rounded-xl border border-border/50 p-4"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="h-24 w-24 shrink-0 rounded-lg bg-muted overflow-hidden"
                  >
                    <img
                      src={item.product.images[0]?.src}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="font-medium hover:text-accent transition-colors line-clamp-1"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-muted-foreground hover:text-error transition-colors ml-2"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {item.color && `${item.color}`}
                      {item.color && item.size && ' · '}
                      {item.size && `${item.size}`}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-border/50 rounded-full">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-2 hover:bg-foreground/5 transition-colors rounded-l-full"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-2 hover:bg-foreground/5 transition-colors rounded-r-full"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="font-semibold">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleSaveForLater(item.id)}
                      className="text-xs text-muted-foreground hover:text-foreground transition-colors mt-1"
                    >
                      Save for later
                    </button>
                  </div>
                </motion.div>
              ))}

              {/* Saved for later */}
              {savedItems.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-sm font-semibold mb-3">
                    Saved for Later ({savedItems.length})
                  </h3>
                  <div className="space-y-3">
                    {savedItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 text-sm">
                        <div className="h-12 w-12 rounded-lg bg-muted overflow-hidden">
                          <img
                            src={item.product.images[0]?.src}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="line-clamp-1">{item.product.name}</p>
                          <p className="text-muted-foreground">{formatPrice(item.product.price)}</p>
                        </div>
                        <button
                          onClick={() => toggleSaveForLater(item.id)}
                          className="text-accent text-xs font-medium hover:underline"
                        >
                          Move to Cart
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="lg:sticky lg:top-28 h-fit">
              <div className="rounded-xl border border-border/50 p-6 space-y-4">
                <h3 className="font-semibold">Order Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>
                      {subtotal >= 999 ? (
                        <span className="text-success">Free</span>
                      ) : (
                        formatPrice(99)
                      )}
                    </span>
                  </div>
                </div>
                <div className="border-t border-border/50 pt-4 flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <Link
                  to="/checkout"
                  className="flex items-center justify-center w-full rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:opacity-90 transition-all"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  to="/products"
                  className="flex items-center justify-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" /> Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
