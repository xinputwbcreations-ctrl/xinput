# Xinput

Premium interactive studio site. React + Vite + TypeScript + Tailwind v4 + Motion.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
```

## Edit these first
| What | Where |
|---|---|
| Email, WhatsApp number, social links | `src/lib/config.ts` |
| Services, projects, process, "why" copy | `src/lib/content.ts` |
| Contact form backend | copy `.env.example` to `.env`, set `VITE_FORM_ENDPOINT` (e.g. a Formspree URL) |
| Colors / fonts | `src/styles/index.css` (`@theme`) and `index.html` (Google Fonts) |

## Structure
- `src/components/Animations` — `SplitText`, `Reveal`, `Counter`, `Loader`
- `src/components/Buttons` — `Button`, `Magnetic`
- `src/components/Hero/ParticleField.tsx` — canvas particle system (count scales with device, pauses off-screen, static when reduced-motion)
- `src/components/Cursor` — custom cursor (fine pointers only)
- `src/components/Animations/Spotlight.tsx` — spring-following glow; drop it inside any element
- `src/components/Terrain/WireTerrain.tsx` — wireframe terrain + sun (Contact section)
- `src/sections` — one file per page section

## Notes
- The contact form stays disabled until `VITE_FORM_ENDPOINT` is set, and it never pretends to save anything.
- Project cards are placeholders; add real case studies in `content.ts` (leave `href` empty until live).
- Hosting: any static host (Netlify, Vercel, Cloudflare Pages). Build output is `dist/`.
