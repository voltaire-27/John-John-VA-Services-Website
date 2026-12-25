# Design System: John & John VA Services

---
name: "John & John VA Services"
description: "A precise midnight-and-navy system for practical GoHighLevel services"
colors:
  midnight: "#080b12"
  section-navy: "#0e1a33"
  ice: "#dce6f1"
  ice-ink: "#0b1321"
  ice-muted: "#354255"
  foreground: "#f4f6fb"
  muted: "#a4adbc"
  line: "#283246"
  action-blue: "#1769e8"
  action-orange: "#ff784f"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 8.5vw, 7rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.8rem, 4vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  sm: "12px"
  md: "18px"
  lg: "24px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "40px"
  section: "clamp(56px, 9vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.action-orange}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.pill}"
  button-primary-active:
    backgroundColor: "{colors.action-orange}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.pill}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  card:
    backgroundColor: "color-mix(in srgb, {colors.foreground} 3%, {colors.midnight})"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  plan-card:
    backgroundColor: "linear-gradient(155deg, color-mix(in srgb, {colors.action-blue} 13%, {colors.midnight}), color-mix(in srgb, {colors.foreground} 3%, {colors.midnight}) 72%)"
    textColor: "{colors.foreground}"
    rounded: "20px"
  input:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.sm}"
    height: "44px"
    padding: "10px 16px"
---

## Overview

**Creative North Star: "The Practical Control Room"**

The interface is a restrained midnight-and-navy operations environment: clear, confident, and engineered for the next business step. Honeycomb and hexagonal process cues add a recognizable brand motif, but the product is never allowed to become decorative or busy.

The visual language favors direct hierarchy, generous section spacing, and clear pathways between capture, organization, and follow-through. Avoid playful startup decoration or ornamental clutter; every accent should identify action, progress, or emphasis.

**Key Characteristics:**
- Midnight foundations with navy and cool ice-gray section rhythm
- Bricolage Grotesque headlines paired with practical DM Sans text
- Honeycomb and process motifs used sparingly
- Restrained rounded surfaces and readable shadow lift

## Colors

The palette moves between deep operational backgrounds, cool light surfaces, and two compact action accents.

