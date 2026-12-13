# AGENTS.md

## Commands (npm / package-lock.json)
- `npm run dev` - Next.js dev server (http://localhost:3000)
- `npm run build` - production build; also the only configured TypeScript/type-check gate
- `npm run start` - serve production build
- `npm run lint` - runs `eslint` (ESLint 10 flat config: `eslint.config.mjs`)
- Focused lint: `npx eslint components/hero.tsx` (or any path/glob)
- No test script or test framework is configured.

## Project shape (single Next.js app)
- `app/` - App Router: `layout.tsx` loads fonts/analytics and renders fixed `Header`/`Footer`; `page.tsx` composes `Hero`, `AboutSection`, `PropertyLocationMap`, `HostSection`, `MainCtaSection`. `app/gallery/page.tsx` is the gallery route. `app/calendar/page.tsx` is the live-availability route (partial prerender: static shell + request-time OTA sync); its UI lives in `components/availability/`, server iCal sync in `lib/ical-service.ts`, pure matching in `lib/availability-engine.ts`, and shared types/schemas in `types/availability.ts`. The calendar route ends with the shared `MainCtaSection` (booking platforms, WhatsApp/email, social links).
- `components/` - feature components; `components/ui/` is for shadcn/ui primitives (`components.json`: style `radix-vega`, RSC, `lucide` icons). Reusable booking CTAs live in `components/booking-com-button.tsx` and `components/airbnb-button.tsx` (uses `components/airbnb-room-selector.tsx`).
- `data/data.ts` + `types/types.ts` - single source of truth for nav/carousel/suites/gallery/location/contact/social/developer content and shared types; update both when changing content shape.
- `public/` holds static assets (`carousel-images/`, `gallery/`, `logo/`, `owner/`, `rental-platforms/`, `social-media/`, etc.). `@/*` maps to repo root (`tsconfig.json`).

## Design / code conventions
- `DESIGN.md` is the brand source of truth ("Sunlit Coastal Sanctuary"). Prefer it over ad-hoc colors.
- Tokens are CSS vars in `app/globals.css` (`--bg-canvas`, `--text-primary`, `--accent-primary`, etc.) mapped to shadcn semantic vars. Use tokens (e.g. `bg-(--bg-canvas)` / `text-(--text-primary)`) instead of hard-coded hex values.
- Fonts: Inter (`--font-sans`) and Geist Mono (`--font-geist-mono`) load in `app/layout.tsx`; `--font-serif` is the display stack in `app/globals.css`.
- `lib/utils.ts` re-exports `cn` from package `cn` (`export { cn } from "cn"`). Existing UI code imports `cn` from `"cn"` and `Slot` from `"radix-ui"`; follow the local pattern when editing/adding shadcn components.

## Gotchas
- `next.config.ts`: `cacheComponents: true`, `partialPrefetching: true`, `experimental.agentFeedback: true`, and a Turbopack rule mapping `*.css` to `@tailwindcss/turbopack` (Tailwind v4). Keep changes consistent.
- No test framework/script is configured; `npm run build` is the type-check gate (this config has hit prerender issues with runtime-only values like `new Date()` in static pages).
- `components/image-carousel.tsx` is a client component with an SSR/static first-slide fallback; preserve a no-runtime-error first render (Swiper mounts client-side only).
- Hero is full-viewport (`min-h-svh`) under a fixed `Header`. Header is transparent at top over the hero, then becomes frosted on scroll/hover; mobile nav uses `components/ui/sheet.tsx`. Keep this behavior when editing header/hero.
- `components/property-location-map.tsx.tsx` is the real filename (double extension) but is imported as `@/components/property-location-map.tsx` in `app/page.tsx`; confirm before renaming/moving.
- There is no `app/contact` route; booking/contact CTAs point to the home `/#plan-your-stay` section (Booking.com, Airbnb, WhatsApp, email, social links). Use that target for new inquiry CTAs.
- Asset paths in `data/data.ts` must match `public/` exactly. `README.md` is the default create-next-app template (not product/spec). Repo-local skills live in `.opencode/skills/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

