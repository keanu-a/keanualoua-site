'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/utils/cn';

const navLinks = [
  { title: 'About', href: '/about' },
  { title: 'Projects', href: '/projects' },
];

export default function MobileNav({
  className,
  closeNav,
}: {
  className?: string;
  closeNav: () => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <nav className={cn(className)}>
      {navLinks.map((link, idx) => (
        <p key={link.href} className="overflow-hidden">
          <motion.span
            className="block"
            initial={reduceMotion ? false : { y: '100%' }}
            animate={{ y: 0 }}
            transition={{
              duration: 0.7,
              delay: idx * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link
              href={link.href}
              onClick={closeNav}
              className="font-display text-display font-black uppercase"
            >
              {link.title}
            </Link>
          </motion.span>
        </p>
      ))}
    </nav>
  );
}
