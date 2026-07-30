import type { Variants } from 'framer-motion';

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
};

export const slideUp: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

export const slideDown: Variants = {
  hidden: { y: -20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

export const slideInLeft: Variants = {
  hidden: { x: -20, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

export const slideInRight: Variants = {
  hidden: { x: 20, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { scale: 0.95, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
};

export const scaleOnHover = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
  transition: { type: 'spring', stiffness: 400, damping: 17 },
};

export const pageTransition: Variants = {
  hidden: { opacity: 0, y: 8 },
  enter: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] } },
};

export const imageZoom: Variants = {
  hover: { scale: 1.08, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};

export const cardHover = {
  whileHover: { y: -4, boxShadow: '0 20px 40px rgba(0,0,0,0.08)' },
  transition: { type: 'spring', stiffness: 300, damping: 25 },
};

export const springTransition = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
};

export const smoothEasing = [0.25, 0.1, 0.25, 1] as const;

export function getSlideInDirection(direction: 'up' | 'down' | 'left' | 'right') {
  const map = { up: slideUp, down: slideDown, left: slideInLeft, right: slideInRight };
  return map[direction];
}
