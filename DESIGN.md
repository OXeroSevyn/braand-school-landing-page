# Design System Document: The Kinetic Editorial

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Kinetic Curator."** 

This is not a standard educational template; it is a high-octane, editorial experience that mirrors the energy of a contemporary design studio. We move beyond the "grid-locked" feel of traditional LMS platforms by embracing **intentional asymmetry, monumental typography, and aggressive contrast.** 

The system is built on the tension between a deep, void-like `surface` (#131313) and the electric energy of `primary_fixed` (#B8F600). By utilizing overlapping elements, large-scale imagery that bleeds off-canvas, and a rigorous refusal of structural lines, we create a digital environment that feels curated, premium, and inherently "Creative."

## 2. Colors
Our palette is a high-contrast interplay of dark depth and neon precision. 

### The Palette
- **Background & Surfaces:** The foundation is `background` (#131313). Hierarchy is never built with lines, but through tonal shifts using `surface_container_low` and `surface_container_high`.
- **The Neon Kinetic:** `primary_fixed` (#B8F600) is used exclusively for momentum—CTAs, highlights, and critical path actions.
- **On-Surface:** Text primarily utilizes `on_surface` (#E2E2E2), providing a softer, more premium legibility than pure white against the dark background.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to define sections or containers. Boundaries must be established solely through:
1. **Background Color Shifts:** A `surface_container_low` card sitting on a `surface` background.
2. **Subtle Tonal Transitions:** Using depth to signal a new content area.
3. **Negative Space:** Aggressive vertical padding from our spacing scale to separate distinct thoughts.

### Surface Hierarchy & Nesting
Treat the UI as physical layers. An inner container (like a course module) should use a higher tier (e.g., `surface_container_highest`) to "pop" from its parent container (`surface_container_low`).

### The "Glass & Gradient" Rule
For floating elements or hero highlights, use **Glassmorphism**. Apply `surface_variant` with a 60% opacity and a `backdrop-blur` of 20px. To add "soul" to CTAs, use a subtle linear gradient from `primary` (#FFFFFF) to `primary_fixed` (#B8F600) at a 45-degree angle.

## 3. Typography
Typography is the voice of the curator. We use a dual-font system to balance creative expression with technical clarity.

- **Display & Headlines (Epilogue):** This is our "Editorial Voice." Epilogue is used at scale (`display-lg` at 3.5rem) to command attention. It should feel bold and uncompromising. Use tight letter-spacing (-0.02em) for larger sizes.
- **Body & Labels (Inter):** This is our "Functional Voice." Inter provides world-class legibility for course content, descriptions, and UI controls. 

**Hierarchy as Identity:** 
- Large `display-sm` headlines paired with significantly smaller `body-md` text creates a sophisticated "High-Low" editorial contrast that feels more like a premium magazine than a website.

## 4. Elevation & Depth
In this design system, shadows are secondary to **Tonal Layering**.

### The Layering Principle
Depth is achieved by "stacking" surface tokens. 
*   **Level 0:** `surface_container_lowest` (The "Void" / Background)
*   **Level 1:** `surface_container_low` (Base section blocks)
*   **Level 2:** `surface_container_high` (Interactive cards/elements)

### Ambient Shadows
When a "floating" effect is required (e.g., a modal or a primary button hover), use a massive, diffused shadow:
- **Shadow Color:** `surface_container_lowest` at 40% opacity.
- **Blur:** 40px to 60px.
- **Offset:** Y: 20px.
This creates a natural "lift" rather than a harsh drop-shadow.

### The "Ghost Border" Fallback
If accessibility requires a container edge, use a **Ghost Border**: `outline_variant` at 15% opacity. Standard 100% opaque borders are strictly forbidden.

## 5. Components

### Buttons
- **Primary:** `primary_fixed` (#B8F600) background with `on_primary_fixed` text. Shape: `xl` (3rem) roundedness for a pill-like, modern feel.
- **Secondary (The Ghost):** `outline` (#8D9479) Ghost Border with `on_surface` text. 
- **Interaction:** On hover, Primary buttons should scale slightly (1.02) and increase shadow diffusion.

### Cards & Lists
- **Rule:** No divider lines.
- **Layout:** Use `surface_container_low` for the card body. Use vertical white space (`2rem`) to separate list items. 
- **Imagery:** Cards should feature large, full-bleed imagery with a `lg` (2rem) corner radius.

### Input Fields
- **Surface:** `surface_container_highest`. 
- **Border:** None (use Ghost Border on focus only).
- **Text:** `on_surface_variant` for placeholders; `on_surface` for active input.

### Kinetic Marquee (Signature Component)
Given the "Be Creative" brand, use a horizontally scrolling text marquee for secondary navigation (e.g., "Digital Marketing / AR-VR / AI"). 
- **Style:** `headline-sm`, uppercase, `primary_fixed` color, background-less.

## 6. Do's and Don'ts

### Do
- **Do** use massive amounts of white space (negative space). If a section feels crowded, double the padding.
- **Do** overlap elements. Allow a card to slightly "bleed" over the edge of a background transition to create depth.
- **Do** use high-quality, high-saturation imagery. The dark UI is designed to make photography "glow."

### Don't
- **Don't** use standard grey borders. They break the immersive "Void" aesthetic.
- **Don't** use pure white (#FFFFFF) for long-form body text; use `on_surface` (#E2E2E2) to reduce eye strain.
- **Don't** align everything to a strict, centered vertical axis. Use asymmetrical offsets to keep the layout feeling "Kinetic."
- **Don't** use traditional "Drop Shadows" on cards; stick to Tonal Layering.