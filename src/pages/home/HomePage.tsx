import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  Truck,
  Shield,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  useFeaturedProducts,
  useTrendingProducts,
  useBestSellers,
  useFlashSales,
  useCollections,
} from '@/hooks/useQueryHooks';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';
import { testimonials } from '@/data/constants';
import { siteConfig } from '@/data/constants';
import ProductGrid from '@/features/product/ProductGrid';
import ProductCard from '@/features/product/ProductCard';
import ScrollReveal from '@/components/custom/ScrollReveal';
import Section from '@/components/custom/Section';
import Badge from '@/components/custom/Badge';
import AnimatedButton from '@/components/custom/AnimatedButton';
import { useCountdown } from '@/hooks/useCountdown';
import { flashSaleProducts } from '@/data/products';

function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-b from-muted/50 to-background overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-accent/3 blur-[100px]" />
      </div>

      <div className="container relative z-10 pt-20 md:pt-0">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left content */}
          <div className="max-w-xl">
            <ScrollReveal>
              <Badge variant="default" className="mb-4">
                New Collection 2025
              </Badge>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1]">
                Premium Products <span className="text-accent">Curated</span>
                <br />
                for You
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-4 md:mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
                Discover a carefully selected collection of the finest products — from audio and
                wearables to fashion and home essentials.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap gap-3 mt-6 md:mt-8">
                <Link to="/products">
                  <AnimatedButton variant="primary" size="lg">
                    Shop Now <ArrowRight className="h-4 w-4" />
                  </AnimatedButton>
                </Link>
                <Link to="/collections/tech-essentials">
                  <AnimatedButton variant="outline" size="lg">
                    Explore Collections
                  </AnimatedButton>
                </Link>
              </div>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={0.4}>
              <div className="flex items-center gap-6 md:gap-10 mt-8 md:mt-12">
                {[
                  { value: '500+', label: 'Products' },
                  { value: '50K+', label: 'Happy Customers' },
                  { value: '4.8', label: 'Avg. Rating' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xl md:text-2xl font-semibold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right - floating product images */}
          <ScrollReveal delay={0.3} direction="fade">
            <div className="relative hidden lg:flex items-center justify-center">
              <div className="relative h-[500px] w-[500px]">
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-0 right-0 h-64 w-56 overflow-hidden rounded-2xl shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80"
                    alt="Product"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute bottom-0 left-0 h-56 w-48 overflow-hidden rounded-2xl shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80"
                    alt="Product"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
                <motion.div
                  animate={{ y: [-8, 8, -8] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="absolute bottom-20 right-10 h-40 w-36 overflow-hidden rounded-2xl shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80"
                    alt="Product"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function FeaturedCategories() {
  return (
    <Section
      title="Shop by Category"
      subtitle="Browse our curated categories to find exactly what you're looking for."
      link={{ label: 'View All', href: '/products' }}
    >
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
        {categories.slice(0, 6).map((cat, i) => (
          <ScrollReveal key={cat.id} delay={i * 0.05}>
            <Link
              to={`/category/${cat.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden rounded-xl bg-muted"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-sm font-medium text-white">{cat.name}</h3>
                <p className="text-xs text-white/70 mt-0.5">{cat.productCount} Products</p>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

function TrendingProducts() {
  const { data, isLoading } = useTrendingProducts();
  return (
    <Section
      title="Trending Now"
      subtitle="The most popular products our customers love right now."
      link={{ label: 'View All', href: '/products?sort=rating' }}
    >
      <ProductGrid products={data || []} loading={isLoading} columns={4} skeletonCount={4} />
    </Section>
  );
}

function FlashSale() {
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 3);
  const countdown = useCountdown(targetDate.toISOString());
  const products = flashSaleProducts;

  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 md:mb-12">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
                Flash Sale
              </h2>
              <Badge variant="sale">Limited Time</Badge>
            </div>
            <p className="mt-2 text-muted-foreground">Hurry! These deals won't last long.</p>
          </div>
          <div className="flex items-center gap-3">
            {Object.entries(countdown).map(([unit, value]) => (
              <div key={unit} className="text-center">
                <div className="flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-lg bg-background border border-border/50">
                  <span className="text-lg md:text-xl font-semibold tabular-nums">
                    {String(value).padStart(2, '0')}
                  </span>
                </div>
                <p className="text-[10px] text-muted-foreground uppercase mt-1">{unit}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {products.map((product, i) => (
            <ScrollReveal key={product.id} delay={i * 0.05}>
              <ProductCard product={product} index={i} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellers() {
  const { data, isLoading } = useBestSellers();
  return (
    <Section
      title="Best Sellers"
      subtitle="Our most popular products, loved by thousands."
      link={{ label: 'View All', href: '/products?sort=rating' }}
    >
      <ProductGrid
        products={data?.slice(0, 8) || []}
        loading={isLoading}
        columns={4}
        skeletonCount={4}
      />
    </Section>
  );
}

function CollectionsShowcase() {
  const { data: collections } = useCollections();
  return (
    <Section title="Featured Collections" subtitle="Curated selections for every style and need.">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {collections?.slice(0, 3).map((col, i) => (
          <ScrollReveal key={col.id} delay={i * 0.1}>
            <Link
              to={`/collections/${col.slug}`}
              className="group relative block aspect-[16/10] md:aspect-[4/5] overflow-hidden rounded-xl bg-muted"
            >
              <img
                src={col.image}
                alt={col.name}
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-lg md:text-xl font-semibold text-white">{col.name}</h3>
                <p className="text-sm text-white/70 mt-1 line-clamp-1">{col.description}</p>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

function FeaturedBrands() {
  return (
    <Section title="Featured Brands" subtitle="Discover products from our premium brand partners.">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {brands.slice(0, 8).map((brand, i) => (
          <ScrollReveal key={brand.id} delay={i * 0.04}>
            <Link
              to={`/brand/${brand.slug}`}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border/50 p-6 md:p-8 hover:border-foreground/20 hover:bg-foreground/5 transition-all group"
            >
              <div className="h-12 w-12 rounded-full bg-muted overflow-hidden">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <span className="text-sm font-medium group-hover:text-accent transition-colors">
                {brand.name}
              </span>
              <span className="text-xs text-muted-foreground">{brand.productCount} Products</span>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-12 md:py-20 bg-muted/30">
      <div className="container">
        <ScrollReveal>
          <div className="text-center mb-10 md:mb-14">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-muted-foreground">Real reviews from real customers.</p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.id} delay={i * 0.08}>
              <div className="rounded-xl border border-border/50 p-6 bg-background h-full">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">"{t.quote}"</p>
                <div className="mt-4 pt-4 border-t border-border/50">
                  <p className="text-sm font-medium">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl bg-foreground text-background px-6 py-12 md:px-16 md:py-20 text-center">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-40 -right-40 h-[400px] w-[400px] rounded-full bg-white/5 blur-[80px]" />
              <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-white/5 blur-[80px]" />
            </div>
            <div className="relative z-10 max-w-lg mx-auto">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
                Stay in the Loop
              </h2>
              <p className="mt-3 text-background/70">
                Subscribe to get special offers, new arrivals, and curated recommendations.
              </p>
              <form
                className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 h-12 px-4 rounded-full bg-background/10 border border-background/20 text-background placeholder:text-background/40 outline-none focus:border-background/50 transition-colors text-sm"
                />
                <button
                  type="submit"
                  className="h-12 px-6 rounded-full bg-white text-foreground text-sm font-medium hover:bg-white/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function InstagramSection() {
  const images = [
    'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&q=80',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80',
    'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=80',
    'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&q=80',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80',
  ];

  return (
    <section className="pb-12 md:pb-20">
      <div className="container">
        <ScrollReveal>
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Follow Us</h2>
            <p className="mt-1 text-sm text-muted-foreground">@{siteConfig.social.instagram}</p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-5 gap-2 md:gap-4">
          {images.map((src, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                <img
                  src={src}
                  alt="Instagram"
                  className="h-full w-full object-cover transition-all duration-500 hover:scale-110"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturedCategories />
      <TrendingProducts />
      <FlashSale />
      <BestSellers />
      <CollectionsShowcase />
      <FeaturedBrands />
      <TestimonialsSection />
      <NewsletterSection />
      <InstagramSection />
    </div>
  );
}
