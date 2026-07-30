import { cn } from '@/lib/utils';
import { formatPrice } from '@/lib/formatters';

interface PriceProps {
  amount: number;
  originalAmount?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeStyles = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-2xl',
};

export default function Price({ amount, originalAmount, size = 'md', className }: PriceProps) {
  return (
    <span className={cn('inline-flex items-baseline gap-1.5', className)}>
      <span className={cn('font-semibold tracking-tight', sizeStyles[size])}>
        {formatPrice(amount)}
      </span>
      {originalAmount && originalAmount > amount && (
        <span
          className={cn(
            'text-muted-foreground line-through',
            size === 'xl' ? 'text-base' : 'text-xs',
          )}
        >
          {formatPrice(originalAmount)}
        </span>
      )}
    </span>
  );
}
