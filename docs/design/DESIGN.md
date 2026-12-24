# DESIGN.md: PersonalWebsite design guide (single source of truth)

Read by: the owner, partners, clients, every AI agent and every factory skill. If this file and a screen disagree, the file wins until the owner approves a change here.

## 1. Tokens (the only colours, fonts and sizes allowed)
- Source file: `src/app/globals.css` (`:root`). Never hard-code a value that is not in it.
- Colours: `--bg-primary #000000` page; `--bg-secondary #0A0A0A` cards; `--bg-tertiary rgba(255,255,255,.04)` and `--bg-elevated rgba(255,255,255,.08)` surfaces; `--text-primary #EDEDED`, `--text-secondary #878787`, `--text-tertiary #5E5E5E`; `--accent #5e6ad2` actions and focus (`--accent-hover #7b85e0`, `--accent-glow`); `--danger #ef4444` errors only; `--border` and `--border-hover` lines. Aliases: `--bg-card`, `--bg-card-hover`, `--border-subtle`, `--accent-primary`, `--text-muted`.
- Fonts: `--font-sans` Inter for text; `--font-display` Outfit for headings. Sizes: `--font-size-xs..2xl`.
- Radius: `--radius-sm 8px` controls, `--radius-md 16px` cards, `--radius-lg 24px`, `--radius-full` pills. Shadow: `--shadow-xl`.
- Motion: `--motion-fast 100ms` press feedback, `--motion-base 200ms` slides and fades, `--motion-ease cubic-bezier(.25,.8,.25,1)`. Transform and opacity only.
- **Public home page only (look D, approved; admin keeps the tokens above):** page `#fffaf2`, card `#fff`, soft `#ffefd9`, ink `#2b2140`, muted `#5d5473`, action `#6b3df5`, mint `#7ee8c2`, peach `#ffb86b`. Fonts: Fredoka headings, Nunito text. Define them as tokens scoped to the public page.
- Public page motion: side entrance 48px/400ms once; hover focus 200ms; filter indicator 250ms; 3D phone swing 400ms with about 10% overshoot. Reduce motion: fades only.

## 2. Components (numbered, so everyone names the same thing)
| Id | What it is | Used on | Source file |
|---|---|---|---|
| C-01 | Navbar (left rail, bottom bar on phones) | Home | `src/components/Navbar.tsx` |
| C-02 | Bento section cards (Skills, Projects, Certifications, ...) | Home | `src/components/sections/*` |
| C-03 | Modal (portal, focus-managed) | Home, Admin | `src/components/ui/Modal/Modal.tsx` |
| C-04 | AdminSidebarNav with sliding active highlight | Admin | `src/components/admin/AdminSidebarNav.tsx` |
| C-05 | AdminPageHeader | Admin | `src/components/admin/AdminPageHeader.tsx` |
| C-06 | SortableTable and RowActions (Edit + menu) | Admin | `src/components/admin/SortableTable.tsx`, `RowActions.tsx` |
| C-07 | StatusToggleButtons (visible / featured) | Admin | `src/components/admin/StatusToggleButtons.tsx` |
| C-08 | Dashboard stat card | Admin | `src/app/admin/page.tsx` |
| C-09 | Avatar hero | Home | new |
| C-10 | Guide avatar (pose and bubble per section) | Home | new |
| C-11 | Side entrance wrapper | Home | `src/components/FadeIn.tsx` |
| C-12 | Role cards | Home | new |
| C-13 | Recent work list with hover focus | Home | new, replaces project cards |
| C-14 | Featured project 3D phone | Home | new |
| C-15 | Work filter chips | Home | new |

## 3. Rules
- Accessibility: text contrast at least 4.5:1 (3:1 large text); touch targets at least 44px on phones; every icon-only control has an accessible name; honour `prefers-reduced-motion`.
- Wording: plain words; say what happened and what to do next.
- Motion: every button, tab, toggle and list change responds (press scale 0.96 within 100ms; sliding indicators for active states).
- One style across every page. Need a new look? Change a token or component here first.
- PR titles use conventional-commit types (`feat`, `fix`, `docs`, ...).

