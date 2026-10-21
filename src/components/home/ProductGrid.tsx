import { motion } from 'framer-motion';
import { products as allProducts, Product } from '@/data/products';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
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
  let filteredProducts = products ?? allProducts;
  
  if (filter === 'bestsellers') {
    filteredProducts = filteredProducts.filter(p => p.isBestSeller);
  } else if (filter === 'new') {
    filteredProducts = filteredProducts.filter(p => p.isNew);
  } else if (filter === 'sale') {
    filteredProducts = filteredProducts.filter(p => p.isOnSale);
  }

  const displayProducts = filteredProducts.slice(0, limit);

  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            {subtitle && (
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm font-medium text-primary uppercase tracking-wider"
              >
                {subtitle}
              </motion.span>
            )}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="heading-lg mt-2"
            >
              {title}
            </motion.h2>
            {description && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="body-md text-muted-foreground mt-2 max-w-xl"
              >
                {description}
              </motion.p>
            )}
          </div>
          
          {showViewAll && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Button asChild variant="outline" className="group">
                <Link to={`/shop${filter ? `?filter=${filter}` : ''}`}>
                  View All
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              </Button>
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {displayProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
