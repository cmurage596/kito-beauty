import { useId } from 'react';
import { site } from '@/config/site';
import { cn } from '@/lib/utils';

/*
 * Kito Beauty monogram: a big "K" with a "B" at half its height set into the K's open angle,
 * overlapping the arm and leg. Both letters are outlines of Playfair Display Bold, the site's
 * heading face (SIL Open Font License 1.1, which allows use in logos), converted to plain paths so
 * no font is needed at runtime. Coordinates are font units (1000 per em, y down, baseline at 0;
 * K cap height 708, B cap height 354).
 *
 * Where the B overlaps the K, a gap is cut out of the K with an SVG mask (the B's outer outline
 * grown by KNOCKOUT_GAP, about 4% of the K's cap height). It is a real transparent cut, so the
 * disc or page colour shows through and nothing is painted over the K.
 */
const K_PATH =
  'M689 -708V-689Q657 -682 620.5 -661Q584 -640 544 -593L419 -444L652 -81Q666 -58 682 -44Q698 -30 724 -20V0Q689 -2 646 -2.5Q603 -3 568 -3Q547 -3 517 -2.5Q487 -2 441 0V-20Q482 -22 490.5 -31.5Q499 -41 483 -65L338 -300Q324 -323 313 -334.5Q302 -346 291 -351Q282 -354 268 -356V-106Q268 -70 273.5 -52Q279 -34 295 -28Q311 -22 343 -20V0Q316 -2 275 -2.5Q234 -3 192 -3Q144 -3 101.5 -2.5Q59 -2 34 0V-20Q66 -22 82 -28Q98 -34 103.5 -52Q109 -70 109 -106V-602Q109 -639 103.5 -656.5Q98 -674 81.5 -680.5Q65 -687 34 -688V-708Q59 -707 101.5 -706Q144 -705 192 -705Q234 -705 275 -706Q316 -707 343 -708V-688Q311 -687 294.5 -680.5Q278 -674 273 -656.5Q268 -639 268 -602V-377Q308 -380 341 -401Q375 -424 416 -471L475 -542Q513 -587 519.5 -619.5Q526 -652 506.5 -670Q487 -688 447 -689V-708Q472 -707 494.5 -706.5Q517 -706 541.5 -705.5Q566 -705 595 -705Q624 -705 647.5 -706Q671 -707 689 -708Z';
const B_PATH =
  'M388 -567V-577Q401 -576.5 422 -576Q443 -575.5 464 -575.5Q488 -575.5 510.5 -576Q533 -576.5 542.5 -576.5Q604.5 -576.5 635.3 -554.5Q666 -532.5 666 -498Q666 -480.5 655.5 -462.5Q645 -444.5 623 -430.5Q601 -416.5 566 -410V-409Q613 -405.5 640.5 -392Q668 -378.5 680 -359.5Q692 -340.5 692 -320Q692 -288.5 675.5 -267Q659 -245.5 628 -234.2Q597 -223 554 -223Q542 -223 519.5 -223.7Q497 -224.5 465 -224.5Q443 -224.5 422 -224.2Q401 -224 388 -223V-233Q404 -234 412 -237Q420 -240 422.8 -249Q425.5 -258 425.5 -276V-524Q425.5 -542.5 422.8 -551.2Q420 -560 411.8 -563.2Q403.5 -566.5 388 -567ZM526 -402.5H505V-276Q505 -258.5 507.8 -249.5Q510.5 -240.5 517.8 -237.5Q525 -234.5 539.5 -234.5Q575.5 -234.5 592.3 -257.2Q609 -280 609 -322Q609 -360.5 589.8 -381.5Q570.5 -402.5 526 -402.5ZM536 -567Q516.5 -567 510.8 -558.5Q505 -550 505 -524V-411H526.5Q550 -411 562.5 -422.2Q575 -433.5 580 -452.2Q585 -471 585 -492.5Q585 -529.5 573.5 -548.2Q562 -567 536 -567Z';
// Outer contour of the B only (no counters), used to cut the knockout out of the K.
const B_OUTLINE_PATH =
  'M388 -567V-577Q401 -576.5 422 -576Q443 -575.5 464 -575.5Q488 -575.5 510.5 -576Q533 -576.5 542.5 -576.5Q604.5 -576.5 635.3 -554.5Q666 -532.5 666 -498Q666 -480.5 655.5 -462.5Q645 -444.5 623 -430.5Q601 -416.5 566 -410V-409Q613 -405.5 640.5 -392Q668 -378.5 680 -359.5Q692 -340.5 692 -320Q692 -288.5 675.5 -267Q659 -245.5 628 -234.2Q597 -223 554 -223Q542 -223 519.5 -223.7Q497 -224.5 465 -224.5Q443 -224.5 422 -224.2Q401 -224 388 -223V-233Q404 -234 412 -237Q420 -240 422.8 -249Q425.5 -258 425.5 -276V-524Q425.5 -542.5 422.8 -551.2Q420 -560 411.8 -563.2Q403.5 -566.5 388 -567Z';
const KNOCKOUT_GAP = 28;
const MASK_BOX = { x: 0, y: -740, width: 780, height: 760 } as const;

