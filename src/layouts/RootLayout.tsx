import { Outlet } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { useRouterState } from '@tanstack/react-router';
import Navbar from '@/features/navbar/Navbar';
import Footer from '@/features/footer/Footer';
import CartDrawer from '@/features/cart/CartDrawer';
import SearchOverlay from '@/features/search/SearchOverlay';

export default function RootLayout() {
  const location = useRouterState({ select: (s) => s.location });

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
    </div>
  );
}
