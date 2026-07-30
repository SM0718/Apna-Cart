import { Outlet, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';

export default function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border/50">
        <div className="container flex h-16 items-center">
          <Link to="/" className="text-xl font-semibold tracking-tight">
            apna<span className="text-accent">cart</span>
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
}
