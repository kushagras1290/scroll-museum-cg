---
name: Electric Nightscape
colors:
  surface: '#131318'
  surface-dim: '#131318'
  surface-bright: '#39383e'
  surface-container-lowest: '#0e0e13'
  surface-container-low: '#1b1b20'
  surface-container: '#1f1f25'
  surface-container-high: '#2a292f'
  surface-container-highest: '#35343a'
  on-surface: '#e4e1e9'
  on-surface-variant: '#b9cacb'
  inverse-surface: '#e4e1e9'
  inverse-on-surface: '#303036'
  outline: '#849495'
  outline-variant: '#3b494b'
  surface-tint: '#00dbe9'
  primary: '#dbfcff'
  on-primary: '#00363a'
  primary-container: '#00f0ff'
  on-primary-container: '#006970'
  inverse-primary: '#006970'
  secondary: '#fface8'
  on-secondary: '#5e0053'
  secondary-container: '#ff24e4'
  on-secondary-container: '#520049'
  tertiary: '#faf3ff'
  on-tertiary: '#3c0090'
  tertiary-container: '#e1d2ff'
  on-tertiary-container: '#7213ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#7df4ff'
  primary-fixed-dim: '#00dbe9'
  on-primary-fixed: '#002022'
  on-primary-fixed-variant: '#004f54'
  secondary-fixed: '#ffd7f0'
  secondary-fixed-dim: '#fface8'
  on-secondary-fixed: '#3a0033'
  on-secondary-fixed-variant: '#840076'
  tertiary-fixed: '#e9ddff'
  tertiary-fixed-dim: '#d1bcff'
  on-tertiary-fixed: '#23005b'
  on-tertiary-fixed-variant: '#5700c9'
  background: '#131318'
  on-background: '#e4e1e9'
  surface-variant: '#35343a'
typography:
  display-lg:
    fontFamily: Sora
    fontSize: 44px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Sora
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Sora
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Sora
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Sora
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.5'
  body-md:
    fontFamily: Sora
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Sora
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  touch-target-min: 48px
  margin-mobile: 20px
  gutter-mobile: 12px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system embodies the "Electric Nightscape" aesthetic—a high-energy, retro-futuristic atmosphere inspired by neon-drenched metropolis landscapes. The personality is bold, immersive, and technologically advanced, targeting a demographic that values cutting-edge digital experiences.

The visual style is a fusion of **Glassmorphism** and **High-Contrast / Bold** design. It utilizes deep, ink-like backgrounds contrasted with vibrant, glowing accents that simulate physical light sources. On mobile, the focus shifts to maintaining this "glow" through focused light leaks and vibrant borders, ensuring the interface feels like a handheld piece of future-tech.

## Colors
This design system is strictly dark-mode-first to maximize the luminance of the neon palette. 

- **Primary (#00F0FF):** "Electric Cyan" used for primary actions and active states. It should always carry a subtle outer glow (0px 0px 8px).
- **Secondary (#FF00E5):** "Neon Magenta" used for secondary highlights, notifications, and expressive accents.
- **Tertiary (#7000FF):** "Hyper Purple" used for deep gradients and glassmorphic background blurs.
- **Neutral (#0A0A0F):** A deep, slightly cool-toned black that serves as the canvas, preventing pure black "crushing" while maintaining high contrast.

The color strategy relies on "light-as-depth," where brighter elements are perceived as closer to the user.

## Typography
The system uses **Sora** exclusively to leverage its geometric precision and futuristic character. Typography is treated as a structural element.

For mobile optimization, headline sizes are slightly compressed to prevent awkward line breaks. The `display-lg` style is reserved for hero sections and impact moments, utilizing heavy weights and tight tracking to mimic cinematic titles. Body text maintains a generous line height (1.5) to ensure legibility against high-contrast backgrounds. Label styles use uppercase tracking to create a "UI-as-instrument" feel, reminiscent of heads-up displays (HUDs).

## Layout & Spacing
The layout follows a **Fluid Grid** model optimized for the vertical orientation of mobile devices. A 4-column grid is used for mobile screens, with a consistent 20px outer margin to provide visual breathing room against the dark edges of device bezels.

**Spacing Rhythm:**
- All interactive elements must adhere to a minimum 48px touch target.
- Use a base-8 spacing scale (8, 16, 24, 32, 48, 64) to maintain mathematical harmony.
- **Vertical Stack:** Elements are grouped using 8px (tight), 16px (standard), or 32px (section break) gaps.

On mobile, complex desktop layouts reflow into single-column stacks. Horizontal scrolling is encouraged for "Chip" categories and "Card" carousels to maximize vertical real estate.

## Elevation & Depth
Depth is created through **Glassmorphism** and **Tonal Layering**, rather than traditional drop shadows.

1.  **Base Layer:** The neutral background (#0A0A0F).
2.  **Surface Layer:** Semi-transparent overlays (Black at 40% opacity) with a `backdrop-filter: blur(12px)`.
3.  **Glow Layer:** Elements at the highest elevation (buttons, active states) use a "Neon Stroke"—a 1px inner border using the Primary or Secondary color, paired with a soft outer bloom of the same hue.

Avoid muddy shadows; instead, use light to define edges. An elevated card on mobile should be distinguished by a 1px border at 20% opacity and a subtle increase in background lightness.

## Shapes
The shape language is **Rounded**, balancing the aggressive neon palette with friendly, modern ergonomics. 

- **Standard Elements:** 0.5rem (8px) radius for buttons and input fields to ensure they feel substantial and clickable.
- **Cards/Modals:** 1rem (16px) for larger containers to create a distinct framing effect.
- **Utility Elements:** Indicators and small tags may use the "Pill" (full radius) style to differentiate them from actionable buttons.

## Components
Components are designed for high visibility and tactile feedback.

- **Buttons:** Primary buttons are solid "Electric Cyan" with black text for maximum contrast. Secondary buttons use a ghost style with a neon stroke.
- **Bottom Navigation:** A persistent glassmorphic bar (blur: 20px) at the screen's base. Icons use a "dual-tone" style: inactive icons are muted grey, active icons glow in the Primary color with a small dot indicator below.
- **Cards:** Mobile cards use a 1px "Neon-Whisper" border. Content inside is stacked vertically.
- **Input Fields:** Bottom-aligned labels with a 1px underline that illuminates (glows) when the field is focused.
- **Chips:** Highly rounded, used for filtering. When selected, they emit a subtle glow equivalent to the secondary color.
- **Sidebars:** Collapsed into a "Hamburger" or "Bento" menu in the top trailing corner, opening into a full-screen glassmorphic overlay.