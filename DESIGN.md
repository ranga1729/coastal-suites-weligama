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

---

## 3. Contrast & Accessibility Rules
- **Body Text:** `#181715` on `#FCFBF7` achieves **16.8:1** (WCAG AAA).
- **Primary Buttons:** Always pair `--accent-primary` (`#F2B84B`) background with `--text-primary` (`#181715`) text (**10.4:1** contrast). Never put white text on yellow buttons.
- **Full-Bleed Hero Overlay:** Because the hero uses full-viewport photography, apply a subtle translucent scrim (`rgba(24, 23, 21, 0.28)`) or light frosted glass card (`rgba(252, 251, 247, 0.88)` with `backdrop-blur-md`) behind hero typography so text remains legible across bright beach photos.

---

## 4. Component Styling Guidelines
- **Header / Navigation:** Fixed or sticky frosted light bar (`bg-[#FCFBF7]/85 backdrop-blur-md border-b border-[#E6DFD1] text-[#181715]`).
- **Buttons (Primary):** `bg-[#F2B84B] hover:bg-[#D99B26] text-[#181715] font-medium rounded-full px-6 py-3 transition-colors`
- **Buttons (Secondary):** `bg-transparent border border-[#181715]/25 hover:border-[#181715] text-[#181715] rounded-full px-6 py-3`
- **Cards (Suites & Amenities):** `bg-white border border-[#E6DFD1] rounded-2xl` with generous internal padding (`p-6` to `p-8`) to preserve breathing room.