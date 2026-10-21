import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Home', href: '/' },
  {
    name: 'Shop',
    href: '/shop',
    submenu: [
      { name: 'All Products', href: '/shop' },
      { name: 'Cleansers', href: '/shop?category=cleansers' },
      { name: 'Moisturizers', href: '/shop?category=moisturizers' },
      { name: 'Serums', href: '/shop?category=serums' },
      { name: 'Sunscreen', href: '/shop?category=sunscreen' },
    ]
  },
  { name: 'Brands', href: '/brands' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const popularSearches = ['CeraVe', 'Vitamin C', 'Sunscreen', 'Niacinamide', 'Moisturizer'];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const runSearch = (term: string) => {
    const q = term.trim();
    setIsSearchOpen(false);
    setIsOpen(false);
    navigate(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop');
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:px-4 focus:py-2 focus:bg-background focus:text-foreground focus:rounded-md focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Top announcement bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-center text-sm font-medium">
        <p>
          <Link to="/delivery" className="hover:underline">Free delivery on qualifying orders</Link>
          {' '}• Authentic products guaranteed
        </p>
      </div>

      <header className="sticky top-0 z-50 glass border-b">
        <nav className="container-wide" aria-label="Main">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2" aria-label="Annmed Surgicare Supplies, home">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center" aria-hidden="true">
                <span className="text-primary-foreground font-display font-bold text-lg">A</span>
              </div>
              <div className="hidden sm:block" aria-hidden="true">
                <span className="font-display text-xl font-semibold text-foreground">Annmed</span>
                <span className="block text-xs text-muted-foreground -mt-1">Surgicare Supplies</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <li
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.submenu && setActiveSubmenu(item.name)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                  onFocus={() => item.submenu && setActiveSubmenu(item.name)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActiveSubmenu(null);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') setActiveSubmenu(null);
                  }}
                >
                  <Link
                    to={item.href}
                    aria-current={location.pathname === item.href ? 'page' : undefined}
                    className={cn(
                      "flex items-center space-x-1 py-2 text-sm font-medium transition-colors link-underline",
                      location.pathname === item.href
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    )}
                  >
                    <span>{item.name}</span>
                    {item.submenu && <ChevronDown className="w-4 h-4" aria-hidden="true" />}
                  </Link>

                  {/* Submenu */}
                  <AnimatePresence>
                    {item.submenu && activeSubmenu === item.name && (
                      <motion.ul
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 w-48 py-2 mt-1 bg-card rounded-lg shadow-lg border"
                      >
                        {item.submenu.map((subItem) => (
                          <li key={subItem.name}>
                            <Link
                              to={subItem.href}
                              className="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            {/* Right side actions */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search products"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </Button>

              <Button asChild variant="ghost" size="icon" className="relative">
                <Link to="/cart" aria-label={totalItems > 0 ? `Cart, ${totalItems} item${totalItems === 1 ? '' : 's'}` : 'Cart, empty'}>
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center font-medium" aria-hidden="true">
                      {totalItems > 99 ? '99+' : totalItems}
                    </span>
                  )}
                </Link>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
              >
                {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
              </Button>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t bg-background overflow-hidden"
            >
              <ul className="container-wide py-4 space-y-4">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      aria-current={location.pathname === item.href ? 'page' : undefined}
                      className={cn(
                        "block py-2 text-base font-medium",
                        location.pathname === item.href
                          ? "text-primary"
                          : "text-foreground"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                    {item.submenu && (
                      <ul className="pl-4 mt-2 space-y-2">
                        {item.submenu.map((subItem) => (
                          <li key={subItem.name}>
                            <Link
                              to={subItem.href}
                              className="block py-1 text-sm text-muted-foreground hover:text-foreground"
                              onClick={() => setIsOpen(false)}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                <li className="pt-4 border-t">
                  <Button
                    variant="hero"
                    className="w-full"
                    onClick={() => {
                      setIsOpen(false);
                      setIsSearchOpen(true);
                    }}
                  >
                    <Search className="w-4 h-4 mr-2" aria-hidden="true" />
                    Search Products
                  </Button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search dialog (Escape closes, focus stays inside while open) */}
      <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
        <DialogContent className="top-[20%] translate-y-0 sm:max-w-2xl">
          <DialogTitle>Search products</DialogTitle>
          <DialogDescription className="sr-only">Search by product, brand or skin concern.</DialogDescription>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              runSearch(query);
            }}
          >
            <label htmlFor="site-search" className="sr-only">Search</label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
              <input
                id="site-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for products, brands, or concerns..."
                className="w-full h-14 pl-12 pr-4 text-base bg-card border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                autoComplete="off"
                enterKeyHint="search"
              />
            </div>
          </form>
          <div>
            <p className="text-sm text-muted-foreground mb-3">Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => runSearch(term)}
                  className="px-4 py-2 bg-muted rounded-full text-sm hover:bg-accent transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
