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

Stage 4 adds Stripe test-mode checkout. Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` in `.env.local`. Checkout is explicitly demo-only and must use Stripe test cards. For local webhook testing:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Later checkout setup

Stripe will be added in a later stage. For local webhook testing after that stage is complete, install the Stripe CLI, run `stripe login`, then forward test events with:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Use Stripe test keys and test cards only. The checkout will be clearly labeled as demo-only.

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
