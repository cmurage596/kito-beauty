import { products, skinConcerns } from '@/data/products';
import type { Product } from '@/data/products';

/**
 * Builds a skincare routine (Cleanse, Treat, Moisturise, Protect) from the catalogue.
 *
 * Pure and deterministic: the same answers always give the same routine, and nothing here touches
 * React or the browser. Only products that are in stock are ever suggested.
 *
 * Picking a product for a step:
 *   score = +3 if it is tagged with the chosen concern
 *           +2 for each concern related to the skin type that it is tagged with
 *           +2 more for 'sensitivity' products when the skin type is sensitive
 *   Highest score wins; ties go to the cheaper product, then the lower id.
 *
 * Applying the budget:
 *   1. If the best picks fit, they are the routine.
 *   2. Otherwise keep Cleanse and Moisturise, then add the optional steps back while the cheapest
 *      version of the routine still fits: Protect first, then Treat (so Treat is the first to go).
 *   3. For those steps take the combination with the highest total score that fits, which means
 *      swapping to cheaper alternatives only as far as needed.
 *   4. If even the cheapest cleanser + moisturiser are over budget, return that pair and set
 *      `withinBudget` to false so the page can say so.
 */

export type SkinType = 'dry' | 'oily' | 'combination' | 'normal' | 'sensitive';
export type Budget = 'under-2000' | '2000-4000' | 'any';
export type RoutineStepName = 'Cleanse' | 'Treat' | 'Moisturise' | 'Protect';

export interface RoutineStep {
  step: RoutineStepName;
  product: Product;
  /** One short, plain-English reason this product was picked. */
  why: string;
}

export interface Routine {
  /** In routine order: Cleanse, Treat, Moisturise, Protect (some may be left out, see `skipped`). */
  steps: RoutineStep[];
  /** Whole KES. */
  total: number;
  /** Steps left out to fit the budget; only ever Treat and/or Protect. */
  skipped: RoutineStepName[];
  /** False only when even the cheapest cleanser + moisturiser cost more than the budget. */
  withinBudget: boolean;
}

export interface RoutineInput {
  skinType: SkinType;
  /** A skinConcerns id, for example 'acne'. */
  concern: string;
  budget: Budget;
}

export interface SkinTypeOption {
  id: SkinType;
  label: string;
  description: string;
}

export interface BudgetOption {
  id: Budget;
  label: string;
  description: string;
  /** Highest routine total allowed, in whole KES; null means no limit. */
  max: number | null;
}

export const skinTypes: SkinTypeOption[] = [
  { id: 'dry', label: 'Dry', description: 'Often feels tight or flaky, especially after washing' },
  { id: 'oily', label: 'Oily', description: 'Looks shiny within a few hours of washing' },
  { id: 'combination', label: 'Combination', description: 'Oily on the forehead, nose and chin, drier on the cheeks' },
  { id: 'normal', label: 'Normal', description: 'Feels comfortable, neither too oily nor too dry' },
  { id: 'sensitive', label: 'Sensitive', description: 'Stings or turns red easily with new products' },
];

export const budgets: BudgetOption[] = [
  // "Under 2,000" means 1,999 at most, so a routine can never total exactly 2,000 here.
  { id: 'under-2000', label: 'Under KES 2,000', description: 'A simple, essentials-first routine', max: 1999 },
  { id: '2000-4000', label: 'KES 2,000 - 4,000', description: 'Room for a fuller routine', max: 4000 },
  { id: 'any', label: 'Any budget', description: 'The closest match, whatever the price', max: null },
];

/** Steps in the order they appear in a routine. */
export const routineStepOrder: readonly RoutineStepName[] = ['Cleanse', 'Treat', 'Moisturise', 'Protect'];

/** Lower-case product type for each step, for labels such as "Treat (serum)". */
export const routineStepNouns: Record<RoutineStepName, string> = {
  Cleanse: 'cleanser',
  Treat: 'serum',
  Moisturise: 'moisturiser',
  Protect: 'sunscreen',
};

const STEP_CATEGORY: Record<RoutineStepName, string> = {
  Cleanse: 'cleansers',
  Treat: 'serums',
  Moisturise: 'moisturizers',
  Protect: 'sunscreen',
};

