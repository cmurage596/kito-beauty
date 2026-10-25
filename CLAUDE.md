# Kito Beauty — project guide for Claude

Kito Beauty is a Kenyan online skincare and cosmetics store. It started as "Annmed Surgicare Supplies", a Lovable export, and was migrated, rebuilt and renamed from 21 Oct 2026. Claude reads this file automatically in every session and subagent working in this repo.

## Start here

1. Read `docs/history/README.md`: where the project is now, open questions, and links to dated session logs.
2. Check the live task board: https://claude.ai/artifact/R1piW7jT53HxgSq7sHmGxQ (visible codes `KB-01`…; the database doc ids are still `AN-01`… — use the doc id when writing with ArtifactData).
3. Decisions and their reasons: `docs/decisions.md`. Large research results (full review, backend design, name brainstorm, landing research): `docs/archive/`.
4. Before ending a work session, update the archive (see "Keeping the archive").

## Where things are

| What | Where |
|---|---|
| Live site | https://kito-beauty.vercel.app (old alias https://annmed-store.vercel.app still serves the same deployment) |
| Repo | github.com/cmurage596/kito-beauty (private). The local folder may still be called `annmed-store`. |
| Vercel | project `kito-beauty` (`prj_S31iHGqp4Xbryly21n17ce45OAws`), team `chukkymurages-projects` (`team_2951O0DHnvbAAAVN8NpVu99O`), Hobby plan — must move to Pro before taking real orders (Hobby is non-commercial). Pushes to `main` deploy to production; other branches get preview deployments (behind Vercel login unless a branch domain is assigned). |
| Business details (phone, WhatsApp, email, address, currency, slogan, site URL) | `src/config/site.ts` |
| Catalogue, brands, categories, skin concerns, delivery options | `src/data/products.ts` (prices are whole KES) |
| Money formatting (KES now; USD/EUR later) | `src/lib/money.ts` |
| WhatsApp links and the order message | `src/lib/whatsapp.ts`, `src/pages/Cart.tsx` |
| Security headers, SPA routing, caching | `vercel.json` |
| Image licences | `docs/image-credits.md` |

## Stack and commands

Vite 7, React 18, TypeScript (strict), Tailwind 3, React Router 7, framer-motion, lucide-react, sonner. Node 22.

- `npm run dev` (http://localhost:8080), `npm run build`, `npm run preview`, `npm run typecheck`, `npm run lint`.
- No backend yet: orders are a pre-filled WhatsApp message to the store. The Phase 2 backend recommendation is in `docs/archive/2026-10-21-full-review.md` — it was designed for Nigeria/Paystack and must be re-checked for Kenya (M-Pesa) before building.

## House rules

The owner is legally cautious and the brand promise is "genuine". Follow these everywhere:

- **Honesty:** no fake reviews, ratings, customer counts, urgency ("limited time"), or discounts that aren't in the data. Don't state anything the owner hasn't confirmed (same-day dispatch, return windows, "experts", "authorised distributors", years in business). "100% genuine" is the owner's core promise and is allowed.
- **Images:** self-hosted only, each with its licence recorded in `docs/image-credits.md`. No identifiable people without a signed release. Never show other brands' products or logos. Product photos must be the owner's own photos of the real stock; until then use the designed placeholders.
- **Words:** never "whitening" or "lightening"; say "dark spots", "even tone".
- **Brands:** brand names as plain text, not their logos.
- **Accessibility (WCAG AA):** text contrast ≥ 4.5:1 (gold is decorative only — never gold text, never white text on gold), labels, keyboard access, ≥ 44px tap targets, respect reduced motion.
- **Performance:** shoppers are on mid-range Android phones over mobile data. Keep bundles small, lazy-load images, animate only transform/opacity, no WebGL or heavy canvas effects. One approved exception: the hero headline's "rack focus" blur (≤ 6 px, off under reduced motion and on low-power devices). Motion style and timings: `docs/archive/2026-10-25-motion-taste-research.md` and `src/lib/motion.ts`.
- **Permission:** don't push to `main`, publish, or change accounts or settings without the owner's go-ahead. Redesigns go to a preview link first.

## Brand

- Name: **Kito Beauty** (kito = gem in Swahili). Tagline "Genuine skincare".
- Slogan: "Trust what you put on your skin." / "Genuine skincare, delivered across Kenya."
- Palette (sampled from the owner's reference photo): leaf green `#2F5228` (primary), nude `#F1DECD`, gold `#E9C37D` / `#B88A3E` (decor only), white. Tokens live in `src/index.css` and `tailwind.config.ts`.
- Fonts: Playfair Display (headings) and DM Sans (body), self-hosted via @fontsource.
- Logo: a B inside a bigger K, built from Playfair Display outlines (SIL Open Font License) — `src/components/brand/Logo.tsx`.
- Delivery: free in Nairobi CBD; Pickup Mtaani agents countrywide (agent fee confirmed on WhatsApp).
- Temporary contacts: WhatsApp/phone 0715 913 075, email ckmurage44@outlook.com.

## How the owner likes to work

- **Sonnet agents build, Opus supervises.** Split work by file ownership so parallel agents never edit the same file; Opus reviews every diff, tests on desktop and phone sizes, then publishes. Give easy or mechanical subtasks to Sonnet.
- Keep the owner updated in plain language and show progress (Terminal panel, progress board).
- The owner reviews on a phone: send preview links, not screenshots of code.

## Keeping the archive

Context from earlier sessions must stay findable. After each work session:

1. Add `docs/history/YYYY-MM-DD.md`: what changed (with commit hashes), decisions and why, what was tested, open questions.
2. Update the rolling summary at the top of `docs/history/README.md`.
3. Add lasting decisions to `docs/decisions.md`.
4. Save any large research or agent output to `docs/archive/` — temporary folders get deleted.
5. Update the task status on the progress board.