### Primary
- **Action Blue** (#1769e8): Primary controls, blue-tinted surfaces, and the strongest interactive cue.
- **Action Orange** (#ff784f): Hover emphasis, eyebrows, numbering, current navigation, and small warm accents.

### Neutral
- **Midnight** (#080b12): The default page and hero background.
- **Section Navy** (#0e1a33): Alternating darker sections and navy surfaces.
- **Ice** (#dce6f1): High-contrast cool section background.
- **Ice Ink** (#0b1321): Text on Ice sections.
- **Ice Muted** (#354255): Supporting text on Ice sections.
- **Foreground** (#f4f6fb): Default text and primary controls.
- **Muted** (#a4adbc): Supporting copy and secondary text.
- **Line** (#283246): Borders and structural separators.

### Named Rules
**The Two-Accent Rule.** Blue identifies core actions and structural emphasis; orange identifies attention, state, and warm emphasis. Do not expand the palette with additional saturated accents.

## Typography

**Display / Headline Fonts:** Bricolage Grotesque, system-ui, sans-serif.  
**Body / Label Fonts:** DM Sans, system-ui, sans-serif.

Bricolage Grotesque gives headlines a sturdy, modern character with tight tracking. DM Sans keeps operational copy, forms, navigation, and labels direct and readable.

### Hierarchy
- **Display** (700, clamp(2.6rem, 8.5vw, 7rem), 0.98, -0.045em): Hero and major page-opening statements.
- **Headline** (700, clamp(1.8rem, 4vw, 2.8rem), 1.1): Section and card titles.
- **Title** (500-700, approximately 1.4rem): Service cards, process labels, and secondary emphasis.
- **Body** (400, 17px, 1.6): General reading copy.
- **Lead** (400, 1.2rem, 1.65): Opening introductions with a 52-character line measure.
- **Label** (500, 0.95rem, 1.6): Buttons and compact interface labels.

## Layout

The system uses a centered content container (1200px maximum) and responsive viewport padding (20px to 64px). Section spacing is generous and fluid (56px to 112px).

Primary sections alternate Midnight, Navy, and Ice backgrounds. On desktop, opening and process compositions commonly use two columns; cards use auto-fit grids with 240px minimum card widths and container queries at 44rem and 56rem for 2-column and 3-column layouts.

Mobile navigation becomes a full-width menu at widths below 768px. The base content minimum is 320px.

### Named Rules
**The Process-First Grid Rule.** Layout is organized around clear stages and next actions, not dense presentation cards. Preserve the two-column service/process rhythm before introducing larger numbers of cards.

## Elevation & Depth

The design is primarily flat and uses tonal surfaces to create depth. Shadows are restrained, structural, and reserved for cards, navigation, lifted controls, or fixed feedback.

**Shadow Vocabulary**
- **Soft Lift:** `0 12px 36px rgba(0, 0, 0, .12)` for raised cards.
- **Ambient Lift:** `0 20px 60px rgba(0, 0, 0, .24)` for hovered cards and mobile navigation.
- **Control Lift:** `0 8px 22px rgba(23, 105, 232, .18)` for primary buttons.

## Shapes

Controls use fully rounded pills (999px), while cards and major panels use 18px or 24px corners. Compact workflow nodes use 8px corners and 12px radius is used for inputs, menus, and smaller surfaces.

Borders are thin (1px to 1.5px), often using line or color-mix variants, and roundness communicates containment rather than illustration. Honeycomb and hexagonal motifs remain secondary background or process graphics.

## Components

**Buttons.** Primary buttons are blue, pill-shaped controls with a 44px minimum height and a short shadow. Hover and active states move to orange and lift 2px; ghost buttons remain transparent until hover.

**Navigation.** The top navigation is a compact maximum-width bar with the brand on the left and direct route links plus a primary action on the right. Mobile navigation expands below the header with 44px touch targets.

**Cards.** Shared cards use a subtly raised tone surface, thin line borders, 18px radius, and restrained shadow. Hover states add border color, raise the surface, and deepen the shadow.

**Plan Cards.** Pricing cards use a blue-to-midnight gradient, 20px radius, 24px to 36px padding, and a blue-toned shadow. Feature lists use orange check marks.

**Inputs.** Inputs use Midnight backgrounds, DM Sans, 44px minimum height, 12px radius, and 1.5px line borders. Focus moves the border to Action Blue.

**FAQ.** FAQ rows use 68px minimum summaries, 12px radius, plus/minus affordances, and an orange disclosure symbol.

**Workflow Preview.** Workflow diagrams use a 16:9 dark canvas, three compact nodes, and single-line process arrows in Muted.

**Lead Journey.** Journey panels use the surface color, a 3px blue left border, 18px radius, and numbered orange stages separated by thin borders.

**Footer.** The footer has a 24px top radius, surface background, restrained top border, and a four-column desktop layout that collapses cleanly on mobile.

## Do's and Don'ts

### Do:
- **Do** use Midnight (#080b12) and Section Navy (#0e1a33) as the dominant dark surfaces.
- **Do** use the 1200px content width and viewport-responsive section padding.
- **Do** keep interactive targets at least 44px high.
- **Do** use orange for focus, current state, numbering, and hover emphasis.
- **Do** respect `prefers-reduced-motion: reduce` by removing transitions and scroll animation.

### Don't:
- **Don't** add a third saturated accent or replace the established blue/orange action pairing.
- **Don't** turn the honeycomb motif into a dense full-page texture.
- **Don't** use ornamental gradients in place of clear hierarchy.
- **Don't** reduce the 320px minimum supported layout or remove keyboard-visible focus states.
- **Don't** fabricate testimonials or published project claims; project showcases are explicitly examples.
