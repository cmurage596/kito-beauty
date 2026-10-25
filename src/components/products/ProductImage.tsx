import { useState, type ReactElement, type ReactNode } from 'react';
import type { Product } from '@/data/products';
import { cn } from '@/lib/utils';

/**
 * A product picture that fills its container (the parent sets the size / aspect ratio).
 *
 * - With `product.image` (a self-hosted photo of the real product) it shows the photo.
 * - Without one, or if the file fails to load, it shows a designed placeholder: a soft nude
 *   tile with a gold line drawing of the product type and the brand name. Nothing ever looks
 *   broken, and we never show another brand's product under our product names.
 */
export function ProductImage({
  product,
  className,
  priority = false,
  compact = false,
}: {
  product: Product;
  className?: string;
  /** Above-the-fold image: load it eagerly with high fetch priority instead of lazily. */
  priority?: boolean;
  /** Small thumbnails (cart): the placeholder drops the brand name and draws larger. */
  compact?: boolean;
}) {
  const label = `${product.brand} ${product.name}`;
  const [failedSrc, setFailedSrc] = useState<string>();
  const photo = product.image && product.image !== failedSrc ? product.image : undefined;

  if (photo) {
    return (
      <img
        src={photo}
        alt={label}
        width={800}
        height={800}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        // Only passed when needed: React 18 warns (in development only) about this prop on any <img> that has it.
        {...(priority ? { fetchPriority: 'high' as const } : {})}
        onError={() => setFailedSrc(photo)}
        className={cn('h-full w-full object-cover', className)}
      />
    );
  }

  const Silhouette = silhouetteFor(product.category);

  return (
    <div
      role="img"
      aria-label={label}
      // Container query unit (cqw) lets the brand name scale with the tile instead of the screen.
      className={cn(
        'relative flex h-full w-full flex-col items-center overflow-hidden bg-gradient-to-br from-nude-light to-nude [container-type:inline-size]',
        className
      )}
    >
      {/* Soft light behind the product. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,rgb(255_255_255/0.6),transparent_65%)]"
      />
      <div className="relative min-h-0 w-full flex-1">
        <Drawing compact={compact}>
          <Silhouette />
        </Drawing>
      </div>
      {!compact && (
        <p
          // The class values are the fallback for browsers without container query units.
          style={{ fontSize: 'clamp(0.625rem, 3.8cqw, 0.8125rem)', paddingBottom: '4cqw' }}
          className="relative max-w-full shrink-0 truncate px-2 pb-2 text-center text-[0.625rem] font-medium uppercase tracking-[0.2em] text-muted-foreground"
        >
          {product.brand}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------
   Line drawings. All share one 120 x 120 box and a common floor line so a grid of different
   products still reads as one family. Strokes are gold-dark hairlines that stay 1.5px at any
   size (non-scaling stroke); the soft white fill gives the glass and plastic a little body.
   ------------------------------------------------------------------------------------------ */

function silhouetteFor(category: string): () => ReactElement {
  switch (category) {
    case 'cleansers':
      return PumpBottle;
    case 'serums':
      return DropperBottle;
    case 'sunscreen':
    case 'eye-care':
    case 'lip-care':
      return Tube;
    case 'toners':
      return TallBottle;
    default:
      // Moisturizers, masks and anything new.
      return Jar;
  }
}

function Drawing({ compact, children }: { compact: boolean; children: ReactNode }) {
  return (
    <svg
      // Regular tiles get a little breathing room around the product; compact thumbnails are
      // tiny, so they use the drawing as large as the box allows.
      viewBox={compact ? '0 0 120 120' : '-6 -6 132 132'}
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="absolute inset-0 h-full w-full stroke-gold-dark [&_*]:[vector-effect:non-scaling-stroke]"
    >
      {children}
    </svg>
  );
}

/** Soft contact shadow under a product. */
function Shadow({ cy, rx }: { cy: number; rx: number }) {
  return <ellipse cx="60" cy={cy} rx={rx} ry="2.4" className="fill-gold-dark/[0.14] stroke-none" />;
}

const glass = 'fill-white/50';

/** Cleansers: pump bottle. */
function PumpBottle() {
  return (
    <>
      <Shadow cy={109.5} rx={28} />
      <path className={glass} d="M46 52h28q10 0 10 10v36q0 10-10 10H46q-10 0-10-10V62q0-10 10-10Z" />
      <path className={glass} d="M57 28v14M63 28v14" />
      <rect className={glass} x="51" y="42" width="18" height="10" rx="2" />
      <path strokeOpacity=".55" d="M51 47h18" />
      <rect className={glass} x="41" y="14" width="38" height="14" rx="4" />
      <path className={glass} d="M79 18h9q3 0 3 3v3H79" />
      <rect strokeOpacity=".55" x="45" y="68" width="30" height="26" rx="3" />
      <path strokeOpacity=".55" d="M40.5 60v16" />
    </>
  );
}

/** Serums: dropper bottle. */
function DropperBottle() {
  return (
    <>
      <Shadow cy={109.5} rx={26} />
      <path className={glass} d="M54 33V20q0-12 6-12t6 12v13Z" />
      <path
        className={glass}
        d="M52 44v6c0 7-14 7-14 19v29q0 10 10 10h24q10 0 10-10V69c0-12-14-12-14-19v-6Z"
      />
      <path strokeOpacity=".55" d="M57.5 44v40l2.5 8 2.5-8V44" />
      <rect className={glass} x="48" y="33" width="24" height="11" rx="2.5" />
      <path strokeOpacity=".55" d="M48 38.5h24" />
      <path strokeOpacity=".55" d="M38.5 76q21.5 4 43 0" />
    </>
  );
}

/** Moisturizers, masks and anything else: wide jar. */
function Jar() {
  return (
    <>
      <Shadow cy={94} rx={38} />
      <path className={glass} d="M24 46v32q0 14 14 14h44q14 0 14-14V46Z" />
      <rect className={glass} x="20" y="30" width="80" height="16" rx="4" />
      <path strokeOpacity=".55" d="M28 36h20" />
      <path strokeOpacity=".55" d="M31 55v20" />
    </>
  );
}

/** Sunscreen, eye care, lip care: squeeze tube standing on its cap. */
function Tube() {
  return (
    <>
      <Shadow cy={109.5} rx={22} />
      <path className={glass} d="M43 8h34v70c0 8-5 12-7 16v2H50v-2c-2-4-7-8-7-16Z" />
      <path strokeOpacity=".55" d="M43 18h34" />
      <path strokeOpacity=".4" d="M49 8v10M55 8v10M61 8v10M67 8v10M73 8v10" />
      <rect className={glass} x="50" y="96" width="20" height="12" rx="2.5" />
      <path strokeOpacity=".55" d="M50 102h20" />
      <path strokeOpacity=".55" d="M49 32v38" />
    </>
  );
}

/** Toners: tall slim bottle with a screw cap. */
function TallBottle() {
  return (
    <>
      <Shadow cy={109.5} rx={26} />
      <path
        className={glass}
        d="M52 28v8c0 6-14 6-14 20v42q0 10 10 10h24q10 0 10-10V56c0-14-14-14-14-20v-8Z"
      />
      <path className={glass} d="M51 8h18q2 0 2 2v18H49V10q0-2 2-2Z" />
      <path strokeOpacity=".55" d="M49 14h22" />
      <rect strokeOpacity=".55" x="45" y="62" width="30" height="34" rx="3" />
      <path strokeOpacity=".55" d="M51 74h18M54 80h12" />
      <path strokeOpacity=".55" d="M41.5 58v28" />
    </>
  );
}
