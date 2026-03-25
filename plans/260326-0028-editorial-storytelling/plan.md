# Editorial Storytelling — Bài Báo Kể Chuyện Lịch Sử

**Date**: 2026-03-26 | **Priority**: High | **Status**: Planning

## Overview

Chuyển Section 3 từ timeline dọc → dạng **bài báo kể chuyện lịch sử** (editorial longform). Kết hợp mạnh GSAP ScrollTrigger cho hiệu ứng text + hình ảnh.

## Phases

| # | Phase | Status | File |
|---|-------|--------|------|
| 1 | Rewrite section-storytelling.tsx | ⬜ Pending | [phase-01-editorial-layout.md](phase-01-editorial-layout.md) |
| 2 | Cleanup unused files | ⬜ Pending | (inline) |

## Key Decisions

- Bỏ hoàn toàn timeline layout (dots, line, alternating left/right)
- Giữ `image-lightbox.tsx` cho click zoom
- Giữ data structure `TIMELINE_DATA` (rename thành `STORY_CHAPTERS`)
- Giữ tất cả ảnh hiện có
- Background giữ `#EFE9E7`
