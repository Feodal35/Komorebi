<div align="center">
  <img src="docs/banner.svg" alt="Komorebi Roast — Where craft becomes ritual" width="1280" />

  # Komorebi Roast

  **A cinematic digital experience for a Japanese-inspired specialty coffee brand.**

  ![React](https://img.shields.io/badge/React-19-202020?style=flat-square&logo=react)
  ![TypeScript](https://img.shields.io/badge/TypeScript-5.8-202020?style=flat-square&logo=typescript)
  ![Vite](https://img.shields.io/badge/Vite-6-202020?style=flat-square&logo=vite)
  ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-202020?style=flat-square&logo=tailwindcss)
  ![Motion](https://img.shields.io/badge/Motion-12-C5A36B?style=flat-square)
  ![Status](https://img.shields.io/badge/Status-Frontend_Concept-C5A36B?style=flat-square)

  [Overview](#overview) · [Experience](#experience) · [Technology](#technology) · [Getting Started](#getting-started) · [Project Structure](#project-structure)
</div>

## Overview

Komorebi Roast explores the intersection of artisan coffee, Japanese design philosophy and immersive digital storytelling. Built as a Turkish-language brand website concept, it uses editorial typography, restrained brass accents, cinematic imagery and scroll-driven animation to turn a product showcase into a visual ritual.

## Experience

- **Cinematic entrance** — animated preloader and split typography hero with scroll-linked transitions.
- **Signature visual** — layered parallax, rotating visual elements, ambient light and atmospheric textures.
- **Horizontal storytelling** — scroll-driven panels presenting the coffee craft and ritual.
- **Coffee collection** — editorial product cards for Shizuka, Komorebi and Moeru, including tasting notes.
- **Origin and sanctuary** — brand storytelling inspired by Japanese Ma philosophy.
- **Smooth navigation** — Lenis scrolling, anchor navigation, animated shopping bag drawer and legal dialogs.
- **Responsive layout** — adaptive typography and grids designed for different screen sizes.

## Design Language

| Token | Color |
|---|---|
| Deep espresso | `#0A0908` |
| Matte black-brown | `#11100F` |
| Roasted bean | `#1A1614` |
| Polished brass | `#C5A36B` |
| Warm cream | `#FDFAF5` |
| Soft beige | `#E5E0D8` |

Typography pairs Cormorant Garamond with Inter. Motion is integrated into the narrative rather than treated as decoration.

## Technology

| Technology | Role |
|---|---|
| React 19 | Component-based interface |
| TypeScript 5.8 | Typed application code |
| Vite 6 | Development server and production bundling |
| Tailwind CSS 4 | Styling and design tokens |
| Framer Motion 12 | Scroll transforms, transitions and interaction |
| Lenis | Smooth scrolling |
| Lucide React | Interface icons |

## Getting Started

Requires Node.js and npm.

```bash
git clone https://github.com/Feodal35/Komorebi.git
cd Komorebi
npm ci
npm run dev
```

Open `http://localhost:3000`.

The original AI Studio project includes a `.env.example` template for `GEMINI_API_KEY` and `APP_URL`. The visible website components do not require an AI service for their core presentation. Do not add real secrets to a public frontend build: the current Vite configuration can substitute the Gemini key into client code if referenced. Move any future privileged API integration to a server-side endpoint.

[Open original AI Studio project](https://ai.studio/apps/0c05d3e4-9044-47f1-a062-eb4f1bb9c769)

### Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run lint` | Run TypeScript checks |
| `npm run build` | Generate production bundle in `dist/` |
| `npm run preview` | Preview production build |

## Project Structure

```text
Komorebi/
├── docs/
│   └── banner.svg
├── src/
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── SignatureVisual.tsx
│   │   ├── ProcessHorizontal.tsx
│   │   ├── Collection.tsx
│   │   ├── Origin.tsx
│   │   ├── Sanctuary.tsx
│   │   ├── Substance.tsx
│   │   ├── SmoothScroll.tsx
│   │   ├── Preloader.tsx
│   │   ├── Nav.tsx
│   │   ├── Footer.tsx
│   │   ├── LegalModal.tsx
│   │   └── Quote.tsx
│   ├── lib/utils.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Project Status

Komorebi Roast is a frontend brand experience concept. The shopping bag and newsletter interface are presentation elements, not a verified commerce or subscription backend. Checkout, payment processing and production integrations are outside the documented scope. Photography and grain textures currently reference external resources; fonts are loaded through Google Fonts. Review asset permissions and accessibility before production deployment.

## Author

Developed by [Feodal35](https://github.com/Feodal35).

<div align="center">
  <sub>Komorebi Roast · Artisanal Alchemy · Digital Craft</sub>
</div>
