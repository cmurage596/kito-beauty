import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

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
    { name: 'Returns & Refunds', href: '/policies' },
    { name: 'FAQs', href: '/faqs' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Track Order', href: '/track' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Story', href: '/about#story' },
    { name: 'Privacy Policy', href: '/policies#privacy' },
    { name: 'Terms of Service', href: '/policies#terms' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter Section */}
      <div className="border-b border-background/10">
        <div className="container-wide py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-semibold mb-2">Stay Updated</h3>
              <p className="text-background/70">Subscribe for exclusive offers, skincare tips, and new arrivals.</p>
            </div>
            <div className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 px-4 py-3 rounded-l-lg bg-background/10 border border-background/20 text-background placeholder:text-background/50 focus:outline-none focus:border-background/40"
              />
              <Button className="rounded-l-none bg-primary hover:bg-primary/90 text-primary-foreground">
                Subscribe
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
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">A</span>
              </div>
              <div>
                <span className="font-display text-xl font-semibold">Annmed</span>
                <span className="block text-xs text-background/60 -mt-1">Surgicare Supplies</span>
              </div>
            </Link>
            <p className="text-background/70 mb-6 max-w-xs">
              Your trusted destination for authentic skincare and cosmetics. Quality products, verified authenticity, delivered to you.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-background/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Shop</h4>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Skin Concerns */}
          <div>
            <h4 className="font-display font-semibold mb-4">Skin Concerns</h4>
            <ul className="space-y-2">
              {footerLinks.skinConcerns.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-background/70 hover:text-background transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-background/70">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Healthcare Drive, Medical District, Lagos</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-background/70">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+234 801 234 5678</span>
              </li>
              <li className="flex items-center space-x-2 text-sm text-background/70">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@annmed.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/60">
            © {new Date().getFullYear()} Annmed Surgicare Supplies. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-sm text-background/60">
            <Link to="/policies#privacy" className="hover:text-background transition-colors">Privacy Policy</Link>
            <Link to="/policies#terms" className="hover:text-background transition-colors">Terms of Service</Link>
            <Link to="/policies#returns" className="hover:text-background transition-colors">Returns Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
