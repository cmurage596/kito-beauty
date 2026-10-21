import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// BrowserRouter keeps the old scroll position between pages. Scroll to the
// top (or to the #section in the URL) on new navigations, but leave back/forward alone.
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  const isFirstRender = useRef(true);

  useEffect(() => {
    const firstRender = isFirstRender.current;
    isFirstRender.current = false;
    // Back/forward keeps the browser's scroll position, but the first page load
    // (also reported as POP) should still jump to a #section in the URL.
    if (navigationType === 'POP' && !(firstRender && hash)) return;

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      // Lazy pages render after this effect; retry briefly until the target exists.
      let attempts = 0;
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ block: "start" });
        } else if (attempts++ < 20) {
          window.setTimeout(tryScroll, 50);
        }
      };
      tryScroll();
      return;
    }

    window.scrollTo(0, 0);
  }, [pathname, hash, navigationType]);

  return null;
}
