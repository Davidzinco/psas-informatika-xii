# DESIGN.md - Portal Belajar PSAS Informatika Kelas XII (SMA Negeri 1 Madiun)

## Context (from discovery)

- Artifact type: Composite technical study portal, reference documentation, and interactive engineering workbench (long-form curriculum chapters, filterable kisi-kisi matrix, 4 interactive hardware/IoT labs, cheat-sheet tracker, and multi-format exam engine).
- Positioning: Technical-academic, authoritative, student-friendly engineering workbench.
- Audience: Grade XII high school students (Fase F, Kurikulum Merdeka) at SMA Negeri 1 Madiun preparing for PSAS Informatika 2026/2027 | Primary action: Master all 13 Kisi-Kisi topics, practice hardware/IoT simulations, check off must-memorize exam points, and complete PSAS practice questions.
- Adjectives: Precise, tactile, legible, structured, engineered.
- Visual word translations:
  - Precise -> tabular numerals on all indices, pin labels, and scores; crisp 1px borders; monospace annotations.
  - Tactile -> warm archival paper base with copper-amber hardware highlights and interactive lab controls with crisp pressed states.
  - Legible -> generous 68ch reading measure, 1.65 body line-height, WCAG AA+ contrast across both modes.
  - Structured -> persistent left syllabus rail, filterable Kisi-Kisi matrix, consistent topic anatomy (Kisi-Kisi -> Materi -> Trik Cepat -> Wajib Hafal -> Lab).
  - Engineered -> PCB emerald-teal primary accent, blueprint-slate dark mode, schematic pin-index badges (`A.1` to `C.4`).
- Aesthetic essence (3 words): Archival PCB Workbench.
- Single-minded proposition: One calm, disciplined engineering notebook that turns 13 Informatika exam topics and Arduino hardware concepts into clear mental models you can test live.
- Archetype: Sage / Craftsman.
- References: admire Stripe Docs (scannable left rail + high-contrast code annotations), Arduino Hardware Reference (clear pinout tables and technical callouts), Refactoring UI editorial hierarchy; avoid generic EdTech purple-gradient cards, cramped dashboard widgets, and decorative glassmorphism.
- Mode: Both (Light archival paper default + designed Blueprint-Slate Dark mode, persisted via `localStorage`) | Density: Balanced editorial reading with dense technical tables and compact workbench controls.
- Constraints: Zero-build static HTML/CSS/classic JS (`<script defer>`, no ES modules so `file://` and HTTP both work cleanly), WCAG 2.2 AA contrast, responsive from 390px mobile to 1440px+ desktop, shared CSS custom properties consumed by sibling `labs.css` and `quiz.css`.

## Aesthetic

- Direction: Technical Editorial & Circuit Workbench.
- Defining trait: Persistent two-zone study shell (collapsible syllabus & live-search rail on the left, structured editorial reading column + full-width lab/matrix workbenches on the right) unified by crisp 1px structural hairlines instead of soft floating shadows.
- Signature move: **PCB Pin-Index Framing** — every topic, lab workbench, and Kisi-Kisi entry carries a precision monospace solder-pad/index badge (`A.1`–`C.4`, `LAB-01`–`LAB-04`) paired with subtle copper-amber mnemonic callouts and live readiness progress tracking.

## Typography

- Display: `Space Grotesk` | source: Google Fonts (fallback: `'Segoe UI', sans-serif`) | license: SIL OFL 1.1
- Body: `Plus Jakarta Sans` | source: Google Fonts (fallback: `'Segoe UI', sans-serif`) | license: SIL OFL 1.1
- Mono: `JetBrains Mono` | source: Google Fonts (fallback: `ui-monospace, Consolas, monospace`) | license: SIL OFL 1.1
- Scale: ratio 1.25 (Major Third), base 16px

| Step | Size | Line-height | Use |
| --- | --- | --- | --- |
| display | 2.441rem (39px) / clamp(1.85rem, 3vw, 2.5rem) | 1.15 | Hero page title |
| h1 / chapter | 1.953rem (31px) | 1.2 | Chapter heading (Bab A, B, C) & major views |
| h2 / topic | 1.563rem (25px) | 1.25 | Topic heading (`A.1`..`C.4`) |
| h3 / subhead | 1.25rem (20px) | 1.35 | Topic section subheadings |
| body | 1rem (16px) | 1.65 | Long-form curriculum prose |
| small | 0.875rem (14px) | 1.5 | UI controls, table cells, metadata, sidebar links |
| caption / code | 0.8125rem (13px) | 1.45 | Code annotations, badges, monospace indices |

