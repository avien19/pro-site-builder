---
name: micro-interactions
description: Adds polish interactions on top of the component library - custom cursor, page transitions, text reveal animations, link hover effects, marquees, number counters, pinned scroll sections. Tiered (subtle / refined / showcase) so you don't add complexity the site doesn't need.
---

# micro-interactions

Separates "looks fine" from "feels expensive." Adds the details that make design magazines take notice.

## When to use

- After `ui-components` built the standard set
- User wants a more polished feel
- Sites in Bold editorial, Dark luxury, Modern minimal moods benefit most

## When NOT to use

- Polish tier in site-plan.md is "subtle" and user said simple-is-better
- Sites targeting older demographics (over-animated sites feel broken to them)
- Corporate or healthcare verticals (prefer clean and fast)
- Performance-constrained targets (mobile-first, slow connections)

## Polish tiers

Pick ONE tier from site-plan.md. Don't mix.

### Subtle
- Smooth scroll behavior
- Basic button hover (color shift)
- Simple fade-in on scroll
- Good for: corporate, healthcare, playful (don't want to overwhelm)

### Refined
Everything in Subtle, PLUS:
- Link underline draw animation on hover
- Image subtle zoom on hover (1.05x, 700ms)
- Animated number counters on scroll
- Sticky section headers (scroll with content, stop at top)
- Good for: warm luxury, coastal luxury, earthy luxury, editorial

### Showcase
Everything in Refined, PLUS:
- Custom cursor (dot + ring, morphs on hover over buttons)
- Page transitions (fade-slide between routes)
- Pinned scroll sections (content changes while section stays)
- Marquee/ticker (scrolling text for menu items, hours, awards)
- Text reveal animations (words/letters stagger in)
- Good for: agencies, creative studios, bold editorial, award-bait sites

## Implementations

### Subtle tier

All handled by `globals.css` (smooth-scroll, reduced-motion) and basic Tailwind transitions on components. No extra code needed beyond what's in `ui-components`.

### Refined tier additions

#### Link underline draw
```tsx
<a className="relative inline-block after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-gold after:origin-right after:scale-x-0 hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300">
  Reserve
</a>
```

#### Image hover zoom (already in FeatureCards from ui-components)
```tsx
<div className="overflow-hidden">
  <Image className="transition-transform duration-700 group-hover:scale-105" />
</div>
```

#### Number counter on scroll
Create `src/components/shared/Counter.tsx`:
```tsx
"use client";
import { useRef, useEffect, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface CounterProps {
  from?: number;
  to: number;
  duration?: number;
  suffix?: string;
}

export function Counter({ from = 0, to, duration = 2, suffix = "" }: CounterProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(from);

  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(from + (to - from) * ease));
      if (progress === 1) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [inView, from, to, duration]);

  return <span ref={ref}>{display.toLocaleString()}{suffix}</span>;
}
```

#### Sticky section heading (scrolls with content)
```tsx
<div className="sticky top-20 z-10 bg-cream/95 backdrop-blur">
  <SectionHeading title="Menu" />
</div>
```

### Showcase tier additions

#### Custom cursor
Create `src/components/shared/CustomCursor.tsx`:

```tsx
"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [variant, setVariant] = useState<"default" | "hover">("default");

  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [role=button]")) {
        setVariant("hover");
      } else {
        setVariant("default");
      }
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[100] mix-blend-difference"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.div
          className="rounded-full border border-white"
          animate={{
            width: variant === "hover" ? 48 : 12,
            height: variant === "hover" ? 48 : 12,
          }}
          transition={{ duration: 0.2 }}
        />
      </motion.div>
    </>
  );
}
```

Add to `layout.tsx` with `className="cursor-none"` on body (hides default cursor on desktop).

Only show on desktop: `hidden md:block` on the component wrapper.

#### Page transitions
Wrap pages with a motion component that fades in on mount:

```tsx
// src/app/template.tsx (special Next.js file - re-renders on navigation)
"use client";
import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

#### Marquee/ticker
Create `src/components/shared/Marquee.tsx`:

```tsx
"use client";
import { motion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  duration?: number;
}

export function Marquee({ items, duration = 30 }: MarqueeProps) {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div
        className="inline-flex gap-12"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-gold font-serif text-2xl uppercase tracking-widest">
            {item} *
          </span>
        ))}
      </motion.div>
    </div>
  );
}
```

#### Text reveal
Create a wrapper that splits text into spans and staggers them:

```tsx
"use client";
import { motion } from "framer-motion";

export function RevealText({ children }: { children: string }) {
  const words = children.split(" ");
  return (
    <span>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.25em]"
          initial={{ y: "100%", opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05, duration: 0.6, ease: "easeOut" }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
```

## Gotchas

1. **Custom cursor MUST be desktop only.** Touch devices have no cursor. Mobile users see the mouse cursor briefly before it hides. Use `hidden md:block`.

2. **Respect prefers-reduced-motion.** All animations should be gated:
```tsx
const prefersReduced = useReducedMotion();
if (prefersReduced) return <StaticVersion />;
```

3. **Page transitions add ~200ms delay to every navigation.** Users on slow connections notice. Keep it under 400ms.

4. **Marquees are bandwidth vampires** - they animate continuously, pinning CPU. Pause on tab blur: `useEffect` with `document.visibilityState`.

5. **Pinned scroll sections (GSAP ScrollTrigger) require GSAP + ScrollTrigger packages.** Framer Motion's `useScroll` with transforms is a lightweight alternative but less flexible.

6. **Don't mix tiers.** If you add custom cursor (showcase), don't use subtle-tier hover effects. Inconsistent polish feels worse than no polish.

7. **Performance budget** - each interaction script costs bundle size. Tree-shake Framer Motion imports (`import { motion } from "framer-motion"` not `import * as motion`).
