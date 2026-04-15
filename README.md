# pro-site-builder

A production-grade pipeline of Claude Code skills for building professional business websites. Modern stack, no AI fluff, real SEO, ready to deploy.

Skills work standalone or chained together via the `pro-site-builder` orchestrator. Bring your own client brief; get back a complete Next.js 16 + Tailwind v4 site with SEO, booking system, and deployment docs.

## What you get

15 composable skills covering the full build:

```
Discovery -> Foundation -> Components -> Features -> Polish -> Launch
```

| Phase | Skills |
|-------|--------|
| Orchestration | `pro-site-builder` |
| Planning | `project-discovery`, `design-research` |
| Foundation | `nextjs-scaffold`, `design-system-builder`, `image-pipeline` |
| Components | `ui-components`, `micro-interactions` |
| Features | `booking-system`, `gallery-lightbox`, `menu-tabs` |
| Content | `human-copy` |
| Quality | `accessibility-performance` |
| SEO + Trust + Analytics | `seo-complete` |
| Launch | `deploy-and-handoff` |

## The pipeline at a glance

```
User: "build me a website for [business]"
   |
   v
[pro-site-builder] activates
   |
   v
[project-discovery] + [design-research] (parallel)
   |
   v
--- CHECKPOINT 1: plan approval ---
   |
   v
[nextjs-scaffold] -> [design-system-builder] -> [image-pipeline]
   |
   v
--- CHECKPOINT 2: foundation review ---
   |
   v
[ui-components] + [micro-interactions] (parallel)
   |
   v
--- CHECKPOINT 3: components preview ---
   |
   v
[booking-system] + [gallery-lightbox] + [menu-tabs] (as needed)
[human-copy] (polishes all copy)
   |
   v
--- CHECKPOINT 4: feature review ---
   |
   v
[accessibility-performance] -> [seo-complete] -> [deploy-and-handoff]
   |
   v
--- CHECKPOINT 5: launch approval ---
   |
   v
Ship.
```

## Design moods supported

The `design-system-builder` skill generates the full visual language from one of 8 moods:

- **Warm luxury** - cream + gold + charcoal (fine dining, spa, boutique)
- **Dark luxury** - black + gold (fine dining, jewelers, cocktail bars)
- **Coastal luxury** - white + navy (resorts, seafood)
- **Earthy luxury** - forest green + cream (farm-to-table, wellness)
- **Modern minimal** - off-white + black + accent (SaaS, agencies)
- **Bold editorial** - high-contrast serif (magazines, creative studios)
- **Playful** - bright, rounded, Gen-Z (cafes, kids brands)
- **Corporate** - navy/slate (B2B, finance, healthcare)

## No AI fluff

The `human-copy` skill enforces a strict ban list of 35+ phrases (journey, crafted with passion, unforgettable, curated, bespoke, seamlessly, etc.) and strips em-dashes from all copy. Rewrites default to active voice with specific numbers over superlatives.

## Real SEO

The `seo-complete` skill builds full metadata per page, JSON-LD structured data (Restaurant, LocalBusiness, Hotel, Organization, WebSite), sitemap.xml, robots.txt with an explicit AI bot allowlist (GPTBot, ClaudeBot, PerplexityBot, etc.), llms.txt for LLM discoverability, plus post-launch guides for Google Business Profile and Search Console.

## Install

See [INSTALL.md](./INSTALL.md).

## License

MIT
