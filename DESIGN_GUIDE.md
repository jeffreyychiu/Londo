## TEAM 2 WORK
## Londo Platform: Design Identity & Style Guide

This document outlines the visual language and design principles for the Londo transportation platform, ensuring a consistent and premium experience across User, Driver, and Admin interfaces.

## 1. Visual North Star: "Fluid Authority"

Londo's design language balances the reliability of a premium transportation service with the fluid, dynamic nature of modern mobility. It avoids the rigid, utility-only feel of traditional apps in favor of an "editorial" aesthetic—clean, high-contrast, and spacious.

---

## 2. Color Palette

The Londo palette is anchored by a deep "Londo Blue," supported by a range of functional grays and high-contrast accents.

### Primary Colors

- **Londo Blue (#003D9B):** The core brand color. Used for primary CTAs, active states, and key branding elements. It conveys trust, authority, and professional service.
- **Londo Electric (#0052CC):** A brighter variant used for gradients, hover states, and to add depth to the primary brand color.
- **Primary Container (#0052CC):** Used for gradient endpoints and emphasis states.

### Secondary & Tertiary Colors

- **Secondary (#495F80):** A muted slate blue used for secondary actions and less important UI elements.
- **Secondary Container (#C2D8FF):** Light variant for secondary backgrounds.
- **Tertiary (#812000):** An earthy rust-orange used for special alerts and distinctions.
- **Tertiary Container (#AA2D00):** Darker variant of tertiary for high-contrast scenarios.

### Surface & Neutral Colors

- **Surface (#FAFBFF):** The primary background for a clean, airy feel.
- **Surface Container Lowest (#FFFFFF):** Pure white for cards and elevated surfaces.
- **Surface Container Low (#F3F3FD):** Slightly off-white for subtle background variations.
- **Surface Container (#EDEDF8):** Mid-tone gray for bordered sections.
- **Surface Container High (#E7E7F2):** Darker surface variant for depth.
- **On Surface (#191B23):** Primary text color (near-black).
- **On Surface Variant (#434654):** Secondary text color (muted gray).

### Functional Colors

- **Success Green (#10B981):** For positive actions (e.g., "Accept Request," "Booking Confirmed").
- **Alert Red / Error (#EF4444, #BA1A1A):** For critical information, cancellations, and destructive actions.
- **Error Container (#FFDAD6):** Light red background for error states.

### Dark Mode Support

- **Inverse Surface (#2E3038):** Dark backgrounds for dark mode.
- **Inverse On Surface (#F0F0FB):** Light text for contrast in dark mode.

---

## 3. Typography

Londo uses a modern, sans-serif stack to ensure maximum legibility across different device types.

### Primary Font: Plus Jakarta Sans

- **Usage:** Headlines, Titles, and Branding.
- **Weights:** 600, 700, 800 (Bold, Extra Bold).
- **Style:** Its wide apertures and modern proportions give Londo its "Editorial" character.
- **CSS Variable:** `font-headline`

**Example Usage:**
```tsx
<h1 className="font-headline text-5xl font-extrabold">$145.50</h1>
```

### Secondary Font: Manrope

- **Usage:** Body text and primary interface text.
- **Weights:** 400, 500, 600 (Regular, Medium).
- **Style:** Exceptional readability at small sizes on mobile devices.
- **CSS Variable:** `font-body`

**Example Usage:**
```tsx
<p className="font-body text-sm">Your current balance</p>
```

### Tertiary Font: Inter

- **Usage:** Labels, metadata, and UI annotations.
- **Weights:** 400, 500, 600, 700.
- **Style:** Crisp, technical feel for precise information.
- **CSS Variable:** `font-label`

**Example Usage:**
```tsx
<span className="font-label text-xs uppercase tracking-widest">TODAY'S TRIPS</span>
```

---

## 4. Design Principles & UI Elements

### Shape & Roundness

The **"Londo Curve"** relies on consistent border-radius values:

- **Extra Large Cards:** `rounded-[2rem]` (32px) - Hero sections, large components.
- **Large Cards:** `rounded-3xl` (24px) - Primary card containers.
- **Medium Elements:** `rounded-2xl` (16px) - Secondary cards, input fields.
- **Small Elements:** `rounded-xl` (12px) - Small buttons, chips.
- **Pill Shapes:** `rounded-full` - For badges, fully rounded buttons.

**Color Usage with Roundness:**
- Larger radius = more friendly, primary focus.
- Smaller radius = secondary, utilitarian.

### Shadows & Depth

Londo minimizes heavy drop shadows in favor of **tonal layering** and **glassmorphism**:

- **Subtle Depth:** `shadow-[0px_12px_32px_rgba(25,27,35,0.06)]` - Used on cards to create elevation without harshness.
- **Strategic Shadows:** `shadow-lg shadow-primary/20` - Only on floating CTAs or key components.
- **Glassmorphism:** Used on navigation bars (e.g., BottomNavBar) with `backdrop-blur-md` to maintain context and modern appeal.

**Example:**
```tsx
<div className="bg-white/70 backdrop-blur-xl shadow-[0px_12px_32px_rgba(25,27,35,0.06)]">
  {/* Content floats above background */}
</div>
```

### Iconography

- **Style:** Minimalist, thin-stroke icons (Material Symbols Outlined).
- **Size:** 24px (default), 16px (compact), 32px+ (hero).
- **Color:** Inherits brand primary (#003D9B) or muted slate for inactive states.
- **Fill Variant:** Occasionally use `fontVariationSettings: 'FILL' 1` for emphasis on active states.

**Example:**
```tsx
<span className="material-symbols-outlined text-primary">directions_car</span>
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
```

---

## 5. Component Patterns

### Hero Sections (Bento Layout)

Londo uses asymmetric grid layouts to create visual interest:

- Primary large card (2/3 width on desktop) with gradient background.
- Supporting smaller cards (1/3 width) with surface colors.
- Deep shadows and rounded corners for elevation.

**Example:** Driver Dashboard earnings section with balance card + weekly summary.

### Bottom Navigation (Mobile)

- Glassmorphic background: `bg-white/80 backdrop-blur-md`
- Rounded top corners: `rounded-t-[1.5rem]`
- Active tab highlights with primary color gradient.

### Data Tables

- Header row with uppercase labels in muted gray.
- Row hover states for interactivity.
- Status badges with color-coded backgrounds.
- Pagination controls at the bottom.

### Input Fields & Forms

- Background: `bg-surface-container-low`
- Focus state: `focus:ring-2 focus:ring-primary/20`
- Rounded: `rounded-xl` (12px minimum)
- Border: None (uses background color only).

---

## 6. Screen Hierarchy

### Z-Index Strategy

*   **Background Layer (z-0):** Maps, images, decorative blur elements.
*   **Content Layer (z-10):** Cards, sections, main UI.
*   **Overlay Layer (z-20+):** Modals, sidebars, floating buttons.
*   **Top Layer (z-50):** Fixed headers, navigation bars.

### Information Architecture

*   **Primary Information (Top):** High-level summaries (earnings, status, active trips).
*   **Secondary Information (Middle):** Detailed lists, activity logs, metrics.
*   **Tertiary Information (Bottom):** Support links, legal text, version info.

### Responsive Breakpoints

Tailwind standard breakpoints are used:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## 7. Animations & Interactions

### Transitions

- Default: `transition-all duration-200` for component states.
- Slow: `duration-300` for page transitions.
- Fast: `duration-100` for micro-interactions.

### Hover States

- **Buttons:** `active:scale-[0.98]` for tactile feedback.
- **Cards:** `hover:bg-surface-container-low` for subtle elevation.
- **Gradients:** `hover:shadow-[0px_12px_32px_...]/35]` for enhanced depth.

### Loading States

- **Pulsing:** `animate-pulse` for pending actions.
- **Disabled:** `opacity-75 cursor-not-allowed` for inactive elements.
- **In Progress:** Color shifts or spinner animations.

---

## 8. Accessibility & Contrast

- **Text Contrast:** All text meets WCAG AA standards (4.5:1 minimum ratio).
- **Focus States:** Visible focus rings prevent keyboard navigation issues.
- **Icon Labels:** Material Symbols are always paired with text labels for clarity.
- **Color Blindness:** Color meanings are never conveyed by color alone (see badges with text labels).

---

## 9. Platform-Specific Principles

### User Experience

- **Friendly & Accessible:** Large touch targets, clear CTAs.
- **Quick Flows:** Ride booking, delivery request, payment confirmation in 3–4 steps.
- **Trust Indicators:** Driver ratings, real-time location, transparent pricing.

### Driver Experience

- **Real-Time Feedback:** Live earnings, active trip tracking, urgent request alerts.
- **Minimalist Interface:** Focus on actionable items (accept/reject, trip status).
- **Map Integration:** Full-screen maps with floating controls for context preservation.

### Admin Experience

- **Dashboard Overview:** High-level metrics and quick filters.
- **Detailed Management:** Searchable tables, bulk actions, detailed modals.
- **Sidebar Navigation:** Quick access to key sections without page full reloads.

---

## 10. Implementation Notes

### Tailwind Configuration

All colors, fonts, and spacing are defined in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#003D9B',
      'primary-container': '#0052CC',
      secondary: '#495F80',
      // ... all colors listed above
    },
    fontFamily: {
      headline: ['Plus Jakarta Sans'],
      body: ['Manrope'],
      label: ['Inter']
    },
    borderRadius: {
      DEFAULT: '0.25rem',
      lg: '0.5rem',
      xl: '0.75rem',
      full: '9999px'
    }
  }
}
```

### Component Reusability

Common components (`Button`, `Card`, `Input`) accept props for variant (primary, secondary, success) to maintain consistency across the platform.

---

## 11. Design Tokens Reference

| Token | Value | Usage |
|-------|-------|-------|
| Primary Color | #003D9B | Main CTAs, active states, branding |
| Primary Container | #0052CC | Gradients, emphasis |
| Secondary | #495F80 | Secondary actions |
| Success | #10B981 | Confirmations, positive states |
| Error | #BA1A1a | Cancellations, alerts |
| Surface | #FAFBFF | Primary background |
| On Surface | #191B23 | Primary text |
| Radius Large | 24px – 32px | Hero cards, modals |
| Radius Medium | 12px – 16px | Input fields, secondary cards |
| Shadow | `0px 12px 32px rgba(25,27,35,0.06)` | Depth creation |
| Font Headline | Plus Jakarta Sans | Titles, branding |
| Font Body | Manrope | Primary UI text |
| Font Label | Inter | Metadata, annotations |

---

## 12. Future Enhancements

- **Micro-interactions:** Haptic feedback on mobile, detailed animations on desktop.
- **Dark Mode:** Full support across all platform sections.
- **Accessibility Modes:** High-contrast mode, dyslexia-friendly fonts.
- **Extended Animation Library:** Entrance/exit animations, progressive content loading.

---

**Last Updated:** April 2026  
**Version:** 1.0.2  
**Maintained By:** Londo Design System Team
