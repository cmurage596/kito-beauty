import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowLeft, ChevronRight, Info, MessageCircle, RotateCcw, ShoppingBag, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { AddedLabel } from '@/components/motion/AddedLabel';
import { DrawnCheck } from '@/components/motion/DrawnCheck';
import { Reveal } from '@/components/motion/Reveal';
import { ProductImage } from '@/components/products/ProductImage';
import { site } from '@/config/site';
import { useCart } from '@/context/CartContext';
import { skinConcerns } from '@/data/products';
import { useAddedFlash } from '@/hooks/useAddedFlash';
import { dur, ease, PRESS } from '@/lib/motion';
import { formatPrice } from '@/lib/money';
import { openWhatsApp } from '@/lib/whatsapp';
import { budgets, buildRoutine, routineStepNouns, skinTypes } from '@/lib/routines';
import type { Budget, Routine, SkinType } from '@/lib/routines';
import { cn } from '@/lib/utils';

// 0 = skin type, 1 = main concern, 2 = budget, 3 = the routine.
type Stage = 0 | 1 | 2 | 3;

// Where Back goes from each stage (stage 0 has no Back button).
const PREVIOUS_STAGE = [0, 0, 1, 2] as const;

// Matches the scroll-mt-24 on the section and card: the sticky header must never cover them.
const HEADER_CLEARANCE = 96;

// Taps on an answer or Back are ignored for this long after a step changes, so a double tap cannot
// also answer the next question (its cards appear right under the finger) or go back twice.
const TAP_GUARD_MS = 400;

const QUESTIONS = [
  { title: 'What is your skin type?', hint: 'Pick the one that sounds most like you.' },
  { title: 'What is your main skin concern?', hint: 'Choose the one you most want to look after.' },
  { title: 'What is your budget for the routine?', hint: 'We will build the routine around it.' },
] as const;

/* ---------------------------------------------------------------------------------------------
   Motion. Steps slide sideways in the direction of travel (exit 0.15 s, enter 0.3 s); the routine
   rises 16 px over 0.5 s, its products follow 0.1 s apart and the buttons come last, all inside 1 s.
   With reduced motion every step is a plain 0.15 s fade. The step area keeps a fixed minimum
   height, so nothing below it moves while steps swap.
   --------------------------------------------------------------------------------------------- */

const slideVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 24 * dir }),
  center: { opacity: 1, x: 0, transition: { duration: dur.ui, ease: ease.out } },
  exit: (dir: number) => ({ opacity: 0, x: -16 * dir, transition: { duration: 0.15, ease: ease.in } }),
};

const riseVariants: Variants = {
  enter: { opacity: 0, y: 16 },
  center: { opacity: 1, y: 0, transition: { duration: 0.5, ease: ease.out } },
  exit: slideVariants.exit,
};

const fadeVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.15 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

/** Routine rows arrive 0.1 s apart (the fifth and later together with the fourth). */
const rowVariants: Variants = {
  enter: { opacity: 0, y: 8 },
  center: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: ease.out, delay: 0.15 + Math.min(index, 3) * 0.1 },
  }),
};

/** The buttons arrive last, at 0.55 s, so the whole result has landed by about 0.9 s. */
const actionsVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.35, ease: ease.out, delay: 0.55 } },
};

interface Option {
  id: string;
  title: string;
  description?: string;
  icon?: string;
  selected: boolean;
  /** Returns false when the tap was ignored by the tap guard. */
  onSelect: () => boolean;
}

function OptionButton({ option, dim }: { option: Option; dim: boolean }) {
  const { title, description, icon, selected, onSelect } = option;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        'flex min-h-[4rem] w-full touch-manipulation items-center gap-3 rounded-xl border bg-card p-4 text-left transition-[opacity,color,background-color,border-color] duration-150',
        'hover:border-primary/60 hover:bg-primary/5',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        selected ? 'border-primary bg-primary/5' : 'border-border',
        // The other answers step back for the moment before the next question appears.
        dim && 'opacity-50'
      )}
    >
      {/* Pinned to the top so titles line up across cards in the same row; the arrow stays centred. */}
      <span className="flex min-w-0 flex-1 items-center gap-3 self-start">
        {icon && (
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-2xl"
          >
            {icon}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-medium text-foreground">{title}</span>
          {description && <span className="mt-0.5 block text-sm text-muted-foreground">{description}</span>}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full',
          selected ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'
        )}
      >
        {selected ? <DrawnCheck /> : <ChevronRight className="h-5 w-5" />}
      </span>
    </button>
  );
}

/**
 * One question with its answers. It remembers which answer was just tapped, so for the brief moment
 * the step is leaving, that answer keeps its leaf border and drawn check while the others dim.
 */
