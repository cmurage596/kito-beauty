import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { formatNaira } from '@/lib/money';
import { toast } from 'sonner';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.05 }}
      className="group relative bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
    >
      <Link to={`/product/${product.id}`} className="block flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
        {/* Image */}
        <div className="aspect-square relative overflow-hidden bg-muted">
          <img
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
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
              <span className="px-2 py-1 bg-rose-dark text-primary-foreground text-xs font-medium rounded-full">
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
              {formatNaira(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                <span className="sr-only">Was </span>
                {formatNaira(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Add to cart: always visible on touch screens; on mouse devices it appears on hover or keyboard focus. */}
      <div className="px-4 pb-4 pt-2 transition-opacity [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:opacity-100">
        {product.inStock ? (
          <Button
            variant="hero"
            size="sm"
            className="w-full"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            Add to Cart
          </Button>
        ) : (
          <p className="text-sm text-center text-muted-foreground py-2">Out of stock</p>
        )}
      </div>
    </motion.div>
  );
}
