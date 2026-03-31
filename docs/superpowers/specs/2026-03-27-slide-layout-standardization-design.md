# Slide Layout Standardization Design

**Date:** 2026-03-27  
**Project:** `openclaw-slides`  
**Scope:** Standardize image frame sizing, fit modes, grid balance, and vertical rhythm across slides with visual assets.

---

## 1. Goal

Standardize the deck so slides with images follow a small, reusable set of layout rules instead of ad-hoc sizing and spacing decisions. The intended outcome is a deck that feels visually consistent, balanced, and professional while still allowing different slide groups to express different content types.

This design applies only to slides that actually render an `ImagePanel` or another primary visual frame. Slide 2 is not part of this migration because it is a card-only overview slide and does not participate in the image-frame problem set.

---

## 2. Current Problems

### 2.1 Multiple image sizing systems coexist

The codebase currently mixes three approaches:

- `ImagePanel size="sm|md|lg|xl"`
- legacy CSS utilities such as `.image-panel-compact` and `.image-panel-medium`
- unconstrained `className="h-full"` usage

This makes image height and frame behavior inconsistent across slides.

### 2.2 Fit mode changes break visual continuity

Some slides use `cover`, some use `contain`, and some rely on the default behavior implicitly. This creates visible transitions between slides that should feel part of the same system.

### 2.3 Grid ratios are too ad-hoc

Many slides define custom fractional column ratios even when they serve the same structural purpose. This causes inconsistency in content density and image weight.

### 2.4 Reduced image size is not followed by layout rebalance

Slides 7 and 8 are the clearest examples: the image was reduced, but the surrounding content did not rebalance vertically, so the slides feel visually underfilled and less professional.

---

## 3. Design Principles

### 3.1 Group-based consistency, not forced uniformity

The deck should use consistent patterns by slide type, not a single rigid pattern for every slide. This preserves polish without flattening the deck visually.

### 3.2 One sizing system only

All image-bearing slides should use the `ImagePanel` size prop as the only sizing API.

### 3.3 Image treatment must match content type

- Use `cover` when the image is a visual backdrop or broad conceptual illustration.
- Use `contain` when the image is a diagram, UI screenshot, or process illustration that must remain fully visible.

### 3.4 Smaller image means deliberate vertical rebalance

If a slide uses a smaller image size, surrounding content must be adjusted to preserve visual weight and avoid empty vertical dead zones.

---

## 4. Target Layout System

The current slide canvas is fixed at `1920x1080` in `SlideLayout.tsx`, with content padding of `px-[96px] pt-[84px] pb-[136px]`. The image sizes in this spec are defined against that canvas.

### 4.1 Slide groups

#### Group A — Hero / Architecture / Heavy Visual Context

Use for slides where the image is part of the narrative weight of the slide.

Applies to:

- Slide 1
- Slide 3
- Slide 4
- Slide 5
- Slide 6

Rules:

- Preferred sizes: `lg` or `xl`
- Preferred fit: `cover` by default, `contain` only if the asset loses important detail when cropped
- Grid pattern: `content-first`
- Visual intent: image should feel substantial and integrated, not secondary
- Escalate to `xl` only when the image is the dominant storytelling element and surrounding text/cards still fit without compression

#### Group B — Diagram / Process / UI Explainer

Use for slides where readability of the image matters more than visual dominance.

Applies to:

- Slide 7
- Slide 8
- Slide 9
- Slide 10
- Slide 11
- Slide 12

Rules:

- Preferred sizes: `md` or `lg`
- Preferred fit: `contain`
- Grid pattern: `balanced` by default, only move to `content-first` if the text side contains at least one extra stacked block compared with the image side or the image becomes visually subordinate at `md`
- Visual intent: image should be clear, framed, and visually aligned with neighboring blocks

### 4.2 Canonical grid patterns

Only two grid patterns should be used for standard image slides:

#### Balanced

- `xl:grid-cols-[1fr_1fr]`
- below `xl`, preserve the existing single-column or stacked behavior already provided by the slide file and Tailwind breakpoints
- Use when text and image should have equal emphasis
- Best fit for Group B unless content density strongly demands otherwise

#### Content-first

- `xl:grid-cols-[0.9fr_1.1fr]`
- below `xl`, preserve the existing single-column or stacked behavior already provided by the slide file and Tailwind breakpoints
- Use when image has slightly more narrative or visual complexity than the text side
- The `0.9fr / 1.1fr` ratio is the canonical choice because it gives the image side more weight without introducing the stronger asymmetry seen in older one-off ratios such as `0.8fr / 1.2fr`
- Best fit for Group A

No slide should introduce a new custom ratio unless there is a clear visual reason, the default canonical pattern fails a visual review, and the deviation is documented in code review or follow-up design notes.

