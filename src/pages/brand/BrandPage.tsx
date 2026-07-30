import { useParams } from '@tanstack/react-router';
import { brands } from '@/data/brands';
import { products } from '@/data/products';
import ProductGrid from '@/features/product/ProductGrid';
import Breadcrumb from '@/components/custom/Breadcrumb';

export default function BrandPage() {
  const { slug } = useParams({ from: '/brand/$slug' });
  const brand = brands.find((b) => b.slug === slug);
  const brandProducts = products.filter((p) => p.brandSlug === slug);

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-6">
        <Breadcrumb items={[{ label: brand?.name || 'Brand' }]} />
      </div>

      <div className="container pb-12 md:pb-20">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-xl bg-muted overflow-hidden">
            <img src={brand?.logo} alt={brand?.name} className="h-full w-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{brand?.name}</h1>
            <p className="text-muted-foreground">{brand?.description}</p>
          </div>
        </div>

        <div className="mt-8">
          <ProductGrid products={brandProducts} columns={4} />
        </div>
      </div>
    </div>
  );
}