/** Concern ids (see skinConcerns) that go with each skin type. */
const SKIN_TYPE_CONCERNS: Record<SkinType, readonly string[]> = {
  dry: ['dryness'],
  oily: ['oily', 'acne'],
  combination: ['oily', 'dryness'],
  normal: [],
  sensitive: ['sensitivity'],
};

const CONCERN_MATCH = 3;
const SKIN_TYPE_MATCH = 2;
const SENSITIVE_PREFERENCE = 2;

/** These two steps are always part of a routine. */
const ESSENTIAL_STEPS: readonly RoutineStepName[] = ['Cleanse', 'Moisturise'];
/** Optional steps, most important first. Treat is the first to be dropped, then Protect. */
const OPTIONAL_STEPS: readonly RoutineStepName[] = ['Protect', 'Treat'];

interface Candidate {
  product: Product;
  score: number;
}

interface Choice {
  step: RoutineStepName;
  candidate: Candidate;
}

/** Every in-stock option for each step, best first. */
type Pools = Record<RoutineStepName, Candidate[]>;

function scoreProduct(product: Product, { skinType, concern }: RoutineInput): number {
  const tags = product.skinConcern;
  let score = tags.includes(concern) ? CONCERN_MATCH : 0;
  for (const related of SKIN_TYPE_CONCERNS[skinType]) {
    if (tags.includes(related)) score += SKIN_TYPE_MATCH;
  }
  if (skinType === 'sensitive' && tags.includes('sensitivity')) score += SENSITIVE_PREFERENCE;
  return score;
}

