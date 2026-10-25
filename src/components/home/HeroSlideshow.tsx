import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Pause, Play } from 'lucide-react';
import { HERO_INTERVAL_MS, heroSlides } from '@/config/heroSlides';
import { useCalmMotion } from '@/hooks/useCalmMotion';
import { cn } from '@/lib/utils';

/**
 * The hero photo slot: five photos that crossfade every HERO_INTERVAL_MS (10 s).
 *
 * - Slides are stacked in the slot. The new photo fades in over 1.2 s on top of the old one (so the
 *   background never shows through), and each photo drifts from 106% to 100% across its time on
 *   screen (CSS, transform only; see .hero-slide in index.css).
 * - Photo 1 is the page's largest image: eager, high priority, on screen from the first frame. The
 *   others are only added to the page about 2 s before they are due (and stay once loaded), and the
 *   change waits until the next photo has actually loaded, so it never fades to an empty slot.
 * - Slideshow rules (WCAG 2.2.2): a Pause/Play button, five dots to jump to any photo, and automatic
 *   pausing on a mouse hovering the photo, keyboard focus anywhere in the hero, a hidden tab and a hero
 *   scrolled out of view. Nothing is announced when the photo changes.
 * - Reduced motion or a low-power phone (including Data Saver): no autoplay, no drift, no extra downloads;
 *   photo 1 stays and the dots still switch photos with a short fade.
 */

const TOTAL = heroSlides.length;
const FADE_MS = 1200;
/** The next photo is added to the page this long before it is due. */
const PRELOAD_LEAD_MS = 2000;
/** A photo is on screen for its own interval plus the fade-out under the next one. */
const DRIFT_SECONDS = (HERO_INTERVAL_MS + FADE_MS) / 1000;

/**
 * How far each photo's edge blends into the page colour (percent): `bottom` is where the fade starts on
 * phones (the photo sits above the text), `left` is how wide it is from lg up (the photo is the right-hand
 * column). Photos with a face keep it narrow so the face is never washed out; the flat-lay photos can
 * take more.
 */
const FADE_DEFAULT = { bottom: 80, left: 24 };
const FADE: Record<string, { bottom: number; left: number }> = {
  swatches: { bottom: 80, left: 22 },
  profile: { bottom: 93, left: 8 },
  'hand-jar': { bottom: 88, left: 14 },
  afro: { bottom: 97, left: 8 },
  eucalyptus: { bottom: 86, left: 14 },
};

type Status = 'current' | 'previous' | 'idle';

