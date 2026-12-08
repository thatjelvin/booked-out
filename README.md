# Booktout

Premium marketing website for Booktout — a solo AI automation agency helping UK HVAC businesses stop losing jobs to missed calls and slow follow-up.

Every missed call, booked. Booktout texts missed callers within seconds and continues the conversation by text until the job is in the diary — built for UK heating, ventilation, air conditioning and plumbing businesses.

## Tech stack

- Next.js 16.4.3 App Router (Turbopack)
- React 19.3.0, TypeScript 5
- Tailwind CSS v4 (CSS variables via `@theme`)
- next/font/google: Instrument_Serif (display), Hanken_Grotesk (body/UI)
- Deployable to Vercel

## Design principles

- British English, sentence case, no hype words
- Honesty rules: no invented testimonials, logos, or stats; TODOs where proof is missing
- Custom video player: lazy-load, no autoplay, keyboard controls, 16:9 intrinsic aspect
- Prefers-reduced-motion disables animation

## Project structure

```
src/app/
  layout.tsx       — Root layout, fonts, metadata, viewport
  page.tsx         — Home page: Header, Hero, Problem, HowItWorks, DemoVideo,
                     WhatYouGet, FreePilot, FAQ, About, Footer + final CTA
  globals.css      — Tailwind v4 imports + @theme tokens + custom animations
src/components/
  Header.tsx       — Site header + navigation
  Hero.tsx         — Hero section + PhoneSequence client component
  Problem.tsx      — Problem section
  HowItWorks.tsx   — Three-step process
  DemoVideo.tsx    — Custom video player ("use client")
  WhatYouGet.tsx   — Core products + secondary capabilities
  FreePilot.tsx    — Free pilot offer + UK GDPR/consent
  FAQ.tsx          — Frequently asked questions
  About.tsx        — About the founder + contact links
  Footer.tsx       — Footer navigation
  PhoneSequence.tsx— Animated missed-call text-back sequence ("use client")
src/lib/
  config.ts        — Site configuration (booking URL, email, LinkedIn)
public/
  file.svg, globe.svg, next.svg, vercel.svg, window.svg  — Default SVGs (replace)
```

## Getting started

### Install dependencies

```bash
npm install
```

> On Windows, if `npm install` fails cleaning up `node_modules`, remove it manually first:
> ```powershell
> Remove-Item -Recurse -Force node_modules
> npm install
> ```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### Production build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## How to change copy

Edit the text directly in `src/components/` — each section is its own component. All user-facing copy lives in those component files.

### Site-wide config

`src/lib/config.ts` holds values used across multiple sections:

- `bookingUrl` — link for "Book a 15-minute call" / "Claim a free pilot" buttons
- `contactEmail` — email address for "Get in touch" and footer mailto link
- `linkedinUrl` — LinkedIn profile URL

Update these before deploying.

## How to swap the demo video

`src/components/DemoVideo.tsx` references three assets under `public/demo/`:

- `booktout-demo.mp4` — the video file (lazy-loaded, no autoplay)
- `poster.jpg` — poster frame shown before the video loads
- `booktout-demo.vtt` — WebVTT captions track

Replace these files with your own assets. The component gracefully degrades to a "Demo arriving soon" placeholder if the video fails to load.

## Environment variables

No runtime environment variables are required for the marketing site itself. If you later connect the booking flow to a backend, add variables to `.env.local` and prefix public-facing ones with `NEXT_PUBLIC_`.

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com).
3. Vercel detects Next.js automatically — no build command or output directory changes needed.
4. Add any environment variables in the Vercel project settings.
5. Deploy on every push to the default branch.

See the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Fonts

- **Instrument_Serif** — display headings (weight 400 only; Google Fonts only serves this weight for Instrument Serif)
- **Hanken_Grotesk** — body/UI text (weights 400, 500, 600)

Both are self-hosted by next/font with `display: "swap"`.

## Honesty / placeholders

The following items are placeholders and must be replaced with real content before launch:

- `/public/images/jelvin.jpg` — photo of the founder (About section)
- `/public/demo/booktout-demo.mp4` — demo video
- `/public/demo/poster.jpg` — demo video poster
- `/public/favicon.ico` — site favicon
- `/public/apple-touch-icon.png` — Apple touch icon
- `/public/images/og-image.jpg` — Open Graph image (1200×630)
- Testimonials, client logos, and results — currently absent by design (no invented proof)

See the TODO list in the project for the full inventory.

## British English

All copy uses British English spelling and sentence case. No hype words (e.g. "revolutionary", "game-changing", "AI-powered magic").
