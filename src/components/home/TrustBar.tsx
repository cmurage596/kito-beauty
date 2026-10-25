import { MapPin, MessageCircle, ShieldCheck, Truck, type LucideIcon } from 'lucide-react';
import { RevealGroup, RevealItem } from '@/components/motion/Reveal';

// Only things the store really offers: genuine products, the two delivery options, WhatsApp ordering.
const items: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: ShieldCheck, title: '100% genuine', description: 'Authentic brands only' },
  { icon: Truck, title: 'Free CBD delivery', description: 'Within Nairobi CBD' },
  { icon: MapPin, title: 'Pickup Mtaani', description: 'Collect anywhere in Kenya' },
  { icon: MessageCircle, title: 'Order on WhatsApp', description: 'Personal help, fast replies' },
];

export function TrustBar() {
  return (
    <section aria-label="Why shop with us" className="border-y bg-card">
      <RevealGroup
        as="ul"
        role="list"
        className="container-wide grid grid-cols-2 gap-x-4 gap-y-6 py-6 lg:grid-cols-4 lg:gap-x-8 lg:py-8"
      >
        {items.map(({ icon: Icon, title, description }, index) => (
          <RevealItem
            as="li"
            key={title}
            index={index}
            className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-light">
              <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">{title}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
