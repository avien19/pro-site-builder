# Ban list - full rationale

Ranked by "how AI-tell" the word is. #1 most suspicious.

## Tier 1: Instant AI tells (always ban)

| Word/phrase | Why banned |
|---|---|
| crafted with passion | Every AI restaurant website uses this |
| unforgettable | Usually just "good" or "memorable" |
| timeless | Filler, conveys nothing specific |
| curated | Overused outside its original context (collections) |
| bespoke | Originally a tailoring term, now AI filler |
| journey | Metaphorical misuse. "experience", "path", "process" |
| sanctuary | Metaphorical misuse. "space", "place" |
| tapestry | Metaphorical misuse. Just describe the thing |
| symphony | Metaphorical misuse |
| dance (metaphorical) | Food doesn't dance |
| nestled | "located" or "in" |
| hidden gem | Cliche, tells not shows |
| delve into | "read", "explore", "look at" |
| dive into | Same |
| immerse yourself | Readers are already in their own bodies |
| transformative | Usually hyperbole |
| captivating | "interesting", "striking" |
| elevated | "better", "improved", or cut entirely |
| meticulous attention to detail | "careful work" if you need to say it at all |
| every detail matters | Same |
| a testament to | "shows", "proves" |
| at the intersection of X and Y | "combines X and Y" |
| in today's world | "today" or cut |
| in the realm of | "in" |
| it goes without saying | Then don't say it |
| it is worth noting | Then it's not worth noting |
| navigate the complexities | "handle", "manage" |
| harness | "use" |
| unlock | "access", "get" |
| leverage (as verb) | "use" |
| utilize | "use" |

## Tier 2: Corporate fluff (ban except when literal)

| Word | Why |
|---|---|
| robust | Vague. "reliable", "strong", or specific metric |
| scalable | Engineering term. Don't use in marketing copy |
| cutting-edge | Cliche |
| state-of-the-art | Cliche |
| world-class | Tells, doesn't show |
| best-in-class | Same |
| revolutionary | Probably isn't |
| game-changing | Probably isn't |
| disruptive | 2015 Silicon Valley jargon |
| seamlessly (non-literal) | Overused |
| synergize, synergy | Corporate bingo |
| ideate | "think", "brainstorm" |
| value proposition (in customer copy) | B2B jargon |

## Tier 3: Watch usage (acceptable sparingly)

These are sometimes right, often overused.

| Word | When acceptable |
|---|---|
| authentic | When contrasting with fake/inauthentic |
| elegant | Once per section max |
| sophisticated | Once per site max, if at all |
| exquisite | Describing something specific |
| pristine | Literal cleanliness |
| passionate | Avoid; if needed, show the passion via specifics |
| dedicated | Vague; replace with what they actually do |
| signature (dish/style) | OK for chef's specials, overused elsewhere |

## Punctuation ban

| Symbol | Replace with |
|---|---|
| em-dash - | regular hyphen - OR restructure sentence |
| en-dash - | regular hyphen - |
| ellipsis ... in body copy | finish the sentence |
| curly quotes " " ' ' (in some contexts) | straight quotes " ' |

## Detection regex

```regex
\b(journey|curated|bespoke|unforgettable|crafted|timeless|nestled|tapestry|symphony|sanctuary|elevated|immersive|transformative|captivating|meticulous|harness|unlock|leverage|utilize|robust|scalable|cutting-edge|state-of-the-art|world-class|best-in-class|revolutionary|game-changing|disruptive|synergize|synergy|ideate)\b
```

Run this regex against all copy files. Every hit needs review.

## Positive direction

Instead of fluff, write copy that:

1. **Uses specific nouns.** "pork knuckle" > "premium cut"
2. **Uses real numbers.** "serves 40 guests" > "intimate capacity"
3. **Uses direct verbs.** "cook", "serve", "book" > "deliver", "provide", "facilitate"
4. **Shows personality.** Brand voice. Not corporate-speak.
5. **Answers the reader's question.** "What do I get? How much? Where? When?"
