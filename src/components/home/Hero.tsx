import { motion, type HTMLMotionProps } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Truck } from 'lucide-react';
// main.tsx loads upright Playfair weights only; this adds a real italic for the accent word.
import '@fontsource/playfair-display/latin-600-italic.css';
import { Button } from '@/components/ui/button';
import { HeroSlideshow } from '@/components/home/HeroSlideshow';
import { FocusHeadline } from '@/components/motion/FocusHeadline';
import { site } from '@/config/site';
import { useCalmMotion } from '@/hooks/useCalmMotion';
import { ease, PRESS } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { whatsappUrl } from '@/lib/whatsapp';

/**
 * Word of site.slogan that is set in Playfair italic. If the slogan is ever
 * reworded and this word is no longer in it, the headline simply renders plain.
 */
const ACCENT_WORD = /\bskin\b/;

/**
 * When each part of the hero arrives, in seconds from mount (everything is readable by about 1.2 s).
 * The headline runs from 0.1 s on its own (FocusHeadline). A soft gold haze fades in over 2 s and the
 * main button gets one sheen (index.css). Only the photo rotates, and that is HeroSlideshow's business:
 * the text, headline and buttons below stay put.
 */
const AT = { eyebrow: 0, sub: 0.45, bullets: 0.6, ctas: 0.75, whatsapp: 0.9 } as const;

/** One part of the hero text: fades in while rising a few px at its moment in the sequence. */
function Stage({
  as = 'div',
  at,
  rise = 10,
  duration = 0.5,
  still,
  ...props
}: {
  as?: 'div' | 'p' | 'ul' | 'li';
  /** Seconds after mount. */
  at: number;
  rise?: number;
  duration?: number;
  /** Reduced motion: show immediately. */
  still: boolean;
} & Omit<HTMLMotionProps<'div'>, 'initial' | 'animate' | 'transition'>) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      initial={still ? false : { opacity: 0, y: rise }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration, delay: at, ease: ease.out }}
      {...props}
    />
  );
}

export function Hero() {
  // `calm`: reduced motion or a low-power phone. Then nothing moves at all and everything is there at
  // once: no entrance sequence, no blur, haze or sheen (the photo slideshow reads the same flag: no
  // autoplay or drift).
  const calm = useCalmMotion();
  const still = calm;

  return (
    <section aria-labelledby="hero-heading" className="relative flex flex-col overflow-hidden bg-nude">
      {!calm && <div aria-hidden="true" className="hero-haze pointer-events-none absolute inset-0" />}

      {/* Text. On phones it sits below the photo; the photo is last in the DOM so the heading comes first for screen readers.
          The full-width wrapper lets pointer events through, so from lg up (photo behind it) the mouse still reaches the photo. */}
      <div className="container-wide pointer-events-none relative z-10 w-full">
        <div className="pointer-events-auto pb-8 pt-3 lg:max-w-[26rem] lg:py-20 xl:max-w-lg">
          <Stage
            as="p"
            at={AT.eyebrow}
            rise={8}
            still={still}
            className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-primary"
          >
            <span aria-hidden="true" className="h-px w-8 bg-gold-dark" />
            100% genuine skincare
          </Stage>

          <FocusHeadline
            as="h1"
            id="hero-heading"
            className="heading-xl mt-4 text-balance lg:text-5xl xl:text-6xl"
            text={site.slogan}
            accent={ACCENT_WORD}
          />

          <Stage
            as="p"
            at={AT.sub}
            duration={0.6}
            still={still}
            className="body-lg mt-4 text-balance text-muted-foreground"
          >
            {site.subSlogan}
          </Stage>

          <ul role="list" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-foreground">
            <Stage as="li" at={AT.bullets} rise={8} still={still} className="flex items-center gap-2">
              <Truck className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              Free delivery in Nairobi CBD
            </Stage>
            <Stage as="li" at={AT.bullets + 0.06} rise={8} still={still} className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              Pickup Mtaani countrywide
            </Stage>
          </ul>

          <Stage at={AT.ctas} still={still} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              variant="hero"
              size="xl"
              className={cn('w-full sm:w-auto lg:px-8 xl:px-10', PRESS, !calm && 'btn-sheen')}
            >
              <Link to="/shop?filter=bestsellers">Shop best sellers</Link>
            </Button>
            <Button
              asChild
              variant="hero-outline"
              size="xl"
              className={cn('w-full sm:w-auto lg:px-8 xl:px-10', PRESS)}
            >
              <a href="#routine-finder">Find my routine</a>
            </Button>
          </Stage>

          <Stage as="p" at={AT.whatsapp} still={still} className="mt-3">
            <Button asChild variant="link" size="lg" className="px-0 underline">
              <a
                href={whatsappUrl(`Hello ${site.name}, I need help choosing skincare.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle aria-hidden="true" />
                Ask us on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Button>
          </Stage>
        </div>
      </div>

      {/* Photo slideshow: full width above the text on phones, right-hand column from lg up. */}
      <HeroSlideshow />
    </section>
  );
}
