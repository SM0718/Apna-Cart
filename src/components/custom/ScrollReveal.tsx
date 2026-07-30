import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { slideUp, fadeIn } from '@/lib/animations';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'fade';
  delay?: number;
}

export default function ScrollReveal({
  children,
  className,
  direction = 'up',
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  const variants = direction === 'up' ? slideUp : fadeIn;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={{
        hidden: variants.hidden,
        visible: { ...variants.visible, transition: { delay, ...variants.visible.transition } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