### 4.3 Canonical image sizing

The design system keeps these `ImagePanel` sizes:

- `sm` = 240px
- `md` = 280px
- `lg` = 320px
- `xl` = 340px

Usage guidance:

- `xl`: hero image only, should be rare
- `lg`: primary visual in heavy-content slides
- `md`: standard diagram/process image
- `sm`: only for dense or tertiary visual contexts

On the current `1920x1080` canvas, these heights correspond to approximately:

- `sm`: 22% of slide height
- `md`: 26% of slide height
- `lg`: 30% of slide height
- `xl`: 31.5% of slide height

Legacy CSS image height helpers should be removed from active slide usage.

---

## 5. Slide-Specific Design Decisions

### Slide 1

- Keep in Group A
- Preserve strong visual role
- Validate whether `xl` is still justified after nearby content is normalized
- Downgrade to `lg` if the title/description/metrics/cards no longer sit comfortably within the safe content area or if the image visually dominates the text side by more than one clear hierarchy level

### Slide 6

- Keep in Group A
- Prefer `lg`
- Ensure supporting cards and bullet stack do not get visually compressed by the image block
- Compression in this context means cards or bullets becoming visibly tighter than adjacent slides in the same section, or leaving less than one normal card gap between stacked blocks

### Slide 7

- Move into Group B explicitly
- Keep `contain`
- Rebalance the surrounding composition so the image no longer feels dropped too low or visually too small
- If needed, increase from `md` to `lg` instead of inventing custom container rules
- Rebalanced state means the image block aligns with the visual midpoint of the neighboring content stack and does not leave a visibly empty lower zone larger than the standard inter-section gap used elsewhere on the slide

### Slide 8

- Same treatment as Slide 7
- Must visually match Slide 7 as a paired pattern
- If one of slides 7 or 8 moves from `md` to `lg`, the other should make the same move unless the asset itself has a materially different aspect ratio or information density

---

## 6. Component-Level Changes

### 6.1 `ImagePanel`

`ImagePanel` should remain the single source of truth for image frame sizing.

Expected responsibilities:

- own the supported size variants
- own fit mode rendering behavior, while the slide decides which fit mode to request based on content type
- own the frame/caption shell
- avoid requiring slide-specific height hacks for standard usage

### 6.2 Legacy CSS cleanup

These classes should be retired from active slide implementations once migration is complete:

- `.image-panel-compact`
- `.image-panel-medium`
- `.image-panel-tall`

If retained temporarily, they should be marked as transitional and not used in newly normalized slides.

### 6.3 Layout templates

`LayoutTemplates.tsx` is out of scope for this pass unless reusing a template directly reduces per-slide custom layout code without changing visual intent. If it does not materially simplify the migration, it should be left untouched for now and revisited as cleanup later.

---

## 7. Validation Criteria

The design is successful when all of the following are true:

1. Image slides use one sizing system only.
2. Slide groups follow a recognizable shared pattern.
3. Slides 7 and 8 no longer feel visually underfilled, meaning the image block sits within the upper-to-middle visual band of the slide and does not leave an unusually large empty area beneath it.
4. Slides 1 and 6 no longer feel image-heavy to the point of pushing or visually crowding content, meaning all surrounding text/cards remain comfortably inside the safe content area and maintain the same spacing rhythm as adjacent slides.
5. The deck no longer shows obvious seams caused by arbitrary fit mode or grid ratio changes.
6. Source files remain maintainable and avoid new ad-hoc sizing hacks.

Validation should happen per slide as each migration lands, then once again across the full deck to confirm that neighboring slides still feel coherent as a sequence.

---

## 8. Non-Goals

This work does not aim to:

- redesign the visual brand of the deck
- rewrite all slides into an entirely new template system
- alter the narrative content of the slides
- introduce a new dependency or layout framework

---

## 9. Recommended Implementation Direction

1. Normalize the shared image sizing contract in `ImagePanel`.
2. Migrate Group A slides to the canonical `content-first` pattern, starting with slides 1 and 6 because they show the strongest image-weight issues.
3. Fix slides 7 and 8 together as a paired Group B rebalance using `contain` and a shared composition rule.
4. Normalize the remaining image slides to the two approved grid patterns and remove legacy CSS image sizing usage.
5. Run a final deck-level review to verify that adjacent slides still read as one visual system.

---

## 10. Risks

- Over-normalizing the deck could make slides feel too repetitive.
- Forcing `cover` where `contain` is needed could damage diagram readability.
- Migrating all slides too aggressively at once could introduce subtle regressions in spacing.

Mitigation:

- keep the two-group model
- use `contain` for diagram-centric slides
- validate each normalized slide against the visual intent of its section
