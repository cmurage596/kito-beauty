import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { AddedLabel } from '@/components/motion/AddedLabel';
import { Reveal } from '@/components/motion/Reveal';
import { ProductImage } from '@/components/products/ProductImage';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useAddedFlash } from '@/hooks/useAddedFlash';
import { PRESS, spring } from '@/lib/motion';
import { formatPrice } from '@/lib/money';
import { cn } from '@/lib/utils';

// The tappable part of the card presses in slightly (touch and mouse alike).
const MotionLink = motion.create(Link);

interface ProductCardProps {
  product: Product;
  /** Position in the grid: sets the reveal delay. */
  index?: number;
  /** Columns in the grid this card sits in, so a row cascades left to right. */
  cols?: number;
}

export function ProductCard({ product, index = 0, cols = 4 }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, flashAdded] = useAddedFlash();

  const handleAddToCart = () => {
    addToCart(product);
    // The toast is the one announcement; the button's "Added" is only a visual confirmation.
    toast.success(`${product.name} added to cart`);
    flashAdded();
  };

  return (
    // `group` sits on this outer box, which never moves, so the card lifting 4 px on hover cannot
    // make the pointer slip off it and flicker.
    <Reveal index={index} cols={cols} className="group h-full">
      <div
        className={cn(
          'relative isolate h-full rounded-xl transition-transform duration-300 ease-expo-out motion-reduce:transition-none',
          'group-hover:-translate-y-1 motion-reduce:group-hover:translate-y-0',
          // The stronger hover shadow is a second layer that fades in, so no shadow is animated.
          'after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-xl after:opacity-0 after:shadow-card-hover after:transition-opacity after:duration-300',
          'group-hover:after:opacity-100'
        )}
      >
        <div className="flex h-full flex-col overflow-hidden rounded-xl bg-card shadow-card">
          <MotionLink
            to={`/product/${product.id}`}
            whileTap={{ scale: 0.98 }}
            transition={spring.press}
            className="block flex-1 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
          >
            {/* Image */}
            <div className="aspect-square relative overflow-hidden bg-muted">
              <ProductImage
                product={product}
                className="transition-transform duration-600 ease-expo-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />

              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col items-start gap-2">
                {product.isNew && (
                  <span className="px-2 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                    New
                  </span>
                )}
                {product.isBestSeller && (
                  <span className="px-2 py-1 bg-gold text-foreground text-xs font-medium rounded-full">
                    Best Seller
                  </span>
                )}
                {product.isOnSale && (
                  <span className="px-2 py-1 bg-leaf-dark text-primary-foreground text-xs font-medium rounded-full">
                    Sale
                  </span>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-4 pb-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                {product.brand}
              </p>
              <h3 className="font-medium text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                {product.name}
              </h3>

              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-lg font-semibold text-foreground">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    <span className="sr-only">Was </span>
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
            </div>
          </MotionLink>

          {/* Add to cart: always visible on touch screens; on mouse devices it appears on hover or keyboard focus.
              The media query is the same one Tailwind's hover: variant uses (future.hoverOnlyWhenSupported), so
              the button can never be hidden on a device where the hover state cannot happen. */}
          <div className="px-4 pb-4 pt-2 transition-opacity [@media(hover:hover)_and_(pointer:fine)]:opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-focus-within:opacity-100">
            {product.inStock ? (
              <Button
                variant="hero"
                size="sm"
                className={cn('w-full', PRESS)}
                onClick={handleAddToCart}
                aria-label={`Add ${product.name} to cart`}
              >
                <AddedLabel added={added} icon={<ShoppingBag className="w-4 h-4" aria-hidden="true" />}>
                  Add to Cart
                </AddedLabel>
              </Button>
            ) : (
              <p className="text-sm text-center text-muted-foreground py-2">Out of stock</p>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
