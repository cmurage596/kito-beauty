import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Star, ShoppingBag, Heart, Truck, Shield, RefreshCw, ChevronRight, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { ProductGrid } from '@/components/home/ProductGrid';

export default function ProductDetail() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'usage' | 'reviews'>('description');
  const { addToCart } = useCart();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="heading-lg mb-4">Product Not Found</h1>
            <Link to="/shop">
              <Button>Back to Shop</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast.success(`${quantity} × ${product.name} added to cart`);
  };

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.brand === product.brand || p.category === product.category))
    .slice(0, 4);

  return (
    <>
      <Helmet>
        <title>{product.name} by {product.brand} | Annmed Surgicare Supplies</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-background">
        {/* Breadcrumb */}
        <div className="bg-secondary py-4">
          <div className="container-wide">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link to="/shop" className="hover:text-foreground transition-colors">Shop</Link>
              <ChevronRight className="w-4 h-4" />
              <Link to={`/shop?category=${product.category}`} className="hover:text-foreground transition-colors capitalize">
                {product.category}
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-foreground">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Details */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative"
              >
                <div className="aspect-square rounded-2xl overflow-hidden bg-muted shadow-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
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
                  {product.isOnSale && (
                    <span className="px-3 py-1.5 bg-rose text-primary-foreground text-sm font-medium rounded-full">
                      {Math.round((1 - product.price / (product.originalPrice || product.price)) * 100)}% Off
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Details */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Link
                  to={`/shop?brand=${product.brand.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-sm font-medium text-primary uppercase tracking-wider hover:underline"
                >
                  {product.brand}
                </Link>
                
                <h1 className="heading-md mt-2 mb-4">{product.name}</h1>
                
                {/* Rating */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-5 h-5",
                          i < Math.floor(product.rating)
                            ? "fill-gold text-gold"
                            : "fill-muted text-muted"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {product.rating} ({product.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="font-display text-3xl font-semibold text-foreground">
                    ₦{(product.price * 1000).toLocaleString()}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      ₦{(product.originalPrice * 1000).toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="body-md text-muted-foreground mb-8">
                  {product.description}
                </p>

                {/* Quantity & Add to Cart */}
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(q => q + 1)}
                      className="p-3 hover:bg-muted transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <Button variant="hero" size="xl" onClick={handleAddToCart} className="flex-1 sm:flex-none">
                    <ShoppingBag className="w-5 h-5 mr-2" />
                    Add to Cart
                  </Button>
                  
                  <Button variant="outline" size="xl">
                    <Heart className="w-5 h-5" />
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-4 p-4 bg-teal-light rounded-xl mb-8">
                  <div className="text-center">
                    <Shield className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-medium">100% Authentic</p>
                  </div>
                  <div className="text-center">
                    <Truck className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-medium">Fast Delivery</p>
                  </div>
                  <div className="text-center">
                    <RefreshCw className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <p className="text-xs font-medium">Easy Returns</p>
                  </div>
                </div>

                {/* Skin Concerns */}
                <div className="mb-8">
                  <h3 className="font-medium mb-3">Good for:</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.skinConcern.map(concern => (
                      <Link
                        key={concern}
                        to={`/shop?concern=${concern}`}
                        className="px-3 py-1.5 bg-muted rounded-full text-sm hover:bg-accent transition-colors capitalize"
                      >
                        {concern}
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Tabs */}
            <div className="mt-16">
              <div className="flex border-b overflow-x-auto">
                {(['description', 'ingredients', 'usage', 'reviews'] as const).map(tab => (
                  <button
                    key={tab}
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
              
              <div className="py-8">
                {activeTab === 'description' && (
                  <div className="prose max-w-none">
                    <p className="body-md text-muted-foreground">{product.description}</p>
                    <p className="body-md text-muted-foreground mt-4">
                      This product is formulated to provide effective results while being gentle on the skin. 
                      Suitable for daily use as part of your skincare routine.
                    </p>
                  </div>
                )}
                {activeTab === 'ingredients' && (
                  <div className="prose max-w-none">
                    <p className="body-md text-muted-foreground">
                      {product.ingredients || 'Full ingredient list available on product packaging.'}
                    </p>
                  </div>
                )}
                {activeTab === 'usage' && (
                  <div className="prose max-w-none">
                    <p className="body-md text-muted-foreground">
                      {product.usage || 'Please refer to product packaging for usage instructions.'}
                    </p>
                  </div>
                )}
                {activeTab === 'reviews' && (
                  <div>
                    <div className="flex items-center gap-4 mb-8">
                      <div className="text-center">
                        <p className="font-display text-4xl font-semibold">{product.rating}</p>
                        <div className="flex justify-center mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "w-4 h-4",
                                i < Math.floor(product.rating)
                                  ? "fill-gold text-gold"
                                  : "fill-muted text-muted"
                              )}
                            />
                          ))}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {product.reviewCount.toLocaleString()} reviews
                        </p>
                      </div>
                    </div>
                    <p className="text-muted-foreground">Customer reviews will be displayed here.</p>
                  </div>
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