- Weights: 400 (body), 500 (UI labels, nav), 600 (subheadings, emphasis), 700 (display & primary headings).
- Measure: 65–72ch for narrative prose; full container width for comparison tables, Kisi-Kisi matrix, interactive labs, and quiz cards.
- Tracking notes: Display headings tightened optically to `-0.02em`; uppercase micro-labels (`0.75rem`) tracked `+0.06em`; tabular numerals (`font-variant-numeric: tabular-nums`) on all scores, counters, tables, and pin indices.

## Color

- Strategy: Uncontested PCB emerald-teal + copper-amber engineering palette on warm archival paper, completely avoiding the indigo/purple AI-slop band. High contrast for prolonged exam study sessions without screen glare.
- Distribution: 60% neutral paper/slate surfaces / 30% deep slate-ink typography & structural borders / 10% PCB emerald-teal primary accent and copper-amber hardware/trick accent.
- Palette (Light mode — role -> OKLCH | hex):
  - bg: `oklch(0.98 0.006 95)` | `#FAF9F5` (warm archival paper)
  - surface: `oklch(0.996 0.002 95)` | `#FFFFFF` (primary reading card & table surface)
  - surface-2: `oklch(0.952 0.008 92)` | `#F1EFE7` (subtle sunken workbench & header band)
  - fg: `oklch(0.22 0.016 235)` | `#172027` (deep slate ink)
  - muted: `oklch(0.47 0.014 235)` | `#56636E` (secondary metadata, AA >= 5.5:1 on paper)
  - border: `oklch(0.86 0.010 95)` | `#DBD8CE` (crisp 1px structural hairline)
  - border-strong: `oklch(0.75 0.012 95)` | `#BDB9AC` (hover/input border)
  - accent (PCB Emerald-Teal): `oklch(0.46 0.095 173)` | `#0B6B5B` (primary actions, active rail, focus ring)
  - accent-hover: `oklch(0.40 0.090 173)` | `#08574A`
  - accent-soft: `oklch(0.94 0.026 173)` | `#E2F2EE` (subtle active tint)
  - accent-fg: `oklch(0.99 0.002 95)` | `#FCFCFA` (contrast >= 6.4:1 on accent)
  - accent-2 (Copper-Amber): `oklch(0.55 0.135 55)` | `#B45309` (Trik Cepat mnemonics, Arduino copper cues)
  - accent-2-soft: `oklch(0.955 0.028 75)` | `#FBF1DF` (Trik Cepat callout surface)
  - accent-2-ink: `oklch(0.38 0.10 52)` | `#7A3706` (high-contrast text on copper soft surface)
  - success: `oklch(0.48 0.12 152)` | `#16794B` (soft: `oklch(0.945 0.03 152)` | `#E3F5EC`)
  - warning: `oklch(0.58 0.14 75)` | `#B36B00` (soft: `oklch(0.955 0.035 80)` | `#FDF3DC`)
  - error: `oklch(0.51 0.17 25)` | `#BE2C26` (soft: `oklch(0.95 0.025 25)` | `#FCE7E6`)