export function HeroSlideshow() {
  // `calm`: reduced motion or low power. No autoplay, no drift, nothing downloaded ahead of time.
  const calm = useCalmMotion();

  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  // The photo asked for but not yet loaded (a dot was pressed, or the timer ran out first).
  const [requested, setRequested] = useState<number | null>(null);
  const [mounted, setMounted] = useState<boolean[]>(() => heroSlides.map((_, i) => i === 0));
  const [loaded, setLoaded] = useState<boolean[]>(() => heroSlides.map(() => false));

  // Reasons the rotation is held. Any one of them is enough.
  const [userPaused, setUserPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [tabHidden, setTabHidden] = useState(() => typeof document !== 'undefined' && document.hidden);
  const [inView, setInView] = useState(true);

  const rootRef = useRef<HTMLDivElement>(null);
  const remaining = useRef(HERO_INTERVAL_MS);
  const shownSlide = useRef(0);

  const playing = !calm && !userPaused && !hovering && !focusInside && !tabHidden && inView && loaded[current];

  const ensureMounted = useCallback((index: number) => {
    setMounted((value) => (value[index] ? value : value.map((v, i) => v || i === index)));
  }, []);

  const goTo = useCallback(
    (index: number) => {
      ensureMounted(index);
      setRequested(index);
    },
    [ensureMounted]
  );

  // Switch as soon as the requested photo has loaded; the old one stays underneath while the new one fades in.
  useEffect(() => {
    if (requested === null) return;
    if (requested === current) {
      setRequested(null);
      return;
    }
    if (!loaded[requested]) return;
    setPrevious(current);
    setCurrent(requested);
    setRequested(null);
  }, [requested, loaded, current]);

  // Drop the old photo once the new one has fully faded in.
  useEffect(() => {
    if (previous === null) return;
    const timer = window.setTimeout(() => setPrevious(null), FADE_MS + 150);
    return () => window.clearTimeout(timer);
  }, [previous]);

  // The rotation clock. Time already spent on a photo is kept while the rotation is held, so
  // hovering for a second does not cost the photo its full ten seconds.
  useEffect(() => {
    if (shownSlide.current !== current) {
      shownSlide.current = current;
      remaining.current = HERO_INTERVAL_MS;
    }
    if (!playing) return;
    const startedAt = performance.now();
    const timer = window.setTimeout(() => {
      remaining.current = HERO_INTERVAL_MS;
      goTo((current + 1) % TOTAL);
    }, remaining.current);
    return () => {
      window.clearTimeout(timer);
      remaining.current = Math.max(0, remaining.current - (performance.now() - startedAt));
    };
  }, [playing, current, goTo]);

  // Add the next photo to the page shortly before it is due.
  useEffect(() => {
    if (calm || TOTAL < 2) return;
    const next = (current + 1) % TOTAL;
    const timer = window.setTimeout(() => ensureMounted(next), Math.max(0, HERO_INTERVAL_MS - PRELOAD_LEAD_MS));
    return () => window.clearTimeout(timer);
  }, [calm, current, ensureMounted]);

  // Hold while the tab is in the background.
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Hold while the photo is scrolled out of view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Hold while keyboard focus is anywhere in the hero (its buttons and links), not only on the photo
  // controls. A mouse or touch click on a dot does not count: it must not freeze the rotation for good.
  useEffect(() => {
    const hero = rootRef.current?.closest('section');
    if (!hero) return;
    const onFocusIn = (event: FocusEvent) => {
      const target = event.target as Element | null;
      if (target?.matches(':focus-visible')) setFocusInside(true);
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!hero.contains(event.relatedTarget as Node | null)) setFocusInside(false);
    };
    hero.addEventListener('focusin', onFocusIn);
    hero.addEventListener('focusout', onFocusOut);
    return () => {
      hero.removeEventListener('focusin', onFocusIn);
      hero.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const markLoaded = (index: number) => {
    setLoaded((value) => (value[index] ? value : value.map((v, i) => v || i === index)));
  };

  const shown = requested ?? current;
  const statusOf = (index: number): Status => (index === current ? 'current' : index === previous ? 'previous' : 'idle');

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Skincare photos"
      data-calm={calm}
      data-drift={!calm}
      data-playing={playing}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovering(true);
      }}
      onPointerLeave={() => setHovering(false)}
      style={{ '--hero-drift-time': `${DRIFT_SECONDS}s` } as CSSProperties}
      className="hero-show relative order-first aspect-[16/10] w-full overflow-hidden lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[55%]"
    >
      {heroSlides.map((slide, index) => {
        if (!mounted[index]) return null;
        const status = statusOf(index);
        const fade = FADE[slide.id] ?? FADE_DEFAULT;
        return (
          <div
            key={slide.id}
            aria-hidden={status === 'current' ? undefined : true}
            style={{ '--fade-b': `${fade.bottom}%`, '--fade-l': `${fade.left}%` } as CSSProperties}
            className={cn('hero-slide', status === 'current' && 'is-current', status === 'previous' && 'is-previous')}
          >
            <picture>
              <source
                type="image/webp"
                srcSet={[800, 1200, 1600, 2400].map((w) => `${slide.src}-${w}.webp ${w}w`).join(', ')}
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
              {/* The first photo is never faded in and never lazy: it is the page's largest image. */}
              <img
                src={`${slide.src}-1600.jpg`}
                width={2400}
                height={1371}
                alt={slide.alt}
                decoding="async"
                {...(index === 0 ? { fetchPriority: 'high' as const } : {})}
                data-loaded={loaded[index]}
                onLoad={() => markLoaded(index)}
                onError={() => markLoaded(index)}
                style={{ objectPosition: slide.position }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </picture>
            {/* Blends the photo's edge into the page colour: its bottom edge on phones (photo above the
                text), its left edge from lg up (photo in the right-hand column). A gradient overlay rather
                than a mask, which is cheaper to paint while the photo moves. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,hsl(var(--nude)/0)_var(--fade-b),hsl(var(--nude)))] lg:bg-[linear-gradient(to_right,hsl(var(--nude)),hsl(var(--nude)/0)_var(--fade-l))]"
            />
          </div>
        );
      })}

      {/* Controls: bottom-right corner of the photo, away from the headline and the buttons. Every button
          is a 44 px target but looks small: the Pause chip is dark with a white icon, and the dots are white
          with a thin dark outline, so both read on light and dark photos alike. */}
      <div
        role="group"
        aria-label="Photo slideshow controls"
        className="absolute bottom-1 right-1 z-10 flex items-center lg:bottom-3 lg:right-3"
      >
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => {
              if (index !== shown) goTo(index);
            }}
            aria-label={`Show photo ${index + 1} of ${TOTAL}`}
            aria-current={index === shown ? 'true' : undefined}
            className="group flex h-11 w-11 items-center justify-center focus-visible:outline-none"
          >
            <span
              aria-hidden="true"
              className={cn(
                'block h-2 rounded-full bg-white shadow-[0_0_0_1px_rgb(0_0_0/0.4)] transition-[width,opacity] duration-300 ease-expo-out group-focus-visible:ring-2 group-focus-visible:ring-white group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-foreground/70 motion-reduce:transition-none',
                index === shown ? 'w-5 opacity-100' : 'w-2 opacity-75 group-hover:opacity-100'
              )}
            />
          </button>
        ))}
        {!calm && (
          <button
            type="button"
            onClick={() => setUserPaused((value) => !value)}
            aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'}
            className="group flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-foreground/70 text-white ring-1 ring-white/40 transition-colors group-hover:bg-foreground/85 group-focus-visible:ring-2 group-focus-visible:ring-white">
              {userPaused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
