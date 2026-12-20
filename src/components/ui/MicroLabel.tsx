import { cn } from '@/utils/cn';

/**
 * Mono micro-label: section numbers, location/time, status. See docs/DESIGN.md §7.
 */
export default function MicroLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn('font-mono text-label uppercase text-muted', className)}>
      {children}
    </p>
  );
}
