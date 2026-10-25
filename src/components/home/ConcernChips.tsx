import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CircleDot,
  Contrast,
  Droplet,
  Flower2,
  GlassWater,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { Reveal, RevealGroup, RevealItem } from '@/components/motion/Reveal';
import { skinConcerns } from '@/data/products';
import { PRESS_CHIP } from '@/lib/motion';

// src/data/products.ts only carries emoji, so each concern id gets a line icon here.
const concernIcons: Record<string, LucideIcon> = {
  acne: CircleDot,
  dryness: GlassWater,
  sensitivity: Flower2,
  aging: Sparkles,
  hyperpigmentation: Contrast,
  oily: Droplet,
};

// Colours fade in 0.2 s; a press scales the pill to .96 in 0.1 s (PRESS_CHIP). Pills are at least 44 px tall.
const pillClass =
  'inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition-[color,background-color,border-color,transform] duration-200 ' +
  `${PRESS_CHIP} ` +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export function ConcernChips() {
  return (
    <section aria-labelledby="concerns-heading" className="pb-4 pt-12 md:pt-16">
      <div className="container-wide">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id="concerns-heading" className="heading-lg">
            Shop by skin concern
          </h2>
          <p className="body-md mt-3 text-muted-foreground">
            Pick what your skin needs and see the matching products.
          </p>
        </Reveal>

        {/* Phones: one scrolling row that snaps to each pill (the pills are links, so Tab scrolls it too).
            The row has 24 px of padding at each end, and a 24 px fade at each edge hints that it scrolls;
            the same 24 px is kept clear when a pill is scrolled into view, so a focused pill is never faded.
            Desktop: wraps. */}
        <RevealGroup
          as="ul"
          role="list"
          aria-label="Skin concerns"
          className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 py-1 [mask-image:linear-gradient(to_right,transparent,#000_24px,#000_calc(100%_-_24px),transparent)] [scrollbar-width:none] sm:-mx-6 md:mx-auto md:max-w-4xl md:flex-wrap md:justify-center md:overflow-visible md:px-0 md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
        >
          {skinConcerns.map((concern, index) => {
            const Icon = concernIcons[concern.id] ?? Sparkles;
            return (
              <RevealItem
                as="li"
                key={concern.id}
                index={index}
                y={8}
                duration={0.4}
                stagger={0.04}
                className="shrink-0 snap-start"
              >
                <Link
                  to={`/shop?concern=${concern.id}`}
                  className={`${pillClass} border-border bg-card text-foreground hover:border-primary hover:bg-leaf-light`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  {concern.name}
                </Link>
              </RevealItem>
            );
          })}
          <RevealItem
            as="li"
            index={skinConcerns.length}
            y={8}
            duration={0.4}
            stagger={0.04}
            className="shrink-0 snap-start"
          >
            <Link
              to="/shop"
              className={`${pillClass} border-primary bg-primary text-primary-foreground hover:bg-primary/90`}
            >
              Shop all
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>
  );
}
