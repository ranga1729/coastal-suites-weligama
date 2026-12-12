# Mobile responsive QA checklist (Coastal Suites)

## Phase 0 baseline / guardrails

### Breakpoint targets (test portrait + short landscape)
- 320px (small phone, e.g. iPhone SE / 320x568)
- 375px (iPhone mini/SE class)
- 390px (common iPhone / Android)
- 430px (large phone)
- 768px (tablet portrait)
- 1024px (tablet landscape / small desktop)
- 1280px (desktop)

Short-landscape sanity checks: 568x320, 667x375, 844x390.

### CTA route decision (P0)
- **Decision:** No `/contact` page exists. Primary "contact/availability" CTAs now point to `/#plan-your-stay` (home "Plan your stay" section) which contains Booking.com, Airbnb suite selector, WhatsApp, email, and social links.
- **Rationale:** Works from home + gallery, no dead-end 404, keeps real booking/contact actions one tap away on mobile, no new route/data required.
- **Follow-up:** If a dedicated contact page is wanted later, create `app/contact/page.tsx` and re-point CTAs; also decide `/blog` nav behavior (currently no route).

### Before screenshots (baseline)
Stored in `docs/qa/mobile-baseline/`:
- `home-390-viewport.png` (390x844)
- `home-320-viewport.png` (320x568)
- `gallery-390-viewport.png` (390x844)
- `gallery-320-viewport.png` (320x568)

> Note: viewport captures (above-the-fold). Capture full-section screenshots per phase during manual QA (hero, about/plan, map, host, CTA, footer, gallery grid/lightbox).

## Per-phase QA (run after each phase)

### Automated
- [ ] `npm run lint` passes
- [ ] `npm run build` passes (type-check gate / prerender)

### Global mobile checks
- [ ] No horizontal page scroll at 320/375/390/430px
- [ ] Text readable (no overflow/clipped copy)
- [ ] Tap targets >= 44x44px for primary actions
- [ ] Focus-visible states present on interactive controls
- [ ] Anchor jumps land below fixed header
- [ ] `prefers-reduced-motion` respected (no forced parallax/autoplay/lift)

### Home (`/`)
- [ ] **Hero:** headline/subtitle/CTA/controls visible with no overlap at 320x568 and 390x844
- [ ] **Hero CTA:** Booking/Airbnb buttons tappable; popover stays in viewport
- [ ] **About:** metric strip readable at 320px; collage not crowding text
- [ ] **Floor plan:** suite selection works by tap; details readable on mobile; legend/instructions touch-appropriate
- [ ] **Map:** map loads, no scroll trap; copy/open-map actions usable
- [ ] **Host:** text readable (no awkward justify rivers), CTA works
- [ ] **Main CTA / Plan your stay:** booking + WhatsApp/email/social actions easy to tap
- [ ] **Footer:** links tappable, no overflow, email wraps

### Gallery (`/gallery`)
- [ ] Page title not hidden under fixed header
- [ ] Sticky filter aligned below header; filters usable one-handed
- [ ] Grid/cards readable on touch (no hover-only caption)
- [ ] Lightbox opens/closes, nav works, body scroll handled, safe on short landscape

### Manual device sanity
- [ ] Chrome/Edge mobile emulation (320/390/430)
- [ ] iOS Safari (real device if available)
- [ ] Android Chrome (real device if available)
- [ ] Short landscape check
