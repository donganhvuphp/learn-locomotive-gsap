# Code Standards

**Project**: learn-locomotive-gsap
**Version**: 0.1.0
**Last Updated**: 2026-03-25

---

## Overview

Coding standards for this Next.js + GSAP + Locomotive Scroll project. Focused on patterns found in the actual codebase.

Detailed pattern references:
- [GSAP Animation Patterns](./standards/gsap-animation-patterns.md)
- [Library Integration Patterns](./standards/library-integration-patterns.md)

---

## File & Directory Naming

| Type | Convention | Example |
|---|---|---|
| React components | PascalCase directory + file | `Demo/Demo.tsx` |
| CSS modules | `styles.module.css` in component dir | `Demo/styles.module.css` |
| Pages (App Router) | lowercase `page.tsx`, `layout.tsx` | `app/page.tsx` |
| Images | kebab-case | `cat-ba.jpg`, `cm-12-1.png` |
| SVG | kebab-case | `ngoi-sao.svg` |

---

## TypeScript

- Strict mode enabled (via `tsconfig.json`)
- Explicit typing for `useRef` generics: `useRef<HTMLDivElement>(null)`
- Use `import type` for type-only imports when possible

---

## React Patterns

### Client Components

Mark with `"use client"` when using hooks, browser APIs, or GSAP. All active components (`page.tsx`, `Demo.tsx`) use this directive.

### Refs

Use `useRef<HTMLDivElement>(null)`. Initialize all refs at the top of the component before `useLayoutEffect`.

### Animation Setup

Use `useLayoutEffect` (not `useEffect`) for GSAP to avoid flash of unstyled content. See [GSAP Animation Patterns](./standards/gsap-animation-patterns.md).

### Responsive Pattern

Use conditional rendering for mobile vs desktop when layouts or animations differ:

```tsx
<div className="block md:hidden">...</div>   {/* Mobile */}
<div className="hidden md:block">...</div>   {/* Desktop */}
```

---

## Git Commit Messages

Follow conventional commits:

```
type: description
```

Types: `feat`, `fix`, `docs`, `refactor`, `style`, `chore`

Examples:
```
feat: add demo section 2 star animation
fix: gsap context cleanup on unmount
docs: update codebase summary
```

---

## File Size

Keep component files concise. `Demo.tsx` at 476 lines is acceptable for a demo combining markup, responsive layout, and animations. If growing further, split animation logic into a custom hook.

---

## No Tests

This is a learning project. No test infrastructure required.
