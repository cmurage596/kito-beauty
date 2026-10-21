import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { brands } from '@/data/products';

export default function Brands() {
  return (
    <>
      <Helmet>
        <title>Shop by Brand | Annmed Surgicare Supplies</title>
        <meta name="description" content="Explore our curated collection of trusted skincare brands including CeraVe, The Ordinary, La Roche-Posay, Neutrogena, and more." />
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen">
        {/* Hero */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-wide text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="heading-xl"
            >
              Our Brands
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-muted-foreground max-w-2xl mx-auto mt-4"
            >
              Discover authentic products from the world's most trusted skincare and cosmetic brands
            </motion.p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {brands.map((brand, index) => (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={`/shop?brand=${brand.id}`}
                    className="group block bg-card rounded-2xl p-8 text-center shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border"
                  >
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                      <span className="font-display text-3xl font-bold text-primary">
                        {brand.name.charAt(0)}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {brand.name}
                    </h2>
                    <p className="text-sm text-muted-foreground mb-4">
                      {brand.description}
                    </p>
                    <p className="text-primary font-medium">
                      {brand.productCount} products →
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
