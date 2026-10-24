import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { deliveryOptions, type DeliveryOptionId } from '@/data/products';
import { formatPrice } from '@/lib/money';
import { openWhatsApp } from '@/lib/whatsapp';
import { useState } from 'react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, totalPrice } = useCart();
  const [deliveryId, setDeliveryId] = useState<DeliveryOptionId>('cbd');
  const [deliveryDetail, setDeliveryDetail] = useState('');
  const [detailError, setDetailError] = useState(false);

  const delivery = deliveryOptions.find(o => o.id === deliveryId) ?? deliveryOptions[0];
  const deliveryFeeText = delivery.fee === 0 ? 'Free' : delivery.fee ? formatPrice(delivery.fee) : 'Confirmed on WhatsApp';

  const handleWhatsAppOrder = () => {
    const detail = deliveryDetail.trim();
    if (!detail) {
      setDetailError(true);
      document.getElementById('delivery-detail')?.focus();
      return;
    }
    const lines = [
      'Hello Annmed, I would like to order:',
      '',
      ...items.map(
        (item, i) =>
          `${i + 1}. ${item.product.name} (${item.product.brand}) x ${item.quantity} = ${formatPrice(item.product.price * item.quantity)}`
      ),
      '',
      `Subtotal: ${formatPrice(totalPrice)}`,
      `Delivery: ${delivery.name} (${deliveryFeeText})`,
      `${delivery.detailLabel}: ${detail}`,
      '',
      'Please confirm availability and how to pay. Thank you!',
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
                          {formatPrice(item.product.price * item.quantity)}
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

                  {/* Delivery */}
                  <fieldset className="mb-6">
                    <legend className="text-sm font-medium mb-3 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                      Delivery
                    </legend>
                    <div className="space-y-2">
                      {deliveryOptions.map(option => (
                        <label
                          key={option.id}
                          className={cn(
                            'flex gap-3 p-3 rounded-lg border cursor-pointer transition-colors',
                            deliveryId === option.id ? 'border-primary bg-primary/5' : 'hover:bg-muted'
                          )}
                        >
                          <input
                            type="radio"
                            name="delivery"
                            value={option.id}
                            checked={deliveryId === option.id}
                            onChange={() => setDeliveryId(option.id)}
                            className="accent-primary w-4 h-4 mt-1"
                          />
                          <span>
                            <span className="block text-sm font-medium">{option.name}</span>
                            <span className="block text-xs text-muted-foreground">{option.summary}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                    <label htmlFor="delivery-detail" className="block text-sm font-medium mt-4 mb-2">
                      {delivery.detailLabel}
                    </label>
                    <input
                      id="delivery-detail"
                      type="text"
                      value={deliveryDetail}
                      onChange={(e) => {
                        setDeliveryDetail(e.target.value);
                        if (detailError) setDetailError(false);
                      }}
                      placeholder={delivery.detailPlaceholder}
                      maxLength={120}
                      aria-invalid={detailError}
                      aria-describedby={detailError ? 'delivery-detail-error' : undefined}
                      className={cn(
                        'w-full h-12 px-4 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary',
                        detailError && 'border-destructive'
                      )}
                    />
                    {detailError && (
                      <p id="delivery-detail-error" className="text-sm text-destructive mt-2">
                        Tell us where to deliver so we can confirm your order.
                      </p>
                    )}
                  </fieldset>

                  <dl className="space-y-3 pb-4 border-b">
                    <div className="flex justify-between">
                      <dt className="text-muted-foreground">Subtotal</dt>
                      <dd>{formatPrice(totalPrice)}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">Delivery</dt>
                      <dd className={cn('text-right text-sm', delivery.fee === 0 && 'text-primary font-medium')}>
                        {deliveryFeeText}
                      </dd>
                    </div>
                  </dl>
                  <p className="text-xs text-muted-foreground mt-3">
                    <Link to="/delivery" className="text-primary underline underline-offset-2">How delivery works</Link>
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
