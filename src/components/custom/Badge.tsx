import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'default' | 'sale' | 'new' | 'sold-out' | 'free-shipping' | 'success' | 'warning';
  children: ReactNode;
  className?: string;
}

const variantStyles = {
  default: 'bg-foreground/5 text-foreground',
  sale: 'bg-error/10 text-error',
  new: 'bg-accent/10 text-accent',
  'sold-out': 'bg-muted-foreground/10 text-muted-foreground',
  'free-shipping': 'bg-success/10 text-success',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
};

export default function Badge({ variant = 'default', children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide uppercase',
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
