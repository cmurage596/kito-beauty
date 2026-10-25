import { Link } from 'react-router-dom';
import { Bell, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
import { heroSlides } from '@/config/heroSlides';
import { whatsappUrl } from '@/lib/whatsapp';

const footerLinks = {
  shop: [
    { name: 'All Products', href: '/shop' },
    { name: 'New Arrivals', href: '/shop?filter=new' },
    { name: 'Best Sellers', href: '/shop?filter=bestsellers' },
    { name: 'Sale', href: '/shop?filter=sale' },
    { name: 'Brands', href: '/brands' },
  ],
  skinConcerns: [
    { name: 'Acne & Blemishes', href: '/shop?concern=acne' },
    { name: 'Dryness', href: '/shop?concern=dryness' },
    { name: 'Anti-Aging', href: '/shop?concern=aging' },
    { name: 'Sensitivity', href: '/shop?concern=sensitivity' },
    { name: 'Dark Spots', href: '/shop?concern=hyperpigmentation' },
  ],
  support: [
    { name: 'Delivery Information', href: '/delivery' },
    { name: 'Returns & Refunds', href: '/policies#returns' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'About Us', href: '/about' },
  ],
};

const linkClass = "text-background/80 hover:text-background transition-colors text-sm";

export function Footer() {
  const [emailName, emailDomain] = site.email.split('@');

  return (
    <footer className="bg-foreground text-background">
      {/* WhatsApp CTA */}
      <div className="border-b border-background/10">
        <div className="container-wide py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
            <div>
              <h2 className="font-display text-2xl font-semibold mb-2 text-balance">Skincare questions? Ask us on WhatsApp.</h2>
              <p className="text-background/80">Product advice, order updates, offers and restock alerts.</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button
                asChild
                size="lg"
                className="border border-background/30 bg-primary px-6 text-primary-foreground hover:bg-primary/90 focus-visible:ring-background focus-visible:ring-offset-foreground"
              >
                <a href={whatsappUrl('Hello Kito Beauty, I have a question.')} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Chat with us
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-background/60 bg-transparent px-6 text-background hover:bg-background hover:text-foreground focus-visible:ring-background focus-visible:ring-offset-foreground"
              >
                <a
                  href={whatsappUrl('Hello Kito Beauty, please add me to your offers and restock alerts list.')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Bell className="w-4 h-4" aria-hidden="true" />
                  Get offers &amp; restock alerts
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4" aria-label={`${site.name}, home`}>
              <Logo variant="reversed" />
            </Link>
            <p className="text-background/80 max-w-xs">
              Your trusted destination for authentic skincare and cosmetics. Quality products, verified authenticity, delivered to you.
            </p>
          </div>

          <nav aria-labelledby="footer-shop">
            <h2 id="footer-shop" className="font-display font-semibold mb-4">Shop</h2>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}><Link to={link.href} className={linkClass}>{link.name}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-concerns">
            <h2 id="footer-concerns" className="font-display font-semibold mb-4">Skin Concerns</h2>
            <ul className="space-y-2">
              {footerLinks.skinConcerns.map((link) => (
                <li key={link.name}><Link to={link.href} className={linkClass}>{link.name}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-support">
            <h2 id="footer-support" className="font-display font-semibold mb-4">Support</h2>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}><Link to={link.href} className={linkClass}>{link.name}</Link></li>
              ))}
              <li>
                <a
                  href={whatsappUrl("Hello Kito Beauty, I'd like an update on my order.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Track Order (WhatsApp)
                </a>
              </li>
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="font-display font-semibold mb-4">Contact</h2>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-background/80">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>{site.address.line1}, {site.address.line2}</span>
              </li>
              <li className="flex items-center space-x-2 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <a href={`tel:${site.phoneE164}`} className={linkClass}>{site.phoneDisplay}</a>
              </li>
              <li className="flex items-start space-x-2 text-sm">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                {/* <wbr> lets a long address wrap before the @ instead of overflowing the narrow column */}
                <a href={`mailto:${site.email}`} className={`${linkClass} min-w-0`}>
                  {emailName}
                  <wbr />@{emailDomain}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-background/80">
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p className="mt-1 text-xs text-background/80">
              Photos:{' '}
              {heroSlides.map((slide, i) => (
                <span key={slide.id}>
                  {i > 0 && ', '}
                  <a
                    href={slide.credit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-3 inline-block py-3 underline underline-offset-2 transition-colors hover:text-background"
                  >
                    {slide.credit.name} / {slide.credit.source}
                  </a>
                </span>
              ))}
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm">
            <Link to="/policies#privacy" className={linkClass}>Privacy Policy</Link>
            <Link to="/policies#terms" className={linkClass}>Terms of Service</Link>
            <Link to="/policies#returns" className={linkClass}>Returns Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