- Dark mode overrides (`[data-theme="dark"]` — Blueprint Slate, designed not inverted):
  - bg: `oklch(0.165 0.016 235)` | `#10171E` (near-black blueprint slate, never `#000`)
  - surface: `oklch(0.205 0.016 235)` | `#17212A` (elevation +4L)
  - surface-2: `oklch(0.245 0.016 235)` | `#1F2B36` (elevation +4L)
  - fg: `oklch(0.935 0.008 95)` | `#ECEAE3` (off-white ink, never `#FFF`)
  - muted: `oklch(0.71 0.012 230)` | `#9BA8B4`
  - border: `oklch(0.31 0.016 235)` | `#2D3B48` (lighter than surface)
  - border-strong: `oklch(0.42 0.018 235)` | `#445565`
  - accent: `oklch(0.68 0.10 173)` | `#4CB8A5` (lighter desaturated PCB teal)
  - accent-hover: `oklch(0.74 0.10 173)` | `#68C9B7`
  - accent-soft: `oklch(0.25 0.035 173)` | `#16332F`
  - accent-fg: `oklch(0.14 0.018 175)` | `#071714`
  - accent-2: `oklch(0.74 0.115 68)` | `#E2A24B` (warm desaturated copper)
  - accent-2-soft: `oklch(0.25 0.032 62)` | `#332515`
  - accent-2-ink: `oklch(0.86 0.08 72)` | `#F5CE90`
  - success: `oklch(0.69 0.12 152)` | `#4DC484`
  - warning: `oklch(0.76 0.12 78)` | `#E5B049`
  - error: `oklch(0.68 0.15 24)` | `#EC7069`

## Spacing, radius, shadow

- Spacing base: 4px (`0.25rem`), scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px`.
- Radius: Two structural values only — `--radius-sm: 4px` (inputs, buttons, code blocks, tags) and `--radius-md: 8px` (topic containers, lab frames, tables, callouts), plus `--radius-pill: 999px` strictly for compact chips/toggles. No blob-rounding.
- Shadow approach: **Defined edge only** (1px solid hairline borders, zero diffuse card drop shadows). Only floating mobile overlay drawer uses a crisp dark scrim (`rgba(10, 16, 22, 0.55)`).

## Layout and composition

- Grid: Two-zone application shell on desktop (`280px` sticky sidebar rail + `1fr` fluid workspace with max `1080px` reading/workbench canvas). Inside the hero and spec panels, asymmetric 7fr / 5fr two-column grid.
- Spacing rhythm: Tight within related groups (`8px–12px`), clear separation between topic blocks (`24px–32px`), generous breathing room between major chapters and sections (`56px–72px`). Headings always carry more space above than below (`margin-top > margin-bottom`).
- Signature layout move: Persistent syllabus workbench rail with integrated live search + readiness meter alongside full-width interactive hardware/IoT lab slots embedded both inline per topic and consolidated in `#lab-hub`.
- Density: Balanced reading prose (`16px / 1.65`) paired with compact, scannable engineering tables and index lists (`14px / 1.45`).
- Scanning: F-pattern for curriculum chapters and tables; direct jump navigation via Kisi-Kisi matrix and sidebar TOC.
- Responsive: Mobile-first fluid grids with breakpoints at `640px` (sm), `900px` (md), and `1120px` (lg, persistent sidebar threshold). Below `1120px`, sidebar becomes a smooth accessible slide-over drawer.

## Components and states

- Button hierarchy:
  - Primary filled (`--color-accent` bg, `--color-accent-fg` text): one primary action per region (e.g., Mulai Belajar, Periksa Jawaban).
  - Secondary outlined (`--color-surface` bg, 1px `--color-border-strong` border, `--color-fg` text): secondary jumps and filters.
  - Tertiary ghost (`transparent` bg, `--color-muted` text -> `--color-fg` + `--color-surface-2` on hover): utility controls like copy code, clear search, collapse sidebar.
  - All buttons define default, hover, active (`translateY(1px)`), focus-visible ring, disabled (`opacity: 0.48`), and selected/pressed (`aria-pressed="true"`) states without changing font-weight on hover.
- Inputs: Explicit associated `<label>` (visually hidden with `sr-only` only when accompanied by unmistakable search chrome + `aria-label`), clear button, 1px border, accent focus ring.
- Tables: Left-aligned text, right-aligned tabular-nums for numeric metrics, subtle `--color-surface-2` header row, 1px horizontal rules, responsive horizontal scroll wrapper with focusable scroll region.
- Overlays: Mobile nav drawer with `aria-hidden`, backdrop click-to-close, `Escape` key handler, and focus return to trigger button.
- Empty / loading / error states: Clean inline empty states when search matches 0 topics or filter yields 0 items (with one-click reset), and graceful fallback banners if a data or lab module has not loaded.
- Focus ring: `box-shadow: 0 0 0 2px var(--color-bg), 0 0 0 4px var(--color-accent)` using `:focus-visible`.

