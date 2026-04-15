---
name: design-research
description: Research phase for web design - fetches reference sites in the client's vertical, captures current design trends, gathers industry vocabulary. Runs in parallel with project-discovery when the pro-site-builder pipeline is active. Outputs a moodboard notes file.
---

# design-research

Before building, look at what the best sites in this vertical are doing right now. Skip this and you'll build something generic.

## When to use

- Starting a new website build
- User asks "what are good examples of [vertical] websites"
- Need to justify a design direction to the client

## When NOT to use

- User has sent specific reference sites already (read those instead)
- Tight time constraint - skip for speed

## Output

A file at `.claude/plans/moodboard.md` with:
- Reference site list (3-5 URLs)
- Common design patterns in this vertical
- Industry vocabulary (terms the client's audience uses)
- Trends to adopt + trends to avoid

## Procedure

### Step 1: Identify the vertical

From `site-plan.md` or ask:
- Fine dining vs casual restaurant
- Boutique hotel vs resort vs B&B
- B2B SaaS vs consumer SaaS vs agency SaaS
- Creative agency vs branding studio vs dev shop
- etc.

### Step 2: Search in parallel

Use `WebSearch` and `WebFetch` in parallel:

```
WebSearch: "best [vertical] websites [current year] inspiration"
WebSearch: "[vertical] web design trends [current year]"
WebFetch: awwwards.com/websites/[category]
WebFetch: 2-3 specific competitor sites if user named any
```

For a Philippine restaurant, also search localized:
- "semi-fine dining websites Philippines"
- "Filipino restaurant website design"

### Step 3: Extract patterns

From each reference, note:
- Color palette (screenshot colors or describe)
- Font pairings
- Hero pattern (fullscreen, split, video, etc.)
- Navigation style (top bar, hamburger, side)
- Unique interactions (scroll effects, cursors, transitions)
- Section rhythm (what comes after hero)
- Footer style
- Copy tone

### Step 4: Write moodboard.md

```markdown
# Moodboard - <Business>

## Vertical
<fine dining restaurant>

## References
1. <url> - what's good: elegant serif, dark theme, subtle animations
2. <url> - what's good: immersive video hero, intimate copy
3. <url> - what to avoid: too many photos, cluttered menu

## Common patterns in this vertical
- <e.g., fullscreen hero with slow zoom>
- <reservations button always visible>
- <chef's story as a section>

## Industry vocabulary
- <terms specific to this vertical: "tasting menu", "sommelier", "amuse-bouche">
- <avoid: "eats", "grub", "bites" - too casual for semi-fine dining>

## Trends to adopt
- <list 3-5>

## Trends to avoid
- <list 2-3>

## Recommended design direction
<1-2 sentences summarizing, referencing the chosen mood from site-plan.md>
```

### Step 5: Cross-check with site-plan.md

If your research suggests a different mood than what user picked, flag it:

"Your vertical (fine dining) typically uses dark luxury mood, but you picked warm luxury. Both work - confirming choice?"

Don't auto-override the user's choice. Just flag.

## Gotchas

1. **Don't cite sites that are years out of date.** Filter web search results to recent years. Design changes fast.

2. **Sites often don't render in WebFetch.** Many use JS-heavy frameworks. Fall back to searching for their description/reviews if WebFetch returns empty content.

3. **Awwwards is great for agency/creative work, not great for local restaurants.** Different reference sources per vertical.

4. **Keep it short.** Moodboard is reference, not a dissertation. Under 2 pages.
