import { motion } from 'framer-motion';
import { Shield, Truck, RefreshCw, Award, Clock, HeadphonesIcon } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: "100% Authentic",
    description: "Every product is verified genuine with authenticity guarantee",
  },
  {
    icon: Truck,
    title: "Free CBD Delivery",
    description: "Free in Nairobi CBD, Pickup Mtaani agents countrywide",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description: "Hassle-free returns within 7 days of delivery",
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Sourced directly from authorized distributors",
  },
  {
    icon: Clock,
    title: "Same Day Processing",
    description: "Orders placed before 2PM are processed same day",
  },
  {
    icon: HeadphonesIcon,
    title: "Expert Support",
    description: "Skincare experts available to help you choose",
  },
];

export function TrustBadges() {
  return (
    <section className="py-12 bg-leaf-light border-y border-border">
      <div className="container-wide">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-medium text-sm text-foreground mb-1">
                {feature.title}
              </h3>
              <p className="text-xs text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
