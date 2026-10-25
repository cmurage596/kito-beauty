import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { AddedLabel } from '@/components/motion/AddedLabel';
import { Reveal } from '@/components/motion/Reveal';
import { ProductImage } from '@/components/products/ProductImage';
import { useCart } from '@/context/CartContext';
import { useAddedFlash } from '@/hooks/useAddedFlash';
import { PRESS } from '@/lib/motion';
import { formatPrice } from '@/lib/money';
import { buildRoutine } from '@/lib/routines';
import type { RoutineInput } from '@/lib/routines';
import { cn } from '@/lib/utils';

// The products in each set come from the same routine builder as the finder, so they always
// match what is in stock and what it costs today.
const SET_DEFINITIONS: { id: string; name: string; description: string; input: RoutineInput }[] = [
  {
    id: 'clear-balanced',
    name: 'Clear & balanced',
    description: 'For oily, acne-prone skin.',
    input: { skinType: 'oily', concern: 'acne', budget: 'any' },
  },
  {
    id: 'deep-hydration',
    name: 'Deep hydration',
    description: 'For dry skin that needs more moisture.',
    input: { skinType: 'dry', concern: 'dryness', budget: 'any' },
  },
  {
    id: 'even-tone',
    name: 'Even tone',
    description: 'For dark spots and uneven tone.',
    input: { skinType: 'normal', concern: 'hyperpigmentation', budget: 'any' },
  },
];

// Add-to-cart button with the visual "Added" confirmation; the toast stays the one announcement.
function AddSetButton({ name, onAdd }: { name: string; onAdd: () => void }) {
  const [added, flashAdded] = useAddedFlash();
  return (
    <Button
      type="button"
      variant="hero"
      className={cn('mt-4 h-11 w-full', PRESS)}
      onClick={() => {
        onAdd();
        flashAdded();
      }}
      aria-label={`Add set to cart: ${name}`}
    >
      <AddedLabel added={added} icon={<ShoppingBag aria-hidden="true" />}>
        Add set to cart
      </AddedLabel>
    </Button>
  );
}

export function RoutineSets() {
  const { addToCart } = useCart();

  const sets = useMemo(
    () =>
      SET_DEFINITIONS.map((definition) => ({ ...definition, routine: buildRoutine(definition.input) })).filter(
        (set) => set.routine.steps.length > 0
      ),
    []
  );

  if (sets.length === 0) return null;

  const handleAddSet = (set: (typeof sets)[number]) => {
    set.routine.steps.forEach(({ product }) => addToCart(product));
    toast.success(`${set.name} routine added to your cart`);
  };

  return (
    <section aria-labelledby="routine-sets-title" className="section-padding">
      <div className="container-wide">
        <Reveal className="mb-12 text-center">
          <span className="text-sm font-medium uppercase tracking-wider text-primary">Start Here</span>
          <h2 id="routine-sets-title" className="heading-lg mt-2">
            Ready-made routines
          </h2>
          <p className="body-md mx-auto mt-4 max-w-2xl text-muted-foreground">
            Simple, complete routines built from genuine products.
          </p>
        </Reveal>

        {/* One readable column up to tablet width, three columns on desktop. */}
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-3">
          {sets.map((set, index) => (
            <Reveal
              as="article"
              key={set.id}
              index={index}
              cols={3}
              aria-labelledby={`routine-set-${set.id}`}
              className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
            >
              <span aria-hidden="true" className="mb-4 block h-0.5 w-10 rounded-full bg-gold-dark" />
              <h3 id={`routine-set-${set.id}`} className="heading-sm">
                {set.name}
              </h3>
              {/* Two lines reserved on desktop so the three product lists start at the same height. */}
              <p className="mt-1 text-sm text-muted-foreground lg:min-h-[2.5rem]">{set.description}</p>

              <ol aria-label={`Products in the ${set.name} routine`} className="mt-5 flex-1 divide-y divide-border">
                {set.routine.steps.map((item) => (
                  <li key={item.step} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                    <div
                      aria-hidden="true"
                      className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted"
                    >
                      <ProductImage product={item.product} compact />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">{item.step}</p>
                        <p className="shrink-0 font-display text-sm font-semibold text-foreground">
                          {formatPrice(item.product.price)}
                        </p>
                      </div>
                      <Link
                        to={`/product/${item.product.id}`}
                        className="group mt-0.5 block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        <span className="block text-xs uppercase tracking-wider text-muted-foreground">
                          {item.product.brand}
                        </span>
                        <span className="line-clamp-2 block text-sm font-medium leading-snug text-foreground group-hover:text-primary">
                          {item.product.name}
                        </span>
                      </Link>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-secondary px-4 py-3">
                <p className="font-medium text-foreground">Set total</p>
                <p className="font-display text-lg font-semibold text-primary">{formatPrice(set.routine.total)}</p>
              </div>

              <AddSetButton name={set.name} onAdd={() => handleAddSet(set)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
