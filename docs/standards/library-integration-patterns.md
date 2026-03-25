# Library Integration Patterns

**Project**: learn-locomotive-gsap
**Last Updated**: 2026-03-25

---

## Locomotive Scroll

Initialize via dynamic import in `page.tsx` to avoid SSR issues:

```tsx
useEffect(() => {
  (async () => {
    const LocomotiveScroll = (await import("locomotive-scroll")).default;
    new LocomotiveScroll();
  })();
}, []);
```

Do not import `locomotive-scroll` statically at the top of the file — it is not SSR-safe.

### Future: Deep GSAP Integration

To proxy scroll position from Locomotive Scroll to GSAP ScrollTrigger:

```tsx
ScrollTrigger.scrollerProxy(el, {
  scrollTop(value) { return scroll.scrollTo(value) },
  getBoundingClientRect() { return { ... } }
});
scroll.on("scroll", ScrollTrigger.update);
ScrollTrigger.addEventListener("refresh", () => scroll.update());
ScrollTrigger.refresh();
```

---

## Next.js Image

Always use `next/image` `<Image>` for assets in `public/`.

Required props: `src`, `alt`, `fill` (or explicit `width`/`height`).

```tsx
<div className="relative w-75 h-75">
  <Image
    src="/images/cm-12-1.png"
    alt="Content image"
    fill
    className="object-cover"
    loading="eager"
  />
</div>
```

- Use `loading="eager"` for above-the-fold images
- Use `className="object-cover"` with `fill` on a `position:relative` parent

---

## Tailwind CSS v4

No config file needed. Import in `globals.css`:

```css
@import "tailwindcss";
```

Body layout uses `min-h-full flex flex-col overflow-hidden` for scroll containment. Use canonical class names (e.g., `w-75` not `w-[300px]`).

---

## next/font

Load fonts in `layout.tsx` with Vietnamese subsets for correct diacritic rendering:

```tsx
import { Roboto_Slab, Bitter } from "next/font/google";

const robotoSlab = Roboto_Slab({ subsets: ["latin", "vietnamese"], weight: ["400", "700"] });
const bitter = Bitter({ subsets: ["latin", "vietnamese"], weight: ["400", "700"] });
```

Apply both `className` values to `<html>`.
