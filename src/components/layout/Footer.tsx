import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/config/site';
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
  return (
    <footer className="bg-foreground text-background">
      {/* WhatsApp CTA */}
      <div className="border-b border-background/10">
        <div className="container-wide py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div>
              <h2 className="font-display text-2xl font-semibold mb-2">Need help choosing?</h2>
              <p className="text-background/80">Chat with us on WhatsApp for product advice, order updates and offers.</p>
            </div>
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <a href={whatsappUrl('Hello Kito Beauty, I have a question.')} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4" aria-label={`${site.name}, home`}>
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center" aria-hidden="true">
                <span className="text-primary-foreground font-display font-bold text-lg">K</span>
              </div>
              <div aria-hidden="true">
                <span className="font-display text-xl font-semibold">{site.shortName}</span>
                <span className="block text-xs text-background/80 -mt-1">{site.tagline}</span>
              </div>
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
              <li className="flex items-center space-x-2 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className={linkClass}>{site.email}</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/80">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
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
