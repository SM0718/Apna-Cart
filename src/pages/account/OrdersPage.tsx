import { useOrders } from '@/hooks/useQueryHooks';
import { BadgeAlert, Package } from 'lucide-react';
import { formatPrice } from '@/lib/formatters';
import Badge from '@/components/custom/Badge';
import EmptyState from '@/components/custom/EmptyState';
import { Link } from '@tanstack/react-router';

export default function OrdersPage() {
  const { data: orders, isLoading } = useOrders();

  if (isLoading)
    return (
      <div className="h-40 flex items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/20 border-t-foreground" />
      </div>
    );

  if (!orders?.length)
    return (
      <EmptyState
        icon={Package}
        title="No orders yet"
        description="Your orders will appear here once you make a purchase."
        action={
          <Link
            to="/products"
            className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium"
          >
            Browse Products
          </Link>
        }
      />
    );

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="rounded-xl border border-border/50 p-4 md:p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-sm font-medium">{order.id}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>
            <Badge
              variant={
                order.status === 'delivered'
                  ? 'success'
                  : order.status === 'cancelled'
                    ? 'sold-out'
                    : 'default'
              }
            >
              {order.status}
            </Badge>
          </div>
          <div className="space-y-2">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-lg bg-muted overflow-hidden">
                  <img
                    src={item.product.images[0]?.src}
                    alt={item.product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm line-clamp-1">{item.product.name}</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="text-sm font-medium">
                  {formatPrice(item.product.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
            <p className="text-xs text-muted-foreground">{order.items.length} item(s)</p>
            <p className="text-sm font-semibold">Total: {formatPrice(order.total)}</p>
          </div>
          {order.trackingId && (
            <p className="text-xs text-muted-foreground mt-2">Tracking: {order.trackingId}</p>
          )}
        </div>
      ))}
    </div>
  );
}
