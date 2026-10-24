import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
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
        answer: "There's no minimum order amount. However, free delivery is available on orders above certain thresholds depending on your delivery zone."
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
        answer: "Yes, 100%. We source all products directly from authorized distributors and brand partners. Every product comes with an authenticity guarantee."
      },
      {
        question: "How do I choose the right products for my skin?",
        answer: "You can shop by skin concern on our website, or contact our skincare experts for personalized recommendations. We're happy to help you build a routine."
      },
      {
        question: "Do products come with expiry dates?",
        answer: "Yes, all products display their expiry dates on the packaging. We ensure all products have at least 12 months of shelf life remaining at the time of sale."
      },
      {
        question: "Are products stored properly?",
        answer: "Absolutely. We maintain climate-controlled storage facilities to ensure product integrity. Products requiring refrigeration are shipped with cold packs."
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
        answer: "We accept bank transfers, debit/credit cards (Visa, Mastercard), and mobile money. Pay-on-delivery is available in select locations."
      },
      {
        question: "Is my payment information secure?",
        answer: "Yes, we use industry-standard encryption and never store your card details. All payments are processed through secure payment gateways."
      },
      {
        question: "Can I pay in installments?",
        answer: "We're working on offering installment payment options. Currently, full payment is required at checkout."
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
        <title>Frequently Asked Questions | Annmed Surgicare Supplies</title>
        <meta name="description" content="Find answers to common questions about orders, shipping, products, returns, and payment at Annmed Surgicare Supplies." />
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
              Frequently Asked Questions
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-muted-foreground max-w-2xl mx-auto mt-4"
            >
              Find answers to common questions about our products and services
            </motion.p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow">
            {faqCategories.map((category, catIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
                className="mb-12"
              >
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
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="px-6 pb-6"
                          >
                            <p className="text-muted-foreground">{faq.answer}</p>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
