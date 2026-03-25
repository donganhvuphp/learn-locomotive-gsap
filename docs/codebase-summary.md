# Codebase Summary

**Project**: learn-locomotive-gsap
**Version**: 0.1.0
**Last Updated**: 2026-03-25

---

## Directory Structure

```
learn-locomotive-gsap/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   └── favicon.ico
│   └── components/
│       ├── Demo/
│       │   ├── Demo.tsx              # ACTIVE (476 lines)
│       │   └── styles.module.css
│       ├── LearnGsap/
│       │   ├── LearnGsap.tsx         # inactive (339 lines)
│       │   └── styles.module.css
│       └── LearnLocomotiveScroll/
│           ├── LearnLocomotiveScroll.tsx  # inactive (22 lines)
│           └── styles.module.css
├── public/
│   ├── images/                       # 12 images (photos + content assets)
│   └── svg/                          # ngoi-sao.svg
├── docs/
├── plans/
├── package.json
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
└── CLAUDE.md
```

---

## Entry Points

### `src/app/layout.tsx`

Root layout (server component). Loads two fonts via `next/font/google`:
- `Roboto_Slab` (weights 400/700, latin + vietnamese subsets)
- `Bitter` (weights 400/700, latin + vietnamese subsets)

`<html>` has `h-full antialiased` classes. `<body>` has `min-h-full flex flex-col overflow-hidden`.

### `src/app/page.tsx`

Client component (`"use client"`). Renders `<Demo />`. Initializes Locomotive Scroll via dynamic import in `useEffect` to avoid SSR issues:

```tsx
useEffect(() => {
  (async () => {
    const LocomotiveScroll = (await import("locomotive-scroll")).default;
    new LocomotiveScroll();
  })();
}, []);
```

### `src/app/globals.css`

Tailwind v4 import (`@import "tailwindcss"`). CSS variables for background/foreground with dark mode support via `prefers-color-scheme`.

---

## Components

### `Demo` (ACTIVE)

**Path**: `src/components/Demo/Demo.tsx`

**Purpose**: Current main demo. Two-section layout with GSAP ScrollTrigger animations.

**Refs**:
- `containerRef` — outer container
- `img1Ref`, `img2Ref`, `img3Ref` — photo card images in Section 1
- `lineRef` — horizontal line element in Section 2
- `starRef` — star SVG element in Section 2
- `section2Ref` — Section 2 ScrollTrigger target

**Plugin registration**: `gsap.registerPlugin(ScrollTrigger)` at module level (outside component).

**Animation context**: Single `gsap.context()` wrapping all animations, reverted in `useLayoutEffect` cleanup.

**Section 1 — Content Reveal**:
- Vietnamese content: "Dùng Địch Đánh Địch" / "Đỉnh Cao Của Chiến Lược Thâm Nhập"
- Mobile + desktop layouts rendered conditionally
- 3 photo cards (cm-12-1.png, cm-12-2.jpg, cm-12-3.jpg), each with a `ghim.png` pin overlay
- Text lines animate with `gsap.fromTo`, alternating left (`x: -100`) and right (`x: 100`) start positions
- Images animate with scale from 0 to 1 + `elastic.out` easing for bounce effect
- Pin overlay image animates separately with its own bounce timing

**Section 2 — ScrollTrigger Line + Star**:
- `lineRef` expands from partial width to full width, triggered on scroll
- `starRef` (ngoi-sao.svg) appears with `back.out` easing
- Profile section with avatar and text below the animated elements
- `scrollTrigger` trigger on `section2Ref`

**Cleanup**: Single `ctx.revert()` in `useLayoutEffect` return.

---

### `LearnGsap` (INACTIVE)

**Path**: `src/components/LearnGsap/LearnGsap.tsx`

**Purpose**: 3-slide GSAP ScrollTrigger demo. Not imported anywhere.

**Refs**: `wrapperRef`, `slideIntroRef`, `textSlideIntroRef`, `slideContent1Ref`, `textContent1-5Ref`, `imageContent2-4Ref`

**Animation context 1 (ctxIntro)**:
- `gsap.fromTo` on `textSlideIntroRef`: enters from `{x:-150, y:50, scale:0.5, rotation:-10, opacity:0}` with `back.out(1.7)`
- On complete: registers scroll-out `gsap.to` with `scrub:true`

**Animation context 2 (ctxContent1)**:
- `gsap.set` initializes images and text to hidden state
- Timeline with `toggleActions:"play none none reverse"`, sequential text reveals + parallel image reveals

**Slides**: Intro (cat-ba.jpg), Content 1 (thanh-pho-ho-chi-minh.jpg + 3 image panels), Slide 3 (vinh-ha-long.jpg)

---

### `LearnLocomotiveScroll` (INACTIVE)

**Path**: `src/components/LearnLocomotiveScroll/LearnLocomotiveScroll.tsx`

Two divs with `data-scroll` + `data-scroll-speed` attributes. No Locomotive Scroll instance. Not imported anywhere.

---

## Styling

**Tailwind CSS v4**: Auto-configured via PostCSS.

**CSS Modules**: Each component has a `styles.module.css`.

**Fonts**: Roboto Slab and Bitter with Vietnamese subsets applied globally.

---

## Assets

`public/images/`:

| File | Usage |
|---|---|
| cm-12-1.png | Demo Section 1 — photo card 1 |
| cm-12-2.jpg | Demo Section 1 — photo card 2 |
| cm-12-3.jpg | Demo Section 1 — photo card 3 |
| ghim.png | Demo Section 1 — pin overlay on each photo card |
| cat-ba.jpg | LearnGsap Slide Intro (inactive) |
| thanh-pho-ho-chi-minh.jpg | LearnGsap Slide Content 1 bg (inactive) |
| nhat-ban.jpg | LearnGsap image panel (inactive) |
| nui-tuyet.jpg | LearnGsap image panel (inactive) |
| cau-vang.jpg | LearnGsap image panel (inactive) |
| vinh-ha-long.jpg | LearnGsap Slide 3 (inactive) |
| ha-noi.jpg | Not used |
| suong-mu.jpg | Not used |

`public/svg/`:

| File | Usage |
|---|---|
| ngoi-sao.svg | Demo Section 2 — star reveal animation |

---

## Dependencies

**Runtime**: `gsap@^3.14.2`, `locomotive-scroll@^5.0.1`, `next@16.2.1`, `react@19.2.4`, `react-dom@19.2.4`

**Dev**: `typescript@^5`, `tailwindcss@^4`, `@tailwindcss/postcss@^4`, `eslint@^9`, `eslint-config-next@16.2.1`, `@types/node@^20`, `@types/react@^19`, `@types/react-dom@^19`
