import { type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface SectionProps {
  title?: string;
  subtitle?: string;
  link?: { label: string; href: string };
  children: ReactNode;
  className?: string;
  container?: boolean;
  fullWidth?: boolean;
}

export default function Section({
  title,
  subtitle,
  link,
  children,
  className,
  container = true,
  fullWidth,
}: SectionProps) {
  return (
    <section className={cn('py-12 md:py-20', fullWidth && 'overflow-hidden', className)}>
      <div className={container ? 'container' : ''}>
        {(title || subtitle) && (
          <ScrollReveal>
            <div className="flex items-end justify-between mb-8 md:mb-12">
              <div>
                {title && (
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight">
                    {title}
                  </h2>
                )}
                {subtitle && <p className="mt-2 text-muted-foreground max-w-xl">{subtitle}</p>}
              </div>
              {link && (
                <Link
                  to={link.href}
                  className="hidden md:flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              )}
            </div>
          </ScrollReveal>
        )}
        {children}
        {link && (
          <div className="mt-6 text-center md:hidden">
            <Link
              to={link.href}
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
