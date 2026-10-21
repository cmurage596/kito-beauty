import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { pickupLocations } from '@/data/products';
import { formatNaira } from '@/lib/money';
import { openWhatsApp } from '@/lib/whatsapp';
import { useState } from 'react';
import { toast } from 'sonner';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [selectedLocation, setSelectedLocation] = useState(pickupLocations[0].id);

  const location = pickupLocations.find(l => l.id === selectedLocation) ?? pickupLocations[0];

  const handleWhatsAppOrder = () => {
    const lines = [
      'Hello Annmed, I would like to order:',
      '',
      ...items.map(
        (item, i) =>
          `${i + 1}. ${item.product.name} (${item.product.brand}) x ${item.quantity} = ${formatNaira(item.product.price * item.quantity)}`
      ),
      '',
      `Subtotal: ${formatNaira(totalPrice)}`,
      `Pickup location: ${location.name}, ${location.address}, ${location.city}`,
      '',
      'Please confirm availability, the delivery fee and how to pay. Thank you!',
    ];
    openWhatsApp(lines.join('\n'));
    toast.success('WhatsApp is opening with your order. Send the message to place it.');
  };

  if (items.length === 0) {
    return (
      <>
        <Helmet>
          <title>Your Cart | Annmed Surgicare Supplies</title>
        </Helmet>
        <Navbar />
        <main id="main" className="min-h-screen flex items-center justify-center bg-background px-4">
          <div className="text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" aria-hidden="true" />
            <h1 className="heading-md mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">Looks like you haven't added any products yet.</p>
            <Button asChild variant="hero" size="xl">
              <Link to="/shop">
                Start Shopping
                <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`Your Cart (${items.length}) | Annmed Surgicare Supplies`}</title>
      </Helmet>

      <Navbar />

      <main id="main" className="min-h-screen bg-background">
        <section className="section-padding">
          <div className="container-wide">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="heading-lg mb-8"
            >
              Shopping Cart
            </motion.h1>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <ul className="lg:col-span-2 space-y-4" aria-label="Items in your cart">
                {items.map((item, index) => (
                  <motion.li
                    key={item.product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index, 5) * 0.05 }}
                    className="bg-card rounded-xl p-4 md:p-6 shadow-card flex gap-4"
                  >
                    <Link to={`/product/${item.product.id}`} className="flex-shrink-0" tabIndex={-1} aria-hidden="true">
                      <img
                        src={item.product.image}
                        alt=""
                        width={96}
                        height={96}
                        loading="lazy"
                        decoding="async"
                        className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.product.id}`}>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {item.product.brand}
                        </p>
                        <h2 className="font-medium font-body text-base hover:text-primary transition-colors line-clamp-2">
                          {item.product.name}
                        </h2>
                      </Link>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-4">
                        <div className="flex items-center border rounded-lg" role="group" aria-label={`Quantity of ${item.product.name}`}>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-3 hover:bg-muted transition-colors rounded-l-lg"
                            aria-label={item.quantity === 1 ? `Remove ${item.product.name}` : 'Decrease quantity'}
                          >
                            <Minus className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <span className="w-10 text-center font-medium" aria-live="polite">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-3 hover:bg-muted transition-colors rounded-r-lg"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="font-display font-semibold">
                          {formatNaira(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-3 -m-1 text-muted-foreground hover:text-destructive transition-colors self-start rounded-lg"
                      aria-label={`Remove ${item.product.name} from cart`}
                    >
                      <Trash2 className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </motion.li>
                ))}
              </ul>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="bg-card rounded-xl p-6 shadow-card sticky top-24">
                  <h2 className="font-display text-xl font-semibold mb-6">Order Summary</h2>

                  {/* Pickup Location */}
                  <div className="mb-6">
                    <label htmlFor="pickup-location" className="text-sm font-medium mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                      Pickup Location
                    </label>
                    <select
                      id="pickup-location"
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="w-full h-12 px-4 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      {pickupLocations.map(loc => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name} ({loc.deliveryDays} days)
                        </option>
                      ))}
                    </select>
                  </div>

                  <dl className="space-y-3 pb-4 border-b">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Subtotal</dt>
                      <dd>{formatNaira(totalPrice)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">Delivery</dt>
                      <dd className="text-right text-sm">Confirmed on WhatsApp</dd>
                    </div>
                  </dl>
                  <p className="text-xs text-muted-foreground mt-3">
                    Delivery fees depend on your area. See our{' '}
                    <Link to="/delivery" className="text-primary underline underline-offset-2">delivery rates</Link>.
                  </p>

                  <Button
                    variant="hero"
                    size="xl"
                    className="w-full mt-6"
                    onClick={handleWhatsAppOrder}
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    Order on WhatsApp
                  </Button>
                  <p className="text-xs text-muted-foreground mt-3 text-center">
                    WhatsApp opens with your order filled in. Send it and we'll confirm availability, delivery and payment with you.
                  </p>

                  <Button asChild variant="outline" className="w-full mt-4">
                    <Link to="/shop">Continue Shopping</Link>
                  </Button>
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
