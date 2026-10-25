import { Helmet } from 'react-helmet-async';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/motion/Reveal';

export default function Policies() {
  return (
    <>
      <Helmet>
        <title>Policies | Kito Beauty</title>
        <meta name="description" content="Read our privacy policy, terms of service, and return policy. We're committed to transparency and protecting your rights." />
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen">
        {/* Hero */}
        <section className="bg-secondary py-16 md:py-24">
          <div className="container-wide text-center">
            <Reveal as="h1" onMount className="heading-xl">
              Our Policies
            </Reveal>
            <Reveal as="p" onMount delay={0.08} className="body-lg text-muted-foreground max-w-2xl mx-auto mt-4">
              Transparency and trust are at the core of everything we do
            </Reveal>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-narrow">
            {/* Privacy Policy */}
            {/* These blocks are long, so they start as soon as a tenth of them is on screen. */}
            <Reveal id="privacy" amount={0.1} className="scroll-mt-24 mb-16">
              <h2 className="heading-lg mb-6">Privacy Policy</h2>
              <div className="prose max-w-none text-muted-foreground space-y-4">
                <p>
                  At Kito Beauty, we take your privacy seriously. This policy describes how we collect, 
                  use, and protect your personal information.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Information We Collect</h3>
                <p>
                  When you order or contact us, we receive the details you send us on WhatsApp or through the
                  contact form, such as your name, phone number, email address, delivery location and the products
                  you order. Our website does not ask for payment details, and your cart is saved only in your own
                  browser.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">How We Use Your Information</h3>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To process and fulfill your orders</li>
                  <li>To communicate with you about your orders</li>
                  <li>To send promotional offers (with your consent)</li>
                  <li>To improve our services and customer experience</li>
                </ul>
                <h3 className="text-lg font-semibold text-foreground mt-6">Data Protection</h3>
                <p>
                  Our website uses a secure (HTTPS) connection. Messages you send us on WhatsApp are handled by
                  WhatsApp. We only use your details to handle your orders and questions, and we never sell your
                  information to third parties.
                </p>
              </div>
            </Reveal>

            {/* Terms of Service */}
            <Reveal id="terms" amount={0.1} className="scroll-mt-24 mb-16">
              <h2 className="heading-lg mb-6">Terms of Service</h2>
              <div className="prose max-w-none text-muted-foreground space-y-4">
                <p>
                  By using our website and services, you agree to the following terms and conditions.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Ordering</h3>
                <p>
                  When you send us an order on WhatsApp, you're making an offer to purchase. We'll confirm
                  acceptance, availability, the delivery fee and payment details with you on WhatsApp.
                  Prices are subject to change without notice.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Product Authenticity</h3>
                <p>
                  Every product we sell is 100% genuine. If you have any doubt about a product you bought from
                  us, contact us on WhatsApp.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Liability</h3>
                <p>
                  We are not responsible for any adverse reactions to products. Always perform a patch test 
                  before using new skincare products and consult a dermatologist if you have concerns.
                </p>
              </div>
            </Reveal>

            {/* Returns Policy */}
            <Reveal id="returns" amount={0.1} className="scroll-mt-24">
              <h2 className="heading-lg mb-6">Returns & Refunds Policy</h2>
              <div className="prose max-w-none text-muted-foreground space-y-4">
                <h3 className="text-lg font-semibold text-foreground">Return Eligibility</h3>
                <p>
                  We accept returns within 7 days of delivery for products that are:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Unopened and unused</li>
                  <li>In their original packaging</li>
                  <li>Accompanied by proof of purchase</li>
                </ul>
                <h3 className="text-lg font-semibold text-foreground mt-6">Non-Returnable Items</h3>
                <p>
                  The following items cannot be returned:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Opened or used products</li>
                  <li>Products marked as final sale</li>
                  <li>Gift cards</li>
                </ul>
                <h3 className="text-lg font-semibold text-foreground mt-6">Refund Process</h3>
                <p>
                  Once we receive and inspect your return, we'll process your refund within 5-7 business days. 
                  Refunds are issued to the original payment method.
                </p>
                <h3 className="text-lg font-semibold text-foreground mt-6">Damaged or Defective Products</h3>
                <p>
                  If you receive a damaged or defective product, contact us within 48 hours with photos. 
                  We'll arrange a replacement or full refund at no additional cost.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
