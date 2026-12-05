# MAISON AURA

An editorial, frontend-only fragrance campaign showcase built with Next.js, React, TypeScript, Tailwind CSS and GSAP.

## Full-stack setup

Create a PostgreSQL database with Neon, Supabase, or another PostgreSQL provider. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to the database connection string. Never commit `.env.local`.

Install dependencies, create the database tables, and seed the six Maison Aura fragrances:

```bash
npm install
npx prisma migrate dev --name init
npm run db:seed
```

The fragrance API is available at `/api/fragrances` and `/api/fragrances/[slug]`. If the database/API is unavailable, the showcase falls back to its bundled fragrance data.

Stage 2 adds credentials authentication at `/account`, hashed passwords, JWT sessions through Auth.js, and protected wishlist routes at `/api/wishlist`. Set `NEXTAUTH_SECRET` and `NEXTAUTH_URL` in `.env.local`. The account and wishlist features require the Prisma migration and seeded database.

Stage 4 adds a persistent authenticated cart, server-side coupon and total validation, atomic stock decrement, Razorpay test checkout, and Cash on Delivery. Set `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` in `.env.local`. Checkout is explicitly demo-only; never use live keys.

```bash
npx prisma migrate deploy
npm run dev
```

For webhook testing, configure Razorpay's test-mode webhook URL as `/api/razorpay/webhook` and use the signing secret in `RAZORPAY_WEBHOOK_SECRET`. The checkout drawer loads Razorpay's hosted test checkout and supports COD without any real payment capture.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deployment

The project is ready for deployment on Vercel or any Node 20 host. Use `npm run build` to validate a production build and `npm run start` to serve it locally.

## Asset mapping

The typed fragrance data lives in `app/page.tsx`. Each fragrance maps to:

- `bottles/<slug>.png` — transparent bottle cutout
- `backgrounds/<slug>.jpg` — 16:9 campaign scene
- `particles/<slug>.png` — transparent atmosphere overlay

The six bottle assets are present and local. The app falls back to a restrained placeholder whenever an image is unavailable.

## Missing assets

At the time this README was generated, all 12 background and particle files are missing:

- `backgrounds/rose-eternelle.jpg`, `backgrounds/ocean-mist.jpg`, `backgrounds/golden-amber.jpg`, `backgrounds/velvet-oud.jpg`, `backgrounds/citrus-soleil.jpg`, `backgrounds/jardin-secret.jpg`
- `particles/rose-eternelle.png`, `particles/ocean-mist.png`, `particles/golden-amber.png`, `particles/velvet-oud.png`, `particles/citrus-soleil.png`, `particles/jardin-secret.png`

No API keys are used or exposed in the frontend. Shopping language is intentionally labeled as a demo/concept experience.

## Stage 7 polish

The app includes a dynamic product sitemap at `/sitemap.xml`, robots rules, page metadata/Open Graph defaults, a branded not-found page, keyboard focus-visible states, loading/error boundaries, and reduced-motion support. Set `NEXTAUTH_URL` to the public site URL in production so metadata and sitemap links use the correct domain.

Before deployment, run:

```bash
npm run build
npm run start
```
