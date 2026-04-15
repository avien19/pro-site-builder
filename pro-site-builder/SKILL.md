---
name: pro-site-builder
description: Full pipeline orchestrator for building a professional business website with Next.js 16, Tailwind v4, proper SEO, and deployment. Triggers when user asks to build a new website for any business (restaurant, hotel, spa, agency, portfolio, SaaS, retail, services, etc.). Coordinates 14 other skills across 5 checkpoints.
---

# pro-site-builder

The top-level orchestrator. Use this when a user says "build me a website for [business]" or similar. It runs a 5-checkpoint pipeline that delegates to other focused skills.

## When to use

- User wants a new website built from scratch
- User brings a brief with business name, location, services
- User wants production-grade output (not a quick prototype)

## When NOT to use

- User wants to edit an existing site (use individual skills like `seo-complete` or `ui-components` directly)
- User wants a static HTML page (too heavy for that)
- User explicitly wants a different framework (Astro, Sveltekit, etc.) - this pipeline is Next.js specific

## Procedure

### Step 0: Resolve business context

Before running the pipeline, collect these facts. If missing, ask the user in a single concise `AskUserQuestion`:

- Business name
- Business type (restaurant, hotel, spa, agency, SaaS, etc.)
- Location (city, country)
- Primary language + cultural context
- Target audience (who's the customer?)
- Core services/offerings

### Step 1: Checkpoint 1 - Plan approval

Delegate in parallel:
- `project-discovery` - strategic questions + mood selection + checkpoint tracker setup
- `design-research` - web searches for reference sites in the client's vertical

Output: A plan file at `.claude/plans/site-plan.md`.

**PAUSE.** Show the user the plan. Wait for explicit approval ("go", "approved", "proceed").

### Step 2: Checkpoint 2 - Foundation review

Run sequentially (each depends on the previous):
1. `nextjs-scaffold` - bootstrap the project
2. `design-system-builder` - apply the chosen mood palette + fonts + spacing
3. `image-pipeline` - set up image loading pattern

Output: A working dev server with styled layout shell.

**PAUSE.** Ask user to verify the look feels right. Wait for approval.

### Step 3: Checkpoint 3 - Components preview

Delegate in parallel via sub-agents:
- `ui-components` - build the full component library (navbar, hero, cards, testimonials, CTA, footer)
- `micro-interactions` - add polish tier matching the chosen mood

Output: A complete home page using real components.

**PAUSE.** Show home page screenshot. Wait for approval.

### Step 4: Checkpoint 4 - Feature review

Run only the features this business needs (from discovery answers):
- `booking-system` - if the business takes reservations/appointments
- `gallery-lightbox` - if the business needs a photo gallery
- `menu-tabs` - if restaurant with a menu

Then always run:
- `human-copy` - strips AI fluff from ALL copy, applies cultural context

Output: All inner pages populated.

**PAUSE.** Walk through each page. Wait for approval.

### Step 5: Checkpoint 5 - Launch approval

Run sequentially:
1. `accessibility-performance` - audit + fix issues
2. `seo-complete` - metadata, JSON-LD, sitemap, robots.txt, llms.txt, analytics, trust signals
3. `deploy-and-handoff` - GitHub push, Vercel deployment docs, legal pages, client handoff

Output: Site is live OR ready to deploy with full handoff documentation.

**PAUSE.** Give user the deployment URL and next steps.

## Checkpoint tracker

Create `.claude/plans/checkpoint-tracker.md` at pipeline start. Update after each checkpoint. If the user closes Claude mid-build, reading this file lets you resume.

Format in `references/pipeline-map.md` and `references/checkpoint-tracker.template.md`.

## Gotchas

1. **Don't skip checkpoints.** The user asked for pause-mode explicitly. Even if you're confident, always pause for approval between phases.

2. **Run skills in parallel where possible.** `project-discovery` + `design-research` are independent. So are `ui-components` + `micro-interactions`. Use the Agent tool with `run_in_background: true`.

3. **Pass context between skills.** Each phase skill writes its output to a known location. Next phase reads from there. Don't re-ask the same questions.

4. **Respect existing code.** If the user has a partial project already, adapt. Don't blindly scaffold over existing files.

5. **The booking-system, gallery-lightbox, and menu-tabs skills are OPTIONAL.** Only run them if discovery said they're needed. Don't add a booking form to a SaaS landing page.

## Output artifacts

By the end of Checkpoint 5, you've produced:

```
<project>/
├── src/            (Next.js app)
├── public/         (logo, llms.txt, llms-full.txt, photos/)
├── .env.local.example
├── RESERVATION_SETUP.md  (if booking-system ran)
├── DEPLOY.md       (deploy-and-handoff output)
├── README.md
└── .claude/plans/
    ├── site-plan.md
    └── checkpoint-tracker.md
```

Plus a GitHub repo (public or private per user preference) and Vercel deployment URL.
