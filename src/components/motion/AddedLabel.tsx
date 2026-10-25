import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { DrawnCheck } from '@/components/motion/DrawnCheck';
import { dur, ease } from '@/lib/motion';

/**
 * The inside of an add-to-cart style button. While `added` is true the label cross-fades to
 * "Added" with a check that draws itself; the parent turns `added` off again after 1.6 s
 * (see useAddedFlash). Both versions sit in the same grid cell, so the button never changes size.
 *
 * The toast remains the single announcement: the "Added" half is aria-hidden, so the button keeps
 * its normal accessible name and nothing extra is read out.
 */
export function AddedLabel({
  added,
  icon,
  children,
  addedText = 'Added',
}: {
  added: boolean;
  /** Icon shown before the normal label. */
  icon?: ReactNode;
  /** The normal label, e.g. "Add to Cart". */
  children: ReactNode;
  addedText?: string;
}) {
  const reduce = useReducedMotion();
  const fade = { duration: reduce ? 0 : dur.micro, ease: ease.out };
  return (
    <span className="inline-grid">
      <motion.span
        className="col-start-1 row-start-1 inline-flex items-center justify-center gap-2"
        initial={false}
        animate={{ opacity: added ? 0 : 1 }}
        transition={fade}
      >
        {icon}
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="col-start-1 row-start-1 inline-flex items-center justify-center gap-2"
        initial={false}
        animate={{ opacity: added ? 1 : 0 }}
        transition={fade}
      >
        {/* The slot keeps the label from shifting when the check mounts. */}
        <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center">{added && <DrawnCheck />}</span>
        {addedText}
      </motion.span>
    </span>
  );
}
