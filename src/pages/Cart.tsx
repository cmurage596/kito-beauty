import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, MapPin } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { pickupLocations } from '@/data/products';
import { useState } from 'react';
import { toast } from 'sonner';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const [selectedLocation, setSelectedLocation] = useState(pickupLocations[0].id);

  const deliveryFee = totalPrice * 1000 >= 15000 ? 0 : 1500;
  const grandTotal = totalPrice * 1000 + deliveryFee;

  const handleCheckout = () => {
    toast.success('Order placed successfully! You will receive a confirmation email shortly.');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <>
        <Helmet>
          <title>Your Cart | Annmed Surgicare Supplies</title>
        </Helmet>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center bg-background">
          <div className="text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h1 className="heading-md mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8">Looks like you haven't added any products yet.</p>
            <Link to="/shop">
              <Button variant="hero" size="xl">
                Start Shopping
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Your Cart ({items.length}) | Annmed Surgicare Supplies</title>
      </Helmet>

      <Navbar />

      <main className="min-h-screen bg-background">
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
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, index) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card rounded-xl p-4 md:p-6 shadow-card flex gap-4"
                  >
                    <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg"
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.product.id}`}>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                          {item.product.brand}
                        </p>
                        <h3 className="font-medium hover:text-primary transition-colors line-clamp-2">
                          {item.product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border rounded-lg">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-2 hover:bg-muted transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-display font-semibold">
                          ₦{(item.product.price * 1000 * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 text-muted-foreground hover:text-destructive transition-colors self-start"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </motion.div>
                ))}
              </div>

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
                    <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      Pickup Location
                    </label>
                    <select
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

                  <div className="space-y-3 pb-4 border-b">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>₦{(totalPrice * 1000).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Delivery</span>
                      <span className={deliveryFee === 0 ? 'text-primary font-medium' : ''}>
                        {deliveryFee === 0 ? 'FREE' : `₦${deliveryFee.toLocaleString()}`}
                      </span>
                    </div>
                    {deliveryFee > 0 && (
                      <p className="text-xs text-muted-foreground">
                        Add ₦{(15000 - totalPrice * 1000).toLocaleString()} more for free delivery
                      </p>
                    )}
                  </div>
                  
                  <div className="flex justify-between py-4 text-lg font-semibold">
                    <span>Total</span>
                    <span>₦{grandTotal.toLocaleString()}</span>
                  </div>

                  <Button 
                    variant="hero" 
                    size="xl" 
                    className="w-full mt-4"
                    onClick={handleCheckout}
                  >
                    Proceed to Checkout
                  </Button>

                  <Link to="/shop" className="block mt-4">
                    <Button variant="outline" className="w-full">
                      Continue Shopping
                    </Button>
                  </Link>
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
