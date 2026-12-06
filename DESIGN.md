# Design System — Coastal Suites Weligama

## 1. Visual Theme & Atmosphere

**Design Philosophy — Barefoot Editorial Luxury & Coastal Quietude**
This system translates high-contrast, literary slow-travel editorial design to the sun-drenched southern coast of Weligama, Sri Lanka. Rather than relying on cluttered hospitality templates or loud tropical clichés, the interface behaves like an architectural coastal monograph: disciplined typography, generous negative space, and full-bleed Indian Ocean photography framed by tactile, flat color blocking.

**Emotional Tone**
Sun-warmed, tranquil, unhurried, and intimate. The visual language evokes morning surf light across Weligama Bay, salt air, warm limestone terraces, and deep twilight ocean waters.

**Core Visual Metaphors**
- **Tide-Line Polarity (Ocean & Sand):** The visual rhythm alternates between deep Indian Ocean blue canvases and warm, sun-bleached sand surfaces, mirroring the shoreline transition from sea to shore.
- **Golden-Hour Sun Accents:** Warm marigold-gold highlights appear sparingly—like late-afternoon sunlight hitting coastal stone—guiding attention without disturbing the calm editorial atmosphere.
- **Architectural Restraint:** High-contrast serif display type (`Newsreader Variable`) paired with technical monospace coordinates and suite specs (`DM Mono`) creates a refined sense of place (`5.9750° N, 80.4297° E`).

---

## 2. Color Palette & Roles

### Primary Surfaces
- **Primary Canvas (Deep Weligama Ocean):** `#0F3547` — Used for the hero section, immersive coastal storytelling bands, and the site footer.
- **Secondary Surface (Sun-Bleached Sand):** `#EFE8DA` — Used for suite showcases, architectural details, amenity narratives, and editorial reading sections.
- **Elevated Light Surface (Seafoam Ivory):** `#F8F5EE` — Used strictly for floating date-picker popovers, booking drawers, and subtle surface differentiation on sand canvases.

### Accent & Interactive
- **Primary Sun Accent (Golden Hour Amber):** `#E5A93C` — Used for eyebrow markers, active tab indicators, subtle star/amenity highlights, and primary pill triggers on dark ocean (`#0F3547`) backgrounds.
- **Sun Accent Hover (Morning Sun):** `#F0BE59` — Hover state for sunlit gold elements.
- **Primary Coastal Interactive (Deep Ocean Ink):** `#0F3547` — Used for primary pill triggers, underlined links, and active controls on warm sand (`#EFE8DA`) backgrounds.

### Text & Neutrals
- **Text Tier 1 (Abyssal Navy — Primary Dark Ink):** `#0B222E` — Primary headings and high-contrast body text on `#EFE8DA` and `#F8F5EE` surfaces.
- **Text Tier 2 (Salt-Spray Off-White — Primary Light Ink):** `#F7F5F0` — Primary headings and body copy on `#0F3547` ocean surfaces.
- **Text Tier 3 (Muted Sea-Mist — 72% Light Ink):** `oklab(0.968 -0.004 0.012 / 0.72)` *(Fallback: `rgba(247, 245, 240, 0.72)`)* — Secondary descriptions, subtitles, and metadata on dark ocean canvases.
- **Text Tier 4 (Muted Coastal Slate — 72% Dark Ink):** `oklab(0.24 -0.025 -0.025 / 0.72)` *(Fallback: `rgba(11, 34, 46, 0.72)`)* — Suite specifications, captions, and secondary copy on warm sand canvases.
- **Hairline Divider (Light Surface):** `rgba(11, 34, 46, 0.14)`
- **Hairline Divider (Dark Surface):** `rgba(247, 245, 240, 0.18)`

### CSS Token Reference
```css
:root {
  --bg-ocean: #0f3547;
  --bg-sand: #efe8da;
  --bg-ivory: #f8f5ee;

  --accent-sun: #e5a93c;
  --accent-sun-hover: #f0be59;
  --accent-ocean: #0f3547;

  --text-dark-primary: #0b222e;
  --text-light-primary: #f7f5f0;
  --text-light-muted: oklab(0.968 -0.004 0.012 / 0.72);
  --text-dark-muted: oklab(0.24 -0.025 -0.025 / 0.72);

  --border-light: rgba(11, 34, 46, 0.14);
  --border-dark: rgba(247, 245, 240, 0.18);
}