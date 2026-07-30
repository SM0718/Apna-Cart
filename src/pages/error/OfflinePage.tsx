import { WifiOff } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center px-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
        <WifiOff className="h-7 w-7 text-muted-foreground/60" />
      </div>
      <h1 className="text-2xl md:text-3xl font-semibold">You're offline</h1>
      <p className="text-muted-foreground mt-2 max-w-sm mx-auto">
        Check your internet connection and try again.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mt-6 inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-2.5 text-sm font-medium hover:opacity-90 transition-all"
      >
        Try Again
      </button>
    </div>
  );
}
