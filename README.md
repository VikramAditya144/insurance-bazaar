# Insurance Bazaar

A landing page for a premium insurance marketplace — designed to feel calm, trustworthy, and significantly better than what the category usually offers.

## Stack

- Next.js 15 · React 19 · TypeScript
- Tailwind CSS 3
- Framer Motion 11
- Inter (with `-apple-system` / SF Pro fallback)

## Running locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Production build

```bash
npm run build
npm start
```

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx         Root layout, fonts, metadata, viewport
│  ├─ page.tsx           Composes the landing page + JSON-LD
│  └─ globals.css        Design tokens, glass utilities, motion
├─ components/
│  ├─ Nav.tsx            Glass nav with mobile sheet
│  ├─ Logo.tsx           Shield wordmark
│  ├─ Button.tsx         Primary / secondary / ghost pill buttons
│  ├─ SectionHeading.tsx Reusable eyebrow + display heading
│  └─ CrystalShield.tsx  Hero centerpiece (Shield + Aurora)
└─ sections/
   ├─ Hero.tsx
   ├─ Comparison.tsx
   ├─ Why.tsx
   ├─ HowItWorks.tsx
   ├─ Trust.tsx
   ├─ Products.tsx
   ├─ Testimonials.tsx
   ├─ FinalCTA.tsx
   └─ Footer.tsx
```

## Design notes

- **Color**: white canvas, deep `#0A2540` trust ink, `#007AFF` accent used sparingly.
- **Typography**: Inter (variable, opsz axis) with SF Pro fallback chain. Hero is oversized and tight-tracked.
- **Motion**: only smooth fades, soft float, scroll-driven timeline. Reduced motion is respected globally.
- **Centerpiece**: the Crystal Shield is a hand-built SVG with a refraction gradient, an etched check, and a slowly rotating conic halo, wrapped by a multi-blob Aurora. Built to feel like a singular icon for the brand.

## Accessibility

- Skip-to-content link
- Focus-visible rings on every interactive
- Mobile menu has `aria-expanded`
- `prefers-reduced-motion` disables animation
- Color contrast verified for body, muted, and inverted surfaces
