# Sencium Design System (`DESIGN.md`)

A calm, editorial-grade web design system for **申椿 Sencium** (`sencium.org`), translating Apple Human Interface Guidelines (Clarity, Deference, Depth), Emil Kowalski's design-engineering craft, and strict anti-template editorial typography into a bilingual academic & cultural publishing house.

---

## 1. Visual Identity & Surface Philosophy

Sencium avoids generic "AI cream + terracotta" palettes and repetitive rounded grey-box card grids. Pages breathe through **alternating full-bleed tonal bands**, **hairline rules**, and **unboxed gallery typography**.

### Color Tokens

| Token | Hex / Value | Role |
| --- | --- | --- |
| `--bg-canvas` | `#FFFFFF` | Primary gallery white canvas |
| `--bg-subtle` | `#F5F5F7` | Cool neutral alternating band & quiet control tracks |
| `--bg-elevated` | `#FFFFFF` | Elevated surfaces placed on `#F5F5F7` bands |
| `--bg-dark` | `#0B0C0E` | Obsidian dark gallery band (Hero, OpenCourseWare showcase) |
| `--bg-dark-elevated` | `#14161A` | Subtle stage inside dark bands |
| `--ink-primary` | `#1D1D1F` | Primary ink (titles, body headlines) |
| `--ink-secondary` | `#515154` | Body copy & editorial descriptions |
| `--ink-tertiary` | `#6E6E73` | Captions, dates, secondary metadata (WCAG AA ≥ 4.5:1 on white) |
| `--accent` | `#1F4E5F` | Deep Slate-Teal (黛青) — primary interactive accent & links |
| `--accent-hover` | `#163A47` | Hover/pressed state for accent links |
| `--accent-soft` | `rgba(31, 78, 95, 0.08)` | Soft tint for active selections |
| `--accent-dark` | `#7CB7C9` | Slate-Celadon highlight on `#0B0C0E` dark surfaces |
| `--hairline` | `rgba(29, 29, 31, 0.08)` | Subtle section dividers & list rules |
| `--hairline-strong` | `rgba(29, 29, 31, 0.14)` | Explicit control borders when needed |
| `--hairline-dark` | `rgba(255, 255, 255, 0.10)` | Hairline dividers on dark bands |

### Elevation & Radii Discipline
- **Declare elevation once**: Use either a crisp hairline border *or* a subtle shadow, never both wide shadow + 1px border ("ghost card").
- **Radii**: `12px–16px` (`rounded-xl` / `rounded-2xl`) for cards, images, and panels; `20px–24px` (`rounded-[20px]` / `rounded-[24px]`) only for major hero/bento containers; `9999px` (`rounded-full`) reserved strictly for small pills, segmented controls, and icon buttons.
- **Unboxed default**: Editorial items (recent essays, book lists, roadshow entries, value pillars) use hairline dividers and generous whitespace instead of wrapping every item in a grey rounded box.

---

## 2. Typography & Optical Scale

- **UI Sans (`--font-sans-ui`)**: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Plus Jakarta Sans", "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif`
- **Editorial Serif (`--font-serif-cn`, `.font-editorial`)**: `"Noto Serif SC", "Songti SC", "Source Han Serif SC", "STSong", Georgia, serif`
- **Latin Editorial (`--font-serif-en`, `.font-display-en`)**: `"Cormorant Garamond", Georgia, serif`
- **Tabular Mono (`--font-mono-tab`, `.font-mono-tab`)**: `"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums` — reserved strictly for dates, counts, code, and domain identifiers (never as decorative eyebrows).

### Optical Rules
- Display & section headings: `tracking-[-0.02em]` to `[-0.03em]`, tight leading (`1.12–1.24`), `text-wrap: balance`.
- Long-form body prose: `65–72ch` measure, comfortable leading (`1.8–1.92`), `#262629` ink.
- **Never** add tracked-out ALL-CAPS English eyebrows above headings.
- **Never** join metadata with middle dots (`A · B · C`). Use clean spacing or subtle columns.
- **Never** append raw Unicode `→` inside labels when an icon or clean typography suffices.

---

## 3. Motion & Interaction Craft

- **Curves**:
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entering/exiting UI, hover states)
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` (on-screen morphing/repositioning)
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (sheets & drawers)
- **Timings**: UI transitions stay under `250ms` (`140–220ms`). Never animate `all`; list exact properties (`transform`, `opacity`, `background-color`, `border-color`, `color`, `box-shadow`).
- **Tactile press**: Buttons and interactive pills respond on `:active` with `scale(0.97)` (`120ms` `--ease-out`).
- **Accessibility**:
  - Wrap Framer Motion trees in `<MotionConfig reducedMotion="user">`.
  - Respect `@media (prefers-reduced-motion: reduce)` and `@media (prefers-reduced-transparency: reduce)`.
  - Every interactive control has a crisp `:focus-visible` outline (`2px solid var(--accent)`, `outline-offset: 3px`).
  - Modals and sheets set `overscroll-behavior: contain` and dismiss cleanly on `Escape` and backdrop click.

---

## 4. Public Copy & Product Compliance

Strict adherence to `.agents/rules/public-product-copy.md`:
- Mature external product language only — zero internal planning terms, zero tech-stack name-dropping (e.g., no `Python、Julia`), zero exposed internal route/subdomain badges.
- Top-bar curtain mega-menu: left column has product title + 1-sentence positioning + `概览`; remaining columns are **Titles Only** with generous whitespace.
- Hub roadshow pages (`/life`, `/econ`, `/about`): calm title + 1–2 sentences + 1 direct CTA.
