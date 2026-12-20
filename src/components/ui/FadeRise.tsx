'use client';

import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/utils/cn';

/**
 * `fade-rise` motion pattern: fade in + rise 16px, once, 20% in view.
 * See docs/DESIGN.md §9. Never use on the hero h1 (LCP safety).
 */
export default function FadeRise({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'li' | 'p';
}) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      className={cn(className)}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
