---
name: nextjs-scaffold
description: Bootstrap a Next.js 16 + Tailwind v4 + TypeScript project with the full folder structure, fonts, utilities, and layout shell ready. Handles the critical Tailwind v4 font-override gotcha. Triggers when starting a new web project or when `pro-site-builder` delegates to it.
---

# nextjs-scaffold

Sets up a production-grade Next.js project in ~5 minutes with the right patterns already in place. Skips the defaults dance. Handles known gotchas that cost me hours on my last build.

## When to use

- Starting a new website from scratch
- Called by `pro-site-builder` after discovery
- User wants a Next.js + Tailwind project with good defaults

## When NOT to use

- User has an existing project (use `ui-components` or other skills to extend)
- User explicitly wants a different stack
- User wants a static HTML page

## Procedure

### Step 1: Scaffold

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --yes
```

Verify Next.js 16+ and Tailwind v4. If older versions, alert user.

### Step 2: Install common dependencies

```bash
npm install framer-motion lucide-react clsx tailwind-merge
```

If booking will be needed: also `npm install resend`.

### Step 3: Create folder structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── not-found.tsx       <-- create
│   ├── error.tsx           <-- create
│   └── icon.jpg            <-- placed here when logo exists
├── components/
│   ├── layout/             (Navbar, Footer, MobileMenu)
│   ├── ui/                 (Button, Container, SectionHeading, Divider)
│   ├── sections/           (Hero, FeatureCards, Testimonials, CTABanner)
│   ├── shared/             (AnimateOnScroll, ImageWithOverlay)
│   └── [feature]/          (rooms/, restaurant/, events/ as needed)
├── data/                   (typed data files - menu.ts, testimonials.ts, etc.)
├── lib/
│   ├── constants.ts        (SITE_NAME, DEVELOPER, CONTACT_INFO, SOCIAL_LINKS)
│   ├── utils.ts            (cn, formatCurrency)
│   └── animations.ts       (Framer Motion variants)
└── types/
    └── index.ts            (shared TypeScript types)
```

### Step 4: Write core files from templates

Copy these from `templates/`:
- `globals.css.template` -> `src/app/globals.css`
- `layout.tsx.template` -> `src/app/layout.tsx`
- `utils.ts.template` -> `src/lib/utils.ts`
- `constants.ts.template` -> `src/lib/constants.ts` (fill in SITE_NAME etc.)
- `animations.ts.template` -> `src/lib/animations.ts`
- `not-found.tsx.template` -> `src/app/not-found.tsx`
- `error.tsx.template` -> `src/app/error.tsx`

### Step 5: THE CRITICAL GOTCHA - Tailwind v4 font override

Tailwind v4's `@theme inline { --font-serif: ... }` does NOT reliably override the default `.font-serif` utility class. You'll waste 15+ minutes debugging why "Bodoni Moda" isn't showing up.

Fix: In `globals.css`, add explicit overrides at the bottom:

```css
/* Force font utility overrides - Tailwind v4 @theme doesn't reliably override */
.font-serif {
  font-family: var(--font-bodoni), "Didot", Georgia, serif !important;
  font-optical-sizing: auto;
}

.font-script {
  font-family: var(--font-dancing), cursive !important;
}

.font-sans {
  font-family: var(--font-inter), system-ui, sans-serif !important;
}
```

Without `!important`, Tailwind's default base styles win and your custom fonts don't load.

### Step 6: Wire up the layout

`layout.tsx` must:
- Load fonts via `next/font/google` with `variable:` CSS vars
- Set `metadataBase` using `NEXT_PUBLIC_SITE_URL` env var
- Include `<Navbar />` and `<Footer />` (even if they're just stubs for now)
- Set `<html lang="en">` with proper attributes
- Apply font variables to `<html>` className

### Step 7: Verify build

```bash
npx next build
```

Must pass with 0 errors. If it fails, fix before moving on.

### Step 8: Start dev server

Use `preview_start` (Claude Code MCP tool) or `npm run dev`. Confirm site loads at localhost:3000.

## Gotchas

1. **Tailwind v4 font override with !important** - the #1 pitfall. See Step 5.

2. **Next.js 16 uses App Router only** - don't mix in `pages/` directory.

3. **Turbopack is default in Next.js 16.** If you see turbopack warnings, they're usually fine. Don't disable it unless something breaks.

4. **`next/font/google` caches fonts.** First build is slower. Don't import the same font family with different settings.

5. **Don't scaffold over an existing project.** If `package.json` exists, ask the user before proceeding. `create-next-app` will fail with "directory not empty" anyway.

6. **Windows line-ending warnings are cosmetic.** `LF will be replaced by CRLF` warnings on Windows don't break anything.

7. **`lucide-react` removed brand icons** (Instagram, Facebook, Twitter) in recent versions. Don't import them - use generic icons (Globe, Share, or text labels) for social links.

8. **`create-next-app` prompts can hang CI.** Always pass `--yes` and all flags explicitly.

## Templates

See the `templates/` folder for ready-to-use file contents. Each has placeholders like `<SITE_NAME>` to fill in.