function QuestionStep({
  index,
  options,
  headingRef,
}: {
  index: 0 | 1 | 2;
  options: Option[];
  headingRef: (node: HTMLHeadingElement | null) => void;
}) {
  const [pickedId, setPickedId] = useState<string | null>(null);
  const question = QUESTIONS[index];
  return (
    <>
      <h3
        ref={headingRef}
        id="routine-finder-question"
        tabIndex={-1}
        className="heading-sm text-balance focus:outline-none"
      >
        <span className="sr-only">
          Step {index + 1} of 3:{' '}
        </span>
        {question.title}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">{question.hint}</p>
      <div
        role="group"
        aria-labelledby="routine-finder-question"
        className={cn(
          'mt-5 grid gap-3',
          // Two columns leave an odd last card alone, so let it span the full row.
          index === 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 sm:[&>button:last-child:nth-child(odd)]:col-span-2'
        )}
      >
        {options.map((option) => (
          <OptionButton
            key={option.id}
            option={{
              ...option,
              selected: option.selected || pickedId === option.id,
              onSelect: () => {
                const accepted = option.onSelect();
                if (accepted) setPickedId(option.id);
                return accepted;
              },
            }}
            dim={pickedId !== null && pickedId !== option.id}
          />
        ))}
      </div>
    </>
  );
}

/** "Treat (serum)" for each step that was left out, joined for a sentence. */
function describeSkipped(routine: Routine): string {
  return routine.skipped.map((step) => `${step} (${routineStepNouns[step]})`).join(' and ');
}