## Motion

- Duration scale: instant `100ms`, fast `150ms`, normal `200ms`, slow `300ms`, drawer `320ms`.
- Easing: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- What animates: Only `transform` and `opacity` (drawer slide, button press, progress bar scaleX). No theme-switch transition animation so dark/light toggles are instantaneous and crisp.
- Reduced motion: `@media (prefers-reduced-motion: reduce)` disables transforms and keeps subtle opacity swaps.

## Iconography

- Set: Custom crisp inline SVG icons crafted on a strict `24x24` viewBox, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, matching the clean 4px–8px architectural geometry. Zero emojis used as UI icons. Every icon-only button carries an `aria-label`.

## Imagery and illustration

- Mode: Interactive technical schematics and live hardware/circuit SVG simulators (Arduino Uno pinout, Breadboard paths, LED Active High/Low schematic, IoT pipeline) mounted by `js/labs.js`.
- Avoid: Stock photography, gradient blobs, floating orbs, decorative isometric illustrations, hand-coded cartoon mascots.

## Dark mode

- Base bg: `oklch(0.165 0.016 235)` near-black blueprint slate.
- Foreground: `oklch(0.935 0.008 95)` warm off-white ink.
- Elevation ramp: `bg (16.5L) -> surface (20.5L) -> surface-2 (24.5L)`.
- Accent: Desaturated lighter PCB teal (`68L`) and copper (`74L`) passing WCAG AA contrast.
- Borders: Lighter than surfaces (`31L` / `42L`), zero neon glow shadows.

## Accessibility

- Contrast: WCAG 2.2 AA verified (>= 4.5:1 body text, >= 3:1 large text & UI borders) in both Light and Dark themes.
- Focus: Visible `:focus-visible` ring on all interactive controls; `scroll-margin-top: 80px` prevents sticky header occlusion.
- Keyboard: Full Tab/Shift+Tab, Enter/Space on clickable matrix rows and tabs, `/` shortcut for search, `Escape` to close drawer or clear search.
- Targets: Minimum `36px–44px` interactive touch/click targets (`>= 24px` hard floor exceeded everywhere).
- Color independence: Cognitive levels, checklist completion, and alerts pair color with explicit text labels and SVG check/alert icons.

## Tokens (source of truth)

Defined in `styles/tokens.css` (plain CSS custom properties adapter) and mirrored with short aliases (`--bg`, `--surface`, `--fg`, `--muted`, `--border`, `--accent`, `--accent-2`, `--success`, `--warning`, `--error`) so sibling modules (`styles/labs.css`, `styles/quiz.css`) share one unified palette automatically.

## Cards and surfaces

- Cards use 1px solid `--color-border` on `--color-surface` with `--radius-md (8px)` and `20px–24px` padding.
- No nested cards-in-cards with competing borders; internal topic sub-blocks (Trik Cepat, Wajib Hafal, Code Block) use distinct tonal backgrounds (`--color-accent-2-soft`, `--color-surface-2`, dark code slab) with disciplined spacing and zero side-tab accent stripes.

## Slop audit

- Date: 2026-12-07 | Result: Fixed 3 Round-1 live-QA defects (hidden icon specificity, 390px mobile grid blowout in `#hafalan`, static Lab Hub anchor hrefs); ready for Round-2 browser verification by `@verifier`.
- Notes: Verified no purple/indigo accents, no Inter/Roboto/Arial primary face, no gradient text, no side-tab borders on cards, no glassmorphism, no hairline+shadow stacking, no emojis as UI icons, full dark-mode lightness ramp, WCAG AA contrast, `[hidden] { display: none !important; }`, and `minmax(0, 1fr)` mobile grid containment.

## Changelog

- 2026-12-07: Initial design system established for Portal Belajar PSAS Informatika XII SMA Negeri 1 Madiun (2026/2027).
- 2026-12-07: Round-1 QA fixes — added global `[hidden]` override so theme toggle displays one icon at a time, enforced `minmax(0, 1fr)` + `min-width: 0` + `overflow-wrap: anywhere` across mobile cards/mnemonics to prevent 390px overflow, and aligned static Lab Hub `href` fallbacks in `index.html`.
