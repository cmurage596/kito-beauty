import { Helmet } from 'react-helmet-async';
import { MapPin, Truck, CheckCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/motion/Reveal';
import { deliveryOptions } from '@/data/products';
import { formatPrice } from '@/lib/money';

const optionIcons = { cbd: Truck, mtaani: MapPin } as const;

export default function Delivery() {
  return (
    <>
      <Helmet>
        <title>Delivery | Kito Beauty</title>
        <meta name="description" content="Free delivery within Nairobi CBD, and collection from any Pickup Mtaani agent across Kenya." />
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen">
        {/* Hero */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-wide text-center">
            <Reveal as="h1" onMount className="heading-xl">
              Delivery
            </Reveal>
            <Reveal as="p" onMount delay={0.08} className="body-lg text-muted-foreground max-w-2xl mx-auto mt-4">
              Free delivery in Nairobi CBD, or collect from a Pickup Mtaani agent near you anywhere in Kenya
            </Reveal>
          </div>
        </section>

        {/* Options */}
        <section className="section-padding">
          <div className="container-narrow">
            <div className="grid md:grid-cols-2 gap-6">
              {deliveryOptions.map((option, index) => {
                const Icon = optionIcons[option.id];
                return (
                  <Reveal key={option.id} index={index} cols={2} className="bg-card rounded-xl p-6 shadow-card border">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <h2 className="font-display font-semibold text-xl mb-2">{option.name}</h2>
                    <p className="text-muted-foreground mb-4">{option.summary}</p>
                    <p className="flex items-center gap-2 text-sm font-medium text-primary">
                      <CheckCircle className="w-4 h-4" aria-hidden="true" />
                      {option.fee === 0 ? 'Free' : option.fee ? formatPrice(option.fee) : 'Agent fee confirmed on WhatsApp'}
                    </p>
                  </Reveal>
                );
              })}
            </div>
            <p className="text-sm text-muted-foreground mt-6 text-center">
              Not sure where your nearest agent is? Find one on the{' '}
              <a href="https://pickupmtaani.com" target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                Pickup Mtaani website
              </a>{' '}
              or ask us on WhatsApp.
            </p>
          </div>
        </section>

        {/* How It Works */}
        <section className="section-padding bg-secondary">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <h2 className="heading-lg">How It Works</h2>
            </div>

            <div className="space-y-8">
              {[
                { step: 1, title: "Add to Cart", desc: "Browse our collection and add the products you want to your cart." },
                { step: 2, title: "Choose delivery", desc: "Pick free Nairobi CBD delivery or a Pickup Mtaani agent, and tell us where." },
                { step: 3, title: "Order on WhatsApp", desc: "Tap \"Order on WhatsApp\". Your order is filled in for you; just send the message." },
                { step: 4, title: "Confirm & receive", desc: "We confirm availability and payment with you, then deliver in the CBD or send it to your Pickup Mtaani agent." },
              ].map((item, index) => (
                <Reveal key={item.step} index={index} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-lg flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
