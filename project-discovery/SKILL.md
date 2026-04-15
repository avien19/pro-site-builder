---
name: project-discovery
description: Strategic upfront questions that prevent wasted work on website builds. Captures business vertical, design mood, page structure, booking needs, images source, analytics, legal requirements. Produces a plan file. Use at the start of any new website project, or when `pro-site-builder` delegates to it.
---

# project-discovery

Asks the right questions once, writes them down, so future skills don't have to re-ask. Prevents the classic failure mode where you build halfway then find out the client wanted something different.

## When to use

- Starting a new website build
- Called by `pro-site-builder` orchestrator
- User brief is vague ("make me a nice website") and needs disambiguation

## When NOT to use

- User already has a detailed spec
- Continuing an existing project (read the existing plan file instead)

## Output

A file at `.claude/plans/site-plan.md` with all answers captured. Future skills read from here.

## Procedure

### Step 1: Ask the questions in batches

Use `AskUserQuestion` with multi-select where appropriate. Don't ask all 20+ questions in one batch - split into 3-4 logical groups. Show progress ("1 of 4").

**Batch A - Business basics**

1. Business vertical
   - Restaurant / cafe / bar
   - Hotel / resort / B&B
   - Spa / wellness / salon
   - Agency / studio / consultancy
   - SaaS / tech product
   - Retail / e-commerce
   - Professional services (law, accounting, medical)
   - Portfolio / personal brand
   - Event venue
   - Other (specify)

2. Primary location(s)
   - City, country
   - Serves local only / national / international

3. Primary language for site
   - English
   - English + secondary language
   - Other primary

**Batch B - Design direction**

4. Design mood (show 8 options from `design-system-builder` references)
   - Warm luxury (cream + gold)
   - Dark luxury (black + gold)
   - Coastal luxury (white + navy)
   - Earthy luxury (forest green + cream)
   - Modern minimal (off-white + accent)
   - Bold editorial (high-contrast serif)
   - Playful (bright + rounded)
   - Corporate (navy + professional)

5. Hero variant preference
   - Fullscreen image with overlay
   - Split (image + text side by side)
   - Video background
   - Minimalist (text only, no image)
   - Slider/carousel of images

6. Polish tier (animation intensity)
   - Subtle (clean, basic hovers)
   - Refined (link draws, image parallax, number counters)
   - Showcase (custom cursor, page transitions, pinned scroll)

**Batch C - Pages and features**

7. Which pages? (multi-select)
   - Home (always included)
   - About
   - Menu / Services
   - Events
   - Gallery
   - Reservations / Booking
   - Contact
   - Blog / News
   - Pricing
   - Team
   - FAQ

8. Booking/reservation system?
   - No (remove from nav)
   - UI-only form (sends to email via Resend)
   - UI form + Google Sheets log
   - Third-party (OpenTable, Calendly, etc. - I'll paste link)

9. Image source
   - Client-provided (folder path)
   - Unsplash placeholders (pre-verified by vertical)
   - Both

**Batch D - Technical + legal**

10. Analytics
    - None
    - Vercel Analytics only
    - Google Analytics 4
    - Both

11. Legal pages needed
    - None
    - Privacy + cookies (EU / GDPR)
    - Privacy + cookies + accessibility (US / ADA)
    - Full Philippines Data Privacy Act stack
    - Custom

12. Deployment target
    - Vercel (recommended)
    - Netlify
    - Self-hosted
    - Not yet / exploring

### Step 2: Write the plan file

Create `.claude/plans/site-plan.md` structured like:

```markdown
# <Business Name> - Site Plan

## Business context
- Vertical: 
- Location: 
- Language: 
- Target audience: 

## Design direction
- Mood: 
- Hero variant: 
- Polish tier: 

## Pages (in order)
- Home
- [others]

## Features needed
- Booking system: <yes/no, method>
- Gallery: <yes/no>
- Menu: <yes/no>

## Images
- Source: 
- Folder (if client): 

## Technical
- Analytics: 
- Legal pages: 
- Deploy target: 

## Out of scope
- [things client explicitly said no to]

## Open questions
- [anything unresolved, to revisit later]
```

### Step 3: Also write the checkpoint tracker

Copy the template from `pro-site-builder/references/checkpoint-tracker.template.md` to `.claude/plans/checkpoint-tracker.md`. Fill in project name + start date. Future checkpoints update it.

### Step 4: Present plan for Checkpoint 1 approval

Show the user the completed plan file and wait for explicit approval.

## Gotchas

1. **Don't ask all questions at once.** 20+ questions in one batch is overwhelming. Break into 3-4 batches of 3-4 questions each.

2. **Default intelligently.** If user's brief already answers a question, skip it. Don't re-ask.

3. **Capture "out of scope".** When user says "no blog", write it down. Prevents scope creep later.

4. **Business vertical controls a LOT downstream.** Restaurant -> menu-tabs + Restaurant schema in SEO. Hotel -> Hotel schema + room pages. Agency -> project gallery, no booking. Get this right.

5. **The plan file is the source of truth.** Never contradict it in later phases without updating it first.

## Example output

See `references/example-plan.md` for a filled-in example (restaurant).
