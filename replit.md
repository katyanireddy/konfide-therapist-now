# Konfide

A same-day mental health therapy booking platform for Indian students and young working professionals.

## Run & Operate

- `npm run dev` (from `artifacts/konfide`) — run the Konfide frontend (port 24115)
- `npm run dev` (from `artifacts/api-server`) — run the API server (port 8080)
- `npm run typecheck` — full typecheck across all packages
- `npm run build` — typecheck + build all packages
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- npm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19, Vite 7, Tailwind CSS 4, shadcn/ui, framer-motion
- Fonts: Cormorant Garamond (headings) + DM Sans (body)
- Routing: wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod, drizzle-zod
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/konfide/` — React frontend (Konfide website)
- `artifacts/api-server/` — Express API server
- `artifacts/konfide/src/pages/` — all 7 pages (Home, FindTherapist, TherapistProfile, Booking, Pricing, About, ForCorporates)
- `artifacts/konfide/src/components/shared/` — Navbar, Footer, Decorations, TherapistCard
- `artifacts/konfide/src/data.ts` — all static therapist/review data
- `artifacts/konfide/src/index.css` — theme variables + Google Fonts import

## Architecture decisions

- Package manager switched from pnpm to npm; workflows run `npm run dev` directly from each artifact directory
- All `catalog:` references replaced with explicit version numbers in each package.json
- `workspace:*` replaced with `*` for cross-package references
- Konfide is a static frontend site — no API calls, all data hardcoded in `src/data.ts`
- Botanical decorations (BotanicalLeaf, FloatingCircle) are inline SVG/CSS components reused across all pages

## Product

Multi-page therapy booking website with: Home landing page, therapist discovery + filtering, therapist profiles, 3-step booking wizard, pricing plans, about page, and corporate/B2B page.

## User preferences

- Use npm (not pnpm) as the package manager
- Do not change the design — the visual language (lavender palette, Cormorant Garamond, botanical decorations) is locked in

## Gotchas

- Workflow commands run from *within* each artifact directory, so use `npm run dev` not `npm run dev --workspace=...`
- Google Fonts `@import url(...)` must be the very first line of `index.css` before `@import "tailwindcss"`
- `catalog:` version specifiers are pnpm-only — use explicit version strings with npm
