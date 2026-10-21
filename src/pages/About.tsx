import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Shield, Award, Heart, Users, Truck, Globe } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const values = [
  {
    icon: Shield,
    title: "Authenticity Guaranteed",
    description: "Every product we sell is 100% genuine, sourced directly from authorized distributors and brands.",
  },
  {
    icon: Award,
    title: "Quality First",
    description: "We curate only the best products that meet our strict quality and efficacy standards.",
  },
  {
    icon: Heart,
    title: "Customer Care",
    description: "Our skincare experts are dedicated to helping you find the perfect products for your skin.",
  },
  {
    icon: Users,
    title: "Community Trust",
    description: "Thousands of satisfied customers trust us for their skincare and cosmetic needs.",
  },
];

const stats = [
  { value: "50K+", label: "Happy Customers" },
  { value: "200+", label: "Products" },
  { value: "8+", label: "Premium Brands" },
  { value: "99%", label: "Satisfaction Rate" },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Annmed Surgicare Supplies</title>
        <meta name="description" content="Learn about Annmed Surgicare Supplies - your trusted destination for authentic skincare and cosmetics. Our mission is to make premium skincare accessible to everyone." />
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen">
        {/* Hero */}
        <section className="gradient-hero py-24 md:py-32">
          <div className="container-wide text-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6"
            >
              Our Story
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="heading-xl max-w-4xl mx-auto"
            >
              Making Premium Skincare Accessible to Everyone
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="body-lg text-muted-foreground max-w-2xl mx-auto mt-6"
            >
              Annmed Surgicare Supplies was founded with a simple mission: to bring authentic, 
              quality skincare and cosmetics to customers who deserve nothing but the best.
            </motion.p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-primary">
          <div className="container-wide">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <p className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">
                    {stat.value}
                  </p>
                  <p className="text-primary-foreground/80 mt-2">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section id="story" className="section-padding scroll-mt-24">
          <div className="container-narrow">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="heading-lg mb-6">Our Journey</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    What started as a small venture in 2018 has grown into one of the most trusted 
                    skincare and cosmetics retailers in the region. We saw a gap in the market for 
                    authentic, affordable skincare products and set out to fill it.
                  </p>
                  <p>
                    Today, we partner with the world's leading brands—CeraVe, The Ordinary, 
                    La Roche-Posay, Neutrogena, and more—to bring you products that truly work.
                  </p>
                  <p>
                    Our team of skincare enthusiasts personally tests and curates every product 
                    in our collection, ensuring that only the best makes it to our shelves.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop"
                    alt="Skincare products"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-teal-light rounded-2xl -z-10" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <div className="text-center mb-12">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="heading-lg"
              >
                Our Values
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="body-md text-muted-foreground mt-4 max-w-2xl mx-auto"
              >
                These core principles guide everything we do
              </motion.p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-card"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Promise */}
        <section className="section-padding">
          <div className="container-narrow">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-2 md:order-1"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-teal-light rounded-xl p-6">
                    <Truck className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-medium mb-1">Fast Delivery</h4>
                    <p className="text-sm text-muted-foreground">1-5 business days</p>
                  </div>
                  <div className="bg-rose-light rounded-xl p-6">
                    <Globe className="w-8 h-8 text-rose mb-3" />
                    <h4 className="font-medium mb-1">Nationwide</h4>
                    <p className="text-sm text-muted-foreground">All major cities</p>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="order-1 md:order-2"
              >
                <h2 className="heading-lg mb-6">Delivery You Can Count On</h2>
                <p className="text-muted-foreground mb-4">
                  We understand that when you order skincare products, you want them fast. 
                  That's why we've partnered with reliable delivery services to ensure your 
                  orders reach your preferred pickup location quickly and safely.
                </p>
                <p className="text-muted-foreground">
                  Choose from our network of pickup locations across Nigeria, and enjoy 
                  the convenience of collecting your order when it suits you.
                </p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