const BRAND = {
  ink: '#1C2B17', // black-green: the site's text and footer colour
  nude: '#F1DECD',
  gold: '#E9C37D', // light gold: on dark backgrounds
  goldDark: '#B88A3E', // deeper gold: on light backgrounds
  goldLight: '#F3D9A4', // pale gold: B on dark backgrounds, so it stays distinct from the gold K
} as const;

// Colours per variant. The K and the B must differ in colour or tone on dark badges, because
// same-colour letters blur together when small.
const PALETTE = {
  color: { k: BRAND.ink, b: BRAND.goldDark },
  reversed: { k: BRAND.gold, b: BRAND.goldLight },
  emblemLight: { disc: BRAND.nude, ring: BRAND.goldDark, k: BRAND.ink, b: BRAND.goldDark },
  emblemDark: { disc: BRAND.ink, ring: BRAND.gold, k: BRAND.gold, b: BRAND.goldLight },
} as const;

// Square view boxes in the same coordinate system as the paths.
const VIEW_BOX = {
  mark: '11 -722 736 736',
  emblem: '-280.1 -997.6 1298.6 1298.6',
} as const;

// Emblem: disc and thin ring, mark centred (nudged slightly for optical balance).
const EMBLEM = { cx: 369.2, cy: -348.3, r: 649.3, ringR: 584.4, ringW: 19.5 } as const;

export type LogoMarkVariant = 'color' | 'emblem' | 'reversed';
export type LogoMarkTone = 'light' | 'dark';

interface LogoMarkProps {
  /** Width and height in px. */
  size?: number;
  /**
   * color: black-green K + gold B on transparent, for light backgrounds.
   * reversed: gold K + pale-gold B on transparent, for dark backgrounds.
   * emblem: the mark on a round badge with a thin gold ring (see tone).
   */
  variant?: LogoMarkVariant;
  /** Emblem only. light: nude disc, black-green K, gold B. dark: black-green disc, gold K, pale-gold B. */
  tone?: LogoMarkTone;
  /** Hide from assistive tech when the brand name is already announced nearby. */
  decorative?: boolean;
  className?: string;
}

export function LogoMark({ size = 40, variant = 'color', tone = 'light', decorative = false, className }: LogoMarkProps) {
  // useId output contains colons, which are awkward inside url(#...) references.
  const uid = useId().replace(/:/g, '');
  const titleId = `logo-title-${uid}`;
  const maskId = `logo-knockout-${uid}`;

  const emblem = variant === 'emblem' ? (tone === 'dark' ? PALETTE.emblemDark : PALETTE.emblemLight) : null;
  const colors = emblem ?? (variant === 'reversed' ? PALETTE.reversed : PALETTE.color);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={emblem ? VIEW_BOX.emblem : VIEW_BOX.mark}
      width={size}
      height={size}
      focusable="false"
      className={className}
      {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-labelledby': titleId })}
    >
      {!decorative && <title id={titleId}>{site.name}</title>}
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x={MASK_BOX.x} y={MASK_BOX.y} width={MASK_BOX.width} height={MASK_BOX.height}>
          <rect x={MASK_BOX.x} y={MASK_BOX.y} width={MASK_BOX.width} height={MASK_BOX.height} fill="#fff" />
          <path d={B_OUTLINE_PATH} fill="#000" stroke="#000" strokeWidth={KNOCKOUT_GAP * 2} strokeLinejoin="round" />
        </mask>
      </defs>
      {emblem && (
        <>
          <circle cx={EMBLEM.cx} cy={EMBLEM.cy} r={EMBLEM.r} fill={emblem.disc} />
          <circle cx={EMBLEM.cx} cy={EMBLEM.cy} r={EMBLEM.ringR} fill="none" stroke={emblem.ring} strokeWidth={EMBLEM.ringW} />
        </>
      )}
      <path d={K_PATH} fill={colors.k} mask={`url(#${maskId})`} />
      <path d={B_PATH} fill={colors.b} />
    </svg>
  );
}

interface LogoProps {
  /** reversed is for dark backgrounds such as the footer. */
  variant?: 'default' | 'reversed';
  showTagline?: boolean;
  className?: string;
}

/** Monogram plus the "Kito Beauty" wordmark (real text) and tagline. Sized for a 64-80px header. */
export function Logo({ variant = 'default', showTagline = true, className }: LogoProps) {
  const reversed = variant === 'reversed';

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark
        variant={reversed ? 'reversed' : 'color'}
        size={44}
        decorative
        className="h-10 w-10 shrink-0 sm:h-11 sm:w-11"
      />
      <span className="flex flex-col">
        <span
          className={cn(
            'whitespace-nowrap font-display text-lg font-semibold leading-tight sm:text-[1.375rem]',
            reversed ? 'text-background' : 'text-foreground',
          )}
        >
          {site.name}
        </span>
        {showTagline && (
          <span
            className={cn(
              'whitespace-nowrap text-xs leading-tight',
              reversed ? 'text-background/80' : 'text-muted-foreground',
            )}
          >
            {site.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
