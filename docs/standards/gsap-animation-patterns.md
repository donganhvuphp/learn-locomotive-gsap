# GSAP Animation Patterns

**Project**: learn-locomotive-gsap
**Last Updated**: 2026-03-25

---

## Plugin Registration

Register at module level (outside the component). Import from `gsap/dist/ScrollTrigger` for SSR safety:

```tsx
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger); // module level — not inside useLayoutEffect

export default function Demo() {
  useLayoutEffect(() => {
    // ScrollTrigger available here
  }, []);
}
```

---

## Context Patterns

### Single Context (preferred — Demo.tsx)

Use one `gsap.context()` for all sections when independent revert control is not needed:

```tsx
useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    // Section 1 animations
    gsap.fromTo(img1Ref.current, { ... }, { ... });
    // Section 2 animations
    gsap.to(lineRef.current, { scrollTrigger: { ... }, ... });
  });
  return () => ctx.revert();
}, []);
```

### Multiple Contexts (alternative — LearnGsap.tsx)

Use separate contexts only when sections need independent revert control:

```tsx
const ctxIntro = gsap.context(() => { /* section 1 */ });
const ctxContent1 = gsap.context(() => { /* section 2 */ });
return () => { ctxIntro.revert(); ctxContent1.revert(); };
```

---

## Initial State

Use `gsap.set()` to hide elements before animations run:

```tsx
gsap.set([ref1.current, ref2.current], { scale: 0, opacity: 0 });
```

---

## Entrance Animations

### Text with Alternating Directions

Alternate left/right start positions for multiple text lines:

```tsx
gsap.fromTo(textRef1.current, { x: -100, opacity: 0 }, { x: 0, opacity: 1, ... });
gsap.fromTo(textRef2.current, { x: 100, opacity: 0 }, { x: 0, opacity: 1, ... });
gsap.fromTo(textRef3.current, { x: -100, opacity: 0 }, { x: 0, opacity: 1, ... });
```

### Image Bounce (elastic.out)

For image entrance with a bouncy feel:

```tsx
gsap.fromTo(
  imgRef.current,
  { scale: 0, opacity: 0 },
  { scale: 1, opacity: 1, ease: "elastic.out(1, 0.5)", duration: 1.2 }
);
```

### Pin/Overlay Bounce (back.out)

For overlay images that snap into place alongside the main image:

```tsx
gsap.fromTo(
  pinRef.current,
  { scale: 0, rotation: -20 },
  { scale: 1, rotation: 0, ease: "back.out(2)", duration: 0.8, delay: 0.3 }
);
```

---

## Timeline Position Operators

- `"+=0.1"` — delay 0.1s after previous animation ends
- `"<"` — start at the same time as the previous animation (parallel)

---

## ScrollTrigger Patterns

### Toggle Actions (section reveal)

```tsx
scrollTrigger: {
  trigger: sectionRef.current,
  start: "top 80%",
  end: "bottom 20%",
  toggleActions: "play none none reverse",
}
```

### Scrub (scroll-proportional)

```tsx
scrollTrigger: {
  trigger: containerRef.current,
  start: "top top",
  end: "bottom top",
  scrub: true,
}
```

### Line Expansion on Scroll

```tsx
gsap.fromTo(
  lineRef.current,
  { width: "30%" },
  {
    width: "100%",
    scrollTrigger: {
      trigger: section2Ref.current,
      start: "top 70%",
      end: "top 30%",
      scrub: 1,
    },
  }
);
```
