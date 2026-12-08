# AGENTS.md

## Commands (npm / package-lock.json)
- `npm run dev` — Next.js dev server (http://localhost:3000)
- `npm run build` — production build (also the only configured type-check gate)
- `npm run start` — serve production build
- `npm run lint` — runs `eslint` (ESLint 10 flat config via `eslint.config.mjs`)
- Focused lint: `npx eslint components/hero.tsx` (or any path/glob)
- No test script or test framework is configured in this repo.

## Project shape (single Next.js app, not a monorepo)
- `app/` — App Router entrypoints: `layout.tsx` wraps global fonts + `Header`/`Footer`; `page.tsx` composes page sections (currently `Hero`).
- `components/` — page/feature components; `components/ui/` is for shadcn/ui primitives (see `components.json`, style `radix-vega`, RSC enabled, icons `lucide`).
- `data/data.ts` + `types/types.ts` — static content/config (nav items, carousel slides) and shared types; update both when changing content shape.
- `lib/utils.ts` re-exports `cn` from the `cn` package (`export { cn } from "cn"`). Existing UI code (e.g. `components/ui/button.tsx`) imports `cn` from `"cn"` and `Slot` from `"radix-ui"`; follow the local pattern when editing/adding shadcn components.
- `public/` — static assets (`public/carousel-images/`, `public/logo/`). `@/*` path alias maps to the repo root (`tsconfig.json`).

## Design & content sources of truth
- `DESIGN.md` is the brand/design reference ("Sunlit Coastal Sanctuary"). Prefer it over ad-hoc colors.
- Design tokens are defined as CSS variables in `app/globals.css` (`--bg-canvas`, `--text-primary`, `--accent-primary`, etc.) and mapped to shadcn semantic vars (`--background`, `--primary`, etc.). Use these tokens (e.g. `bg-[var(--bg-canvas)]`, `text-[var(--text-primary)]`) instead of hard-coded hex values.
- `app/layout.tsx` loads Inter (`--font-sans`) and Geist Mono (`--font-geist-mono`); `--font-serif` is a system-serif stack defined in `app/globals.css` (used for hero/display headings via `font-serif`).
- Repo-local skills live in `.opencode/skills/` (design/brand/ui-styling/ui-ux-pro-max etc.); use them when a task matches.

## Gotchas
- `next.config.ts` enables `cacheComponents: true`, `partialPrefetching: true`, and a Turbopack rule mapping `*.css` to `@tailwindcss/turbopack` (Tailwind v4). Keep config changes consistent with this setup.
- `components/image-carousel.tsx` is a client component with an SSR/static fallback for the first slide; preserve a no-runtime-error first render (it guards on mount / missing images).
- Hero is full-viewport (`min-h-svh`) and sits under a fixed `Header`. Header is transparent at top (over hero) and becomes frosted/scrimmed on scroll or hover; mobile nav uses `components/ui/sheet.tsx`. Keep this behavior when editing header/hero.
- Asset names in `data/data.ts` must match files in `public/` exactly (hero slides: `/carousel-images/slide_1.jpg`..`slide_3.jpg`).
- `README.md` is the default create-next-app template; do not treat it as product/spec documentation.
