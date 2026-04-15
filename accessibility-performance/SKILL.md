---
name: accessibility-performance
description: Final quality pass - audits and fixes accessibility issues (keyboard nav, focus states, ARIA labels, contrast, reduced motion) and performance (Core Web Vitals targets, image optimization, lazy loading, bundle size). Outputs a client-facing audit report. Run before seo-complete and deploy-and-handoff.
---

# accessibility-performance

Ensures the site works for everyone and loads fast. Not a checkbox - real audit with fixes.

## When to use

- Near end of build, after features are in place
- Before deploying to production
- When running an audit on an existing site
- When user asks "is this site accessible/fast?"

## When NOT to use

- Mid-build when components are still changing
- User explicitly doesn't care about a11y/perf (rare, but OK for prototypes)

## Output

- Issues fixed in code directly
- `AUDIT_REPORT.md` in project root - client-facing report showing what was audited, what was fixed, what remains

## Accessibility checklist

### Keyboard navigation
- Every interactive element reachable with Tab
- Focus order matches visual order
- Visible focus indicator on all focusable elements (`:focus-visible` outline)
- Skip-to-content link at top of page (hidden until focused)
- Modal/lightbox traps focus (Tab cycles within, Esc closes)

### Screen readers
- Every `<img>` has alt text (empty `alt=""` OK for decorative)
- Every form input has associated `<label>`
- Error messages use `aria-describedby` to connect to fields
- Decorative SVG icons have `aria-hidden="true"`
- Interactive SVG icons have `role="img"` + `aria-label`
- Links that open new tabs have `rel="noopener noreferrer"` + aria announcement

### Semantic HTML
- One `<h1>` per page
- Heading order logical (h1 -> h2 -> h3, no skipping)
- `<nav>`, `<main>`, `<footer>`, `<article>`, `<aside>` used correctly
- Lists use `<ul>`/`<ol>` + `<li>`
- Contact info uses `<address>` element

### Color contrast (WCAG AA)
- Body text: 4.5:1 minimum against background
- Large text (18pt+ or 14pt bold): 3:1 minimum
- UI components (buttons, form borders): 3:1 minimum
- Use https://webaim.org/resources/contrastchecker/ or Chrome DevTools a11y pane

### Motion
- All animations respect `prefers-reduced-motion`
- No auto-playing video with sound
- No flashing/strobing content > 3 times per second
- Carousel auto-advance pauseable or slow enough (6+ seconds)

### Forms
- Required fields marked with `required` + visible asterisk/label
- Inline validation with clear error messages
- Submit button disabled during submission (prevents double-submit)
- Success state announced to screen readers (`aria-live="polite"`)

## Performance checklist

### Core Web Vitals targets
- LCP (Largest Contentful Paint): < 2.5s
- INP (Interaction to Next Paint): < 200ms
- CLS (Cumulative Layout Shift): < 0.1

### Image optimization
- All images use `next/image` component (not raw `<img>` or `background-image`)
- `sizes` prop set appropriately on responsive images
- Hero image has `priority` prop (preloads)
- Below-fold images lazy load (default with next/image)
- WebP/AVIF generation handled by Next.js (automatic)
- No images over 500KB unoptimized

### Fonts
- `next/font/google` with `display: "swap"` on all fonts
- Max 2 font families per site (display + body)
- Variable fonts preferred over multiple weights

### JavaScript
- Dynamic imports for heavy components (e.g. lightbox, modal) - `next/dynamic`
- Client components only where needed (default to server)
- Third-party scripts loaded with `next/script` strategy="lazyOnload"
- No unnecessary re-renders (check React DevTools profiler if complex)

### CSS
- Tailwind v4 purges unused styles automatically
- No large CSS libraries imported wholesale

### Bundle analysis
Run `npm run build` and check output. Targets:
- First Load JS per page: < 200KB
- Middleware: < 30KB

If over, identify heavy imports (`@next/bundle-analyzer`) and dynamic-import them.

## Procedure

### Step 1: Automated audits first

Run these:
```bash
# Lighthouse (via Chrome)
# Or use web.dev/measure with the deployed URL

# Bundle analysis
npm install --save-dev @next/bundle-analyzer
# Add to next.config, run: ANALYZE=true npm run build

# axe-core dev pane in Chrome DevTools -> Lighthouse tab -> Accessibility
```

### Step 2: Manual keyboard test

Tab through the entire page. Every interactive element should:
- Receive focus in logical order
- Show a visible focus ring
- Respond to Enter/Space

### Step 3: Screen reader spot-check

Use NVDA (Windows), VoiceOver (Mac), or TalkBack (Android) on 3 key pages:
- Home
- Booking/contact form
- Gallery/menu

Listen for:
- Does the page title announce?
- Do headings announce in order?
- Are images described or silent (if decorative)?
- Are buttons/links described clearly?

### Step 4: Fix issues

Common fixes:

```tsx
// Focus visible outline
<button className="focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2" />

// ARIA label on icon button
<button aria-label="Close menu">
  <X className="h-6 w-6" aria-hidden="true" />
</button>

// Skip link
<a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-gold focus:text-white focus:px-4 focus:py-2">
  Skip to content
</a>

// Form field + label + error
<div>
  <label htmlFor="email" className="...">Email</label>
  <input
    id="email"
    aria-describedby={errors.email ? "email-error" : undefined}
    aria-invalid={!!errors.email}
  />
  {errors.email && (
    <span id="email-error" role="alert" className="text-red-600">
      {errors.email}
    </span>
  )}
</div>

// Live region for success/error
<div aria-live="polite" aria-atomic="true">
  {status === "success" && "Reservation sent"}
</div>
```

### Step 5: Write audit report

`AUDIT_REPORT.md`:

```markdown
# Accessibility & Performance Audit

Date: [DATE]
Site: [URL]

## Lighthouse scores
- Performance: 95/100
- Accessibility: 100/100
- Best Practices: 100/100
- SEO: 100/100

## Core Web Vitals
- LCP: 1.8s (good)
- INP: 120ms (good)
- CLS: 0.05 (good)

## Accessibility issues found and fixed
1. Missing alt text on 3 gallery images - added
2. Focus state invisible on Navbar links - added :focus-visible ring
3. Mobile menu didn't trap focus - added focus trap

## Accessibility issues remaining
- None

## Performance optimizations applied
1. Hero image now priority loaded
2. Gallery lightbox lazy-loaded with next/dynamic
3. Testimonials data moved to server component

## Recommendations for ongoing
- Add new images at 1920w max, compress below 500KB
- If adding blog, paginate posts (avoid huge pages)
- Monitor Core Web Vitals monthly via Google Search Console
```

## Gotchas

1. **Focus rings look ugly but are non-negotiable.** Don't `outline: none` without a replacement. Use `focus-visible:` so they only show for keyboard users.

2. **`sr-only` is your friend.** Tailwind's `sr-only` class hides content visually but keeps it for screen readers. Perfect for hidden labels.

3. **Don't use `aria-label` on non-interactive elements.** Screen readers won't announce most of them. ARIA's first rule: don't use ARIA.

4. **`next/image` with `fill` + `sizes` is a common pitfall.** Without `sizes`, images load at full resolution on mobile. Always set it.

5. **Client components bloat the bundle.** Audit every `"use client"` - does it really need to be client? Server components don't ship JS.

6. **Lighthouse runs against production builds.** Dev mode scores are misleading. Always test against `npm run build && npm start` or a deployed preview.

7. **Color contrast failures are the easiest to fix.** Most sites fail because of light gray text on white. Bump the gray darker until it passes.

## References

- `references/audit-checklist.md` - full checklist in print-friendly format
