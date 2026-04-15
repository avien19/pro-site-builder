---
name: seo-complete
description: Comprehensive SEO setup - per-page metadata (OG, Twitter, canonical), JSON-LD structured data (picks right schema based on business vertical), sitemap.xml, robots.txt with AI bot allowlist, llms.txt and llms-full.txt for LLM crawlers, favicon, geo coordinates, trust signals (Instagram feed, Google Reviews, awards), analytics (Vercel + GA4), plus post-launch guides for Google Business Profile and Search Console.
---

# seo-complete

The single most impactful skill for getting business websites found. Not just tags - full discoverability stack.

## When to use

- After site content is in place (near end of build)
- Adding SEO to an existing site
- User asks "why isn't my site showing up on Google"

## When NOT to use

- Pre-launch when content is still changing (will have to update anyway)
- Private internal sites not meant to be indexed

## Output

### New files
- `src/app/sitemap.ts` -> generates `/sitemap.xml`
- `src/app/robots.ts` -> generates `/robots.txt`
- `public/llms.txt` - concise site summary for AI crawlers
- `public/llms-full.txt` - detailed content for LLMs
- `src/app/icon.jpg` (or similar) - favicon from logo
- Per-page `layout.tsx` files for client components that can't export metadata

### Updated files
- `src/app/layout.tsx` - enhanced metadata + JSON-LD scripts
- `src/lib/constants.ts` - adds SITE_URL, SITE_KEYWORDS, geo coordinates

### Documentation
- `SEO_SETUP.md` - post-launch checklist (GSC, Google Business Profile, citation building)

## Procedure

### Step 1: Enhance root metadata

`src/app/layout.tsx` - expand the metadata export:

```tsx
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - ${SITE_TAGLINE} | ${CITY}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "<Vertical>",  // e.g. "Restaurant"
  applicationName: SITE_NAME,
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "<locale>",  // e.g. "en_PH"
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} - ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [{
      url: "/images/logo.jpg",
      width: 1080,
      height: 1080,
      alt: `${SITE_NAME} - ${SITE_TAGLINE}`,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} - ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: ["/images/logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.jpg", type: "image/jpeg" }],
    apple: "/icon.jpg",
  },
  verification: {
    // Fill after Google Search Console setup:
    // google: "...",
  },
};
```

### Step 2: JSON-LD structured data

Pick schema(s) based on vertical:

- **Restaurant** -> `Restaurant` schema
- **Hotel/resort** -> `Hotel` schema
- **Event venue** -> `EventVenue` + `LocalBusiness`
- **Spa/salon** -> `HealthAndBeautyBusiness`
- **Agency/services** -> `ProfessionalService`
- **Retail** -> `Store`
- **SaaS** -> `SoftwareApplication` + `Organization`
- **Always include** - `WebSite` + `Organization`

Example for Restaurant:

```tsx
const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: CONTACT_INFO.mobile,
  email: CONTACT_INFO.email,
  image: `${SITE_URL}/images/logo.jpg`,
  priceRange: "<$ | $$ | $$$ | $$$$>",
  servesCuisine: ["<cuisine>"],
  acceptsReservations: true,
  address: {
    "@type": "PostalAddress",
    streetAddress: "<street>",
    addressLocality: CONTACT_INFO.addressLocality,
    addressRegion: CONTACT_INFO.addressRegion,
    postalCode: CONTACT_INFO.postalCode,
    addressCountry: CONTACT_INFO.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CONTACT_INFO.latitude,
    longitude: CONTACT_INFO.longitude,
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    opens: "10:00",
    closes: "22:00",
  }],
  sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.instagram],
  hasMenu: `${SITE_URL}/restaurant`,
};
```

Inject in root layout:

```tsx
<head>
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
  />
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
  />
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
  />
</head>
```

Test with https://validator.schema.org/

### Step 3: sitemap.ts

```tsx
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/restaurant", priority: 0.9, changeFrequency: "weekly" as const },
    // ... all pages
  ];
  return pages.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
```

### Step 4: robots.ts with AI bot allowlist

```tsx
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: "Googlebot", allow: "/" },
      {
        userAgent: [
          "GPTBot", "ChatGPT-User", "OAI-SearchBot", "PerplexityBot",
          "ClaudeBot", "anthropic-ai", "Claude-Web", "Google-Extended",
          "CCBot", "Applebot-Extended", "meta-externalagent", "Bytespider",
        ],
        allow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
```

### Step 5: llms.txt and llms-full.txt

See templates in `templates/llms.txt.template` and `templates/llms-full.txt.template`.

Quick version (llms.txt):
- H1 with business name + what it is
- Blockquote with one-sentence summary
- Location & contact
- What we offer (bullets)
- Key pages (linked)
- Signature items (if restaurant/retail)

Long version (llms-full.txt):
- Everything from llms.txt
- Full About section
- Full menu / service list with prices
- FAQ
- Event venues / room details

These are picked up by LLM crawlers (GPT-4, Claude, Gemini with web search) when users ask about the business.

### Step 6: Favicon

