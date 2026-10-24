import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MapPin, Clock, Truck, CheckCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { pickupLocations, deliveryZones } from '@/data/products';
import { formatPrice } from '@/lib/money';


export default function Delivery() {
  return (
    <>
      <Helmet>
        <title>Delivery & Pickup Information | Annmed Surgicare Supplies</title>
        <meta name="description" content="Learn about our delivery options and pickup locations. Fast, reliable delivery across Nigeria with multiple pickup points for your convenience." />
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
              Delivery & Pickup
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-muted-foreground max-w-2xl mx-auto mt-4"
            >
              Fast, reliable delivery to your preferred pickup location across Nigeria
            </motion.p>
          </div>
        </section>

        {/* Delivery Zones */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="heading-lg">Delivery Zones & Rates</h2>
              <p className="body-md text-muted-foreground mt-4">
                Free delivery available on qualifying orders
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {deliveryZones.map((zone, index) => (
                <motion.div
                  key={zone.zone}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-card border"
                >
                  <h3 className="font-display font-semibold text-lg mb-4">{zone.zone}</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-primary" aria-hidden="true" />
                      <span className="text-sm">{zone.days}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-primary" aria-hidden="true" />
                      <span className="text-sm">Standard: {formatPrice(zone.cost)}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary" aria-hidden="true" />
                      <span className="text-sm text-primary font-medium">
                        Free above {formatPrice(zone.freeAbove)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pickup Locations */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="heading-lg">Pickup Locations</h2>
              <p className="body-md text-muted-foreground mt-4">
                Collect your order from any of our convenient pickup points
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pickupLocations.map((location, index) => (
                <motion.div
                  key={location.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-card"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display font-semibold mb-1">{location.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{location.address}</p>
                      <p className="text-sm text-muted-foreground">{location.city}</p>
                      <p className="text-sm text-primary font-medium mt-2">
                        Delivery: {location.deliveryDays} days
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="section-padding">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <h2 className="heading-lg">How It Works</h2>
            </div>

            <div className="space-y-8">
              {[
                { step: 1, title: "Add to Cart", desc: "Browse our collection and add the products you want to your cart." },
                { step: 2, title: "Order on WhatsApp", desc: "Choose your pickup point and tap \"Order on WhatsApp\". Your order is filled in for you; just send the message." },
                { step: 3, title: "Confirm & Pay", desc: "We confirm availability, the delivery fee and payment details with you on WhatsApp." },
                { step: 4, title: "Collect Your Order", desc: "We message you when your order is ready. Visit the pickup location to collect your items." },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-lg flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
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
