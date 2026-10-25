import { useReducedMotion } from 'framer-motion';
import { useLowPower } from '@/hooks/useLowPower';

/**
 * True when the heavier effects should be left out: the visitor prefers reduced motion, or the device
 * is low-powered (see useLowPower). Use it for blur, zoom, marquee, sheen and similar decoration;
 * plain fades and small rises are cheap enough to keep.
 */
export function useCalmMotion(): boolean {
  const reduce = useReducedMotion();
  const lowPower = useLowPower();
  return Boolean(reduce) || lowPower;
}
