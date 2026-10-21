import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: "Reveal Your Best Skin",
    subtitle: "New Collection",
    description: "Discover dermatologist-approved skincare essentials from the world's most trusted brands.",
    cta: "Shop New Arrivals",
    ctaLink: "/shop?filter=new",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1400&h=800&fit=crop",
    accent: "teal",
  },
  {
    id: 2,
    title: "Flash Sale: Up to 30% Off",
    subtitle: "Limited Time",
    description: "Premium skincare at unbeatable prices. Stock up on your favorites while supplies last.",
    cta: "Shop the Sale",
    ctaLink: "/shop?filter=sale",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1400&h=800&fit=crop",
    accent: "rose",
  },
  {
    id: 3,
    title: "The Ordinary Collection",
    subtitle: "Science-Backed Skincare",
    description: "Clinical formulations with integrity. No-nonsense products that deliver real results.",
    cta: "Explore The Ordinary",
    ctaLink: "/shop?brand=the-ordinary",
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=1400&h=800&fit=crop",
    accent: "gold",
  },
];

export function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const next = () => {
    setIsAutoPlaying(false);
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prev = () => {
    setIsAutoPlaying(false);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] overflow-hidden">
      <AnimatePresence mode="wait">
        {slides.map((slide, index) => (
          index === current && (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative h-full container-wide flex items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="max-w-xl text-background"
                >
                  <span className="inline-block px-4 py-1.5 bg-background/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                    {slide.subtitle}
                  </span>
                  <h1 className="heading-xl text-background mb-6">
                    {slide.title}
                  </h1>
                  <p className="body-lg text-background/80 mb-8 max-w-md">
                    {slide.description}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link to={slide.ctaLink}>
                      <Button variant="hero" size="xl">
                        {slide.cta}
                      </Button>
                    </Link>
                    <Link to="/shop">
                      <Button variant="hero-outline" size="xl" className="border-background text-background hover:bg-background hover:text-foreground">
                        View All Products
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )
        ))}
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute bottom-8 right-8 flex items-center gap-2">
        <Button
          variant="secondary"
          size="icon"
          onClick={prev}
          className="rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 text-background"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          onClick={next}
          className="rounded-full bg-background/20 backdrop-blur-sm hover:bg-background/40 text-background"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAutoPlaying(false);
              setCurrent(index);
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === current 
                ? 'w-8 bg-background' 
                : 'bg-background/40 hover:bg-background/60'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
