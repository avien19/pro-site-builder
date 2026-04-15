---
name: ui-components
description: Builds the full standard component library - Navbar (scroll-transparent), Footer (with developer credit), Mobile menu, Hero (5 variants), FeatureCards, Testimonials carousel, CTABanner, Button, Container, SectionHeading, Divider, AnimateOnScroll wrapper. Mood-aware so visuals match the chosen design system.
---

# ui-components

The core component library every business site needs. One shape, multiple mood variants.

## When to use

- After `design-system-builder` has applied palette + fonts
- When adding components to an existing site
- When user asks to "build the header" or "build the footer"

## When NOT to use

- For feature-specific components (use `booking-system`, `gallery-lightbox`, `menu-tabs` instead)
- User has a specific design system already (follow that)

## Output

20+ component files across `src/components/{layout,ui,sections,shared}/`.

## Components built

### Layout
- **Navbar** - fixed, scroll-transparent-to-solid, active link state, mobile hamburger
- **Footer** - 4-column: brand, links, contact, hours + developer credit section
- **MobileMenu** - slide-in drawer with body scroll lock, Framer Motion AnimatePresence

### UI primitives
- **Container** - max-w-7xl wrapper with responsive padding
- **Button** - primary / secondary / ghost variants, sm/md/lg sizes, optional href (renders as Link)
- **SectionHeading** - serif title + optional gold divider + optional subtitle, left/center align
- **Divider** - gold ornamental divider with rotated diamond

### Sections
- **Hero** - 5 variants controlled by `variant` prop:
  - `fullscreen` - full viewport with overlay + CTAs
  - `split` - image + text side-by-side
  - `video` - autoplaying muted loop background
  - `minimal` - text only, lots of whitespace
  - `slider` - crossfading image slider with dot nav
- **FeatureCards** - 3-up grid with hover zoom, scroll-reveal stagger
- **Testimonials** - auto-advancing carousel with dot nav
- **CTABanner** - full-width section with bg image + overlay + heading + button

### Shared
- **AnimateOnScroll** - Framer Motion wrapper, triggers on view once
- **ImageWithOverlay** - OptimizedImage + gradient overlay + positioned text

### Utility sections (from "astonishing" upgrades)
- **FAQ** - accordion with smooth expand/collapse
- **Timeline** - animated story/history section
- **StatsCounter** - animated number counter on scroll
- **StickyCTA** - floating reserve/book button that appears after scroll

## Procedure

### Step 1: Read mood + polish tier

From `site-plan.md`:
- Mood determines colors/fonts (already in globals.css)
- Polish tier determines micro-interactions layered on top (see `micro-interactions` skill)

### Step 2: Build layout shell first

In order (each depends on previous):
1. `Container` - others use it
2. `Button` - others use it
3. `AnimateOnScroll` - sections use it
4. `SectionHeading` - sections use it
5. `Divider` - sections use it
6. `Navbar` - top of site
7. `Footer` - bottom of site
8. `MobileMenu` - triggered by Navbar

Wire Navbar + Footer into `app/layout.tsx`.

### Step 3: Build sections

9. `Hero` - pick variant from site-plan
10. `FeatureCards` - 3-up with 3 categories from site-plan
11. `Testimonials` - with placeholder testimonials in `data/testimonials.ts`
12. `CTABanner` - final conversion section

### Step 4: Optional sections (if site-plan says so)

- `FAQ` if client has FAQ content
- `Timeline` if client has a "history" or "our story" to tell visually
- `StatsCounter` if there are impressive numbers (years in business, dishes served, etc.)
- `StickyCTA` if booking/reservation is the primary conversion

### Step 5: Compose home page

Open `src/app/page.tsx` and assemble:

```tsx
<>
  <Hero variant={moodHero} ... />
  <WelcomeSection />            {/* Container with intro copy */}
  <FeatureCards />
  <ParallaxDivider />           {/* Optional, fixed bg image */}
  <Testimonials />
  <StatsCounter />              {/* If used */}
  <CTABanner />
</>
```

## Navbar - the details that matter

This is the single most impactful component for perceived quality. Get these right:

```tsx
// 1. Fixed positioning with z-50
<header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500" />

// 2. Scroll listener (useEffect) - goes from transparent to solid at 80px scroll
const [scrolled, setScrolled] = useState(false);
useEffect(() => {
  const handle = () => setScrolled(window.scrollY > 80);
  window.addEventListener("scroll", handle, { passive: true });
  handle();
  return () => window.removeEventListener("scroll", handle);
}, []);

// 3. If current page is NOT home, force solid state
const showSolid = scrolled || !isHome;

// 4. Brand text in mood-matching font
// - Warm luxury / Coastal luxury / Earthy: font-serif uppercase tracking-[0.18em]
// - Dark luxury / Bold editorial: font-serif uppercase tracking wider
// - Modern minimal / Corporate: font-sans semibold
// - Playful: font-serif (soft variant)

// 5. Nav links in font-sans uppercase tracking-widest text-xs, active state in accent color
```

## Footer - always include developer credit

Copy the pattern from `templates/Footer.tsx.template`. The developer credit section (pulled from `DEVELOPER` constant in constants.ts) appears bottom-right on desktop, centered on mobile.

## Gotchas

1. **Navbar scroll-transparent requires JS.** Server components can't have useState/useEffect. The Navbar MUST be a client component (`"use client"` at top).

2. **`usePathname()` requires client component** - used for active link state.

3. **Mobile menu body scroll lock:** when open, set `document.body.style.overflow = "hidden"`. When closed, restore. Don't forget cleanup in useEffect return.

4. **Logo + brand text in Navbar** - if client has a logo with the business name already in it (cursive, stylized), don't duplicate the text next to it. Show logo only, or logo + tagline (not logo + name).

5. **Testimonials carousel auto-advance** - clear the interval in useEffect cleanup. Users get motion sick if it advances too fast. 6 seconds minimum.

6. **`StickyCTA` should appear AFTER the hero** - set visible only when `scrollY > window.innerHeight`. Don't show it immediately.

7. **5 Hero variants is overkill if site-plan.md picked one** - only build the variant you need. Don't export all 5. Reduce bundle.

## Templates

See `templates/` folder for all 20+ component files. Placeholders in each marked with `<...>` that need filling from site-plan.md.
