---
name: human-copy
description: Strips AI fluff from all site copy. Enforces strict ban list of 35+ phrases (journey, crafted with passion, unforgettable, curated, bespoke, seamlessly, meticulously, etc.), replaces em-dashes with hyphens, applies active voice, specific numbers over superlatives, and cultural localization. Run near end of build or on existing sites to polish copy.
---

# human-copy

The skill that separates your sites from every other AI-generated website. Bans the fluff, enforces concrete language.

## When to use

- After components and content are in place (near end of build)
- Reviewing an existing site's copy
- Client says "it sounds like AI wrote this"
- Final polish before launch

## When NOT to use

- Client explicitly wants flowery "luxury" copy (rare, but happens)
- Highly technical content (legal, medical, financial) - requires different scrutiny

## Output

- Rewritten copy across all content files
- A report of changes made (what fluff was removed, what replaced it)

## The strict ban list (35+ items)

See `references/ban-list.md` for the full list with rationale. Summary:

```
Overused fluff words:
- journey, experience (overused), voyage
- crafted, curated, bespoke, handcrafted, artisanal (when not literal)
- unforgettable, memorable, timeless, enduring
- elevated, enhanced, embraced, harnessed
- sanctuary, haven, retreat (when metaphorical)
- tapestry, symphony, dance (when metaphorical)
- nestled, tucked away, hidden gem
- immersive, transformative, captivating

AI-giveaway phrases:
- "crafted with passion"
- "every detail matters" / "meticulous attention to detail"
- "truly unforgettable"
- "delve into" / "dive into"
- "in today's world" / "in the realm of"
- "a testament to"
- "at the intersection of"
- "navigate the complexities of"
- "it is worth noting"
- "it goes without saying"

Corporate jargon to avoid:
- leverage, utilize, synergize, ideate
- robust, scalable (when non-technical), cutting-edge
- world-class, state-of-the-art, best-in-class
- revolutionary, game-changing, disruptive
- seamlessly (when not literal)

Punctuation:
- em-dashes ( - ) - replace with regular hyphens ( - ) or restructure sentence
- en-dashes (-) in copy - same
- ellipsis in body copy (...) - finish the sentence
```

## Procedure

### Step 1: Inventory copy files

Scan these locations for user-facing text:
- `src/app/**/page.tsx`
- `src/components/**/*.tsx` (hardcoded strings)
- `src/data/**/*.ts` (descriptions, testimonials)
- `src/lib/constants.ts` (SITE_DESCRIPTION, tagline)
- `public/llms.txt` and `public/llms-full.txt`
- Metadata in `layout.tsx` files

### Step 2: Run em-dash strip script

Use the Node.js script at `scripts/strip-fluff.js`:

```bash
node scripts/strip-fluff.js
```

This replaces all em/en-dashes with regular hyphens. Reports number of replacements per file.

### Step 3: Review each copy surface for banned phrases

For each file, grep for banned words (case-insensitive). Rewrite hits per the rules below.

### Step 4: Apply rewrite rules

1. **Active voice over passive.**
   - Before: "A meal crafted with the finest ingredients is served to you."
   - After: "We cook with fresh local ingredients."

2. **Specific numbers over superlatives.**
   - Before: "Our vast menu features countless options."
   - After: "Our menu has 42 dishes across 7 categories."

3. **Concrete nouns over abstract.**
   - Before: "An unforgettable culinary experience."
   - After: "A three-course Filipino dinner for under PHP 1,000."

4. **Second person > third person** (for customer-facing copy).
   - Before: "Guests can enjoy fine dining in an intimate setting."
   - After: "You can book a table for up to 8 guests."

5. **Cut filler clauses.**
   - Before: "At our establishment, we pride ourselves on delivering exceptional service that our customers have come to know and love."
   - After: "We serve you well. That's why you come back."

6. **One idea per sentence.** If a sentence has 3 ideas, split into 3 sentences.

### Step 5: Apply cultural context

If site-plan.md has a non-English primary language or a specific regional market, localize:

- **Filipino restaurants**: Use "Mabuhay" (welcome), "Salamat" (thank you), "Kain Tayo" (let's eat), local dish names as headers
- **Italian**: "Benvenuti", "Buon appetito", menu category names in Italian
- **Japanese**: "Irasshaimase", menu items with kanji + romanization
- **French**: "Bienvenue", "Bon appetit"

Don't force it - use sparingly, only where natural. Headers and occasional section labels, not every sentence.

### Step 6: Microcopy pass

Often forgotten but critical:

- **Buttons** - "Reserve Now" not "Click here to make a reservation"
- **Form errors** - "Please enter a valid email" not "Invalid input"
- **Empty states** - "No reservations yet. Book your first table -> " not "No data"
- **Loading** - "Submitting..." not "Loading..."
- **Success** - "Salamat! We'll confirm within 24 hours." not "Success"
- **404 page** - "This page wandered off" not "Error 404: Page Not Found"

### Step 7: Generate a report

Output a summary:

```
Copy polish report
==================
Files scanned: 17
Em-dashes replaced: 130
Banned phrases removed:
  - "crafted with passion" (4 occurrences)
  - "unforgettable" (7 occurrences)
  - "elevated" (3 occurrences)
Sentences rewritten: 34
Active voice fixes: 22
```

## Review mode (on existing sites)

Run `human-copy` against a finished site to flag fluff without rewriting. Output only the report + suggested rewrites, don't edit files. Useful for clients who want a second opinion on someone else's copy.

## Gotchas

1. **"Authentic" is controversial.** Sometimes legitimate (authentic Filipino cuisine), sometimes fluff. Use only when contrasting with fake/generic options. If you can't defend it, cut it.

2. **"Elegant" and "sophisticated" are overused but sometimes necessary.** Use sparingly - once per section max.

3. **"Luxury" in the copy is usually a tell.** If a site is actually luxury, the design shows it. Writing "luxurious" is gilding the lily.

4. **Don't strip all adjectives.** "Crispy fried pork belly" has adjectives that convey information. Bad adjectives are the ones that say "trust me this is good" without evidence.

5. **Tone varies by mood.** Dark luxury can be more dramatic. Playful can use "deliciously" (verb adverbs). Corporate should be drier. Don't apply the same tone to every mood.

6. **The em-dash replacement is aggressive.** Some writers use em-dashes correctly and would want to keep them. The ban is because AI over-uses em-dashes as a "fluff tell." If the human writer is good, they can add back selectively.

7. **Review, don't obliterate.** If 80% of a paragraph is fluff, rewrite from scratch. If 20% is fluff, tighten.

## References

- `references/ban-list.md` - full ban list with rationale for each
- `references/rewrite-rules.md` - detailed rewrite patterns with before/after examples
- `scripts/strip-fluff.js` - em-dash removal script
