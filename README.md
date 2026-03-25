# learn-locomotive-gsap

A Next.js learning/experimentation project for GSAP animations and Locomotive Scroll.

**Version**: 0.1.0 | **Status**: Active development

---

## Tech Stack

| Layer | Library | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.2.1 |
| UI | React | 19.2.4 |
| Language | TypeScript | 5 |
| Styling | Tailwind CSS | 4 |
| Animation | GSAP + ScrollTrigger | 3.14.2 |
| Smooth scroll | Locomotive Scroll | 5.0.1 |
| Fonts | Roboto Slab, Bitter (via next/font) | - |

---

## Project Structure

```
learn-locomotive-gsap/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout: Roboto Slab + Bitter fonts, overflow-hidden body
│   │   ├── page.tsx            # Home page (renders Demo, initializes Locomotive Scroll)
│   │   ├── globals.css         # Global styles + Tailwind import
│   │   └── favicon.ico
│   └── components/
│       ├── Demo/
│       │   ├── Demo.tsx        # ACTIVE — two-section GSAP demo (476 lines)
│       │   └── styles.module.css
│       ├── LearnGsap/
│       │   ├── LearnGsap.tsx   # INACTIVE — 3-slide GSAP demo (339 lines)
│       │   └── styles.module.css
│       └── LearnLocomotiveScroll/
│           ├── LearnLocomotiveScroll.tsx  # INACTIVE — Locomotive Scroll data-attr demo
│           └── styles.module.css
├── public/
│   ├── images/                 # Vietnam landscape photos + content images
│   └── svg/                    # SVG assets (ngoi-sao.svg)
├── docs/                       # Project documentation
├── package.json
├── next.config.ts
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
pnpm build
pnpm start
```

### Lint

```bash
pnpm lint
```

---

## Active Component: Demo

`src/components/Demo/Demo.tsx` — the current active component rendered in `page.tsx`.

### Section 1: Content Reveal

Vietnamese-themed content "Dùng Địch Đánh Địch" / "Đỉnh Cao Của Chiến Lược Thâm Nhập".

- Mobile + desktop responsive layouts (conditional rendering)
- 3 photo cards with `ghim.png` pin overlay on each image
- Images: `cm-12-1.png`, `cm-12-2.jpg`, `cm-12-3.jpg`
- GSAP text `fromTo` animations with alternating left/right directions
- Image entrance: scale + bounce with `elastic.out` easing
- Pin image bounce effect on entrance

### Section 2: ScrollTrigger Line + Star

- Horizontal line expands from partial to full width via ScrollTrigger
- `ngoi-sao.svg` star appears with `back.out` easing
- Profile section with avatar and text

### Refs

`containerRef`, `img1Ref`, `img2Ref`, `img3Ref`, `lineRef`, `starRef`, `section2Ref`

---

## Locomotive Scroll

Initialized in `page.tsx` via dynamic import (avoids SSR issues):

```tsx
useEffect(() => {
  (async () => {
    const LocomotiveScroll = (await import("locomotive-scroll")).default;
    new LocomotiveScroll();
  })();
}, []);
```

---

## Inactive Components

| Component | Description |
|---|---|
| `LearnGsap` | 3-slide GSAP ScrollTrigger demo, Vietnamese landscape photos |
| `LearnLocomotiveScroll` | Basic Locomotive Scroll `data-scroll-speed` demo |

---

## Images

`public/images/`:

| File | Usage |
|---|---|
| cm-12-1.png | Demo Section 1 — photo card 1 |
| cm-12-2.jpg | Demo Section 1 — photo card 2 |
| cm-12-3.jpg | Demo Section 1 — photo card 3 |
| ghim.png | Demo Section 1 — pin overlay on each photo card |
| cat-ba.jpg | LearnGsap Slide Intro background (inactive) |
| thanh-pho-ho-chi-minh.jpg | LearnGsap Slide 1 background (inactive) |
| nhat-ban.jpg | LearnGsap Slide 1 image panel (inactive) |
| nui-tuyet.jpg | LearnGsap Slide 1 image panel (inactive) |
| cau-vang.jpg | LearnGsap Slide 1 image panel (inactive) |
| vinh-ha-long.jpg | LearnGsap Slide 3 background (inactive) |
| ha-noi.jpg | Not currently used |
| suong-mu.jpg | Not currently used |

`public/svg/`: `ngoi-sao.svg` — star icon used in Demo Section 2.

---

## Documentation

See `./docs/` for full project documentation.
