'use client';

import { motion, useReducedMotion } from 'motion/react';
import { HiOutlineArrowDown } from 'react-icons/hi';
import { cn } from '@/utils/cn';
import MicroLabel from './MicroLabel';

export default function ScrollHint({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn('flex items-center gap-2 text-muted-dark', className)}>
      <MicroLabel className="text-muted-dark">Scroll</MicroLabel>
      <motion.span
        animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <HiOutlineArrowDown aria-hidden size={16} />
      </motion.span>
    </div>
  );
}
