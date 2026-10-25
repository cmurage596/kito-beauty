import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/motion/Reveal';
import { dur, ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

const faqCategories = [
  {
    name: "Orders & Shipping",
    faqs: [
      {
        question: "How long does delivery take?",
        answer: "Delivery in Nairobi CBD is free. Everywhere else in Kenya, we send your order to the Pickup Mtaani agent you choose; delivery time depends on the agent's location, and we confirm it with you on WhatsApp."
      },
      {
        question: "How do I track my order?",
        answer: "Message us on WhatsApp with your name and order details and we'll give you an update. For Pickup Mtaani orders, Pickup Mtaani also notifies you when your parcel reaches the agent."
      },
      {
        question: "Is there a minimum order amount?",
        answer: "There's no minimum order amount. Delivery within Nairobi CBD is free; for Pickup Mtaani orders we confirm the agent fee with you on WhatsApp."
      },
      {
        question: "Can I change my delivery details after ordering?",
        answer: "Yes. Message us on WhatsApp as soon as possible, before your order is dispatched, and we'll update it."
      },
    ]
  },
  {
    name: "Products",
    faqs: [
      {
        question: "Are all products authentic?",
        answer: "Yes. Every product we sell is genuine — never copies or imitations. If you're unsure about a product, ask us on WhatsApp before you buy."
      },
      {
        question: "How do I choose the right products for my skin?",
        answer: "Shop by skin concern, try the routine finder on our home page, or message us on WhatsApp. We're happy to help you build a routine."
      },
      {
        question: "Do products come with expiry dates?",
        answer: "Yes, expiry dates are printed on the packaging. If you'd like to know a product's expiry date before you order, ask us on WhatsApp."
      },
    ]
  },
  {
    name: "Returns & Refunds",
    faqs: [
      {
        question: "What is your return policy?",
        answer: "We accept returns within 7 days of delivery for unopened, unused products in their original packaging. Please contact us to initiate a return."
      },
      {
        question: "How long do refunds take?",
        answer: "Once we receive and inspect your return, refunds are processed within 5-7 business days to your original payment method."
      },
      {
        question: "What if I receive a damaged product?",
        answer: "Contact us immediately with photos of the damage. We'll arrange a replacement or full refund at no extra cost to you."
      },
      {
        question: "Can I exchange a product?",
        answer: "Yes, exchanges are available for unopened products. Contact our support team to arrange an exchange for a different product or variant."
      },
    ]
  },
  {
    name: "Payment",
    faqs: [
      {
        question: "What payment methods do you accept?",
        answer: "You don't pay on this website. When we confirm your order on WhatsApp, we'll confirm the payment options with you."
      },
      {
        question: "Is my payment information secure?",
        answer: "Our website never asks for payment details. We arrange payment with you directly on WhatsApp, and we will never ask for your card PIN or M-Pesa PIN."
      },
      {
        question: "Can I pay in installments?",
        answer: "Not at the moment. Payment is arranged in full when we confirm your order on WhatsApp."
      },
    ]
  },
];

export default function FAQs() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newOpen = new Set(openItems);
    if (newOpen.has(id)) {
      newOpen.delete(id);
    } else {
      newOpen.add(id);
    }
    setOpenItems(newOpen);
  };

  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | Kito Beauty</title>
        <meta name="description" content="Find answers to common questions about orders, shipping, products, returns, and payment at Kito Beauty." />
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen">
        {/* Hero */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-wide text-center">
            <Reveal as="h1" onMount className="heading-xl">
              Frequently Asked Questions
            </Reveal>
            <Reveal as="p" onMount delay={0.08} className="body-lg text-muted-foreground max-w-2xl mx-auto mt-4">
              Find answers to common questions about our products and services
            </Reveal>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow">
            {faqCategories.map((category, catIndex) => (
              <Reveal key={category.name} index={catIndex} amount={0.1} className="mb-12">
                <h2 className="heading-md mb-6">{category.name}</h2>
                <div className="space-y-4">
                  {category.faqs.map((faq, faqIndex) => {
                    const id = `${catIndex}-${faqIndex}`;
                    const isOpen = openItems.has(id);
                    return (
                      <div
                        key={id}
                        className="bg-card rounded-xl border overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(id)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-panel-${id}`}
                          id={`faq-button-${id}`}
                          className="w-full flex items-center justify-between p-6 text-left"
                        >
                          <span className="font-medium pr-4">{faq.question}</span>
                          <ChevronDown
                            className={cn(
                              "w-5 h-5 text-muted-foreground flex-shrink-0 transition-transform",
                              isOpen && "rotate-180"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <motion.div
                            id={`faq-panel-${id}`}
                            role="region"
                            aria-labelledby={`faq-button-${id}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: dur.ui, ease: ease.out }}
                            className="px-6 pb-6"
                          >
                            <p className="text-muted-foreground">{faq.answer}</p>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
