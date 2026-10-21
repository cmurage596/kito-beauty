import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { brands } from '@/data/products';

export function BrandShowcase() {
  return (
    <section className="section-padding bg-secondary">
      <div className="container-wide">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Trusted Brands
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-lg mt-2"
          >
            Shop by Brand
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="body-md text-muted-foreground mt-4 max-w-2xl mx-auto"
          >
            Discover authentic products from the world's most trusted skincare and cosmetic brands
          </motion.p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={`/shop?brand=${brand.id}`}
                className="group block bg-card rounded-xl p-6 text-center shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                  <span className="font-display text-xl font-semibold text-primary">
                    {brand.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">
                  {brand.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {brand.productCount} products
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