export function RoutineFinder() {
  const { addToCart } = useCart();
  const reduceMotion = Boolean(useReducedMotion());
  const [added, flashAdded] = useAddedFlash();
  const [stage, setStage] = useState<Stage>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [skinType, setSkinType] = useState<SkinType | null>(null);
  const [concern, setConcern] = useState<string | null>(null);
  const [budget, setBudget] = useState<Budget | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const lastStepChange = useRef(0);
  // False until the first tap, so the page load itself never moves focus or scrolls.
  const interacted = useRef(false);

  const routine = useMemo(
    () => (skinType && concern && budget ? buildRoutine({ skinType, concern, budget }) : null),
    [skinType, concern, budget]
  );

  const skinTypeLabel = skinTypes.find((t) => t.id === skinType)?.label ?? '';
  const concernName = skinConcerns.find((c) => c.id === concern)?.name ?? '';
  const budgetLabel = budgets.find((b) => b.id === budget)?.label ?? '';

  // After each step, bring the card back into view if the page was scrolled past its top (the
  // steps differ in height). The card, not the whole section, is the scroll target so the options
  // stay on screen on a phone instead of sitting below the section's intro text.
  useEffect(() => {
    if (!interacted.current) return;
    const card = cardRef.current;
    if (card && card.getBoundingClientRect().top < HEADER_CLEARANCE) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ block: 'start', behavior: reduce ? 'instant' : 'smooth' });
    }
  }, [stage]);

  // Move focus to each new heading as it appears, so keyboard and screen reader users land on the new
  // question. The new step is mounted once the old one has finished leaving (about 0.15 s), so focus
  // is placed when the heading mounts instead of in an effect that runs at the moment of the tap.
  const focusHeading = useCallback((node: HTMLHeadingElement | null) => {
    if (node && interacted.current) node.focus({ preventScroll: true });
  }, []);

  const goTo = (next: Stage) => {
    lastStepChange.current = Date.now();
    interacted.current = true;
    setDirection(next > stage ? 1 : -1);
    setStage(next);
  };

  // Runs `action` unless this tap arrived right after a step change (the leftover of a double tap).
  // Returns whether it ran.
  const afterPause = (action: () => void) => () => {
    if (Date.now() - lastStepChange.current < TAP_GUARD_MS) return false;
    action();
    return true;
  };

  // Records an answer, then moves on to `next`.
  const answer = (save: () => void, next: Stage) =>
    afterPause(() => {
      save();
      goTo(next);
    });

  const restart = () => {
    setSkinType(null);
    setConcern(null);
    setBudget(null);
    goTo(0);
  };

  const options: Option[] =
    stage === 0
      ? skinTypes.map((t) => ({
          id: t.id,
          title: t.label,
          description: t.description,
          selected: skinType === t.id,
          onSelect: answer(() => setSkinType(t.id), 1),
        }))
      : stage === 1
        ? // The concern descriptions in the catalogue read like results, so only the name is shown.
          skinConcerns.map((c) => ({
            id: c.id,
            title: c.name,
            icon: c.icon,
            selected: concern === c.id,
            onSelect: answer(() => setConcern(c.id), 2),
          }))
        : budgets.map((b) => ({
            id: b.id,
            title: b.label,
            description: b.description,
            selected: budget === b.id,
            onSelect: answer(() => setBudget(b.id), 3),
          }));

  const handleAddToCart = () => {
    if (!routine) return;
    routine.steps.forEach(({ product }) => addToCart(product));
    const count = routine.steps.length;
    toast.success(`Routine added to your cart (${count} ${count === 1 ? 'product' : 'products'})`);
    flashAdded();
  };

  const handleWhatsApp = () => {
    if (!routine) return;
    const lines = [
      `Hello ${site.name}, I used your routine finder.`,
      '',
      `Skin type: ${skinTypeLabel}`,
      `Main concern: ${concernName}`,
      `Budget: ${budgetLabel}`,
      '',
      ...(routine.steps.length > 0
        ? [
            'Suggested routine:',
            ...routine.steps.map(
              (s, i) => `${i + 1}. ${s.step}: ${s.product.name} (${s.product.brand}) - ${formatPrice(s.product.price)}`
            ),
            '',
            `Total: ${formatPrice(routine.total)}`,
            '',
            'Could you confirm this routine suits me?',
          ]
        : ['The finder could not suggest a routine for these answers.', '', 'Could you help me choose one?']),
    ];
    openWhatsApp(lines.join('\n'));
    toast.success('WhatsApp is opening with your routine. Send the message to ask us.');
  };

  // null on the result screen; narrows `stage` to 0 | 1 | 2 wherever it is non-null.
  const question = stage === 3 ? null : QUESTIONS[stage];
  const actionClass = cn('h-auto min-h-12 whitespace-normal px-4 py-3 text-center', PRESS);
  const stepVariants = reduceMotion ? fadeVariants : stage === 3 ? riseVariants : slideVariants;
  // The result's rows and buttons stagger in; with reduced motion they ride along with the fade.
  const rowMotion = (index: number) => (reduceMotion ? {} : { variants: rowVariants, custom: index });
  const actionsMotion = reduceMotion ? {} : { variants: actionsVariants };

  return (
    <section
      id="routine-finder"
      aria-labelledby="routine-finder-title"
      className="section-padding scroll-mt-24 bg-secondary/60"
    >
      <div className="container-narrow">
        <Reveal className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-primary">
            <Sparkles className="h-4 w-4 text-gold-dark" aria-hidden="true" />
            Routine Finder
          </span>
          <h2 id="routine-finder-title" className="heading-lg mt-2 text-balance">
            Find your routine in 3 taps
          </h2>
          <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-12 rounded-full bg-gold-dark" />
          <p className="body-md mx-auto mt-4 max-w-2xl text-muted-foreground">
            Tell us about your skin and we will suggest a simple routine from the genuine products in our shop.
          </p>
        </Reveal>

        <div
          ref={cardRef}
          className="mx-auto max-w-3xl scroll-mt-24 rounded-2xl border border-border bg-card p-5 shadow-card sm:p-8"
        >
          <div className="mb-5 flex min-h-11 items-center justify-between gap-4">
            {stage > 0 ? (
              <Button
                type="button"
                variant="ghost"
                className="-ml-3 h-11 px-3"
                onClick={afterPause(() => goTo(PREVIOUS_STAGE[stage]))}
              >
                <ArrowLeft aria-hidden="true" />
                Back
              </Button>
            ) : (
              <span />
            )}
            {question && (
              <p aria-hidden="true" className="text-sm font-medium text-muted-foreground">
                Step {stage + 1} of 3
              </p>
            )}
          </div>

          {question && (
            <div aria-hidden="true" className="mb-6 flex gap-1.5">
              {QUESTIONS.map((q, i) => (
                <span key={q.title} className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
                  {/* Each segment fills (scaleX, 0.4 s) as its step is reached and empties when going back. */}
                  <motion.span
                    className="block h-full origin-left rounded-full bg-primary"
                    initial={false}
                    animate={{ scaleX: i <= stage ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: ease.out }}
                  />
                </span>
              ))}
            </div>
          )}

          {/* Fixed minimum height, set on this stable wrapper (not on the animated step), so the card
              does not collapse or jump while one step leaves and the next arrives. */}
          <div className="min-h-[31rem] sm:min-h-[22rem]">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={stage}
                custom={direction}
                variants={stepVariants}
                initial="enter"
                animate="center"
                exit="exit"
              >
                {question ? (
                  <QuestionStep index={stage as 0 | 1 | 2} options={options} headingRef={focusHeading} />
                ) : (
                  routine && (
                    <>
                      <h3
                        ref={focusHeading}
                        id="routine-finder-question"
                        tabIndex={-1}
                        className="heading-md flex items-center gap-2 focus:outline-none"
                      >
                        <Sparkles className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden="true" />
                        Your routine
                      </h3>
                      <ul aria-label="Your answers" className="mt-3 flex flex-wrap gap-2">
                        {[`${skinTypeLabel} skin`, concernName, budgetLabel].map((answer) => (
                          <li key={answer} className="rounded-full bg-secondary px-3 py-1 text-sm text-foreground">
                            {answer}
                          </li>
                        ))}
                      </ul>

                      {routine.steps.length === 0 ? (
                        <p className="mt-5 rounded-xl bg-secondary p-4 text-sm text-foreground">
                          We could not put a routine together just now. Message us on WhatsApp and we will help you choose.
                        </p>
                      ) : (
                        <>
                          <ol
                            aria-label="Routine steps, in order"
                            className="mt-5 divide-y divide-border overflow-hidden rounded-xl border border-border"
                          >
                            {routine.steps.map((item, i) => (
                              <motion.li
                                key={item.step}
                                className="flex gap-3 bg-card p-3 sm:gap-4 sm:p-4"
                                {...rowMotion(i)}
                              >
                                <Link
                                  to={`/product/${item.product.id}`}
                                  aria-hidden="true"
                                  tabIndex={-1}
                                  className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-20 sm:w-20"
                                >
                                  <ProductImage product={item.product} compact />
                                </Link>
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-baseline justify-between gap-3">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                                      {i + 1}. {item.step}
                                    </p>
                                    <p className="shrink-0 font-display text-base font-semibold text-foreground">
                                      {formatPrice(item.product.price)}
                                    </p>
                                  </div>
                                  <Link
                                    to={`/product/${item.product.id}`}
                                    className="group mt-1 block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                                  >
                                    <span className="block text-xs uppercase tracking-wider text-muted-foreground">
                                      {item.product.brand}
                                    </span>
                                    <span className="block font-medium leading-snug text-foreground group-hover:text-primary">
                                      {item.product.name}
                                    </span>
                                  </Link>
                                  <p className="mt-1 text-sm text-muted-foreground">{item.why}</p>
                                </div>
                              </motion.li>
                            ))}
                          </ol>

                          <div className="mt-4 flex items-center justify-between gap-4 rounded-xl bg-secondary px-4 py-3">
                            <p className="font-medium text-foreground">Routine total</p>
                            <p className="font-display text-xl font-semibold text-primary">{formatPrice(routine.total)}</p>
                          </div>

                          {routine.skipped.length > 0 && (
                            <p className="mt-3 text-sm text-muted-foreground">
                              To fit your budget, this routine leaves out {describeSkipped(routine)}. Go back to try a
                              higher budget.
                            </p>
                          )}
                          {!routine.withinBudget && (
                            <p className="mt-3 text-sm text-muted-foreground">
                              This is the lowest-priced cleanser and moisturiser we have, and together they cost more than
                              your budget.
                            </p>
                          )}
                          <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
                            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                            New to these products? Introduce them one at a time and patch-test first.
                          </p>
                        </>
                      )}

                      <motion.div {...actionsMotion}>
                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                          {routine.steps.length > 0 && (
                            <Button type="button" variant="hero" size="xl" className={actionClass} onClick={handleAddToCart}>
                              <AddedLabel added={added} icon={<ShoppingBag aria-hidden="true" />}>
                                Add routine to cart
                              </AddedLabel>
                            </Button>
                          )}
                          <Button
                            type="button"
                            variant="hero-outline"
                            size="xl"
                            className={cn(actionClass, routine.steps.length === 0 && 'sm:col-span-2')}
                            onClick={handleWhatsApp}
                          >
                            {/* One inline span so the icon stays with the label when the label wraps on a phone. */}
                            <span>
                              <MessageCircle className="mr-2 inline-block align-[-0.15em]" aria-hidden="true" />
                              {routine.steps.length > 0 ? 'Ask about this routine on WhatsApp' : 'Ask us on WhatsApp'}
                            </span>
                          </Button>
                        </div>
                        <div className="mt-3 flex justify-center">
                          <Button type="button" variant="ghost" className={cn('h-11', PRESS)} onClick={restart}>
                            <RotateCcw aria-hidden="true" />
                            Start over
                          </Button>
                        </div>
                      </motion.div>
                    </>
                  )
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="mx-auto mt-4 max-w-xl text-center text-xs text-muted-foreground">
          General guidance, not medical advice. For persistent skin problems, see a dermatologist.
        </p>
      </div>
    </section>
  );
}
