---
name: image-pipeline
description: Sets up reliable image handling - next/image wrapper with blur placeholders, responsive sizes, client-upload folder pattern, pre-verified Unsplash URLs by vertical, and fallback handling for broken external images. Run after design-system-builder.
---

# image-pipeline

Images are the #1 cause of visual jank on websites. This skill gets them right upfront.

## When to use

- After scaffold + design system are set up
- When client hands over photos (folder upload pattern)
- When existing site has broken image URLs

## When NOT to use

- User wants to manage all images manually
- Static single-image site with no photo management needed

## Output

- `src/components/shared/OptimizedImage.tsx` - wrapper around next/image
- `src/lib/images.ts` - pre-verified Unsplash URL library by vertical
- `public/images/photos/` - empty folder for client uploads
- `public/images/fallback.jpg` - fallback image for broken URLs
- Documentation in `README.md` for client

## Procedure

### Step 1: Create OptimizedImage wrapper

`src/components/shared/OptimizedImage.tsx`:

```tsx
import Image, { ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface OptimizedImageProps extends Omit<ImageProps, "src"> {
  src: string;
  aspectRatio?: "square" | "portrait" | "landscape" | "wide";
  rounded?: boolean;
}

const aspectClass = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-video",
};

export function OptimizedImage({
  src,
  alt,
  className,
  aspectRatio = "landscape",
  rounded = false,
  ...props
}: OptimizedImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        aspectClass[aspectRatio],
        rounded && "rounded-sm",
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover"
        placeholder={src.includes("unsplash") ? "empty" : undefined}
        {...props}
      />
    </div>
  );
}
```

### Step 2: Create image library

`src/lib/images.ts`:

```ts
// Pre-verified Unsplash IDs by vertical (tested to resolve correctly)
// Add ?w=800&q=80 suffix at use site, or use higher widths for hero

const UNSPLASH_BASE = "https://images.unsplash.com/photo-";

export const STOCK_IMAGES = {
  restaurant: {
    heroInterior: UNSPLASH_BASE + "1517248135467-4c7edcad34c4",
    diningRoom: UNSPLASH_BASE + "1414235077428-338989a2e8c0",
    foodPlating: UNSPLASH_BASE + "1559339352-11d035aa65de",
    chef: UNSPLASH_BASE + "1577219491135-ce391730fb2c",
    // Add more verified IDs
  },
  hotel: {
    lobby: UNSPLASH_BASE + "1542314831-068cd1dbfeeb",
    room: UNSPLASH_BASE + "1618773928121-c32242e63f39",
    exterior: UNSPLASH_BASE + "1566073771259-6a8506099945",
  },
  spa: {
    treatment: UNSPLASH_BASE + "1544161515-4ab6ce6db874",
    wellness: UNSPLASH_BASE + "1515377905703-c4788e51af15",
  },
  agency: {
    office: UNSPLASH_BASE + "1497366216548-37526070297c",
    team: UNSPLASH_BASE + "1522202176988-66273c2fd55f",
  },
  events: {
    wedding: UNSPLASH_BASE + "1519167758481-83f550bb49b3",
    reception: UNSPLASH_BASE + "1464366400600-7168b8af9bc3",
    outdoor: UNSPLASH_BASE + "1530103862676-de8c9debad1d",
  },
};

export function unsplashUrl(id: string, width = 800, quality = 80) {
  return `${id}?w=${width}&q=${quality}`;
}

export const FALLBACK_IMAGE = "/images/fallback.jpg";
```

### Step 3: Create client upload folder

```bash
mkdir -p public/images/photos
```

Add a README inside:

```
public/images/photos/README.txt:

Drop your business photos here. Supported: .jpg, .jpeg, .png, .webp
Recommended sizes:
- Hero: 1920x1080 or larger (landscape)
- Card: 800x600 minimum
- Gallery: 1200x900 minimum

Compress before uploading (tinypng.com or squoosh.app)
Max file size: 500KB per image for web performance
```

### Step 4: Fallback image

Download a generic fallback image to `public/images/fallback.jpg`. Gray gradient, 1920x1080, under 50KB. Used when external URLs break.

### Step 5: Check existing image URLs

If working on existing site, scan for image URLs and test each:

```bash
node -e "
const urls = [/* list of URLs from grep */];
Promise.all(urls.map(url =>
  fetch(url, { method: 'HEAD' }).then(r => ({ url, ok: r.ok }))
)).then(results => {
  results.filter(r => !r.ok).forEach(r => console.log('BROKEN:', r.url));
});
"
```

Replace any broken ones using `STOCK_IMAGES` library.

## Gotchas

1. **Unsplash IDs become invalid over time.** Photographers delete photos. Test URLs periodically. Keep the pre-verified library updated.

2. **`next/image` with `fill` requires parent with `position: relative`** - the wrapper pattern handles this.

3. **`sizes` prop matters for performance.** Without it, browsers fetch full-resolution images on mobile. The template uses a sensible default.

4. **Blur placeholders need base64 or a valid Unsplash URL.** Setting `placeholder="blur"` with just a URL prop requires Next.js to generate the blur data URL - which only works for local/static imports. For dynamic URLs, use a plain `placeholder` or pre-generate.

5. **Client uploads go in `public/`, not `src/`.** `public/` is served statically. `src/` is bundled.

6. **SVG icons - use `lucide-react` instead.** Don't mix SVG icons with `next/image`. Use `lucide-react` for interface icons, `next/image` for photos.

7. **Background images (CSS `background-image: url(...)`) are NOT optimized.** They skip next/image entirely. Use `<OptimizedImage fill />` with absolute positioning instead for hero backgrounds that need optimization.
