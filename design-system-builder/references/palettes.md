# Design Mood Palettes - Full Reference

Each mood below has: hex codes, CSS theme block, font pairing, and example use.

---

## 1. Warm luxury

```css
--color-cream: #FDF8F0;
--color-cream-dark: #F5EDE3;
--color-gold: #C9A96E;
--color-gold-dark: #B8860B;
--color-charcoal: #2C2418;
--color-charcoal-light: #4A3728;
--color-taupe: #D4C5B2;
--color-taupe-light: #E8DED1;
```

Fonts: `Bodoni_Moda` (serif) + `Inter` (sans)
Good for: fine dining, spa, boutique hotel, jeweler
Example: The East Wing Restaurant

---

## 2. Dark luxury

```css
--color-bg: #0A0A0A;
--color-bg-elev: #1A1A1A;
--color-gold: #D4AF37;
--color-gold-dark: #A68D2B;
--color-cream: #F5F0E6;
--color-taupe: #4A4035;
```

Fonts: `Playfair_Display` (serif) + `Inter` (sans)
Good for: cocktail bar, jeweler, fine dining, nightlife
Avoid: healthcare, kids brands

---

## 3. Coastal luxury

```css
--color-white: #FEFEFE;
--color-navy: #1B3A5B;
--color-navy-dark: #0F2340;
--color-sand: #E8DCC4;
--color-seafoam: #A8C8BF;
--color-driftwood: #8B7355;
```

Fonts: `Cormorant_Garamond` (serif) + `Inter` (sans)
Good for: beach resorts, seafood restaurants, yacht clubs, sailing
Avoid: mountain lodges, urban agencies

---

## 4. Earthy luxury

```css
--color-forest: #2D3E2C;
--color-forest-light: #4A5D48;
--color-cream: #F7F3E8;
--color-terracotta: #C87E4F;
--color-moss: #8B9A6B;
--color-clay: #B89A6B;
```

Fonts: `Playfair_Display` (serif) + `Inter` (sans)
Good for: farm-to-table, wellness retreats, eco-lodges, nature resorts, herbal brands
Avoid: finance, SaaS

---

## 5. Modern minimal

```css
--color-bg: #FAFAFA;
--color-bg-alt: #F0F0F0;
--color-text: #1A1A1A;
--color-text-muted: #6B6B6B;
--color-accent: #0057FF;    /* or #00D8A8 neon green */
--color-border: #E5E5E5;
```

Fonts: `Inter` (single family, 400/500/600/700) OR `Space_Grotesk`
Good for: SaaS, agencies, portfolios, tech startups, design studios
Avoid: fine dining, traditional businesses

---

## 6. Bold editorial

```css
--color-bg: #FFFFFF;
--color-text: #000000;
--color-accent: #EC008C;    /* magenta, or #FFD600 yellow, #00E5FF cyan */
--color-gray: #666666;
--color-border: #000000;
```

Fonts: `Fraunces` or `Canela` (serif, oversized) + `Inter` (sans)
Good for: magazines, creative studios, photographer portfolios, restaurants with attitude
Avoid: corporate, healthcare

---

## 7. Playful

```css
--color-peach: #FFB89C;
--color-mint: #B4E4D0;
--color-butter: #FFE699;
--color-rose: #EDA9B9;
--color-charcoal: #3A3A3A;
--color-white: #FFFBF5;
```

Fonts: `DM_Serif_Display` or `Fraunces_Soft` + `DM_Sans`
Good for: cafes, kids brands, casual dining, creator economy, lifestyle brands
Avoid: B2B, finance, healthcare

---

## 8. Corporate

```css
--color-navy: #0B2545;
--color-slate: #5C6B7D;
--color-off-white: #F4F6F8;
--color-accent: #00B4D8;
--color-text: #1A1A1A;
--color-border: #D1D9E0;
```

Fonts: `Inter` (single) OR `Source_Sans_Pro`
Good for: B2B SaaS, finance, healthcare, law, enterprise
Avoid: food, entertainment, creative

---

## How to pick

Match the **client's existing brand** first (if they have a logo, pull colors from it).
Otherwise, match the **vertical + target audience age**:

- Ages 40-60, upscale = warm luxury, coastal luxury, earthy luxury
- Ages 25-40, urban = dark luxury, modern minimal, bold editorial
- Ages 18-30 = playful, bold editorial
- Any age, B2B = corporate, modern minimal

When in doubt, show 2-3 options and let the client pick.
