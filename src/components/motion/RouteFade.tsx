import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ease } from '@/lib/motion';

/**
 * Enter-only page transition: when the path changes, the new page fades in while rising 8 px over
 * 0.25 s. There is no exit animation and no waiting, so the new page is never held back; the very
 * first load is skipped so the home page paints at full speed. Keyed on the pathname only, so changing
 * a query string (shop filters) or a #hash does not replay it.
 *
 * Place it inside <Suspense> so the fade starts when the (lazy) page is actually ready, not while the
 * spinner is still showing. Reduced motion is handled by MotionConfig: the rise is dropped, the short
 * fade stays.
 */
export function RouteFade({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const firstLoad = useRef(true);

  useEffect(() => {
    firstLoad.current = false;
  }, []);

  return (
    <motion.div
      key={pathname}
      initial={firstLoad.current ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: ease.out }}
    >
      {children}
    </motion.div>
  );
}
