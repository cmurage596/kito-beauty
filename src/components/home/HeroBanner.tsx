import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const slides = [
  {
    id: 1,
    title: "Reveal Your Best Skin",
    subtitle: "New Collection",
    description: "Discover dermatologist-approved skincare essentials from the world's most trusted brands.",
    cta: "Shop New Arrivals",
    ctaLink: "/shop?filter=new",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&h=800&fit=crop",
  },
  {
    id: 2,
    title: "On Sale Now",
    subtitle: "Limited Time",
    description: "Premium skincare at reduced prices. Stock up on your favorites while supplies last.",
    cta: "Shop the Sale",
    ctaLink: "/shop?filter=sale",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1400&h=800&fit=crop",
  },
  {
    id: 3,
    title: "The Ordinary Collection",
    subtitle: "Science-Backed Skincare",
    description: "Clinical formulations with integrity. No-nonsense products that deliver real results.",
    cta: "Explore The Ordinary",
    ctaLink: "/shop?brand=the-ordinary",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=1400&h=800&fit=crop",
  },
];

const AUTOPLAY_MS = 6000;

export function HeroBanner() {
  const prefersReducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const isAutoPlaying = !prefersReducedMotion && !isPaused && !isInteracting;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        setCurrent((prev) => (prev + 1) % slides.length);
      }
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const goTo = (index: number) => {
    setIsPaused(true);
    setCurrent((index + slides.length) % slides.length);
  };

  const slide = slides[current];

  return (
    <section
      className="relative min-h-[520px] h-[85svh] max-h-[800px] overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsInteracting(false);
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: current === 0 ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
          role="group"
          aria-roledescription="slide"
          aria-label={`${current + 1} of ${slides.length}`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <img
              src={slide.image}
              alt=""
              width={1400}
              height={800}
              fetchPriority={current === 0 ? 'high' : 'auto'}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/20 md:via-foreground/40 md:to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full container-wide flex items-center pb-16">
            <div className="max-w-xl text-background">
              <span className="inline-block px-4 py-1.5 bg-background/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                {slide.subtitle}
              </span>
              <h1 className="heading-xl text-background mb-6">
                {slide.title}
              </h1>
              <p className="body-lg text-background/90 mb-8 max-w-md">
                {slide.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild variant="hero" size="xl">
                  <Link to={slide.ctaLink}>{slide.cta}</Link>
                </Button>
                <Button asChild variant="hero-outline" size="xl" className="border-background text-background hover:bg-background hover:text-foreground">
                  <Link to="/shop">View All Products</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div className="absolute bottom-6 inset-x-0 container-wide flex items-center justify-between gap-4">
        <div className="flex gap-1">
          {slides.map((s, index) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show slide ${index + 1}: ${s.title}`}
              aria-current={index === current ? 'true' : undefined}
              className="p-2 group"
            >
              <span
                className={cn(
                  'block h-2 rounded-full transition-all duration-300',
                  index === current ? 'w-8 bg-background' : 'w-2 bg-background/50 group-hover:bg-background/70'
                )}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {!prefersReducedMotion && (
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setIsPaused(p => !p)}
              aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              className="rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 text-background"
            >
              {isPaused ? <Play className="w-5 h-5" aria-hidden="true" /> : <Pause className="w-5 h-5" aria-hidden="true" />}
            </Button>
          )}
          <Button
            variant="secondary"
            size="icon"
            onClick={() => goTo(current - 1)}
            aria-label="Previous slide"
            className="rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 text-background"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => goTo(current + 1)}
            aria-label="Next slide"
            className="rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 text-background"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
