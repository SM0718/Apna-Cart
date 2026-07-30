import { useState, useEffect } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Heart, Menu, X, Sun, Moon, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/store/ui-store';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useTheme } from '@/app/theme-provider';
import { categories } from '@/data/categories';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);
  const { setSearchOpen } = useUIStore();
  const { getSummary } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const { itemCount } = getSummary();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm'
          : 'bg-transparent',
      )}
    >
      <div className="container">
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden -ml-2 p-2 text-foreground/80 hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-1 text-xl font-semibold tracking-tight shrink-0"
          >
            apna<span className="text-accent">cart</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {categories.slice(0, 6).map((cat) => (
              <div
                key={cat.slug}
                className="relative"
                onMouseEnter={() => setActiveMega(cat.slug)}
                onMouseLeave={() => setActiveMega(null)}
              >
                <Link
                  to={`/category/${cat.slug}`}
                  className={cn(
                    'px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                    'text-muted-foreground hover:text-foreground hover:bg-foreground/5',
                  )}
                >
                  {cat.name}
                </Link>
                <AnimatePresence>
                  {activeMega === cat.slug && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute top-full left-0 pt-2"
                    >
                      <div className="bg-background border border-border/50 rounded-xl shadow-xl backdrop-blur-xl p-6 min-w-[200px]">
                        {cat.subcategories?.map((sub) => (
                          <Link
                            key={sub}
                            to={`/products?category=${cat.slug}&subcategory=${sub.toLowerCase().replace(/\s+/g, '-')}`}
                            className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-foreground/5 rounded-lg transition-colors"
                          >
                            {sub}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1 md:gap-2">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-foreground/80 hover:text-foreground transition-colors rounded-lg hover:bg-foreground/5"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="hidden md:flex p-2 text-foreground/80 hover:text-foreground transition-colors rounded-lg hover:bg-foreground/5"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Account */}
            <Link
              to="/account/profile"
              className="hidden md:flex p-2 text-foreground/80 hover:text-foreground transition-colors rounded-lg hover:bg-foreground/5"
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Link>

            {/* Wishlist */}
            <Link
              to="/account/wishlist"
              className="relative p-2 text-foreground/80 hover:text-foreground transition-colors rounded-lg hover:bg-foreground/5"
              aria-label="Wishlist"
            >
              <Heart className="h-5 w-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-error text-[10px] font-medium text-white flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => useUIStore.getState().setCartDrawerOpen(true)}
              className="relative p-2 text-foreground/80 hover:text-foreground transition-colors rounded-lg hover:bg-foreground/5"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-foreground text-[10px] font-medium text-background flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border/50 bg-background lg:hidden overflow-hidden"
          >
            <div className="container py-4 space-y-1">
              {categories.map((cat) => (
                <div key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-foreground/5 transition-colors"
                  >
                    {cat.name}
                  </Link>
                </div>
              ))}
              <hr className="my-2 border-border/50" />
              <Link
                to="/account/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-foreground/5 transition-colors"
              >
                <User className="h-4 w-4" /> My Account
              </Link>
              <button
                onClick={() => {
                  toggleTheme();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium rounded-lg hover:bg-foreground/5 transition-colors"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
