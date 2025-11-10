# Design Guidelines: Digital Wedding Memory Website Landing Page

## Design Approach
**Reference-Based Inspiration:** Drawing from Airbnb's emotional storytelling, Apple's elegant minimalism, and premium wedding platforms like The Knot. This is a showcase page emphasizing cinematic beauty and emotional resonance over conversion optimization.

## Typography System
- **Display Font:** Serif font (Google Fonts: Playfair Display or Cormorant Garamond) for headlines - elegant, romantic, timeless
- **Body Font:** Sans-serif (Google Fonts: Inter or DM Sans) for readability
- **Hierarchy:**
  - Hero headline: text-5xl md:text-7xl, serif, font-light
  - Section headlines: text-3xl md:text-5xl, serif, font-light
  - Feature titles: text-xl md:text-2xl, sans-serif, font-medium
  - Body text: text-base md:text-lg, sans-serif, font-normal
  - Captions: text-sm, sans-serif, font-light

## Layout System
**Spacing Units:** Use Tailwind spacing of 4, 8, 12, 16, 20, 24, and 32 for consistent vertical rhythm.
- Section padding: py-20 md:py-32
- Container max-width: max-w-6xl for content, max-w-7xl for wide sections
- Content spacing: space-y-8 md:space-y-12 between elements

## Component Library

### Hero Section
- Full viewport height (min-h-screen) with large emotional couple photo background
- Subtle overlay for text readability
- Centered content with headline, sub-headline, and dual CTAs ("View Demo" primary)
- Buttons with backdrop-blur-md and semi-transparent backgrounds

### Problem Section
- Clean layout with numbered pain points or icon-based list
- Bold pull quote: "Memories deserve to be experienced, not stored." (text-2xl md:text-4xl, centered)
- Light background treatment, generous padding

### Product Introduction
- Three bold statements stacked vertically with strikethrough styling for "Not an invitation. Not a Google Drive link."
- Final word "A story." emphasized larger

### Features Grid
- 3-column grid on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each feature card with icon (Heroicons), title, description
- Cards with subtle borders, generous padding (p-8)
- Hover: subtle lift effect (transform scale)

### Demo Preview
- Large visual mockup showcase (browser frame or device mockup)
- Single centered CTA button below
- Optional: Side-by-side mockups showing desktop and mobile views

### Emotional Story Section
- Centered, poetry-like text layout with max-w-3xl
- Large line height for breathing room
- Minimal design - let words speak

### How It Works
- Horizontal 3-step flow with connecting lines/arrows
- Each step: large number, title, brief description
- Icons or illustrations for each step
- Responsive: stacks vertically on mobile

### Footer
- Simple, centered tagline
- Minimal links if needed (Privacy, Contact)
- Clean, spacious design

## Images
- **Hero Image:** Large, high-quality emotional wedding photo - couple embracing, candid moment, golden hour lighting preferred. Full-bleed background.
- **Demo Section:** Browser mockup screenshots showing example memory website interface
- **Feature Icons:** Use Heroicons (outline style) for each feature
- **Section Backgrounds:** Occasional soft gradient overlays or subtle texture backgrounds for visual interest

## Visual Treatment
- Soft, romantic color palette (whites, creams, soft grays)
- Generous whitespace throughout
- Subtle shadows on cards (shadow-sm to shadow-md)
- Minimal animations: fade-in on scroll only for major sections
- Photo quality prioritized over graphic elements

## Navigation
- Minimal fixed header with logo and optional "View Demo" CTA
- Transparent background with backdrop blur on scroll
- Simple, clean design that doesn't compete with content

## Mobile Optimization
- All multi-column layouts collapse to single column
- Hero maintains impact with adjusted text sizes
- Touch-friendly button sizes (min-height: 44px)
- Maintain generous spacing on mobile (py-12 instead of py-20)