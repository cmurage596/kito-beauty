import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Drives the "Added" state of an add-to-cart button: `flash()` turns `added` on and puts it back
 * after `ms` (1.6 s by default). Pressing again while it is on simply restarts the clock.
 * The toast stays the one announcement for screen readers; this is purely visual.
 */
export function useAddedFlash(ms = 1600): [added: boolean, flash: () => void] {
  const [added, setAdded] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const flash = useCallback(() => {
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), ms);
  }, [ms]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return [added, flash];
}
