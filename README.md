# MAISON AURA

An editorial, frontend-only fragrance campaign showcase built with Next.js, React, TypeScript, Tailwind CSS and GSAP.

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
