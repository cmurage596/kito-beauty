import { motion, useReducedMotion, type HTMLMotionProps, type Variants } from 'framer-motion';
import {
  REDUCED_FADE,
  REVEAL_VIEWPORT,
  STAGGER,
  STAGGER_CAP,
  columnDelay,
  dur,
  ease,
  staggerDelay,
} from '@/lib/motion';

/**
 * The one scroll-reveal style for the whole site: a block fades in while rising 24 px, over 0.7 s with
 * ease-out-expo, the first time a fifth of it is on screen. Siblings arrive a quiet 0.07 s apart (never
 * more than 0.35 s in total); items in a grid arrive column by column.
 *
 * Rules: wrap whole blocks and cards, never a lone price or button; never the hero. For a page title
 * that is already on screen at load, use `onMount` (a gentle fade, no rise) instead of waiting for the
 * scroll trigger. Under reduced motion every variant is a 0.25 s fade with no movement and no delay.
 */

/** Elements a reveal may render as. */
type RevealTag =
  | 'div'
  | 'section'
  | 'article'
  | 'header'
  | 'footer'
  | 'aside'
  | 'figure'
  | 'form'
  | 'ul'
  | 'ol'
  | 'li'
  | 'p'
  | 'span'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4';

type MotionOwned = 'initial' | 'animate' | 'whileInView' | 'viewport' | 'exit' | 'variants' | 'transition' | 'custom';

interface RevealOptions {
  /** Element to render. */
  as?: RevealTag;
  /** Position among siblings: sets the stagger (0.07 s apiece, 0.35 s at most). */
  index?: number;
  /** Items per row when the block sits in a grid: the delay then follows the column instead. */
  cols?: number;
  /** Extra delay in seconds, on top of the stagger. The total never exceeds 0.35 s. */
  delay?: number;
  /** Rise in px (default 24). */
  y?: number;
  /** Seconds (default 0.7; 0.5 for `onMount`). */
  duration?: number;
  /** Seconds between siblings (default 0.07). */
  stagger?: number;
  /** Share of the block that must be on screen to start (default 0.2). Use less for very tall blocks. */
  amount?: number;
}

export type RevealProps = RevealOptions &
  Omit<HTMLMotionProps<'div'>, MotionOwned> & {
    /** Fade in when mounted instead of when scrolled into view. For page titles already on screen. */
    onMount?: boolean;
  };

export function Reveal({
  as = 'div',
  index = 0,
  cols,
  delay = 0,
  y = 24,
  duration,
  stagger = STAGGER,
  amount = REVEAL_VIEWPORT.amount,
  onMount = false,
  ...rest
}: RevealProps) {
  const reduce = useReducedMotion();
  const Component = motion[as] as typeof motion.div;

  if (onMount) {
    return (
      <Component
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: duration ?? 0.5, ease: ease.out, delay: reduce ? 0 : Math.min(delay, STAGGER_CAP) }}
        {...rest}
      />
    );
  }

  const sibling = cols ? columnDelay(index, cols) : staggerDelay(index, stagger);
  return (
    <Component
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ ...REVEAL_VIEWPORT, amount }}
      transition={
        reduce
          ? { duration: REDUCED_FADE, ease: ease.out }
          : { duration: duration ?? dur.reveal, ease: ease.out, delay: Math.min(delay + sibling, STAGGER_CAP) }
      }
      {...rest}
    />
  );
}

const GROUP: Variants = { hidden: {}, shown: {} };

/**
 * A parent that starts its children together, for rows that don't fit on screen (the concern chips
 * scroll sideways, and a chip that is out of view would otherwise wait until it was scrolled to).
 * Use with `RevealItem` children.
 */
export function RevealGroup({
  as = 'div',
  amount = REVEAL_VIEWPORT.amount,
  ...rest
}: { as?: RevealTag; amount?: number } & Omit<HTMLMotionProps<'div'>, MotionOwned>) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      initial="hidden"
      whileInView="shown"
      viewport={{ ...REVEAL_VIEWPORT, amount }}
      variants={GROUP}
      {...rest}
    />
  );
}

/** A child of `RevealGroup`: same look as `Reveal`, started by the group. */
export function RevealItem({
  as = 'div',
  index = 0,
  y = 24,
  duration,
  stagger = STAGGER,
  ...rest
}: Pick<RevealOptions, 'as' | 'index' | 'y' | 'duration' | 'stagger'> & Omit<HTMLMotionProps<'div'>, MotionOwned>) {
  const reduce = useReducedMotion();
  const Component = motion[as] as typeof motion.div;
  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    shown: {
      opacity: 1,
      y: 0,
      transition: reduce
        ? { duration: REDUCED_FADE, ease: ease.out }
        : { duration: duration ?? dur.reveal, ease: ease.out, delay: staggerDelay(index, stagger) },
    },
  };
  return <Component variants={variants} {...rest} />;
}
