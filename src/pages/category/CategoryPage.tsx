import { useParams } from '@tanstack/react-router';
import { useProducts } from '@/hooks/useQueryHooks';
import { categories } from '@/data/categories';
import ProductGrid from '@/features/product/ProductGrid';
import Breadcrumb from '@/components/custom/Breadcrumb';

export default function CategoryPage() {
  const { slug } = useParams({ from: '/category/$slug' });
  const category = categories.find((c) => c.slug === slug);
  const { data, isLoading } = useProducts({ category: slug });

  return (
    <div className="pt-20 md:pt-24">
      <div className="container py-6">
        <Breadcrumb items={[{ label: category?.name || 'Category' }]} />
      </div>

      <div className="container pb-12 md:pb-20">
        <h1 className="text-2xl md:text-4xl font-semibold tracking-tight">
          {category?.name || 'Category'}
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl">{category?.description}</p>

        <div className="mt-8">
          <ProductGrid
            products={data?.data || []}
            loading={isLoading}
            columns={4}
            skeletonCount={8}
          />
        </div>
      </div>
    </div>
  );
}
