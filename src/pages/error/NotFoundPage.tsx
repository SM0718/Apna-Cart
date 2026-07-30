import { Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <p className="text-8xl md:text-9xl font-light tracking-tight text-muted-foreground/30">
          404
        </p>
        <h1 className="text-2xl md:text-3xl font-semibold mt-4">Page not found</h1>
        <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-1 rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-all"
        >
          <ArrowLeft className="h-4 w-4" /> Go Home
        </Link>
      </motion.div>
    </div>
  );
}
