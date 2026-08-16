# WZMB Group — Cinematic Rebuild

A premium, cinematic, 3D scroll-driven marketing site for **WZMB Group**
(Google Ads + WordPress agency, Kuala Lumpur), rebuilt as a static Next.js
export deployable on shared Plesk hosting (no Node server required).

- **Stack**: Next.js (App Router, static export), TypeScript, Tailwind CSS v4,
  React Three Fiber + drei (procedural 3D background), GSAP + ScrollTrigger
  (scroll-driven camera, reveals, magnetic hover), Lenis (smooth scroll),
  EmailJS (contact form — no backend needed).
- **Content**: all copy/pricing lives in `content/site-data.ts` — edit there,
  not in the components.
- **Design tokens**: dark cinematic palette + Space Grotesk/DM Sans, defined
  in `app/globals.css` under `@theme`.
- **Accessibility**: the 3D canvas is decorative only — all real content is
  server-rendered semantic HTML, and it's swapped for a static gradient under
  `prefers-reduced-motion` or when WebGL is unavailable.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in real values when you have them
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Building for production

```bash
npm run build
```

Produces a static `out/` folder — see **[DEPLOY.md](./DEPLOY.md)** for the
full Exabytes/Plesk upload walkthrough, plus how to wire up analytics,
EmailJS, and the WhatsApp number once you have those details.

## Project structure

```
app/                  Next.js App Router entry (layout, page, global styles)
content/site-data.ts  All copy, pricing tiers, and structured content
components/three/     The procedural 3D background scene (R3F)
components/sections/  Page sections (Hero, Pricing, Contact, ...)
components/ui/        Shared primitives (Button, GlassPanel, Reveal, ...)
lib/                  Small hooks/utilities (Lenis wiring, EmailJS, WebGL check)
```
