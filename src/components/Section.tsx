import { cn } from '@/utils/cn';

/**
 * Section theme primitive. A page alternates `ink` (dark) and `paper` (light)
 * sections rather than toggling the whole site — see docs/DESIGN.md §3.
 */
export default function Section({
  theme = 'paper',
  className,
  children,
  as: Tag = 'section',
}: {
  theme?: 'ink' | 'paper';
  className?: string;
  children: React.ReactNode;
  as?: 'section' | 'div' | 'footer';
}) {
  return (
    <Tag
      className={cn(
        theme === 'ink' ? 'theme-ink bg-ink text-paper' : 'bg-paper text-ink',
        'px-4 py-24 md:px-8 md:py-40',
        className
      )}
    >
      {children}
    </Tag>
  );
}
