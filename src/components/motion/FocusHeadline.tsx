import { Fragment, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import { useCalmMotion } from '@/hooks/useCalmMotion';
import { ease } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Headline that "pulls focus" word by word, like a lens racking from soft to sharp: each word starts
 * blurred (6 px), faint and a little large, is almost sharp at 72% of its 0.7 s, then settles. Words
 * start 0.06 s apart, beginning at 0.1 s. The text is on screen from the very first frame (never
 * fully transparent), words are inline-block so nothing reflows, and a gold hairline draws under the
 * accent word at the end (a CSS pseudo-element, .accent-line in index.css, so it is not part of the text
 * that gets copied or read out). This is the one approved use of a blur animation (see CLAUDE.md).
 *
 * Reduced motion and low-power devices get plain text with the hairline already drawn: no blur,
 * no scale, no movement.
 *
 * Screen readers get the sentence once, as plain text; the animated copy is aria-hidden.
 */

const FOCUS_DURATION = 0.7;
const FOCUS_TIMES = [0, 0.72, 1];
const FROM = { filter: 'blur(6px)', opacity: 0.32, scale: 1.12 };
const TO = {
  filter: ['blur(6px)', 'blur(0.6px)', 'blur(0px)'],
  opacity: [0.32, 0.95, 1],
  scale: [1.12, 0.995, 1],
  // A finished word carries no filter at all, so the text is rendered normally from then on.
  transitionEnd: { filter: 'none' },
};

interface FocusHeadlineProps {
  text: string;
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
  /** Matches the accent word (italic, leaf green, hairline underneath). Tested on each word; no `g` flag. */
  accent?: RegExp;
  /** Seconds before the first word starts. */
  delay?: number;
  /** Seconds between one word and the next. */
  stagger?: number;
  /** Seconds before the hairline starts drawing (it takes 0.6 s). */
  lineDelay?: number;
}

export function FocusHeadline({
  text,
  as: Heading = 'h1',
  id,
  className,
  accent,
  delay = 0.1,
  stagger = 0.06,
  lineDelay = 0.9,
}: FocusHeadlineProps) {
  const calm = useCalmMotion();
  const words = text.split(/\s+/).filter(Boolean);

  if (calm) {
    return (
      <Heading id={id} className={className}>
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            {i > 0 && ' '}
            <Word word={word} accent={accent} animate={false} lineDelay={lineDelay} />
          </Fragment>
        ))}
      </Heading>
    );
  }

  return (
    <Heading id={id} className={className}>
      <span className="sr-only select-none">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            {i > 0 && ' '}
            <motion.span
              className="inline-block"
              initial={FROM}
              animate={TO}
              transition={{ duration: FOCUS_DURATION, ease: ease.inOut, times: FOCUS_TIMES, delay: delay + i * stagger }}
            >
              <Word word={word} accent={accent} animate lineDelay={lineDelay} />
            </motion.span>
          </Fragment>
        ))}
      </span>
    </Heading>
  );
}

/** One word, with the accent part (if any) set in italic and underlined by the drawing hairline. */
function Word({
  word,
  accent,
  animate,
  lineDelay,
}: {
  word: string;
  accent?: RegExp;
  animate: boolean;
  lineDelay: number;
}) {
  const match = accent?.exec(word);
  if (!match) return <>{word}</>;
  const end = match.index + match[0].length;
  return (
    <>
      {word.slice(0, match.index)}
      <span
        style={{ '--accent-line-delay': `${lineDelay}s` } as CSSProperties}
        className={cn('accent-line italic text-primary', animate && 'accent-line-draw')}
      >
        {match[0]}
      </span>
      {word.slice(end)}
    </>
  );
}
