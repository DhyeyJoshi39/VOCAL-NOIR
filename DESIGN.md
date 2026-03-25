# Design System Document

## 1. Overview & Creative North Star: "The Sonic Gallery"

This design system is engineered to transform a standard music streaming utility into a high-energy, editorial experience. It moves away from the "app-as-a-grid" mentality and toward "app-as-a-poster." By blending the aggressive, high-contrast typography of Swiss-style poster design with the sophisticated depth of glassmorphism, we create an environment that feels both archival and futuristic.

**Creative North Star: The Sonic Gallery**
The UI should feel like a curated exhibit. We achieve this through:
*   **Intentional Asymmetry:** Overlapping typography and image containers to break the "boxed-in" feel.
*   **Aggressive Scale:** Drastic size differences between display headers and functional UI labels.
*   **Luminous Depth:** A foundation of deep charcoal layered with "frosted glass" elements that catch vivid purple and neon light.

---

## 2. Colors

The palette is rooted in a "Deep Charcoal" ecosystem, designed to make the Vivid Purple and Neon Secondary accents vibrate against the background.

### The Palette (Material Design Convention)
*   **Background / Surface:** `#0e0e0e` (Deep Charcoal)
*   **Primary (Vivid Purple):** `#d095ff`
*   **Secondary (Neon Cyan/Accent):** `#00f4fe`
*   **Tertiary (Electric Pink/Vibe):** `#ff6b98`
*   **On-Surface (White):** `#ffffff`

### Implementation Rules
*   **The "No-Line" Rule:** 1px solid borders are strictly prohibited for sectioning. Use background shifts to define boundaries. A sidebar should be `surface-container-low` sitting on a `background` base. 
*   **Surface Hierarchy & Nesting:** Use the tiers (`surface-container-lowest` to `highest`) to create physical depth. For example, a tracklist might sit on `surface-container-low`, while the active song card sits on `surface-container-high`, creating a natural lift.
*   **The "Glass & Gradient" Rule:** Floating elements—such as the music player bar or persistent side navigation—must utilize Glassmorphism. Use a semi-transparent `surface` color with a `backdrop-blur` (20px-40px). 
*   **Signature Textures:** For primary call-to-actions, use a subtle linear gradient from `primary` (`#d095ff`) to `primary-container` (`#c782ff`) at a 45-degree angle.

---

## 3. Typography

The typography strategy is the "Voice" of the platform. We pair a utilitarian sans-serif for functional UI with a brutalist, high-character display font for editorial impact.

*   **Display & Headline (Space Grotesk):** This is our "Poster" font. Used for Artist names, Album titles, and section headers. It should feel loud and unapologetic. 
    *   *Scale:* `display-lg` (3.5rem) for hero titles; `headline-lg` (2rem) for secondary sectioning.
*   **Body & Labels (Inter):** This is our "Functional" font. Used for tracklists, timestamps, and settings. It provides the clean, legible contrast to the expressive display type.
    *   *Scale:* `body-md` (0.875rem) for most text; `label-sm` (0.6875rem) for metadata like "Year" or "BPM."

**Hierarchy Note:** Always lead with high contrast. An Artist title in `display-lg` should sit near a `label-md` genre tag to create an intentional "Big/Small" editorial tension.

---

## 4. Elevation & Depth

We eschew traditional drop shadows for **Tonal Layering**.

*   **The Layering Principle:** Depth is achieved by stacking. A `surface-container-lowest` card placed on a `surface-container-low` section creates a soft, natural "recessed" effect.
*   **Ambient Shadows:** If a card must float (e.g., a context menu), use a "Sonic Shadow."
    *   *Blur:* 40px-60px.
    *   *Opacity:* 6%.
    *   *Color:* Tint the shadow with `primary` (`#d095ff`) rather than black to simulate light passing through purple glass.
*   **The "Ghost Border" Fallback:** For accessibility on interactive elements, use a 1px border with `outline-variant` at 15% opacity. It should be barely felt, not seen.
*   **Glassmorphism:** Navigation sidebars should be semi-transparent with a `20px` blur, allowing album art colors to bleed through as the user scrolls, keeping the interface "high-energy" and dynamic.

---

## 5. Components

### Buttons
*   **Primary:** High-saturation `primary` background with `on-primary` text. Use `xl` (1.5rem) roundedness for a modern, pill-shaped look.
*   **Tertiary/Ghost:** Transparent background with `secondary` text. No border.

### Chips (Genres/Moods)
*   **Style:** Use `surface-container-high` backgrounds with `md` roundedness. On selection, transition to `primary` with a subtle glow (low-opacity outer shadow).

### The "Glass" Player Bar
*   **Layout:** A persistent horizontal container at the bottom. 
*   **Style:** Backdrop blur of `30px`, `surface` at 60% opacity. 
*   **Interactive:** No divider lines. Use the `spacing-6` (2rem) scale to separate "Now Playing," "Controls," and "Volume."

### Cards & Lists
*   **The Divider Ban:** Strictly forbid divider lines in tracklists. Use `spacing-2` (0.7rem) of vertical white space or a very subtle background hover shift to `surface-bright`.
*   **Album Art:** Use `lg` roundedness (1rem). When active, add a subtle `primary` glow behind the image to indicate it is playing.

---

## 6. Do's and Don'ts

### Do
*   **Do** overlap text onto images slightly to create a "poster" feel.
*   **Do** use the `secondary` (Neon Cyan) sparingly for high-priority alerts or "Live" indicators.
*   **Do** use extreme white space (e.g., `spacing-20`) between major sections to let the design breathe.

### Don't
*   **Don't** use pure black (`#000000`) for surfaces; use the specified `surface` tokens to maintain tonal depth.
*   **Don't** use 100% opaque borders. They break the "Sonic Gallery" glass aesthetic.
*   **Don't** use standard "drop shadows." If it doesn't look like ambient light, don't use it.
*   **Don't** crowd the UI. If in doubt, increase the spacing.
