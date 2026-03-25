# System Architecture

**Project**: learn-locomotive-gsap
**Version**: 0.1.0
**Last Updated**: 2026-03-25

---

## Overview

A single-page Next.js application using the App Router. Renders the `Demo` component as the active view. No backend, no API routes, no database.

---

## Stack

```
Browser
  └── Next.js 16 (App Router, SSR/SSG)
        ├── React 19 (client components)
        ├── GSAP 3.14 + ScrollTrigger
        ├── Locomotive Scroll 5 (initialized in page.tsx)
        ├── Tailwind CSS 4
        └── next/font (Roboto Slab, Bitter)
```

---

## Rendering Model

`layout.tsx` is a server component (default in App Router). It applies font classNames and wraps content in `<html>` + `<body>`.

`page.tsx` is a client component (`"use client"`) — required for `useEffect` (Locomotive Scroll init) and for importing `Demo`.

```
layout.tsx (server)
  └── page.tsx (client)
        └── Demo (client)
```

`LearnGsap` and `LearnLocomotiveScroll` are not imported and not part of the render tree.

---

## Component Architecture

```
src/components/
├── Demo/                      # ACTIVE — rendered in page.tsx
├── LearnGsap/                 # inactive — not imported
└── LearnLocomotiveScroll/     # inactive — not imported
```

---

## Animation Architecture (Demo)

```
module level
  └── gsap.registerPlugin(ScrollTrigger)

useLayoutEffect (runs after paint)
  └── gsap.context() → ctx
        ├── Section 1 animations
        │     ├── gsap.fromTo(textRefs...)    # alternating x directions
        │     ├── gsap.fromTo(img1Ref)        # scale + elastic.out bounce
        │     ├── gsap.fromTo(img2Ref)        # scale + elastic.out bounce
        │     ├── gsap.fromTo(img3Ref)        # scale + elastic.out bounce
        │     └── gsap.fromTo(pinRefs...)     # pin overlay back.out bounce
        └── Section 2 animations
              ├── gsap.fromTo(lineRef)        # width expansion, scrub
              │     └── scrollTrigger on section2Ref
              └── gsap.fromTo(starRef)        # back.out reveal
                    └── scrollTrigger on section2Ref

cleanup (return fn)
  └── ctx.revert()
```

**Animation styles used**:
1. **fromTo + elastic**: Image entrances with elastic.out(1, 0.5) — bouncy feel
2. **fromTo + back.out**: Pin overlay and star reveal — snappy overshoot
3. **Scrub**: Line width expands proportionally with scroll position

---

## Scroll Architecture

### Active (page.tsx)

Locomotive Scroll initialized in `page.tsx` via dynamic import:

```tsx
useEffect(() => {
  (async () => {
    const LocomotiveScroll = (await import("locomotive-scroll")).default;
    new LocomotiveScroll();
  })();
}, []);
```

GSAP ScrollTrigger reads native scroll position for Section 2 triggers. Locomotive Scroll and GSAP ScrollTrigger are not yet proxied together.

### Future: Deep Integration

To fully combine both libraries, `ScrollTrigger.scrollerProxy()` must be configured to forward scroll position from Locomotive Scroll to GSAP. Not yet implemented.

---

## Asset Pipeline

Images served from `public/images/` and SVGs from `public/svg/` via Next.js static serving. `next/image` provides:
- Automatic WebP/AVIF conversion
- Responsive srcset generation
- Lazy loading (overridden with `loading="eager"` for above-fold images)
- Layout shift prevention via placeholder

---

## Styling Architecture

```
Tailwind CSS v4 (utility classes)
  ├── globals.css           # @import "tailwindcss", CSS variables
  └── styles.module.css     # per-component scoped CSS
```

`layout.tsx` applies `overflow-hidden` on `<body>` to contain scroll behavior.

---

## Font Architecture

Two fonts loaded via `next/font/google` in `layout.tsx`:
- **Roboto Slab** (weights 400/700, latin + vietnamese subsets)
- **Bitter** (weights 400/700, latin + vietnamese subsets)

Both applied as `className` on `<html>`. Vietnamese subsets ensure correct diacritic rendering for content text.

---

## Data Flow

No external data. All content is hardcoded in JSX. Images and SVGs are static assets.

```
Static assets (public/images/, public/svg/)
  └── next/image / <img> → optimized delivery → browser

GSAP animations
  └── read DOM refs → animate CSS properties → browser paint

Locomotive Scroll
  └── initialized in page.tsx → manages scroll behavior
```

---

## File Serving

```
/           → src/app/page.tsx → renders Demo
/images/*   → public/images/* (static)
/svg/*      → public/svg/* (static)
/_next/*    → Next.js compiled assets
```

---

## Architectural Notes

- Locomotive Scroll is initialized but not yet proxied to GSAP ScrollTrigger — both run independently.
- No shared state between components — each demo is fully self-contained.
- `Demo.tsx` uses a single `gsap.context()` for all animations (vs `LearnGsap` which used two separate contexts).
- Module-level `gsap.registerPlugin()` is safe in Next.js when the component file is only loaded client-side (via `"use client"` or dynamic import).
