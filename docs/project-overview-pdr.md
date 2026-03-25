# Project Overview & PDR

**Project**: learn-locomotive-gsap
**Version**: 0.1.0
**Type**: Learning / experimentation
**Status**: Active development
**Last Updated**: 2026-03-25

---

## Overview

A Next.js sandbox for exploring scroll-driven animation techniques using GSAP ScrollTrigger and Locomotive Scroll. Vietnamese content and photography are used as visual material.

This is not a production application. The purpose is to learn animation patterns applicable to future projects.

---

## Goals

1. Learn GSAP ScrollTrigger patterns (fromTo, timelines, scrub, toggleActions)
2. Learn Locomotive Scroll setup and integration with Next.js App Router
3. Experiment with combining both libraries
4. Build reference implementations for future use

---

## Product Development Requirements

### P1 - Core

| ID | Requirement | Status |
|---|---|---|
| P1-01 | GSAP ScrollTrigger demo with multiple sections | Done |
| P1-02 | Text entrance animations with alternating fromTo directions | Done |
| P1-03 | Image entrance: scale + elastic bounce easing | Done |
| P1-04 | Pin/overlay image bounce effect on image entrance | Done |
| P1-05 | Mobile + desktop responsive conditional rendering | Done |
| P1-06 | Section 2: ScrollTrigger-driven horizontal line expansion | Done |
| P1-07 | Section 2: Star SVG reveal with back.out easing | Done |
| P1-08 | Locomotive Scroll initialized in page.tsx (dynamic import) | Done |
| P1-09 | Proper GSAP cleanup via single `gsap.context().revert()` | Done |
| P1-10 | Next.js Image optimization for all assets | Done |
| P1-11 | Locomotive Scroll basic speed demo (LearnLocomotiveScroll) | Done (inactive) |
| P1-12 | 3-slide GSAP demo with scrub + timeline (LearnGsap) | Done (inactive) |

### P2 - Nice to have

| ID | Requirement | Status |
|---|---|---|
| P2-01 | Deep GSAP + Locomotive Scroll integration (ScrollTrigger proxy) | Not started |
| P2-02 | Horizontal scroll section | Not started |
| P2-03 | Reusable animation hook (`useGsapTimeline`) | Not started |
| P2-04 | Additional slides or sections in Demo | In progress |

### P3 - Future exploration

| ID | Requirement | Status |
|---|---|---|
| P3-01 | GSAP SplitText character-level animations | Not started |
| P3-02 | Custom cursor with magnetic effects | Not started |
| P3-03 | SVG path draw animations | Not started |

---

## Constraints

- No backend (static/client-side only)
- Must work with Next.js App Router + React 19
- GSAP free tier only

---

## Non-Goals

- Production deployment
- Tests
- CMS or content management
- i18n beyond Vietnamese text labels