## 4. Automatic checks
- `npm run test:ui` : WCAG 2.2 AA (axe), responsive overflow, touch targets (currently 24px minimum; raised to 44px on phones by the approved G-02 fix), landmarks, reduced motion.

## 5. Approval log (append only)
| Date | Change | Owner's words | Issue / PR |
|---|---|---|---|
| 2026-12-16 | F-01..F-07: nav labels, skills show-all, dashboard header and cards, projects row actions, analytics names, motion tokens | "Fix" on all 7 cards | #113-#119 / PRs #120-#125 |
| 2026-12-16 | G-01..G-04: admin phone menu, 44px touch targets, admin card rows with six-dot reorder handle, this guide | "Fix" on all 4 cards; G-03 "how about 6 dot feature that for move order?" | filed with this PR |
| 2026-12-17 | H-01..H-04: 44px admin Projects/Analytics controls on phones, named icon links, touch test covers admin pages | "Fix" on all 4 cards | filed with this PR |
| 2026-12-17 | R4 F-01..F-03: Analytics pills single-line, tighter phone page titles, labelled Demo/Repo chips on project cards | "1" (fix all three) | filed with this PR |
| 2026-12-17 | NF F-01..F-02: footer clears the phone bottom bar; social links wrap (C-01 + footer) | "F-01: Fix, F-02: Fix" | filed with this PR |
| 2026-12-17 | AT F-01..F-03: 44px phone touch targets for row toggles (C-07), suggestion chips and filter pills, Verify link and Resume toggles | "F-01: Fix, F-02: Fix, F-03: Fix" | #150 / filed with this PR |
| 2026-12-17 | HM F-01..F-03: opaque phone bottom bar, 11px nav labels, AA contrast for certificate IDs and faculty badge | "F-01: Fix, F-02: Fix, F-03: Fix" | filed with this PR |
| 2026-12-17 | PC F-01..F-02: project filter pills wrap on phones; 12px tags and AA repo-name contrast on project cards | "F-01: Fix, F-02: Fix" | filed with this PR |
| 2026-12-17 | DL F-01..F-02: Live Demo header fits phones (device switch hidden, Close on screen); 44px dialog buttons on phones | "F-01: Fix, F-02: Fix" | filed with this PR |
| 2026-12-17 | CT F-01..F-03: 16px contact fields on phones, autofill hints, single card (no card-in-card) on phones | "F-01: Fix, F-02: Fix, F-03: Fix" | filed with this PR |
| 2026-12-17 | TB F-01..F-03: 44px targets on every touch device (pointer: coarse), 12px analytics feed text, one-line category badge | "F-01: Fix, F-02: Fix, F-03: Fix" | filed with this PR |
| 2026-12-17 | ST F-01: 12px minimum for admin tag chips and badges | "F-01: Fix" | filed with this PR |
| 2026-12-17 | DL2 F-01..F-03: 44px dialog close, fields and Socials chips on touch tablets; Socials tags 12px | "F-01: Fix F-02: Fix F-03: Fix" | filed with this PR |
| 2026-12-24 | P F-01..F-08: avatar hero, guide avatar, side entrances, role cards, recent work list, hover focus, 3D featured phone (Tiddy Studio), work filters; preview `portfolio-refs-preview.html` | "F-01..F-08: Fix", F-07 "use tiddy studio instead" | filed with this PR |

## 6. How to change this guide
Propose a change with `/factory-design` (preview first), wait for the owner's written yes, then edit this file in the same pull request as the code.

> 2026-12-24: the owner rejected look D after seeing it live ("revert to dark version, I hate this one"). It was reverted; the dark tokens in section 1 apply to every page. The look D lines above and C-09..C-15 are void.
