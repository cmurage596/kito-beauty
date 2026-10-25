# Motion and taste research — 25 Oct 2026 (archived)

Research by a Sonnet "taste agent" into the owner's taste references, turned into a motion spec for Kito Beauty. Supervisor decisions on it are at the end. Tags: [V] verified that day, [I] inferred, [U] unverified. Not legal advice where licences are summarised.

## What the owner's references resolve to

| Owner said | Site | What it is |
|---|---|---|
| "promtmotion" | promptmotion.org / promptmotion.art (several unrelated sites use the name; .org looks like MotionSites' sister gallery [I]) | Galleries of AI-made motion films with their prompts, credited to creators |
| "eyecandy" | https://eyecannndy.com | Free library of 136 film/camera techniques (rack focus, slow zoom, haze, parallax, match cut…) with looping film clips |
| "reactbits" | https://reactbits.dev · github.com/DavidHDev/react-bits | 218 copy-paste animated React components |
| "motion sites" | https://motionsites.ai (also possible: motion.dev/examples, framer.com/gallery) | Paid library of prompt-ready animated hero sections for AI site builders |
| "savee" | https://savee.com | Designer inspiration boards (most content behind login) |

## Per site — what to borrow and what not

- **PromptMotion:** neutral chrome so the work is the colour; the genre's own rules (springs with at most a tiny overshoot, a short blur on content swaps, and an explicit bans list: no bouncy easing, particle bursts, glows or dead time). Borrow the vocabulary and the habit of writing bans; never the videos or prompts (they belong to their creators). Video heroes are too heavy for our audience.
- **Eyecandy:** near-black site, hot-magenta wordmark, almost no motion itself (0.2 s fades, 50 s marquee loops); its value is the vocabulary. Techniques that map to a shop: Rack Focus / Focal Shift, Slow Zoom (not Crash Zoom), Parallax, Haze, Halation, Infinite Loop / Conveyor, Match Cut, Product, Typography. Its "Scale Shift" means forced perspective, not a zoom. Avoid Flash Cut / Light Flash (photosensitivity). Clips are other people's films — vocabulary only.
- **React Bits:** licence is **"MIT + Commons Clause", © 2026 David Haz** (official LICENSE.md, read 25 Oct) [V]. Allowed: use and modify components inside our own commercial website, no on-page credit, but keep the copyright/permission notice in copied files. Forbidden: selling, sublicensing or redistributing the components themselves (or the site's tools/sounds). Mirrors that say plain "MIT" are old forks. 104 of 218 components embed their own WebGL2 shaders (even "UI" ones), so most are unsuitable for mid-range Android. Code imports `motion/react`; use `framer-motion` instead.
- **MotionSites:** paid prompts/templates/backgrounds (pricing on 25 Oct: $129 / 3 months, $279 / year, $399 lifetime, $49 packs; a Kenya regional discount banner). Terms: you may use prompt output in your own projects but not resell or share the prompts. Patterns seen in public material: magnetic portrait, opposing dual-row scroll marquee, character reveal on scroll, sticky stacking cards that shrink ~3%, rounded section "peel" transitions. Borrow ideas only. A lookalike domain (motionsites.org) exists — buy only from motionsites.ai if ever.
- **Savee:** public pages show a giant grotesk headline and, measured from its CSS, slow reveals: opacity + 40 px rise over 1.0 s with `cubic-bezier(0.16,1,0.3,1)` (ease-out-expo); hover 150–180 ms ease-out; `motion-reduce:` removes movement; colour-first image loading. Terms forbid downloading/mirroring content — taste only.

## Taste profile

Designer-led, cinematic and editorial: motion that feels directed like a camera (rack focus, slow zoom, haze, match cut), not UI confetti, with an appetite for polish (kinetic type, stacking cards, sheen). Common denominator: smooth, slow-in/fast-out, big confident type, one signature moment per screen. For a calm, trust-first skincare shop on mid-range Android over mobile data: keep the camera language, drop the spectacle — soft-focus resolves, slow settles, one long easing family, a quiet stagger, tactile press feedback, one restrained gold-white sheen. No WebGL/3D/video backgrounds, cursor effects, glitch or particles; nothing that delays reading a price or claim.

## Motion spec (as proposed)

**Tokens (`src/lib/motion.ts`):** `ease.out [0.16,1,0.3,1]` (Savee's curve), `ease.soft [0.22,1,0.36,1]`, `ease.inOut [0.65,0,0.35,1]`, `ease.in [0.4,0,1,1]`; durations tap .12 / micro .2 / ui .3 / reveal .7 / hero ≤ 1.2 s; `spring.press {stiffness 600, damping 45}` (no visible overshoot), `spring.pop {420, 30}` (~3–4% overshoot). Keep `MotionConfig reducedMotion="user"` (it only stops transform/layout — opacity, colour, filter, CSS keyframes and scroll-linked values need their own reduced-motion handling).

1. **Hero:** on mount (≤ 1.2 s total). Eyebrow y 8→0, 0.5 s. **H1 rack focus by words:** blur(6–8px)/opacity .32/scale 1.12 → (72%) blur .6/opacity .95/scale .995 → sharp; 0.7 s ease.inOut, stagger 0.06 s, from 0.1 s — text visible from the first frame. Gold hairline under the accent word draws scaleX 0→1 over 0.6 s at 0.9 s (decorative). Sub-slogan y 10→0 at 0.45 s; bullets stagger from 0.6 s; CTAs at 0.75 s; WhatsApp link at 0.9 s. **Image slow zoom** 1.08→1 over 1.8 s ease.out, transform only, never starting at opacity 0 (it is the LCP). Optional desktop parallax (~6%, gated by `useReducedMotion`), optional static gold radial haze fading in over 2 s. Reduced motion / low power: no blur, scale or y.
2. **Section reveals:** one `Reveal` primitive — opacity 0→1, y 24→0, 0.7 s ease.out, `whileInView once`, `amount 0.2`, margin `0px 0px -8% 0px`; sibling stagger 0.07 s capped at 0.35 s; grids delay by column `(i % cols) * 0.06`. Never wrap prices or buttons; never above the fold.
3. **Product card:** CSS hover (desktop only): lift 4 px / 0.3 s, image 1.05 / 0.6 s inside overflow-hidden, shadow via a pseudo-element's opacity; touch `whileTap` .98. No tilt or sheen on cards.
4. **Buttons:** press scale .97 / 0.12 s; hover colour only. One diagonal white-gold sheen (≤ 20% opacity, behind the label) on the primary hero CTA, once on reveal and on desktop hover. No magnetic hover.
5. **Concern chips:** native snap scroll with a 24 px edge-fade hint; entrance y 8 / 0.4 s, stagger 0.04 capped at 8; press .96 / 0.1 s; fill 0.2 s; no `layoutId`.
6. **Routine finder:** progress bar scaleX 0.4 s; direction-aware step slide (exit 0.15 s, enter 0.3 s, `AnimatePresence mode="wait" initial={false}`, fixed min-height); chosen option gets a leaf border + check drawn with pathLength 0.2 s while others dim to .5 ("focal shift"); result rises 16 px / 0.5 s, products stagger 0.1 s (cap 4), CTA last, ≤ 1.0 s; no fake "analysing" delay.
7. **Add to cart:** button label cross-fades to "Added" with a drawn check (0.18–0.25 s), reverts after 1.6 s; cart badge bump `scale [1,1.2,1]` 0.35 s and count roll; one announcement channel (the toast). Optional product-page fly-to-cart (re-implement, don't copy Motion+).
8. **Brand names marquee:** CSS keyframes translateX 0→−50%, linear, ≤ 60 px/s (~40–50 s), duplicated track (second copy aria-hidden), Playfair 600 in leaf green with small gold diamond separators, 8% edge fades; pause on hover/focus/press and off-screen, plus a visible 44 px **Pause** button (WCAG 2.2.2); reduced motion → static wrapped list.
9. **Page transitions:** enter-only fade on a route wrapper keyed by pathname, opacity + y 8→0 over 0.25 s, no exit, skip first load. Stretch: `<Link viewTransition>` (React Router 7.6+) with a card→product match cut.
10. **Floating WhatsApp button:** appears after ~2 s or the first scroll past 120 px; scale .6→1 with spring.pop; one soft ring pulse, once. Hover 1.06 (desktop), tap .94.
- Smaller: trust bar plain stagger; how-ordering steps with a scroll-driven connector line (useScroll + scaleY, reduced-motion gated); strike-through draw on real sale prices only.

**React Bits:** adopt at most BlurText (hero H1, re-pointed to framer-motion, fix its `<p>` root, blur 0 under reduced motion). Ideas only: GlareHover, Stepper, Magnet, ScrollVelocity/LogoLoop/CurvedLoop, ScrollStack, SpotlightCard. Avoid: every Backgrounds entry (62/64 WebGL2), anything using ogl/three/@react-three, WebGL "UI" parts, canvas/RAF cursor and particle effects, and all GSAP-based components (second animation library).

**Performance and accessibility rules:** animate transform/opacity (one blur exception for the hero H1, ≤ 8 px); ≤ 1 hero-class moment per viewport, ~6–8 moving elements, staggers ≤ 0.5 s, reveals ≤ 0.7 s, micro ≤ 0.3 s; never gate prices/buttons behind animation; handle reduced motion for filter, CSS keyframes and scroll-linked motion explicitly; enable Tailwind `future.hoverOnlyWhenSupported`; no layout shift (reserve space, split headlines by words, preload the Playfair H1 weight); no GSAP/three/ogl; optional `LazyMotion` + `m` (~43 KB `motion` vs ~5 KB `m` + 24 KB later — measure); low-power downgrade when `saveData`, `deviceMemory ≤ 2` or `hardwareConcurrency ≤ 4`; no countdowns, fake delays, animated invented numbers, or flashing > 3/s; test with 6× CPU throttling + Fast 3G, CLS 0, LCP unchanged, reduced motion on, keyboard focus through the routine finder, and real WhatsApp/Instagram/TikTok in-app browsers.

## Supervisor decisions (25 Oct)

- Approved the one blur exception (hero H1 only, ≤ 6 px, off under reduced motion and on low-power devices). Written as our own component — no React Bits code copied, so no third-party notice is needed.
- Hero left-edge fade: use a gradient overlay instead of a CSS mask on the moving image's parent (cheaper on phones).
- Skip parallax, fly-to-cart, the "conveyor" scroller for New Arrivals, and view transitions for now (calm brand, performance, risk in in-app browsers).
- Do: tokens + `Reveal` primitive everywhere, rack-focus H1 + slow zoom, hairline accent, CTA press + single sheen, chips, routine-finder polish (keeping its tested keyboard/focus behaviour), add-to-cart "Added" + badge bump, brand marquee with Pause button, enter-only page fade, WhatsApp button entrance, `hoverOnlyWhenSupported`, Playfair preload, low-power downgrade, and `LazyMotion` if the measured bundle saving holds.
