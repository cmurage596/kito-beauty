# Image credits and image rules

Every third-party image used by the Kito Beauty store is recorded here, with where it came from and
the licence it is under. If you add an image, add it to this file in the same change.

Last updated: 2026-10-25

## Third-party images

### Hero photo (home page, About page, social preview)

| | |
| --- | --- |
| Subject | Facial oil, gel and cream swatches on a nude background, with green leaves. No people, no brands visible. |
| Photographer | ibnu ihza (@mahendra_10) |
| Source page | https://unsplash.com/photos/g6q3lFAe3kA |
| Unsplash image id | `photo-1748543668676-ea8241cb3886` |
| Licence | [Unsplash License](https://unsplash.com/license): free to use, including commercially, with no permission or attribution required (credit is appreciated). The licence does not allow selling unaltered copies of the photo or building a competing photo service from it. |
| Downloaded | 2026-10-25 |
| Original size | 2400 x 1371 px |
| Files in this repo | `public/images/hero/kito-hero-800.webp`, `kito-hero-1200.webp`, `kito-hero-1600.webp`, `kito-hero-2400.webp` and `kito-hero-1600.jpg` (resized, re-compressed copies of the original); `public/og-image.jpg` (social preview image made from the same photo) |
| Used on | Home page hero; About page ("Who We Are" section); the preview shown when a link to the store is shared (`public/og-image.jpg`) |
| Credit on the site | Linked in the footer ("Photos: ibnu ihza / Unsplash, …"), although the licence does not require it |

### Hero slideshow photos (home page, added 2026-10-25)

The owner asked for the hero to rotate through five photos every 10 seconds (`src/config/heroSlides.ts`).
Slide 1 is the flatlay above. Files are resized, re-compressed landscape crops (2400 x 1371) in
`public/images/hero/hero-<id>-{800,1200,1600,2400}.webp` and `hero-<id>-1600.jpg`. All were downloaded on
2026-10-25 and are credited in the footer.

| Slide | Subject | Photographer | Source page | Licence | People |
| --- | --- | --- | --- | --- | --- |
| `profile` | Woman in profile with a braided ponytail on a golden background | Jessica Felicio (@jekafe) | https://unsplash.com/photos/QS9ZX5UnS14 (image `photo-1527203561188-dae1bc1a417f`) | Unsplash License | **Identifiable person** |
| `hand-jar` | Hand holding an open jar of white cream (unbranded) | Leighann Blackwood | https://unsplash.com/photos/lIi4yy4_vN8 (image `photo-1693004926638-d2e47d705229`) | Unsplash License | Hand only |
| `afro` | Woman with an afro and glowing skin, hands framing her face | Good Faces Agency (@goodfacesagency; "Raissa for Good Faces Agency") | https://unsplash.com/photos/62wQhEghaw0 (image `photo-1632765866070-3fadf25d3d5b`) | Unsplash License | **Identifiable person** |
| `eucalyptus` | Unbranded white bottles, a jade roller and eucalyptus in a glass vase | Cup of Couple | https://www.pexels.com/photo/bathroom-accessories-with-green-roller-8015898/ | [Pexels License](https://www.pexels.com/license/) | None |

**About the two photos with faces.** Free licences cover the photographer's copyright, not the person
pictured. Unsplash says contributors agree they have model releases but it can't check uploads or guarantee
them; neither page above mentions a release. Pexels and good practice also forbid implying that people
pictured endorse a product. So: never put these photos next to a specific product or a results claim, and
ask both photographers (Unsplash profile "Message" button) for written confirmation of a model release for
commercial use. If either can't confirm, swap that slide for a face-free photo — it is one entry in
`src/config/heroSlides.ts`.

## Other image files in the repo (not third-party photos)

| File | What it is |
| --- | --- |
| `public/favicon.svg`, `public/apple-touch-icon.png` | The shop's own browser and phone home-screen icons, made for this project. |
| `public/placeholder.svg` | A generic grey picture-icon placeholder that came with the original project template. It contains no photo, and nothing on the site uses it, so it can be deleted. |

## Product images

Product cards, product pages and the cart currently show a designed placeholder, not a photograph:
a soft nude tile with a gold line drawing of the product type (pump bottle, dropper bottle, jar,
tube or tall bottle) and the brand name. It is drawn by `src/components/products/ProductImage.tsx`.

The earlier stock photos were removed because most of them showed other brands' products under our
product names, one showed a person's face, and two links were broken.

The placeholders stay until the owner photographs the real stock. To add a product photo:

1. Photograph the real item you sell, in your own photo, with nothing else identifiable in the shot
   (no other brands, no people).
2. Save it as a square image, about 800 x 800 px, as WebP or JPG, in `public/images/products/`
   (for example `public/images/products/cerave-hydrating-cleanser.webp`).
3. In `src/data/products.ts`, set `image: "/images/products/cerave-hydrating-cleanser.webp"` on that
   product. The product card, product page, cart and the product's share preview pick it up
   automatically.
4. Add a row to the table below.

| Product | File | Photographer | Date | Licence |
| --- | --- | --- | --- | --- |
| (none yet) | | | | |

## House rules

- Only self-hosted images: files in the repo under `public/`. Do not link to images on other sites;
  the Content Security Policy in `vercel.json` only allows images from the store itself.
- Every third-party image needs its licence recorded in this file (source page, creator, licence, date).
  Images copied from other websites (brand sites, retailers, social media, search results) are not
  licensed for our use, so do not use them.
- No identifiable people (anyone whose face can be recognised) without a signed release from that person.
- No other brands' logos, packaging or products. A product photo must show the real item we sell.
