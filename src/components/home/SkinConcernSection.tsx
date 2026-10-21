import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { skinConcerns } from '@/data/products';

export function SkinConcernSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-primary uppercase tracking-wider"
          >
            Personalized Solutions
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="heading-lg mt-2"
          >
            Shop by Skin Concern
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="body-md text-muted-foreground mt-4 max-w-2xl mx-auto"
          >
            Find the perfect products tailored to your unique skin needs
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {skinConcerns.map((concern, index) => (
            <motion.div
              key={concern.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/shop?concern=${concern.id}`}
                className="group block bg-gradient-to-br from-teal-light to-background rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-border/50"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-card flex items-center justify-center text-3xl shadow-md group-hover:shadow-lg transition-shadow">
                  {concern.icon}
                </div>
                <h3 className="font-display font-medium text-foreground mb-2">
                  {concern.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {concern.description}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
