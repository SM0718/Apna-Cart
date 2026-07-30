import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Plus, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import toast from 'react-hot-toast';
import { useUserAddresses } from '@/hooks/useQueryHooks';
import { addressSchema, type AddressInput } from '@/lib/validators';
import { addresses as mockAddresses } from '@/data/users';
import EmptyState from '@/components/custom/EmptyState';
import type { Address } from '@/types/user';

export default function AddressesPage() {
  const { data: fetchedAddresses } = useUserAddresses();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (fetchedAddresses) setAddresses(fetchedAddresses);
  }, [fetchedAddresses]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
    defaultValues: { isDefault: addresses.length === 0 },
  });

  const onSubmit = async (data: AddressInput) => {
    await new Promise((r) => setTimeout(r, 500));
    const newAddress: Address = {
      id: `addr-${Date.now()}`,
      userId: 'u-1',
      fullName: data.fullName,
      phone: data.phone,
      address: data.address,
      city: data.city,
      state: data.state,
      pincode: data.pincode,
      isDefault: data.isDefault ?? addresses.length === 0,
      type: 'home',
    };
    let updated = [...addresses];
    if (newAddress.isDefault) {
      updated = updated.map((a) => ({ ...a, isDefault: false }));
    }
    updated.push(newAddress);
    setAddresses(updated);
    reset();
    setShowModal(false);
    toast.success('Address added successfully');
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Saved Addresses</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1 rounded-full bg-foreground text-background px-4 py-2 text-xs font-medium hover:opacity-90 transition-all"
        >
          <Plus className="h-3 w-3" /> Add New
        </button>
      </div>

      {addresses.length > 0 ? (
        <div className="space-y-3">
          {addresses.map((addr) => (
            <div key={addr.id} className="rounded-xl border border-border/50 p-4">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                <div>
                  <p className="text-sm font-medium">{addr.fullName}</p>
                  <p className="text-sm text-muted-foreground">
                    {addr.address}, {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{addr.phone}</p>
                  {addr.isDefault && (
                    <span className="mt-1 inline-flex rounded-full bg-foreground/5 text-[10px] font-medium px-2 py-0.5 uppercase tracking-wider">
                      Default
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={MapPin}
          title="No addresses"
          description="Add an address for faster checkout."
        />
      )}

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            >
              <div className="w-full max-w-lg rounded-2xl border border-border/50 bg-background shadow-2xl">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
                  <h3 className="font-semibold">Add New Address</h3>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-1 rounded-lg hover:bg-foreground/5 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2 md:col-span-1">
                      <label className="text-xs font-medium text-muted-foreground mb-1 block">
                        Full Name
                      </label>
                      <input
                        {...register('fullName')}
                        className="w-full h-10 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                        placeholder="Arjun Mehta"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-error mt-0.5">{errors.fullName.message}</p>
                      )}
                    </div>
                    <div className="col-span-2 md:col-span-1">
                      <label className="text-xs font-medium text-muted-foreground mb-1 block">
                        Phone
                      </label>
                      <input
                        {...register('phone')}
                        className="w-full h-10 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                        placeholder="+91 98765 43210"
                      />
                      {errors.phone && (
                        <p className="text-xs text-error mt-0.5">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1 block">
                      Address
                    </label>
                    <input
                      {...register('address')}
                      className="w-full h-10 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                      placeholder="42, Indiranagar, 100 Feet Road"
                    />
                    {errors.address && (
                      <p className="text-xs text-error mt-0.5">{errors.address.message}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1 block">
                        City
                      </label>
                      <input
                        {...register('city')}
                        className="w-full h-10 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                        placeholder="Bangalore"
                      />
                      {errors.city && (
                        <p className="text-xs text-error mt-0.5">{errors.city.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1 block">
                        State
                      </label>
                      <input
                        {...register('state')}
                        className="w-full h-10 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                        placeholder="Karnataka"
                      />
                      {errors.state && (
                        <p className="text-xs text-error mt-0.5">{errors.state.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground mb-1 block">
                        Pincode
                      </label>
                      <input
                        {...register('pincode')}
                        className="w-full h-10 px-3 rounded-lg border border-border/50 bg-background text-sm outline-none focus:border-foreground/30 transition-colors"
                        placeholder="560038"
                        maxLength={6}
                      />
                      {errors.pincode && (
                        <p className="text-xs text-error mt-0.5">{errors.pincode.message}</p>
                      )}
                    </div>
                  </div>

                  <label className="flex items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      {...register('isDefault')}
                      className="h-4 w-4 rounded border-border/50 accent-foreground"
                    />
                    Set as default address
                  </label>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="flex-1 rounded-full border border-border/50 px-4 py-2.5 text-sm font-medium hover:bg-foreground/5 transition-all"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 rounded-full bg-foreground text-background px-4 py-2.5 text-sm font-medium hover:opacity-90 transition-all disabled:opacity-50"
                    >
                      {isSubmitting ? 'Saving...' : 'Save Address'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
