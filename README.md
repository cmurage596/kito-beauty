# Annmed Surgicare Supplies — online store

Storefront for authentic skincare and cosmetics. Shoppers browse the catalogue, add items to a cart,
and send their order to Annmed on WhatsApp, where availability, delivery and payment are confirmed.

Built with Vite, React, TypeScript, Tailwind CSS and React Router. Hosted on Vercel.

## Run it locally

Requires Node.js 22.

```sh
npm install
npm run dev        # http://localhost:8080
```

Other scripts:

| Command             | What it does                                 |
| ------------------- | -------------------------------------------- |
| `npm run build`     | Production build into `dist/`                |
| `npm run preview`   | Serve the production build locally           |
| `npm run typecheck` | TypeScript check (strict mode)               |
| `npm run lint`      | ESLint                                       |

To test on a phone on the same Wi-Fi, run `npm run dev -- --host` and open the printed network address.

## Where things live

| What                                              | File                          |
| ------------------------------------------------- | ----------------------------- |
| Phone, WhatsApp number, email, address, hours     | `src/config/site.ts`          |
| Products, brands, categories, pickup points, delivery zones | `src/data/products.ts` |
| Cart (saved in the browser)                       | `src/context/CartContext.tsx` |
| WhatsApp order message                            | `src/pages/Cart.tsx`          |
| Security headers, caching, page routing on Vercel | `vercel.json`                 |

Prices in `src/data/products.ts` are whole Kenya shillings (for example `1270` is KES 1,270). The currency is set in `src/config/site.ts`.

## Deploying

Pushing to the `main` branch on GitHub deploys to production on Vercel. Other branches get preview
deployments. There are no environment variables yet.
