# Design System — Coastal Suites Weligama

## 1. Brand & Aesthetic Direction
- **Theme:** Sunlit Coastal Sanctuary (Ultra-Light Mode)
- **Mood:** Peaceful, airy, unhurried, warm, and tactile—evoking morning sunlight, whitewashed villa walls, warm sand, and coastal greenery.
- **Visual Principle:** Rely on tonal warmth and 1px hairline borders rather than heavy drop shadows or dark blocks.

---

## 2. Color Palette & Tokens

### Backgrounds & Surfaces (60%)
| Token | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | Sunlit Limewash | `#FCFBF7` | Primary page background |
| `--bg-surface` | Sea-Salt White | `#FFFFFF` | Elevated cards, booking bars, modals |
| `--bg-subtle` | Weligama Sand | `#F4EFE4` | Alternating sections, footer, image fallbacks |
| `--border-hairline` | Linen Thread | `#E6DFD1` | Card outlines, input borders, dividers |
| `--border-strong` | Warm Stone | `#C9C1B2` | Stronger dividers / emphasis borders where hairline is too light |

### Typography & Ink (30%)
| Token | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `--text-primary` | Volcanic Charcoal | `#181715` | Headings, navigation, primary body copy, button labels |
| `--text-secondary` | Driftwood Grey | `#57534A` | Subtitles, room descriptions, amenities |
| `--text-muted` | Coastal Pebble | `#8A8377` | Captions, placeholders, subtle metadata |

### Accents & Highlights (10%)
| Token | Name | Hex | Usage |
| :--- | :--- | :--- | :--- |
| `--accent-primary` | Morning Sun | `#F2B84B` | Primary CTAs, active pagination indicators |
| `--accent-hover` | Ceylon Ochre | `#D99B26` | Hover/active states for primary CTAs |
| `--accent-tint` | Frangipani Cream | `#FDF4DC` | Soft highlight badges, selected states |
| `--accent-botanical` | Bay Sage | `#3E6359` | Secondary eco/garden tags & availability status |
| `--accent-botanical-bg`| Seafoam Mist | `#EBF1EE` | Background tint for botanical/location pills |

### Status & Calendar Tokens (availability UI)
Use these semantic tokens (defined in `app/globals.css`) instead of ad-hoc status colors.
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--status-success-border` / `--status-success-text` / `--status-success-text-strong` | `#C7DBD3` / `#1F3730` / `#28443C` | Positive/available states |
| `--status-warning-border` / `--status-warning-text` | `#E6C570` / `#B87D14` | Partial/warning states |
| `--status-danger-bg` / `--status-danger-border` / `--status-danger-text` / `--status-danger-text-strong` | `#FDECE8` / `#E8B4A8` / `#9E3B2B` / `#8A3224` | Unavailable/conflict states |
| `--calendar-booked-bg` | `#EFEAE0` | Booked calendar day/background treatment |

---

## 3. Contrast & Accessibility Rules
- **Body Text:** `#181715` on `#FCFBF7` achieves **16.8:1** (WCAG AAA).
- **Primary Buttons:** Always pair `--accent-primary` (`#F2B84B`) background with `--text-primary` (`#181715`) text (**10.4:1** contrast). Never put white text on yellow buttons.
- **Full-Bleed Hero Overlay:** Because the hero uses full-viewport photography, apply a subtle translucent scrim (`rgba(24, 23, 21, 0.28)`) or light frosted glass card (`rgba(252, 251, 247, 0.88)` with `backdrop-blur-md`) behind hero typography so text remains legible across bright beach photos.

---

## 4. Typography & Implementation
- **Token source of truth:** Keep `DESIGN.md` aligned with `app/globals.css` (`:root` tokens + shadcn semantic mappings).
- **Display/headings:** `--font-serif` / `--font-heading` = `"Iowan Old Style", "Palatino Nova", "Book Antiqua", Georgia, "Times New Roman", serif`.
- **Body/UI:** `--font-sans` is Inter (loaded in `app/layout.tsx`).
- **Micro-labels/metadata:** Geist Mono (`--font-mono`) with uppercase tracking (e.g. section labels, counters, availability badges).

---

## 5. Component Styling Guidelines
- **Header / Navigation:** Fixed frosted light bar (`bg-[#FCFBF7]/85 backdrop-blur-md border-b border-[#E6DFD1] text-[#181715]`); transparent over hero at top, solid on scroll/hover. Keep `--header-h` (`4.5rem`) in sync with header height.
- **Buttons (Primary):** `bg-[#F2B84B] hover:bg-[#D99B26] text-[#181715] font-medium rounded-full px-6 py-3 transition-colors`
- **Buttons (Secondary):** `bg-transparent border border-[#181715]/25 hover:border-[#181715] text-[#181715] rounded-full px-6 py-3`
- **Platform/Inquiry CTA pills (Booking/Airbnb/WhatsApp):** Rounded-full, hairline-bordered light surface (`border-(--border-hairline) bg-(--bg-surface)`), hover lifts slightly and shifts to accent border/white. On hero photos use the frosted variant (`bg-[rgba(252,251,247,0.94)] border-white/25 backdrop-blur-md`) for legibility.
- **Cards (Suites & Amenities):** `bg-white border border-[#E6DFD1] rounded-2xl` with generous internal padding (`p-6` to `p-8`) to preserve breathing room.