import { useRef } from 'react';
import { motion, motionValue, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/motion/Reveal';
import { useCalmMotion } from '@/hooks/useCalmMotion';
import { PRESS } from '@/lib/motion';

const steps = [
  { title: 'Add to cart', description: 'Browse and add what you need.' },
  {
    title: 'Choose delivery',
    description: 'Free in Nairobi CBD, or collect from a Pickup Mtaani agent anywhere in Kenya.',
  },
  {
    title: 'Order on WhatsApp',
    description: 'Send your pre-filled order and we confirm availability and payment.',
  },
];

// Stand-in for scroll progress when the lines should simply be there (reduced motion, low power).
const FULLY_DRAWN = motionValue(1);

/** Desktop: the thin gold rule joining the three numbers, drawn left to right. */
function HorizontalRule({ progress }: { progress: MotionValue<number> }) {
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute left-[16.667%] right-[16.667%] top-6 hidden h-px origin-left bg-gold-dark/50 md:block"
      style={{ scaleX: progress }}
    />
  );
}

/** Phones: the piece of vertical rule from one number down to the next, drawn top to bottom in turn. */
function VerticalSegment({
  progress,
  index,
  count,
}: {
  progress: MotionValue<number>;
  index: number;
  count: number;
}) {
  const scaleY = useTransform(progress, [index / (count - 1), (index + 1) / (count - 1)], [0, 1]);
  return (
    <motion.span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-6 top-14 w-px origin-top bg-gold-dark/50 md:hidden"
      style={{ scaleY }}
    />
  );
}

export function DeliverySteps() {
  // The lines draw as the section scrolls into view; with reduced motion or on a low-power phone
  // they are simply fully drawn.
  const calm = useCalmMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start 85%', 'end 55%'] });
  const progress = calm ? FULLY_DRAWN : scrollYProgress;

  return (
    <section aria-labelledby="steps-heading" className="section-padding bg-nude-light">
      <div className="container-narrow">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <h2 id="steps-heading" className="heading-lg">
            How ordering works
          </h2>
          <p className="body-md mt-3 text-balance text-muted-foreground">
            Your cart becomes a ready-to-send WhatsApp message.
          </p>
        </Reveal>

        {/* A thin gold rule joins the numbers: vertical on phones, horizontal from md up. */}
        <div ref={trackRef} className="relative">
          <HorizontalRule progress={progress} />
          <ol role="list" className="relative grid gap-0 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <Reveal
                as="li"
                key={step.title}
                index={index}
                className="relative flex gap-4 pb-8 last:pb-0 md:flex-col md:items-center md:pb-0 md:text-center"
              >
                {index < steps.length - 1 && (
                  <VerticalSegment progress={progress} index={index} count={steps.length} />
                )}
                <span
                  aria-hidden="true"
                  className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold lining-nums text-primary-foreground ring-4 ring-nude-light"
                >
                  {index + 1}
                </span>
                <div className="pt-1 md:pt-0">
                  <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-muted-foreground md:mx-auto md:max-w-xs">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-10 text-center md:mt-12">
          <Button asChild variant="outline" className={`group h-11 ${PRESS}`}>
            <Link to="/delivery">
              Delivery details
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
