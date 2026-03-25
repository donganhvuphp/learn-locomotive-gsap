# Project Roadmap

**Project**: learn-locomotive-gsap
**Version**: 0.1.0
**Last Updated**: 2026-03-25

---

## Phase 1: Foundation (Complete)

Basic GSAP ScrollTrigger demos working in Next.js App Router.

- GSAP ScrollTrigger with `fromTo`, scrub, timelines (LearnGsap — inactive reference)
- Staggered text reveals, image reveals with rotation (LearnGsap)
- Locomotive Scroll basic data-attribute demo (LearnLocomotiveScroll — inactive reference)
- Proper cleanup via `gsap.context().revert()`
- Next.js Image optimization

---

## Phase 2: Demo Component + Locomotive Scroll Init (In Progress)

Active work on the `Demo` component and initializing Locomotive Scroll.

**Done**:
- Demo Section 1: Vietnamese-themed content with responsive mobile/desktop layouts
- Demo Section 1: Text `fromTo` animations with alternating directions
- Demo Section 1: Image entrance with `elastic.out` bounce + pin overlay `back.out` effect
- Demo Section 2: ScrollTrigger-driven horizontal line expansion
- Demo Section 2: Star SVG reveal with `back.out` easing
- Locomotive Scroll initialized in `page.tsx` via dynamic import

**Remaining**:
- Additional slides or content sections in Demo
- Deep GSAP + Locomotive Scroll integration (`ScrollTrigger.scrollerProxy`)
- Sync ScrollTrigger refresh on Locomotive Scroll update

---

## Phase 3: More Animation Patterns

Explore additional GSAP animation types.

- **Pin**: Fix a section in place while animating content inside it
- **Parallax**: Different scroll speeds for layered elements
- **Horizontal scroll**: Scroll section that moves left/right
- **Batch**: Animate lists of cards on scroll (`ScrollTrigger.batch`)
- **SplitText**: Character and word-level text animations (requires GSAP Club or manual split)

---

## Phase 4: Polish & Reusability

Make the demos production-quality and extract reusable patterns.

- Responsive animations (adapt values for mobile)
- Custom `useGsapTimeline` hook to separate animation logic from JSX
- Transition between demo pages without GSAP context leaks
- Add unused images (`ha-noi.jpg`, `suong-mu.jpg`) to new slides

---

## Backlog (No Priority)

- Custom cursor with magnetic button effect
- SVG path draw animation
- Scroll-based counter/number animation
- Video background with scroll-controlled playback
- Dark mode toggle with GSAP color transition

---

## Not Planned

- Backend / API
- Authentication
- Testing
- Production deployment pipeline
- CMS
