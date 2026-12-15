# MDI Informatique — Frontend Showcase

A production-quality, frontend-only e-commerce showcase for **MDI Informatique**, an Algerian computer hardware and gaming store based in Alger Centre.

> **Demonstration notice:** This is a business-proposal / portfolio demo. All prices, discounts, availability statuses, catalog items, form submissions and checkout steps are fictional. No orders, payments, accounts or messages are processed. No backend, database, external API or payment gateway is used.

## Stack

- Next.js 16 (App Router, Server Components by default) + TypeScript
- Tailwind CSS 4 + shadcn-style UI primitives built on Base UI (no Radix dependencies)
- Framer Motion for entrance, stagger, drawer and page transitions
- Zustand with `localStorage` persistence for cart, wishlist and theme
- React Hook Form + Zod for newsletter, contact and checkout previews
- React Icons + Lucide icons
- Local product photography in `public/images` (no external image dependency)

## Getting started

```bash
pnpm install
pnpm dev       # http://localhost:3000
pnpm build     # production build
pnpm start
pnpm lint
pnpm exec tsc --noEmit
```

The scripts use `--webpack` because Next.js 16 defaults to Turbopack, which has no native bindings on Android/arm64. Webpack works on every platform.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage: hero, categories, featured products, gaming showcase, why MDI, promotion, newsletter |
| `/shop` | Full catalog with filters, sorting, grid/list views and load more |
| `/categories` | Category index |
| `/categories/[slug]` | Category landing page with filtered products |
| `/product/[slug]` | Product detail with gallery, specs and related products |
| `/cart` | Cart with quantities, removal and estimated totals |
| `/checkout` | Clearly labelled interactive checkout **preview** |
| `/wishlist` | Locally persisted favorites |
| `/contact` | Business details, map placeholder and demo contact form |
| `/about` | Brand story and store information |

## Architecture

```
src/
  app/                 routes, global layout, loading, 404, page transitions
  components/
    ui/                Base UI-based primitives (button, badge, input, dialog, skeleton)
    layout/            announcement bar, header, mobile nav, footer, overlays
    shared/            logo, section heading, price, breadcrumbs, reveal animations
    home/              homepage sections
  features/
    products/          product card, grid, gallery, actions, quick view
    cart/              cart store, drawer, cart page view
    search/            live search dialog
    wishlist/          wishlist store and view
    shop/              filter/sort/view browser
    checkout/          demo checkout flow
    contact/           demo contact form
    newsletter/        demo newsletter form
  data/                centralized demo catalog and editorial imagery
  i18n/                French/Arabic dictionaries
  lib/                 formatting, navigation, localization, i18n helpers
  store/               Zustand stores
  types/               shared TypeScript types
```

## Notes for the store owner

- Brand identity uses the original MDI palette: black, white and lime green. Replace the typographic wordmark in `src/components/shared/brand-logo.tsx` with the official logo asset when available.
- Contact details come from the business card: 45 Rue Asselah Hocine, Alger Centre (en face l'APN); 020 11 16 12 / 0561 88 86 24; azerlab2011@live.fr.
- Social links in the footer are placeholders pointing to platform homepages; replace them with the store's official profiles.
- To connect a real backend later, replace the demo catalog in `src/data/catalog.ts` and the demo form handlers with API calls.
