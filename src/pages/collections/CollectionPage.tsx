import { Link, useParams } from '@tanstack/react-router';
import { useCollection, useCollectionProducts } from '@/hooks/useQueryHooks';
import ProductGrid from '@/features/product/ProductGrid';
import Breadcrumb from '@/components/custom/Breadcrumb';

export default function CollectionPage() {
  const { slug } = useParams({ from: '/collections/$slug' });
  const { data: collection, isLoading } = useCollection(slug || '');
  const { data: collectionProducts, isLoading: productsLoading } = useCollectionProducts(
    slug || '',
  );

  if (isLoading)
    return (
      <div className="pt-20 md:pt-24 container py-20">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-foreground/20 border-t-foreground mx-auto" />
      </div>
    );

  if (!collection)
    return (
      <div className="pt-20 md:pt-24 container py-20 text-center">
        <p className="text-muted-foreground">Collection not found</p>
      </div>
    );

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-6">
        <Breadcrumb
          items={[{ label: 'Collections', href: '/products' }, { label: collection.name }]}
        />
      </div>

      <div className="h-48 md:h-72 bg-muted overflow-hidden">
        <img src={collection.image} alt={collection.name} className="h-full w-full object-cover" />
      </div>

      <div className="container py-8 md:py-12">
        <h1 className="text-2xl md:text-4xl font-semibold tracking-tight">{collection.name}</h1>
        <p className="mt-2 text-muted-foreground max-w-xl">{collection.description}</p>

        <div className="mt-8">
          <ProductGrid
            products={collectionProducts || []}
            loading={productsLoading}
            columns={4}
            skeletonCount={4}
          />
        </div>
      </div>
    </div>
  );
}
