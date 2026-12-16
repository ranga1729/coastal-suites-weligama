# AGENTS.md

## Commands
- Use `npm` (`package-lock.json` is present; no other lockfile).
- `npm run dev` - Next.js dev server at http://localhost:3000
- `npm run build` - production build; also the only configured TypeScript/type-check gate (`tsconfig.json` has `strict`/`noEmit`; there is no `typecheck` script)
- `npm run lint` - ESLint 10 flat config (`eslint.config.mjs`); focused lint: `npx eslint <path...>`
- `npm run start` - serve the production build
- No test script/framework and no CI workflow files are configured.

## Local setup / environment
- `.env*` is gitignored. `/calendar` requires all six `SUITE_{1,2,3}_{AIRBNB,BOOKING}_ICAL_URL` vars as valid http(s) URLs or `IcalEnvSchema` throws (`lib/ical-service.ts`).
- iCal fetches are cached (`"use cache"`, 15-min revalidate, tag `ical-availability`). One OTA source failing degrades that suite to `partial`/`error` instead of failing the whole map.
- Google map rendering reads `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`; the external Maps link comes from `PROPERTY_LOCATION.googleMapsUrl` in `data/data.ts`.

## Architecture / flow
- `app/layout.tsx` loads fonts/analytics and renders fixed `Header`/`Footer`. `/` composes Hero, About, map, Host, and `MainCtaSection`; `/gallery` also uses `MainCtaSection`.
- `/calendar` does not render `MainCtaSection`; its contextual inquiry actions live in `components/availability/availability-inquiry-actions.tsx` and are driven by `lib/availability-inquiry.ts` plus buttons that accept an `href` override. Build prefilled WhatsApp/Booking/Airbnb URLs in the lib, not in leaf components.
- `/calendar` URL params (`checkIn`, `checkOut`, `guests`, `suite`) are the source of truth for the active search. `AvailabilityWorkspace` parses them with schemas from `types/availability.ts`, evaluates dates in pure `lib/availability-engine.ts`, and server-syncs iCal in `lib/ical-service.ts`.
- Availability intervals are half-open `[checkIn, checkOut)`: checkout morning is available for the next check-in. Preserve this invariant in both `ical-service.ts` and `availability-engine.ts`.
- Keep runtime-only values behind the `/calendar` partial-prerender boundary: `app/calendar/page.tsx` calls `await io()` before `new Date()` and `getAllSuitesAvailability()`.
- `data/data.ts` + `types/types.ts` are the content/type source of truth; `types/availability.ts` derives suite IDs/schemas from `VILLA_SUITES`. Asset paths in `data/data.ts` must match `public/` exactly. `README.md` is the default create-next-app template, not product docs.

## Conventions / gotchas
- `DESIGN.md` is the brand source of truth ("Sunlit Coastal Sanctuary"). Use CSS vars from `app/globals.css` (e.g. `bg-(--bg-canvas)`, `text-(--text-primary)`) instead of hard-coded hex. `app/layout.tsx` loads Inter/Geist Mono; `--font-serif` is the display stack.
- `components.json`: shadcn style `radix-vega`, RSC, lucide, CSS vars. `lib/utils.ts` re-exports `cn` from package `cn`; existing UI code imports `Slot` from `radix-ui` - follow the local pattern when editing/adding shadcn components.
- `next.config.ts`: `cacheComponents: true`, `partialPrefetching: true`, `experimental.agentFeedback: true`, and a Turbopack rule mapping `*.css` to `@tailwindcss/turbopack` (Tailwind v4). Keep changes consistent.
- `components/image-carousel.tsx` is a client component with an SSR/static first-slide fallback; preserve a no-runtime-error first render (Swiper mounts client-side only).
- Hero is full-viewport (`min-h-svh`) under a fixed `Header`. Header is transparent at top over the hero, then frosted on scroll/hover; mobile nav uses `components/ui/sheet.tsx`.
- `components/property-location-map.tsx.tsx` is the real filename (double extension) but is imported as `@/components/property-location-map.tsx`; confirm before renaming/moving.
- There is no `app/contact` route; generic contact CTAs target `/#plan-your-stay`. `@/*` maps to the repo root (`tsconfig.json`). Repo-local skills live in `.opencode/skills/`.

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

