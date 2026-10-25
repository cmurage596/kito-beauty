import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { site } from '@/config/site';
import { useLowPower } from '@/hooks/useLowPower';
import { ease, spring } from '@/lib/motion';
import { whatsappUrl } from '@/lib/whatsapp';

// The button stays out of the way for the first moments: it appears after this long, or as soon as
// the page has been scrolled past SHOW_AFTER_SCROLL px, whichever comes first.
const SHOW_AFTER_MS = 2000;
const SHOW_AFTER_SCROLL = 120;

// Floating "chat with us" button. The cart page already has its own WhatsApp order button, so it is hidden there.
export function WhatsAppButton() {
  const { pathname } = useLocation();
  const reduceMotion = Boolean(useReducedMotion());
  const lowPower = useLowPower();
  // With reduced motion there is nothing to wait for: it is simply there.
  const [shown, setShown] = useState(reduceMotion);

  useEffect(() => {
    if (shown) return;
    const show = () => setShown(true);
    const timer = window.setTimeout(show, SHOW_AFTER_MS);
    const onScroll = () => {
      if (window.scrollY > SHOW_AFTER_SCROLL) show();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // a page restored part-way down
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [shown]);

  if (/^\/cart\/?$/.test(pathname) || !shown) return null;

  return (
    <motion.a
      href={whatsappUrl(`Hello ${site.name}, I have a question.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      // Pops in with a small spring. Hover grows it a little (mouse only: framer ignores touch hovers);
      // a press shrinks it.
      initial={reduceMotion ? false : { scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={spring.pop}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94, transition: spring.press }}
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg ring-2 ring-background transition-colors hover:bg-leaf-dark focus-visible:outline-none focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background print:hidden"
    >
      {/* One soft ring pulse right after it pops in, then never again. */}
      {!reduceMotion && !lowPower && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full bg-primary"
          initial={{ scale: 1, opacity: 0.35 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: ease.out }}
        />
      )}
      <MessageCircle className="relative h-6 w-6" aria-hidden="true" />
    </motion.a>
  );
}
