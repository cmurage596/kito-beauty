import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { site } from '@/config/site';
import { openWhatsApp, whatsappUrl } from '@/lib/whatsapp';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(
      [
        'Hello Annmed,',
        '',
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Subject: ${formData.subject}`,
        '',
        formData.message,
      ].join('\n')
    );
    toast.success('WhatsApp is opening with your message. Tap send to reach us.');
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Annmed Surgicare Supplies</title>
        <meta name="description" content="Get in touch with Annmed Surgicare Supplies. Our customer support team is here to help with your skincare questions and orders." />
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
              Contact Us
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="body-lg text-muted-foreground max-w-2xl mx-auto mt-4"
            >
              Have a question? We're here to help. Reach out and we'll respond within 24 hours.
            </motion.p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="heading-md mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground">
                    Our customer support team is available to assist you with product inquiries, 
                    orders, and any skincare questions you may have.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Email</h3>
                      <a href={`mailto:${site.email}`} className="text-muted-foreground hover:text-primary transition-colors">
                        {site.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Phone</h3>
                      <a href={`tel:${site.phoneE164}`} className="text-muted-foreground hover:text-primary transition-colors">
                        {site.phoneDisplay}
                      </a>
                      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="block text-sm text-primary hover:underline mt-1">
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Address</h3>
                      <p className="text-muted-foreground">
                        {site.address.line1},<br />
                        {site.address.line2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Business Hours</h3>
                      <p className="text-muted-foreground">
                        {site.hours[0]}<br />
                        {site.hours[1]}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-2"
              >
                <div className="bg-card rounded-2xl p-8 shadow-lg">
                  <h2 className="heading-md mb-6">Send a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium mb-2">Your Name</label>
                        <input
                          id="contact-name"
                          type="text"
                          autoComplete="name"
                          maxLength={100}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="w-full h-12 px-4 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium mb-2">Email Address</label>
                        <input
                          id="contact-email"
                          type="email"
                          autoComplete="email"
                          maxLength={200}
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="w-full h-12 px-4 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block text-sm font-medium mb-2">Subject</label>
                      <input
                        id="contact-subject"
                        type="text"
                        maxLength={150}
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        className="w-full h-12 px-4 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="How can we help?"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-sm font-medium mb-2">Message</label>
                      <textarea
                        id="contact-message"
                        maxLength={2000}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                        placeholder="Tell us more about your inquiry..."
                      />
                    </div>
                    <Button type="submit" variant="hero" size="xl" className="w-full sm:w-auto">
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                      Send via WhatsApp
                    </Button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
