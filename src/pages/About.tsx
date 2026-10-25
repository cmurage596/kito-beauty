import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShieldCheck, Tag, Heart, MessageCircle, Truck, Globe } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/motion/Reveal';
import { brands } from '@/data/products';

// Only say things we can stand behind: no founding year, customer counts, ratings,
// "experts" or "authorized distributor" claims.
const values = [
  {
    icon: ShieldCheck,
    title: "100% Genuine",
    description: "Every product we sell is genuine. It is the one promise we never bend.",
  },
  {
    icon: Tag,
    title: "Brands You Know",
    description: "We sell established skincare brands, so you can research any product before you buy.",
  },
  {
    icon: Heart,
    title: "Here to Help",
    description: "Questions before you order? Message us on WhatsApp and we'll do our best to help.",
  },
  {
    icon: MessageCircle,
    title: "Honest Advice",
    description: "We'll tell you what suits your skin, even if it means buying less.",
  },
];

const stats = [
  { value: "100%", label: "Genuine products" },
  { value: `${brands.length}`, label: "Trusted brands" },
  { value: "Free", label: "Delivery in Nairobi CBD" },
  { value: "Countrywide", label: "via Pickup Mtaani" },
];

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Kito Beauty</title>
        <meta name="description" content="Kito Beauty sells 100% genuine skincare from brands you know. Free delivery in Nairobi CBD, and collection from Pickup Mtaani agents across Kenya." />
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen">
        {/* Hero */}
        <section className="gradient-hero py-24 md:py-32">
          <div className="container-wide text-center">
            <Reveal as="span" onMount className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
              Our Story
            </Reveal>
            <Reveal as="h1" onMount delay={0.08} className="heading-xl max-w-4xl mx-auto">
              Trust What You Put on Your Skin
            </Reveal>
            <Reveal as="p" onMount delay={0.16} className="body-lg text-muted-foreground max-w-2xl mx-auto mt-6">
              Kito Beauty sells genuine skincare from brands you know, and delivers it
              across Kenya: free in Nairobi CBD, and through Pickup Mtaani agents everywhere else.
            </Reveal>
          </div>
        </section>

        {/* Stats: every figure here is a plain fact about the shop. */}
        <section className="py-12 bg-primary">
          <div className="container-wide">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-8">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} index={index} cols={4} className="text-center">
                  <p className="font-display text-2xl sm:text-3xl xl:text-4xl font-bold text-primary-foreground whitespace-nowrap">
                    {stat.value}
                  </p>
                  <p className="text-primary-foreground/80 mt-2 text-balance">{stat.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Story */}
        <section id="story" className="section-padding scroll-mt-24">
          <div className="container-narrow">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <Reveal>
                <h2 className="heading-lg mb-6">Who We Are</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Kito Beauty is a skincare store based in Nairobi CBD. We make one promise
                    above all others: everything we sell is 100% genuine.
                  </p>
                  <p>
                    We stock products from well-known brands, including CeraVe, The Ordinary,
                    La Roche-Posay and Neutrogena, so you can research any product for yourself
                    before you buy.
                  </p>
                  <p>
                    You order on WhatsApp, so you can ask us about a product before you commit.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="relative">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                  <picture className="block h-full w-full">
                    <source
                      type="image/webp"
                      srcSet="/images/hero/kito-hero-800.webp 800w, /images/hero/kito-hero-1200.webp 1200w"
                      sizes="(min-width: 768px) 50vw, 100vw"
                    />
                    <img
                      src="/images/hero/kito-hero-1600.jpg"
                      alt="Facial oil, gel and cream swatches on a nude background"
                      width={1600}
                      height={914}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </picture>
                </div>
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-leaf-light rounded-2xl -z-10" />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <div className="text-center mb-12">
              <Reveal>
                <h2 className="heading-lg">Our Values</h2>
                <p className="body-md text-muted-foreground mt-4 max-w-2xl mx-auto">
                  What you can expect from us
                </p>
              </Reveal>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Reveal key={value.title} index={index} cols={4} className="bg-card rounded-xl p-6 shadow-card">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery */}
        <section className="section-padding">
          <div className="container-narrow">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <Reveal className="md:order-2">
                <h2 className="heading-lg mb-6">Delivery Across Kenya</h2>
                <p className="text-muted-foreground mb-4">
                  Orders within Nairobi CBD are delivered to you free of charge.
                </p>
                <p className="text-muted-foreground mb-4">
                  Anywhere else in Kenya, collect your order from the Pickup Mtaani agent
                  nearest you. The agent fee is confirmed on WhatsApp.
                </p>
                <Link to="/delivery" className="text-primary font-medium underline underline-offset-2">
                  How delivery works
                </Link>
              </Reveal>
              <Reveal delay={0.1} className="md:order-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-leaf-light rounded-xl p-6">
                    <Truck className="w-8 h-8 text-primary mb-3" aria-hidden="true" />
                    <h3 className="font-medium mb-1">Free in Nairobi CBD</h3>
                    <p className="text-sm text-muted-foreground">We bring your order to you</p>
                  </div>
                  <div className="bg-nude-light rounded-xl p-6">
                    <Globe className="w-8 h-8 text-gold-dark mb-3" aria-hidden="true" />
                    <h3 className="font-medium mb-1">Countrywide</h3>
                    <p className="text-sm text-muted-foreground">Collect from a Pickup Mtaani agent</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
