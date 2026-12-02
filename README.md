# MAISON AURA: Immersive Fragrance Experience

A cinematic, scroll- and gesture-driven website for **MAISON AURA**, a fictional luxury perfume brand. Six fragrances, six visual worlds, one continuous experience. The site evokes scent through imagery, motion and storytelling.

> Concept project built for portfolio purposes. The brand, products and copy are fictional. There is no real checkout, backend or payment flow.




---

## Highlights

- **Six fragrance worlds**: each with its own palette, background, bottle and particle layer (Rose Éternelle, Ocean Mist, Golden Amber, Velvet Oud, Citrus Soleil, Jardin Secret).
- **Full-screen hero**: floating bottle, editorial typography, notes and a 01-06 collection index. Switch fragrances with arrow keys, drag, swipe or on-screen controls, and the whole scene transforms.
- **Choreographed transitions**: a GSAP timeline per change (exit, background crossfade, bottle reveal, text animation, staggered particles). Transitions are interrupt-safe, so rapid input never causes overlapping animations.
- **Scroll storytelling**: collection tiles, animated top/heart/base notes and a brand story reveal using ScrollTrigger.
- **Restrained motion design**: subtle pointer parallax on desktop, with touch gestures that never block normal page scrolling.
- **Accessibility and performance**: keyboard controls, ARIA labels, `prefers-reduced-motion` fallbacks, preloaded next scene, lazy-loaded below-the-fold assets and local optimized images.

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| Animation | GSAP, ScrollTrigger, Lenis (optional smooth scrolling) |
| Asset creation |  Higgsfield  |

## How It Was Built

1. **Art direction**: defined six fragrance moods, palettes and a consistent bottle, lighting and camera style.
2. **Asset pipeline**: generated transparent bottle PNGs, 16:9 backgrounds and particle overlays with Higgsfield , then optimized them locally. No live generation at runtime and no API keys in frontend code.
3. **Implementation**: a data-driven fragrance array feeds reusable components, so adding a seventh fragrance means adding one data entry and three images.
4. **Motion**: one GSAP timeline per transition, with kill/queue logic to prevent overlaps.
5. **Testing**: checked all six transitions, mobile gestures, navigation and console errors.

AI tools were used for asset generation and code assistance. Art direction, structure, review, debugging and final decisions are my own.

## Project Structure

```
.
├── public/
│   ├── bottles/        # transparent bottle PNGs (one per fragrance)
│   ├── backgrounds/    # 16:9 campaign backgrounds
│   ├── particles/      # transparent petals, droplets, smoke, leaves
│   └── videos/         # optional atmospheric loops
├── src/
│   ├── app/            # Next.js app routes and layout
│   ├── components/     # Hero, Collection, Notes, Story, Footer, etc.
│   └── data/           # typed fragrance array
└── README.md
```

> Adjust this tree to match your actual folders.

## Asset Naming

Assets are mapped by slug. Each fragrance needs one file in each folder:

| Fragrance | Slug |
| --- | --- |
| Rose Éternelle | `rose-eternelle` |
| Ocean Mist | `ocean-mist` |
| Golden Amber | `golden-amber` |
| Velvet Oud | `velvet-oud` |
| Citrus Soleil | `citrus-soleil` |
| Jardin Secret | `jardin-secret` |

Example: `bottles/rose-eternelle.png`, `backgrounds/rose-eternelle.jpg`, `particles/rose-eternelle.png`.

## Getting Started

Requirements: Node.js 18+.

```bash
# install dependencies
npm install

# start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
# production build
npm run build
npm start
```

## Controls

| Input | Action |
| --- | --- |
| Left / Right arrow | Previous / next fragrance |
| Drag or swipe | Change fragrance |
| Prev / Next buttons | Change fragrance |
| Collection tiles | Jump to a fragrance |



## What I Learned

- Building interrupt-safe animation sequences with GSAP.
- Balancing cinematic visuals with performance (asset sizing, preloading, lazy loading).
- Designing motion that respects accessibility and reduced-motion preferences.
- Directing an AI-assisted asset workflow with consistent art direction.

## Roadmap

- Optional atmospheric video loops per fragrance
- Sound design toggle
- Additional fragrances through the data-driven setup

## Disclaimer

MAISON AURA is a fictional concept brand created for demonstration. Fragrance descriptions are evoked through visuals and copy only; no real products are sold.

