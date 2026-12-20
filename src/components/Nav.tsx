'use client';

import { useState } from 'react';
import Link from 'next/link';
import Hamburger from 'hamburger-react';
import Time from './Time';
import StaggerReelText from './ui/StaggerReelText';
import MicroLabel from './ui/MicroLabel';
import { cn } from '@/utils/cn';
import MobileNav from './MobileNav';

const navLinks: { text: string; href: string }[] = [
  { text: 'About', href: '/about' },
  { text: 'Projects', href: '/projects' },
];

const HAMBURGER_ICON_SIZE = 20;

export default function Nav() {
  const [navActive, setNavActive] = useState<boolean>(false);

  return (
    <header className="theme-ink fixed top-0 z-50 w-full bg-ink text-paper">
      <div
        className={cn(
          'flex flex-col border-b border-paper/15 px-4 transition-[height] duration-300 md:px-8',
          navActive && 'h-screen'
        )}
      >
        <div className="flex items-start justify-between py-3 md:py-4">
          <div className="flex flex-col gap-0.5">
            <MicroLabel className="text-muted-dark">Here: Las Vegas</MicroLabel>
            <MicroLabel className="text-muted-dark">
              Now: <Time />
            </MicroLabel>
            <Link
              href="/"
              onClick={() => setNavActive(false)}
              className="mt-1 block w-fit"
            >
              <StaggerReelText
                text="KEANU"
                initialTextColor="text-paper"
                hoveredTextColor="text-accent-light"
                className="font-display text-2xl font-black tracking-tight"
              />
            </Link>
          </div>

          <nav className="hidden items-center gap-6 pt-2 sm:flex">
            {navLinks.map(({ text, href }) => (
              <Link href={href} key={href}>
                <StaggerReelText
                  text={text}
                  initialTextColor="text-paper"
                  hoveredTextColor="text-accent-light"
                  className="font-mono text-label uppercase"
                />
              </Link>
            ))}
          </nav>

          <div className="pt-1 sm:hidden">
            <Hamburger
              size={HAMBURGER_ICON_SIZE}
              toggled={navActive}
              onToggle={() => setNavActive((prev) => !prev)}
              color="currentColor"
              label={navActive ? 'Close menu' : 'Open menu'}
            />
          </div>
        </div>

        {navActive && (
          <MobileNav
            className="flex flex-1 flex-col justify-center gap-4 px-4"
            closeNav={() => setNavActive(false)}
          />
        )}
      </div>
    </header>
  );
}
