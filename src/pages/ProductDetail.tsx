import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, useReducedMotion } from 'framer-motion';
import { ShoppingBag, Truck, ShieldCheck, MapPin, ChevronRight, Minus, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { AddedLabel } from '@/components/motion/AddedLabel';
import { Reveal } from '@/components/motion/Reveal';
import { ProductImage } from '@/components/products/ProductImage';
import { site } from '@/config/site';
import { products, categories, skinConcerns, brandSlug } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useAddedFlash } from '@/hooks/useAddedFlash';
import { ease, PRESS } from '@/lib/motion';
import { formatPrice } from '@/lib/money';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { ProductGrid } from '@/components/home/ProductGrid';

const tabs = ['description', 'ingredients', 'usage'] as const;
type Tab = typeof tabs[number];

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>('description');
  const { addToCart } = useCart();
  const [added, flashAdded] = useAddedFlash();
  const reduceMotion = Boolean(useReducedMotion());

  const product = products.find(p => p.id === id);

  // Reset per-product state when navigating between products (e.g. from 'You May Also Like').
  useEffect(() => {
    setQuantity(1);
    setActiveTab('description');
  }, [id]);

  if (!product) {
    return (
      <>
        <Helmet>
          <title>Product Not Found | Kito Beauty</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <Navbar />
        <main id="main" className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="heading-lg mb-4">Product Not Found</h1>
            <p className="text-muted-foreground mb-6">This product may have been removed or the link is incorrect.</p>
            <Button asChild>
              <Link to="/shop">Back to Shop</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    // The toast is the one announcement; the button's "Added" is only a visual confirmation.
    toast.success(`${quantity} × ${product.name} added to cart`);
    flashAdded();
  };

  const categoryName = categories.find(c => c.id === product.category)?.name ?? product.category;
  // Social previews need an absolute URL; fall back to the shop's own image until the product has a photo.
  const ogImage = product.image ? `${site.siteUrl}${product.image}` : `${site.siteUrl}${site.ogImage}`;
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.brand === product.brand || p.category === product.category))
    .slice(0, 4);

  return (
    <>
      <Helmet>
        <title>{`${product.name} by ${product.brand} | Kito Beauty`}</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={`${product.name} by ${product.brand}`} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={ogImage} />
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="bg-secondary py-4">
          <div className="container-wide">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
                <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
                <li><Link to="/shop" className="hover:text-foreground transition-colors">Shop</Link></li>
                <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
                <li>
                  <Link to={`/shop?category=${product.category}`} className="hover:text-foreground transition-colors">
                    {categoryName}
                  </Link>
                </li>
                <li aria-hidden="true"><ChevronRight className="w-4 h-4" /></li>
                <li className="text-foreground" aria-current="page">{product.name}</li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Product Details */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
              {/* Image: on screen from the first paint, never faded in (it is the page's largest image). */}
              <div className="relative">
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-lg">
                  <ProductImage product={product} priority />
                </div>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col items-start gap-2">
                  {product.isNew && (
                    <span className="px-3 py-1.5 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                      New Arrival
                    </span>
                  )}
                  {product.isBestSeller && (
                    <span className="px-3 py-1.5 bg-gold text-foreground text-sm font-medium rounded-full">
                      Best Seller
                    </span>
                  )}
                  {product.isOnSale && discount > 0 && (
                    <span className="px-3 py-1.5 bg-leaf-dark text-primary-foreground text-sm font-medium rounded-full">
                      {discount}% Off
                    </span>
                  )}
                </div>
              </div>

              {/* Details. Only the brand and title fade in; the price, quantity and Add to Cart button are on screen at once. */}
              <div>
                <Reveal onMount delay={0.05}>
                  <Link
                    to={`/shop?brand=${brandSlug(product.brand)}`}
                    className="text-sm font-medium text-primary uppercase tracking-wider hover:underline"
                  >
                    {product.brand}
                  </Link>

                  <h1 className="heading-md mt-2 mb-6">{product.name}</h1>
                </Reveal>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="font-display text-3xl font-semibold text-foreground">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    // The strike-through is a line that draws across the old price once (0.4 s); with
                    // reduced motion it is simply there. A border, not a background, so it survives
                    // forced-colours mode.
                    <span className="relative text-xl text-muted-foreground">
                      <span className="sr-only">Was </span>
                      {formatPrice(product.originalPrice)}
                      <motion.span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 right-0 top-1/2 origin-left border-t border-current"
                        initial={reduceMotion ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.4, delay: 0.35, ease: ease.out }}
                      />
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="body-md text-muted-foreground mb-8">
                  {product.description}
                </p>

                {/* Quantity & Add to Cart */}
                {product.inStock ? (
                  <div className="flex flex-wrap items-center gap-4 mb-8">
                    <div className="flex items-center border rounded-lg" role="group" aria-label="Quantity">
                      <button
                        type="button"
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        className="p-3 hover:bg-muted transition-colors rounded-l-lg"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="w-12 text-center font-medium" aria-live="polite">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(q => Math.min(99, q + 1))}
                        className="p-3 hover:bg-muted transition-colors rounded-r-lg"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <Button variant="hero" size="xl" onClick={handleAddToCart} className={`flex-1 sm:flex-none ${PRESS}`}>
                      <AddedLabel added={added} icon={<ShoppingBag className="w-5 h-5" aria-hidden="true" />}>
                        Add to Cart
                      </AddedLabel>
                    </Button>
                  </div>
                ) : (
                  <p className="mb-8 font-medium text-destructive">Out of stock</p>
                )}

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-leaf-light rounded-xl mb-8">
                  <div className="text-center">
                    <ShieldCheck className="w-6 h-6 mx-auto mb-2 text-primary" aria-hidden="true" />
                    <p className="text-xs font-medium">100% genuine</p>
                  </div>
                  <div className="text-center">
                    <Truck className="w-6 h-6 mx-auto mb-2 text-primary" aria-hidden="true" />
                    <p className="text-xs font-medium">Free CBD delivery</p>
                  </div>
                  <div className="text-center">
                    <MapPin className="w-6 h-6 mx-auto mb-2 text-primary" aria-hidden="true" />
                    <p className="text-xs font-medium">Pickup Mtaani countrywide</p>
                  </div>
                </div>

                {/* Skin Concerns */}
                <div className="mb-8">
                  <h2 className="font-medium font-body text-base mb-3">Good for:</h2>
                  <div className="flex flex-wrap gap-2">
                    {product.skinConcern.map(concern => (
                      <Link
                        key={concern}
                        to={`/shop?concern=${concern}`}
                        className="px-3 py-1.5 bg-muted rounded-full text-sm hover:bg-accent transition-colors"
                      >
                        {skinConcerns.find(c => c.id === concern)?.name ?? concern}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="mt-16">
              <div className="flex border-b overflow-x-auto" role="tablist" aria-label="Product information">
                {tabs.map(tab => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    id={`tab-${tab}`}
                    aria-selected={activeTab === tab}
                    aria-controls={`panel-${tab}`}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "px-6 py-4 font-medium text-sm whitespace-nowrap border-b-2 transition-colors",
                      activeTab === tab
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              <div className="py-8" role="tabpanel" id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
                {activeTab === 'description' && (
                  <p className="body-md text-muted-foreground">{product.description}</p>
                )}
                {activeTab === 'ingredients' && (
                  <p className="body-md text-muted-foreground">
                    {product.ingredients || 'Full ingredient list available on product packaging.'}
                  </p>
                )}
                {activeTab === 'usage' && (
                  <p className="body-md text-muted-foreground">
                    {product.usage || 'Please refer to product packaging for usage instructions.'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-secondary">
            <ProductGrid
              title="You May Also Like"
              subtitle="Related Products"
              products={relatedProducts}
              limit={4}
              showViewAll={false}
            />
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
