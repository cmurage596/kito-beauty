import { motion, useReducedMotion } from 'framer-motion';
import { dur, ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * A check mark that draws itself (stroke 0 to 1, 0.2 s) when it mounts. Purely decorative: whatever
 * it confirms is announced elsewhere (the toast, the pressed state). Under reduced motion it simply
 * appears. Inherits its colour from the surrounding text.
 */
export function DrawnCheck({ className, delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn('h-4 w-4 shrink-0', className)}
    >
      {/* Opacity comes up at once so the round line cap never shows as a dot before the stroke grows. */}
      <motion.path
        d="M4.5 12.5l5 5L19.5 7"
        initial={reduce ? false : { pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{
          pathLength: { duration: dur.micro, ease: ease.out, delay },
          opacity: { duration: 0.01, delay },
        }}
      />
    </svg>
  );
}
