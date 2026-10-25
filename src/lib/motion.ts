/**
 * Kito Beauty motion tokens: one easing family, a handful of durations, two springs, and the small
 * helpers the motion components share. Style guide and reasons:
 * docs/archive/2026-10-25-motion-taste-research.md.
 *
 * House rules for motion: animate transform and opacity only (the hero headline's rack-focus blur is
 * the one approved exception), slow-in/fast-out, a quiet stagger, and nothing that delays reading a
 * price or a claim. Reduced motion and low-power devices get the calm version of everything.
 *
 * The same easing curves exist as Tailwind classes (`ease-expo-out`, `ease-soft`, `ease-in-out-cubic`)
 * in tailwind.config.ts and as CSS in src/index.css; keep the three in step if you change one.
 */
import type { Transition } from 'framer-motion';

type Bezier = [number, number, number, number];

/** Easing curves. `out` is the default for everything that arrives or settles. */
export const ease = {
  /** ease-out-expo: reveals, settles, slides in. */
  out: [0.16, 1, 0.3, 1] as Bezier,
  /** A touch softer than `out`. */
  soft: [0.22, 1, 0.36, 1] as Bezier,
  /** Symmetrical: the hero's rack-focus. */
  inOut: [0.65, 0, 0.35, 1] as Bezier,
  /** Exits only. */
  in: [0.4, 0, 1, 1] as Bezier,
};

/** Durations in seconds. */
export const dur = {
  /** Press feedback. */
  tap: 0.12,
  /** Colour fills, small crossfades, check marks. */
  micro: 0.2,
  /** UI changes: panels, steps, toggles. */
  ui: 0.3,
  /** Scroll reveals. */
  reveal: 0.7,
  /** Longest single moment (hero). */
  hero: 1.2,
} as const;

/** Springs. `press` has no visible overshoot; `pop` overshoots about 3-4%. */
export const spring = {
  press: { type: 'spring', stiffness: 600, damping: 45 } satisfies Transition,
  pop: { type: 'spring', stiffness: 420, damping: 30 } satisfies Transition,
};

/** Gap between siblings that reveal together (s), and the most a stagger may add in total. */
export const STAGGER = 0.07;
export const STAGGER_CAP = 0.35;
/** Extra delay per grid column, so a row cascades left to right. */
export const COLUMN_STEP = 0.06;
/** Shortest crossfade, used wherever reduced motion removes movement. */
export const REDUCED_FADE = 0.25;

/**
 * Scroll-reveal trigger: once, when a fifth of the block is in view and it is 8% clear of the bottom
 * edge, so things don't start animating while still half hidden behind the fold.
 */
export const REVEAL_VIEWPORT = { once: true, amount: 0.2, margin: '0px 0px -8% 0px' } as const;

/** Delay for the nth sibling in a list: STAGGER apart, never more than STAGGER_CAP in total. */
export function staggerDelay(index: number, step = STAGGER, cap = STAGGER_CAP): number {
  return Math.min(Math.max(index, 0) * step, cap);
}

/** Delay for the item at `index` in a grid with `cols` columns: later columns arrive slightly later. */
export function columnDelay(index: number, cols: number): number {
  return (Math.max(index, 0) % Math.max(cols, 1)) * COLUMN_STEP;
}

/**
 * Press feedback for buttons and calls to action (scale .97 in .12 s; the release uses the button's
 * own, slower transition). Hover is colour only, so it also cancels the base button's hover scale.
 * Lives here so owned files can share it until it moves into components/ui/button.tsx.
 */
export const PRESS = 'hover:scale-100 active:scale-[0.97] active:duration-120';

/** Same idea for pill-shaped chips: slightly deeper press (.96) in .1 s. */
export const PRESS_CHIP = 'active:scale-[0.96] active:duration-100';
