import { Link } from '@tanstack/react-router';
import { AlertTriangle } from 'lucide-react';

export default function ErrorPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-error/10 mb-4">
        <AlertTriangle className="h-7 w-7 text-error" />
      </div>
      <h1 className="text-2xl md:text-3xl font-semibold">Something went wrong</h1>
      <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
        An unexpected error occurred. Please try again later.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-all"
      >
        Go Home
      </Link>
    </div>
  );
}
