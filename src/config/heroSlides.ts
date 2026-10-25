// Home hero slideshow: the owner chose a rotation of five photos, changing every 10 seconds.
// Every file is self-hosted in public/images/hero/ at 2400×1371 (same shape for all slides):
// `${src}-{800,1200,1600,2400}.webp` plus a `${src}-1600.jpg` fallback.
// Licences and download dates are recorded in docs/image-credits.md.

export interface HeroSlide {
  id: string;
  /** Path prefix of the image files (see above). */
  src: string;
  alt: string;
  /** CSS object-position that keeps the subject in frame when the slot crops the image. */
  position: string;
  /**
   * The photo shows an identifiable person. Free stock licences don't guarantee a model
   * release, so keep faces away from product claims and swap these first if in doubt.
   */
  showsPerson: boolean;
  credit: { name: string; source: 'Unsplash' | 'Pexels'; url: string };
}

/** Time each slide stays on screen. */
export const HERO_INTERVAL_MS = 10_000;

export const heroSlides: HeroSlide[] = [
  {
    id: 'swatches',
    src: '/images/hero/kito-hero',
    alt: 'Facial oil, gel and cream swatches on a nude background with green leaves',
    position: '40% 50%',
    showsPerson: false,
    credit: { name: 'ibnu ihza', source: 'Unsplash', url: 'https://unsplash.com/photos/g6q3lFAe3kA' },
  },
  {
    id: 'profile',
    src: '/images/hero/hero-profile',
    alt: 'Woman in profile with a sleek braided ponytail against a golden background',
    position: '30% 50%',
    showsPerson: true,
    credit: { name: 'Jessica Felicio', source: 'Unsplash', url: 'https://unsplash.com/photos/QS9ZX5UnS14' },
  },
  {
    id: 'hand-jar',
    src: '/images/hero/hero-hand-jar',
    alt: 'Hand holding an open jar of white face cream',
    position: '55% 45%',
    showsPerson: false,
    credit: { name: 'Leighann Blackwood', source: 'Unsplash', url: 'https://unsplash.com/photos/lIi4yy4_vN8' },
  },
  {
    id: 'afro',
    src: '/images/hero/hero-afro',
    alt: 'Woman with an afro and glowing skin, her hands framing her face',
    position: '45% 55%',
    showsPerson: true,
    credit: { name: 'Good Faces Agency', source: 'Unsplash', url: 'https://unsplash.com/photos/62wQhEghaw0' },
  },
  {
    id: 'eucalyptus',
    src: '/images/hero/hero-eucalyptus',
    alt: 'White skincare bottles, a jade roller and eucalyptus in a glass vase',
    position: '45% 60%',
    showsPerson: false,
    credit: { name: 'Cup of Couple', source: 'Pexels', url: 'https://www.pexels.com/photo/bathroom-accessories-with-green-roller-8015898/' },
  },
];