// Ids are numeric strings today. Compare them as numbers ("2" before "10") without depending on
// the browser's locale rules, so the order is identical everywhere.
function compareIds(a: Product, b: Product): number {
  const na = Number(a.id);
  const nb = Number(b.id);
  if (Number.isFinite(na) && Number.isFinite(nb) && na !== nb) return na - nb;
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

/** Best first: higher score, then lower price, then lower id. */
function compareCandidates(a: Candidate, b: Candidate): number {
  return b.score - a.score || a.product.price - b.product.price || compareIds(a.product, b.product);
}

function buildPools(input: RoutineInput, catalogue: readonly Product[]): Pools {
  const pool = (step: RoutineStepName): Candidate[] =>
    catalogue
      .filter((product) => product.inStock && product.category === STEP_CATEGORY[step])
      .map((product) => ({ product, score: scoreProduct(product, input) }))
      .sort(compareCandidates);

  return { Cleanse: pool('Cleanse'), Treat: pool('Treat'), Moisturise: pool('Moisturise'), Protect: pool('Protect') };
}

/**
 * Drops options that another option beats on both score and price. What is left goes from the best
 * score down to the cheapest price, and its last item is always the cheapest option overall.
 * Searching only these keeps the budget search small however large the catalogue grows.
 */
function paretoFrontier(ranked: readonly Candidate[]): Candidate[] {
  const frontier: Candidate[] = [];
  let lowestPrice = Infinity;
  for (const candidate of ranked) {
    if (candidate.product.price < lowestPrice) {
      frontier.push(candidate);
      lowestPrice = candidate.product.price;
    }
  }
  return frontier;
}

/**
 * The cheapest-enough combination with the highest total score (ties: lower total price, then the
 * combination that favours earlier steps). Returns null when nothing fits within `max`.
 */
function bestCombination(options: readonly Candidate[][], max: number): Candidate[] | null {
  // cheapestRest[i] = lowest possible cost of the steps from i onwards, used to stop dead ends early.
  const cheapestRest = new Array<number>(options.length + 1).fill(0);
  for (let i = options.length - 1; i >= 0; i--) {
    cheapestRest[i] = cheapestRest[i + 1] + Math.min(...options[i].map((c) => c.product.price));
  }

  const best: { picks: Candidate[] | null; score: number; cost: number } = { picks: null, score: -1, cost: Infinity };
  const current: Candidate[] = [];

  const search = (i: number, cost: number, score: number): void => {
    if (cost + cheapestRest[i] > max) return;
    if (i === options.length) {
      if (score > best.score || (score === best.score && cost < best.cost)) {
        best.picks = [...current];
        best.score = score;
        best.cost = cost;
      }
      return;
    }
    for (const candidate of options[i]) {
      current.push(candidate);
      search(i + 1, cost + candidate.product.price, score + candidate.score);
      current.pop();
    }
  };
  search(0, 0, 0);

  return best.picks;
}

function fitToBudget(
  pools: Pools,
  available: readonly RoutineStepName[],
  max: number
): { choices: Choice[]; withinBudget: boolean } {
  const cheapest = (step: RoutineStepName): Candidate => {
    const frontier = paretoFrontier(pools[step]);
    return frontier[frontier.length - 1];
  };
  const cheapestCost = (steps: readonly RoutineStepName[]) =>
    steps.reduce((sum, step) => sum + cheapest(step).product.price, 0);

  // Cleanse and Moisturise always stay. If even the cheapest pair is too dear, offer it anyway.
  const essentials = available.filter((step) => ESSENTIAL_STEPS.includes(step));
  if (cheapestCost(essentials) > max) {
    return { choices: essentials.map((step) => ({ step, candidate: cheapest(step) })), withinBudget: false };
  }

  let included = essentials;
  for (const step of OPTIONAL_STEPS) {
    if (available.includes(step) && cheapestCost([...included, step]) <= max) included = [...included, step];
  }
  const steps = routineStepOrder.filter((step) => included.includes(step));

  // The cheapest combination always fits (checked above), so `best` is only null for safety.
  const best = bestCombination(steps.map((step) => paretoFrontier(pools[step])), max);
  const picks = best ?? steps.map(cheapest);

  return { choices: steps.map((step, i) => ({ step, candidate: picks[i] })), withinBudget: true };
}

const STEP_NOUN: Record<RoutineStepName, string> = {
  Cleanse: 'Cleanser',
  Treat: 'Serum',
  Moisturise: 'Moisturiser',
  Protect: 'Sunscreen',
};

// Used when the product matches neither the concern nor the skin type: say what the step is for
// and nothing more, so we never claim a fit that the product tags do not support.
const STEP_FALLBACK: Record<RoutineStepName, string> = {
  Cleanse: 'Everyday cleanser to start your routine',
  Treat: 'Daily serum to use after cleansing',
  Moisturise: 'Everyday moisturiser to round off your routine',
  Protect: 'Daily sunscreen for the last step of your morning routine',
};

const CONCERN_PHRASE: Record<string, string> = {
  acne: 'acne-prone skin',
  dryness: 'dry skin',
  sensitivity: 'sensitive skin',
  aging: 'anti-ageing care',
  hyperpigmentation: 'dark spots and uneven tone',
  oily: 'oily skin',
};

function concernPhrase(concern: string): string {
  return CONCERN_PHRASE[concern] ?? skinConcerns.find((c) => c.id === concern)?.name.toLowerCase() ?? concern;
}

/** A short reason for the pick that only states what the product tags support. */
function explain(step: RoutineStepName, product: Product, { skinType, concern }: RoutineInput): string {
  if (product.skinConcern.includes(concern)) {
    return `${STEP_NOUN[step]} picked for ${concernPhrase(concern)}`;
  }
  if (SKIN_TYPE_CONCERNS[skinType].some((related) => product.skinConcern.includes(related))) {
    return `${STEP_NOUN[step]} that suits ${skinType} skin`;
  }
  return STEP_FALLBACK[step];
}

function budgetMax(budget: Budget): number | null {
  return budgets.find((b) => b.id === budget)?.max ?? null;
}

const sumPrices = (choices: readonly Choice[]) => choices.reduce((sum, c) => sum + c.candidate.product.price, 0);

/**
 * Builds the routine for a skin type, main concern and budget. `catalogue` defaults to the shop's
 * products; it is a parameter only so the logic can be tried against other data.
 */
export function buildRoutine(input: RoutineInput, catalogue: readonly Product[] = products): Routine {
  const pools = buildPools(input, catalogue);
  const available = routineStepOrder.filter((step) => pools[step].length > 0);
  const max = budgetMax(input.budget);

  let choices: Choice[] = available.map((step) => ({ step, candidate: pools[step][0] }));
  let withinBudget = true;
  if (max !== null && sumPrices(choices) > max) {
    const fitted = fitToBudget(pools, available, max);
    choices = fitted.choices;
    withinBudget = fitted.withinBudget;
  }

  const steps: RoutineStep[] = choices.map(({ step, candidate }) => ({
    step,
    product: candidate.product,
    why: explain(step, candidate.product, input),
  }));

  return {
    steps,
    total: steps.reduce((sum, s) => sum + s.product.price, 0),
    skipped: available.filter((step) => !steps.some((s) => s.step === step)),
    withinBudget,
  };
}
