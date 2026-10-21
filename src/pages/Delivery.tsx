import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { MapPin, Clock, Truck, CheckCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { pickupLocations } from '@/data/products';

const deliveryZones = [
  {
    zone: "Lagos Island & Victoria Island",
    days: "1-2 business days",
    cost: "₦1,500",
    freeAbove: "₦15,000",
  },
  {
    zone: "Lagos Mainland (Ikeja, Surulere, Yaba)",
    days: "2-3 business days",
    cost: "₦2,000",
    freeAbove: "₦20,000",
  },
  {
    zone: "Lagos Extended (Lekki, Ajah, Ikorodu)",
    days: "2-3 business days",
    cost: "₦2,500",
    freeAbove: "₦25,000",
  },
  {
    zone: "Abuja",
    days: "3-4 business days",
    cost: "₦3,500",
    freeAbove: "₦30,000",
  },
  {
    zone: "Port Harcourt, Ibadan, Benin",
    days: "4-5 business days",
    cost: "₦4,000",
    freeAbove: "₦35,000",
  },
  {
    zone: "Other Major Cities",
    days: "5-7 business days",
    cost: "₦5,000",
    freeAbove: "₦40,000",
  },
];

export default function Delivery() {
  return (
    <>
      <Helmet>
        <title>Delivery & Pickup Information | Annmed Surgicare Supplies</title>
        <meta name="description" content="Learn about our delivery options and pickup locations. Fast, reliable delivery across Nigeria with multiple pickup points for your convenience." />
      </Helmet>

      <Navbar />

      <main className="min-h-screen">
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
                      <Clock className="w-5 h-5 text-primary" />
                      <span className="text-sm">{zone.days}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-primary" />
                      <span className="text-sm">Standard: {zone.cost}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      <span className="text-sm text-primary font-medium">
                        Free above {zone.freeAbove}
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
                      <MapPin className="w-6 h-6 text-primary" />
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
                { step: 1, title: "Shop & Checkout", desc: "Browse our collection, add items to your cart, and proceed to checkout." },
                { step: 2, title: "Choose Pickup Location", desc: "Select your preferred pickup point from our network of locations." },
                { step: 3, title: "Receive Notification", desc: "We'll notify you via SMS and email when your order is ready for pickup." },
                { step: 4, title: "Collect Your Order", desc: "Visit the pickup location with your order confirmation to collect your items." },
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
