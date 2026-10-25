import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/motion/Reveal';
import { brands } from '@/data/products';
import { useCalmMotion } from '@/hooks/useCalmMotion';
import { PRESS } from '@/lib/motion';

// One loop takes this many seconds per brand: eight brands is 44 s, about 30-40 px/s, well under
// the 60 px/s ceiling.
const SECONDS_PER_BRAND = 5.5;

/** One copy of the brand names, each followed by a small gold diamond. */
function MarqueeCopy({ names, hidden = false }: { names: string[]; hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {names.map((name, index) => (
        <span key={`${name}-${index}`} className="flex shrink-0 items-center whitespace-nowrap">
          <span className="font-display text-2xl font-semibold tracking-tight text-primary md:text-3xl">{name}</span>
          <span aria-hidden="true" className="mx-6 h-2 w-2 shrink-0 rotate-45 bg-gold-dark md:mx-8" />
        </span>
      ))}
    </div>
  );
}

/**
 * A slow, decorative strip of the brand names. The strip is aria-hidden (the brand links below it are
 * the accessible version), it pauses under a mouse or a finger and whenever it is off screen, and a
 * 44 px Pause/Play button lets anyone stop it for good (WCAG 2.2.2). It is left out entirely with
 * reduced motion or on low-power phones.
 */
function BrandMarquee() {
  const [paused, setPaused] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      row.classList.toggle('is-offscreen', !entry.isIntersecting);
    });
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  const names = brands.map((brand) => brand.name);
  // One copy has to be wider than any screen for the loop to have no gap.
  const copy = names.length >= 8 ? names : [...names, ...names];

  return (
    <div ref={rowRef} data-paused={paused} className="marquee-row flex items-center gap-3">
      <div aria-hidden="true" className="marquee-strip relative min-w-0 flex-1 overflow-hidden py-2">
        <div
          className="marquee-track"
          style={{ '--marquee-duration': `${names.length * SECONDS_PER_BRAND}s` } as CSSProperties}
        >
          <MarqueeCopy names={copy} />
          <MarqueeCopy names={copy} hidden />
        </div>
        <span className="marquee-fade-start pointer-events-none absolute inset-y-0 left-0 w-[8%]" />
        <span className="marquee-fade-end pointer-events-none absolute inset-y-0 right-0 w-[8%]" />
      </div>
      <button
        type="button"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? 'Play the moving brand names' : 'Pause the moving brand names'}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-card text-primary transition-colors hover:bg-leaf-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-leaf-light"
      >
        {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

// Brand names are shown as plain text wordmarks. No third-party logos.
export function BrandShowcase() {
  const calm = useCalmMotion();

  return (
    <section aria-labelledby="brands-heading" className="section-padding bg-leaf-light">
      <div className="container-wide">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Shop by brand</span>
          <h2 id="brands-heading" className="heading-lg mt-2">
            Genuine brands you know
          </h2>
          <p className="body-md mt-4 text-balance text-muted-foreground">
            The skincare names you already trust, all 100% genuine.
          </p>
        </Reveal>

        {!calm && (
          <Reveal className="mb-8 md:mb-10">
            <BrandMarquee />
          </Reveal>
        )}

        <ul role="list" className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {brands.map((brand, index) => (
            <Reveal as="li" key={brand.id} index={index} cols={4}>
              <Link
                to={`/shop?brand=${brand.id}`}
                className="group flex h-full min-h-24 flex-col items-center justify-center rounded-xl border bg-card px-3 py-5 text-center transition-[border-color,box-shadow] duration-300 hover:border-primary/40 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-leaf-light"
              >
                <span className="font-display text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary md:text-2xl">
                  {brand.name}
                </span>
                {brand.productCount > 0 && (
                  <span className="mt-1.5 text-xs text-muted-foreground">
                    {brand.productCount} {brand.productCount === 1 ? 'product' : 'products'}
                  </span>
                )}
              </Link>
            </Reveal>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Button asChild variant="outline" className={`group h-11 ${PRESS}`}>
            <Link to="/brands">
              All brands
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
