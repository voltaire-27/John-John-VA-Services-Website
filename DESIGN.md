# Design System: John & John VA Services

---
name: "John & John VA Services"
description: "A clear, client-focused system for practical GoHighLevel services"
colors:
  primary: "#2E5C8A"
  secondary: "#8FA3B8"
  accent: "#0F766E"
  midnight: "#101923"
  section-ink: "#142337"
  section-muted: "#24384B"
  foreground: "#f4f6fb"
  muted: "#D0DBE5"
  line: "#40566D"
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
    backgroundColor: "{colors.accent}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.pill}"
  button-primary-active:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.pill}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.pill}"
    padding: "10px 24px"
  card:
    backgroundColor: "color-mix(in srgb, {colors.secondary} 16%, {colors.midnight})"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
  plan-card:
    backgroundColor: "linear-gradient(155deg, color-mix(in srgb, {colors.primary} 13%, {colors.midnight}), color-mix(in srgb, {colors.secondary} 16%, {colors.midnight}) 72%)"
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

**Creative North Star: "A Clear Path to Growth"**

The Home page and inner pages share the same dark-navy and primary-blue section rhythm, navigation, and footer. Secondary surfaces support the content, while teal calls to action guide visitors toward the next business step.

The visual language favors direct hierarchy, generous section spacing, and clear pathways between capture, organization, and follow-through. Avoid playful startup decoration or ornamental clutter; every accent should identify action, progress, or emphasis.

**Key Characteristics:**
- Primary blue brand sections with slate-blue supporting surfaces
- Bricolage Grotesque headlines paired with practical DM Sans text
- Process cues used sparingly
- Restrained rounded surfaces and readable shadow lift

## Colors

The requested 60/30/10 palette establishes the visual hierarchy: primary blue (#2E5C8A) anchors hero and alternating brand sections; secondary slate blue (#8FA3B8) informs supporting surfaces and labels; teal (#0F766E) marks calls to action and interaction states. Dark and light neutrals support readable text on both the blue brand sections and slate-blue surfaces.

### Palette Roles
- **Primary — #2E5C8A:** Brand sections, hero backgrounds, headings and primary structure.
- **Secondary — #8FA3B8:** Supporting surfaces, cards, labels, and muted text on dark surfaces.
- **Accent — #0F766E:** Buttons, active/focus states, links, and small highlights.
- **Midnight — #101923:** Main page canvas and dark elevated surfaces.
- **Section Ink — #142337:** Readable foreground on secondary slate-blue sections.
- **Section Muted — #24384B:** Supporting text on secondary slate-blue sections.
- **Foreground — #F4F6FB:** High-contrast text on dark and primary-blue surfaces.
- **Muted — #D0DBE5:** Supporting copy on dark and primary-blue surfaces.
- **Line — #40566D:** Borders and separators.

Teal is used as a control fill with light text rather than small text on dark or slate-blue backgrounds. Secondary-blue surfaces use dark ink to preserve text contrast.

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

The Home page and inner pages share alternating dark-canvas and primary-blue sections, dark navigation and footer surfaces, and secondary slate-blue support surfaces. On Home, the Mailing List shares the FAQ's dark-canvas background. The Home page has no honeycomb overlay. On desktop, opening and process compositions commonly use two columns; cards use auto-fit grids with 240px minimum card widths and container queries at 44rem and 56rem for 2-column and 3-column layouts.

Mobile navigation becomes a full-width menu at widths below 768px. The base content minimum is 320px.

### Named Rules
**The Process-First Grid Rule.** Layout is organized around clear stages and next actions, not dense presentation cards. Preserve the two-column service/process rhythm before introducing larger numbers of cards.

## Elevation & Depth

The design is primarily flat and uses tonal surfaces to create depth. Shadows are restrained, structural, and reserved for cards, lifted controls, the expanded mobile menu, or fixed feedback.

**Shadow Vocabulary**
- **Soft Lift:** `0 12px 36px rgba(0, 0, 0, .12)` for raised cards.
- **Ambient Lift:** `0 20px 60px rgba(0, 0, 0, .24)` for hovered cards and the expanded mobile menu.
- **Control Lift:** `0 8px 22px` with a translucent accent tint for primary buttons.

## Shapes

Controls use fully rounded pills (999px), while cards and major panels use 18px or 24px corners. Compact workflow nodes use 8px corners and 12px radius is used for inputs, menus, and smaller surfaces.

Borders are thin (1px to 1.5px), often using line or color-mix variants, and roundness communicates containment rather than illustration.

## Components

**Buttons.** Primary calls to action are teal, pill-shaped controls with a 44px minimum height and a short shadow. Hover keeps the accent fill and lifts 2px; ghost buttons remain transparent until hover.

**Navigation.** The top navigation is a flat, shadow-free compact maximum-width bar with the brand on the left and direct route links plus a primary action on the right. Desktop links reveal an accent underline from the center on hover and keyboard focus; the current route keeps its underline. Mobile navigation expands below the header with 44px touch targets and a restrained shadow.

**Cards.** Shared cards use a subtly raised tone surface, thin line borders, 18px radius, and restrained shadow. Hover states add border color, raise the surface, and deepen the shadow.

**Plan Cards.** Pricing cards use a primary-blue-to-midnight gradient, 20px radius, 24px to 36px padding, and a restrained shadow. Feature lists use teal check marks.

**Inputs.** Inputs use Midnight backgrounds, DM Sans, 44px minimum height, 12px radius, and 1.5px line borders. Focus moves the border to Primary.

**FAQ.** FAQ rows use 68px minimum summaries, 12px radius, plus/minus affordances, and an accent disclosure symbol.

**Workflow Preview.** Workflow diagrams use a 16:9 dark canvas, three compact nodes, and single-line process arrows in Muted.

**Lead Journey.** Journey panels use the surface color, a 3px accent left border, 18px radius, and numbered secondary-blue stages separated by thin borders.

**Footer.** The footer has a 24px top radius, surface background, restrained top border, and a four-column desktop layout that collapses cleanly on mobile.

## Do's and Don'ts

### Do:
- **Do** use Primary (#2E5C8A), Secondary (#8FA3B8), and Accent (#0F766E) in their defined roles, with dark/light neutrals for readable text.
- **Do** use the 1200px content width and viewport-responsive section padding.
- **Do** keep interactive targets at least 44px high.
- **Do** use Accent for controls and focus; pair it with high-contrast text rather than using it for small text on dark surfaces.
- **Do** respect `prefers-reduced-motion: reduce` by removing transitions and scroll animation.

### Don't:
- **Don't** add a fourth saturated color or use the slate-blue secondary as small text on itself.
- **Don't** use ornamental gradients in place of clear hierarchy.
- **Don't** reduce the 320px minimum supported layout or remove keyboard-visible focus states.
- **Don't** fabricate testimonials or published project claims; project showcases are explicitly examples.
