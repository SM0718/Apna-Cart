import { useState, useEffect, useRef } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, TrendingUp, Clock, ArrowRight } from 'lucide-react';
import { useUIStore } from '@/store/ui-store';
import { products } from '@/data/products';

const popularSearches = [
  'Wireless Headphones',
  'Smart Watch',
  'Minimalist Backpack',
  'Running Shoes',
  'Skincare Set',
];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof products>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (query.length > 1) {
      const q = query.toLowerCase();
      setResults(
        products
          .filter(
            (p) =>
              p.name.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q) ||
              p.brand.toLowerCase().includes(q) ||
              p.tags.some((t) => t.toLowerCase().includes(q)),
          )
          .slice(0, 8),
      );
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setSearchOpen(false);
  };

  if (!searchOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[80] bg-background/95 backdrop-blur-xl"
      onKeyDown={handleKeyDown}
    >
      <div className="container max-w-2xl mx-auto pt-20 md:pt-28 px-4">
        {/* Search input */}
        <form onSubmit={handleSubmit} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full h-14 pl-12 pr-12 bg-transparent border-b-2 border-foreground/20 focus:border-foreground text-xl md:text-2xl font-light outline-none transition-colors"
            autoComplete="off"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </form>

        {/* Results / Suggestions */}
        <div className="mt-8">
          {results.length > 0 ? (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-3">
                Suggestions
              </p>
              {results.map((product) => (
                <button
                  key={product.id}
                  onClick={() => {
                    navigate(`/product/${product.slug}`);
                    setSearchOpen(false);
                  }}
                  className="flex items-center gap-4 w-full px-3 py-2.5 rounded-lg hover:bg-foreground/5 transition-colors text-left group"
                >
                  <div className="h-12 w-12 shrink-0 rounded-lg bg-muted overflow-hidden">
                    <img
                      src={product.images[0]?.src}
                      alt={product.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {product.category} · ₹{product.price.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          ) : query.length > 1 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No results found for "{query}"</p>
              <button
                onClick={() => {
                  navigate(`/products?q=${encodeURIComponent(query)}`);
                  setSearchOpen(false);
                }}
                className="mt-2 text-sm text-accent hover:underline"
              >
                Browse all products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Popular searches */}
              <div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium uppercase tracking-wider mb-3">
                  <TrendingUp className="h-3 w-3" /> Popular Searches
                </div>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 text-sm rounded-full border border-border/50 hover:border-foreground/30 hover:bg-foreground/5 transition-all"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trending products */}
              <div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium uppercase tracking-wider mb-3">
                  <Clock className="h-3 w-3" /> Trending Now
                </div>
                <div className="space-y-2">
                  {products
                    .filter((p) => p.isTrending)
                    .slice(0, 3)
                    .map((product) => (
                      <button
                        key={product.id}
                        onClick={() => {
                          navigate(`/product/${product.slug}`);
                          setSearchOpen(false);
                        }}
                        className="flex items-center gap-3 w-full text-left group"
                      >
                        <div className="h-10 w-10 shrink-0 rounded-lg bg-muted overflow-hidden">
                          <img
                            src={product.images[0]?.src}
                            alt={product.name}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm truncate group-hover:text-accent transition-colors">
                            {product.name}
                          </p>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
