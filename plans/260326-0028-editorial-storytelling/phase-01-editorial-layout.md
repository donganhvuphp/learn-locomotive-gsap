# Phase 1: Editorial Storytelling Layout

**Status**: ⬜ Pending | **Priority**: High

## Context

- Current: `section-storytelling.tsx` (608 LOC) — timeline dọc + `image-lightbox.tsx` (193 LOC)
- Target: Bài báo kể chuyện lịch sử dạng longform editorial
- Stack: Next.js + GSAP ScrollTrigger + Tailwind CSS
- Fonts: Roboto Slab (heading) + Bitter (body) — đã có trong layout.tsx

## Layout Design — Editorial Newspaper Style

```
┌─────────────────────────────────────────────┐
│           HERO: Full-width title            │
│     "Quyết Định Táo Bạo Của Công An VN"    │
│         subtitle + decorative line          │
│           (GSAP: char-by-char reveal)       │
├─────────────────────────────────────────────┤
│                                             │
│  CHAPTER 1: Full-width image               │
│  (GSAP: parallax + sepia→color on scroll)  │
│                                             │
│  ┌─────────────────────────────────────┐    │
│  │ "Chương I" badge                    │    │
│  │ Title: large serif                  │    │
│  │ (GSAP: words stagger from bottom)   │    │
│  │                                     │    │
│  │ Body text: 2-column on desktop      │    │
│  │ (GSAP: paragraph fade-up stagger)   │    │
│  └─────────────────────────────────────┘    │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  CHAPTER 2: Text left + Image right        │
│  (GSAP: text slide-left, img fly-right)    │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  CHAPTER 3: Image left + Text right        │
│  (GSAP: img scale+blur→clear, text fade)   │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  CHAPTER 4: Full-width image (sticky)      │
│  + Text overlay on scroll                  │
│  (GSAP: pin image, text scroll over)       │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│  CHAPTER 5: Centered closing statement     │
│  Large quote + small image                 │
│  (GSAP: typewriter text effect)            │
│                                             │
│           ★ End marker ★                   │
└─────────────────────────────────────────────┘
```

## GSAP Animation Catalog

### Text Animations
| ID | Effect | GSAP Code | Trigger |
|----|--------|-----------|---------|
| T1 | Hero char-by-char 3D flip | `fromTo(.char, {rotationX:-90, y:80}, {rotationX:0, y:0, stagger:0.03})` | top 85% |
| T2 | Chapter title words stagger | `fromTo(.word, {y:60, opacity:0}, {y:0, opacity:1, stagger:0.1, ease:"back.out"})` | top 80% |
| T3 | Paragraph fade-up | `fromTo(p, {y:30, opacity:0}, {y:0, opacity:1, stagger:0.15})` | top 80% |
| T4 | Chapter badge slide-in | `fromTo(badge, {x:-40, opacity:0}, {x:0, opacity:1})` | top 82% |
| T5 | Decorative line scaleX | `fromTo(line, {scaleX:0}, {scaleX:1, ease:"power3.inOut"})` | top 80% |

### Image Animations
| ID | Effect | GSAP Code | Trigger |
|----|--------|-----------|---------|
| I1 | Full-width parallax | `fromTo(img, {y:-50}, {y:50, scrub:0.5})` | top bottom → bottom top |
| I2 | Sepia-to-color | `fromTo(img, {filter:"grayscale(1) sepia(0.6)"}, {filter:"grayscale(0) sepia(0)", scrub:0.5})` | scroll |
| I3 | Scale+blur entrance | `fromTo(img, {scale:1.3, filter:"blur(10px)"}, {scale:1, filter:"blur(0px)"})` | top 75% |
| I4 | Fly from side | `fromTo(wrap, {x:±150, rotation:±8, opacity:0}, {x:0, rotation:0, opacity:1, ease:"elastic.out"})` | top 78% |
| I5 | Clip-path wipe | `fromTo(wrap, {clipPath:"inset(0 100% 0 0)"}, {clipPath:"inset(0 0% 0 0)"})` | top 72% |
| I6 | Pin + overlay text | `ScrollTrigger.create({pin:true, ...})` + text scroll overlay | scrub |

### Interaction
| ID | Effect | Description |
|----|--------|-------------|
| X1 | Click → Lightbox | Reuse `image-lightbox.tsx` — click ảnh → zoom center + text |
| X2 | Hover zoom | `group-hover:scale-110` + overlay tối + icon kính lúp |

## Chapter Layout Mapping

| Ch | Layout | Image Anim | Text Anim | Extra |
|----|--------|-----------|-----------|-------|
| 1 | Full-width hero image + text below | I1 parallax + I2 sepia | T2 + T3 | Drop cap first letter |
| 2 | Text left (60%) + Image right (40%) | I4 fly from right | T4 + T2 + T3 slide-left | — |
| 3 | Image left (40%) + Text right (60%) | I3 scale+blur + I5 clip-wipe | T4 + T2 + T3 | — |
| 4 | Full-width sticky image + text overlay | I6 pin + I2 sepia | T3 fade over image | Dramatic |
| 5 | Centered quote + small image | I4 fly from bottom | T2 large quote | Closing star ★ |

## Implementation Steps

- [ ] 1. Rename `TIMELINE_DATA` → `STORY_CHAPTERS`, adjust text for editorial tone
- [ ] 2. Remove all timeline layout (dots, line, alternating columns)
- [ ] 3. Build Chapter 1: hero full-width image + text below with drop cap
- [ ] 4. Build Chapter 2: text-left + image-right layout
- [ ] 5. Build Chapter 3: image-left + text-right layout
- [ ] 6. Build Chapter 4: sticky pinned image + text overlay scroll
- [ ] 7. Build Chapter 5: centered closing quote
- [ ] 8. Wire up all GSAP animations per catalog above
- [ ] 9. Keep lightbox integration (click to zoom)
- [ ] 10. Responsive: mobile = single column stacked
- [ ] 11. Build & verify no TS errors

## Related Files

| File | Action |
|------|--------|
| `src/components/Demo/section-storytelling.tsx` | **Rewrite** |
| `src/components/Demo/image-lightbox.tsx` | Keep as-is |
| `src/components/Demo/Demo.tsx` | No change |
| `public/images/*` | Keep all |

## Success Criteria

- [ ] Dạng bài báo editorial, không còn timeline
- [ ] Mỗi chương layout khác nhau (variety)
- [ ] GSAP animations mượt mà cho cả text và image
- [ ] Click ảnh → lightbox zoom vẫn hoạt động
- [ ] Responsive mobile/desktop
- [ ] Build pass, no TS errors
- [ ] `prefers-reduced-motion` respected

## Risk

- File LOC có thể cao do 5 layouts khác nhau → tách helper nếu >400 LOC
- Sticky pin (Ch.4) cần test kỹ trên mobile — fallback sang static nếu cần