```bash
cp public/images/logo.jpg src/app/icon.jpg
```

Next.js auto-generates favicon from `src/app/icon.*`. For Apple touch icon, keep the same file - config in metadata handles it.

### Step 7: Per-page metadata

Each page gets its own title + description + keywords.

For server components (page.tsx not "use client"):
```tsx
export const metadata: Metadata = {
  title: "Menu - Filipino Cuisine",
  description: "...",
  alternates: { canonical: "/restaurant" },
  openGraph: { title: "...", description: "...", url: "/restaurant" },
};
```

For client components (has "use client" at top), create a `layout.tsx` sibling that exports metadata:

```tsx
// src/app/restaurant/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = { /* ... */ };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
```

Do this for every page. Hero on page uses the metadata from this file automatically.

### Step 8: Trust signals (Instagram, Google Reviews, Awards)

Add a trust signals section to home page or about page:

- **Instagram feed embed** - use `@instagram-widget-api` or the Instagram oEmbed API. Or a screenshot grid (simpler).
- **Google Reviews** - use the Google Places API. Display star rating + 2-3 recent reviews.
- **Awards/press section** - if client has any. Grid of logos + a quote.
- **Trust badges** - "SSL secure", "Family owned since YYYY", certifications (Halal, organic, etc.)

Each one is optional - only add if client has the material.

### Step 9: Analytics

Based on site-plan.md:

**Vercel Analytics** (simplest, free for hobby):
```bash
npm install @vercel/analytics
```
```tsx
// layout.tsx
import { Analytics } from "@vercel/analytics/react";
// In body:
<Analytics />
```

**Google Analytics 4**:
```tsx
import Script from "next/script";
// In layout.tsx head:
<Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
<Script id="ga" strategy="afterInteractive">
  {`window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_ID}');`}
</Script>
```

**Conversion events** - track booking form submissions:
```tsx
// On booking success:
if (typeof window !== "undefined" && window.gtag) {
  window.gtag("event", "booking_submit", { value: 1 });
}
```

### Step 10: Post-launch setup guide

Create `SEO_SETUP.md`:

```markdown
# SEO Launch Checklist

## Immediate (Day 1)
1. Set `NEXT_PUBLIC_SITE_URL` in Vercel to your real domain
2. Verify robots.txt: https://yourdomain.com/robots.txt
3. Verify sitemap.xml: https://yourdomain.com/sitemap.xml
4. Test structured data: https://validator.schema.org/

## Google Search Console (Week 1)
1. Go to https://search.google.com/search-console
2. Add property (URL prefix method)
3. Verify ownership (use HTML tag method - add verification code to metadata.verification.google)
4. Submit sitemap: https://yourdomain.com/sitemap.xml
5. Request indexing for home page + 3-4 key pages

## Google Business Profile (MOST IMPORTANT for local businesses)
1. Go to https://business.google.com
2. Create profile with exact business name, address, phone (must match website)
3. Add business category (matches vertical)
4. Add website URL
5. Add hours (matches website)
6. Verify with video (5 minutes, shows business exterior + interior + signage)
7. Wait 1-5 days for approval
8. Once verified: add photos, respond to reviews, post updates weekly

## Social cross-linking
1. Add website URL to Facebook page About
2. Add website URL to Instagram bio
3. Add website URL to any other social profiles

## Citations (Week 2-4)
For local businesses, list on:
- TripAdvisor (if restaurant/hotel)
- Yelp (US)
- Foursquare
- OpenTable / Resy (if restaurant)
- Industry-specific directories

Consistent NAP (Name, Address, Phone) across all listings.

## Monitor (Ongoing)
- Search Console weekly (impressions, clicks, errors)
- Google Business Profile insights monthly
- Core Web Vitals via Search Console
```

## Gotchas

1. **`NEXT_PUBLIC_SITE_URL` MUST be set in production** or canonical URLs point to localhost. Set in Vercel environment variables.

2. **Structured data errors break indexing.** Test every schema with validator.schema.org before shipping.

3. **Google Business Profile is more important than SEO for local restaurants.** Most people click the business card, not the organic result. Always set this up.

4. **llms.txt is an emerging standard.** Not all LLMs read it yet, but costs nothing and will help as AI search grows.

5. **Don't expect instant ranking.** Google takes 1-4 weeks for initial index, 2-6 months to rank for competitive terms.

6. **The `sameAs` array in Organization schema is critical.** Lists all social profiles. Tells Google this business is the same entity across sites.

7. **Verification code goes in metadata, not HTML.** Use `metadata.verification.google` field in layout.tsx, not raw `<meta>` tags (Next.js renders them correctly).

8. **Per-page metadata for client components requires a layout.tsx sibling.** Can't export metadata from a "use client" file. Easy to forget.

## Templates

- `templates/sitemap.ts.template`
- `templates/robots.ts.template`
- `templates/llms.txt.template`
- `templates/llms-full.txt.template`
- `templates/jsonld-restaurant.ts`
- `templates/jsonld-hotel.ts`
- `templates/jsonld-organization.ts`
- `references/local-seo-checklist.md`
