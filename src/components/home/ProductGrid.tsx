import { useId } from 'react';
import { products as allProducts, Product } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { Reveal } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { PRESS } from '@/lib/motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ProductGridProps {
  title: string;
  subtitle?: string;
  description?: string;
  filter?: 'bestsellers' | 'new' | 'sale';
  limit?: number;
  showViewAll?: boolean;
  /** Explicit list to show instead of filtering the whole catalogue. */
  products?: Product[];
}

export function ProductGrid({
  title,
  subtitle,
  description,
  filter,
  limit = 8,
  showViewAll = true,
  products,
}: ProductGridProps) {
  const headingId = useId();
  let filteredProducts = products ?? allProducts;

  if (filter === 'bestsellers') {
    filteredProducts = filteredProducts.filter(p => p.isBestSeller);
  } else if (filter === 'new') {
    filteredProducts = filteredProducts.filter(p => p.isNew);
  } else if (filter === 'sale') {
    filteredProducts = filteredProducts.filter(p => p.isOnSale);
  }

  const displayProducts = filteredProducts.slice(0, limit);

  // Nothing to show (for example no product is on sale right now): leave the section out entirely.
  if (displayProducts.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="section-padding">
      <div className="container-wide">
        {/* The heading block arrives as one piece, button included, so the button is never on its own. */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            {subtitle && (
              <span className="text-sm font-medium text-primary uppercase tracking-wider">
                {subtitle}
              </span>
            )}
            <h2 id={headingId} className="heading-lg mt-2">
              {title}
            </h2>
            {description && (
              <p className="body-md text-muted-foreground mt-2 max-w-xl">
                {description}
              </p>
            )}
          </div>

          {showViewAll && (
            <div>
              <Button asChild variant="outline" className={`group h-11 ${PRESS}`}>
                <Link to={`/shop${filter ? `?filter=${filter}` : ''}`}>
                  View All
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          )}
        </Reveal>

        {/* 2 columns until lg: with 4 products, a 3-column tablet grid would leave one card alone on the second row. */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {displayProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} cols={4} />
          ))}
        </div>
      </div>
    </section>
  );
}
