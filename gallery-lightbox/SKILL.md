---
name: gallery-lightbox
description: Filterable masonry gallery with fullscreen lightbox - category pills, CSS Grid masonry layout, keyboard navigation (Esc/arrows), swipe support on mobile, body scroll lock, AnimatePresence transitions. Run when site needs a photo gallery page.
---

# gallery-lightbox

A polished photo gallery that handles filtering, lightbox viewing, and mobile gestures without breaking.

## When to use

- Site has a Gallery or Portfolio page
- Business is visual (restaurant, hotel, spa, photographer, designer)
- Client has 12+ photos they want to showcase

## When NOT to use

- Site only has 4-6 photos (just show them in a simple grid, no filter needed)
- Photos are part of a feed (use Instagram embed from `seo-complete` trust signals instead)

## Output

- `src/app/gallery/page.tsx` - gallery page with filter + grid + lightbox
- `src/app/gallery/layout.tsx` - metadata + SEO
- `src/data/gallery.ts` - typed list of images with categories

## Components

### FilterBar
Horizontal pill buttons. Active = filled with accent color. Inactive = outline.

```tsx
const categories = ["All", "Interior", "Food", "Events", "Exterior"];
```

### GalleryGrid
CSS Grid with responsive columns (1 / 2 / 3). Framer Motion `layout` prop on each item for smooth reshuffle when filter changes.

```tsx
<motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  <AnimatePresence>
    {filtered.map(img => (
      <motion.div key={img.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <GalleryItem image={img} onClick={openLightbox} />
      </motion.div>
    ))}
  </AnimatePresence>
</motion.div>
```

### GalleryItem
- `aspect-square` or `aspect-[4/3]` with `object-cover`
- Hover: subtle scale + dark overlay with "View" text
- Click: opens lightbox

### Lightbox
- Fixed z-70 overlay, `bg-black/90 backdrop-blur`
- Current image centered, max-w-5xl max-h-[90vh]
- Left/right chevron buttons (ChevronLeft, ChevronRight from lucide-react)
- Close X top-right
- Image counter bottom-center ("3 / 12")
- AnimatePresence crossfade between images
- Body scroll locked when open (`document.body.style.overflow = "hidden"`)

### Keyboard navigation
```tsx
useEffect(() => {
  if (!open) return;
  const handle = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };
  window.addEventListener("keydown", handle);
  return () => window.removeEventListener("keydown", handle);
}, [open]);
```

### Mobile swipe
Use Framer Motion's `drag="x"` on the lightbox image:

```tsx
<motion.img
  drag="x"
  dragConstraints={{ left: 0, right: 0 }}
  onDragEnd={(_, info) => {
    if (info.offset.x > 100) prev();
    if (info.offset.x < -100) next();
  }}
/>
```

## Data structure

```typescript
// src/types/index.ts
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "dining" | "events" | "exterior" | "interior";
  featured: boolean;
}

// src/data/gallery.ts
export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "...", alt: "Dining room at dusk", category: "interior", featured: true },
  // etc.
];
```

## Gotchas

1. **Body scroll lock must be cleaned up.** If the component unmounts while open, the body stays locked. Use `useEffect` cleanup.

2. **Framer Motion `layout` can cause flicker on first render.** Add `initial={false}` to parent `AnimatePresence` if it's annoying.

3. **CSS Grid masonry is NOT supported yet** in most browsers (only Firefox behind a flag). This implementation uses equal-height items. For TRUE masonry, use `react-masonry-css` or CSS columns layout.

4. **Lightbox images should be different size than grid thumbs.** Load small (800w) in grid, larger (1600w) in lightbox. Don't load 4000x3000 originals in the grid - massive bandwidth waste.

5. **Swipe thresholds**: 100px is a good balance. Below 50px, users accidentally navigate while scrolling. Above 200px, feels unresponsive.

6. **Filter state should be in URL.** `?filter=events` so users can share a specific filter. Use Next.js `useSearchParams()`.

7. **Alt text matters for SEO + accessibility.** Don't use "image 1" - use descriptive alt ("Wedding reception at [business] garden terrace").

## Templates

- `templates/gallery-page.tsx.template` - full page
- `templates/lightbox.tsx.template` - extracted lightbox component
- `templates/gallery-data.ts.template` - starter data file
