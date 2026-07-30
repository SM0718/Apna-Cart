import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Check, CreditCard, MapPin, Package, Truck } from 'lucide-react';
import { useCartStore } from '@/store/cart-store';
import { formatPrice } from '@/lib/formatters';
import Breadcrumb from '@/components/custom/Breadcrumb';
import { cn } from '@/lib/utils';

const steps = [
  { id: 'shipping', label: 'Shipping', icon: MapPin },
  { id: 'payment', label: 'Payment', icon: CreditCard },
  { id: 'review', label: 'Review', icon: Package },
  { id: 'confirmation', label: 'Confirmation', icon: Check },
];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const { getSummary } = useCartStore();
  const { subtotal, total, itemCount } = getSummary();
  const { items } = useCartStore();
  const activeItems = items.filter((i) => !i.savedForLater);

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-6">
        <Breadcrumb items={[{ label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />
      </div>

      <div className="container pb-12 md:pb-20">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8">Checkout</h1>

        {/* Progress */}
        <div className="hidden md:flex items-center gap-2 mb-8">
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-center gap-2 flex-1">
              <div
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  i <= currentStep
                    ? 'bg-foreground text-background'
                    : 'bg-muted text-muted-foreground',
                )}
              >
                <step.icon className="h-4 w-4" />
                {step.label}
              </div>
              {i < steps.length - 1 && (
                <div
                  className={cn('flex-1 h-px', i < currentStep ? 'bg-foreground' : 'bg-border')}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Main form area */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 0 && (
                  <div className="rounded-xl border border-border/50 p-6 space-y-4">
                    <h2 className="text-lg font-semibold">Shipping Address</h2>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="col-span-2">
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">
                          Full Name
                        </label>
                        <input
                          className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                          placeholder="Arjun Mehta"
                        />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">
                          Phone
                        </label>
                        <input
                          className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                      <div className="col-span-2 md:col-span-1">
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">
                          Pincode
                        </label>
                        <input
                          className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                          placeholder="560038"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">
                          Address
                        </label>
                        <input
                          className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                          placeholder="42, Indiranagar, 100 Feet Road"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">
                          City
                        </label>
                        <input
                          className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                          placeholder="Bangalore"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-muted-foreground mb-1 block">
                          State
                        </label>
                        <input
                          className="w-full h-11 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                          placeholder="Karnataka"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="rounded-xl border border-border/50 p-6 space-y-4">
                    <h2 className="text-lg font-semibold">Payment Method</h2>
                    <div className="space-y-2">
                      {[
                        { id: 'upi', label: 'UPI', desc: 'Google Pay, PhonePe, Paytm' },
                        {
                          id: 'card',
                          label: 'Credit / Debit Card',
                          desc: 'Visa, Mastercard, RuPay',
                        },
                        { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive' },
                      ].map((method) => (
                        <label
                          key={method.id}
                          className="flex items-center gap-3 p-4 rounded-lg border border-border/50 cursor-pointer hover:bg-foreground/5 transition-colors has-[:checked]:border-foreground"
                        >
                          <input
                            type="radio"
                            name="payment"
                            defaultChecked={method.id === 'upi'}
                            className="h-4 w-4 accent-foreground"
                          />
                          <div>
                            <p className="text-sm font-medium">{method.label}</p>
                            <p className="text-xs text-muted-foreground">{method.desc}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="rounded-xl border border-border/50 p-6 space-y-4">
                    <h2 className="text-lg font-semibold">Review Your Order</h2>
                    {activeItems.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 py-2">
                        <div className="h-16 w-16 rounded-lg bg-muted overflow-hidden">
                          <img
                            src={item.product.images[0]?.src}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium line-clamp-1">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-sm font-semibold">
                          {formatPrice(item.product.price * item.quantity)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="text-center py-12">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                      className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/10 mb-6"
                    >
                      <Check className="h-10 w-10 text-success" />
                    </motion.div>
                    <h2 className="text-2xl font-semibold">Order Confirmed!</h2>
                    <p className="text-muted-foreground mt-2">
                      Your order has been placed successfully.
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">Order ID: ORD-{Date.now()}</p>
                    <Link
                      to="/account/orders"
                      className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-all"
                    >
                      View Orders
                    </Link>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            {currentStep < 3 && (
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                  className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                >
                  <ChevronLeft className="h-4 w-4" /> Back
                </button>
                <button
                  onClick={() => setCurrentStep(Math.min(3, currentStep + 1))}
                  className="flex items-center gap-1 rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-all"
                >
                  {currentStep === 2 ? 'Place Order' : 'Continue'}{' '}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Order Summary sidebar */}
          {currentStep < 3 && (
            <div className="lg:sticky lg:top-28 h-fit">
              <div className="rounded-xl border border-border/50 p-6 space-y-3">
                <h3 className="font-semibold">Order Summary</h3>
                {activeItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 text-sm">
                    <div className="h-10 w-10 rounded-lg bg-muted overflow-hidden">
                      <img
                        src={item.product.images[0]?.src}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="line-clamp-1">{item.product.name}</p>
                      <p className="text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
                <div className="border-t border-border/50 pt-3 space-y-1 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span className="text-success">Free</span>
                  </div>
                </div>
                <div className="border-t border-border/50 pt-3 flex justify-between font-semibold text-lg">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
