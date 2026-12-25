# DESIGN.md: PersonalWebsite design guide (single source of truth)

Read by: the owner, partners, clients, every AI agent and every factory skill. If this file and a screen disagree, the file wins until the owner approves a change here.

**Style approval:** NOT APPROVED
Only after the owner says yes to the whole style page (`docs/design/style-page.html`), replace with the date and the owner's exact words. An agent never approves it. While it says NOT APPROVED, every visible change needs a preview and a yes.

## 1. Tokens (the only colours, fonts and sizes allowed)
- Source file: `src/app/globals.css` (`:root`). Never hard-code a value that is not in it. Items marked **(new)** are not in that file yet; the first code PR after approval adds or changes them.
- Page and surfaces: `--bg-primary #000000` page; `--bg-secondary #0A0A0A` cards; `#161616` raised (fields, tags, hover) **(new, replaces the see-through white `--bg-tertiary` / `--bg-elevated`)**; `#242424` lines **(new, replaces see-through white `--border`)**, `#333333` around fields and second-choice buttons.
- Text: `--text-primary #EDEDED`; `--text-secondary #8F8F8F` **(new, was `#878787`)**. `--text-tertiary #5E5E5E` is only 3.05:1 on cards: never for words.
- Visitor pages accent: green `#10B981`, light green `#34D399` for words, `#0B2A20` behind the chosen item **(new tokens; the green is hard-coded today)**. Black words on green; white on green fails contrast. The main button in the hero is `#EDEDED` with black words.
- Admin accent: `--accent #5E6AD2` with white words; `#8F98E8` for words **(new, was `--accent-hover #7B85E0`)**; `#171930` behind the chosen item **(new)**.
- `--danger #EF4444`: errors and delete only.
- Fonts: `--font-display` Outfit for headings, `--font-sans` Inter for text. Sizes: 36 headline (26 on phones), 24 section, 18 card, 16 text, 14 small, 12 tags; 11 only under phone menu icons.
- Space: 8, 12, 16, 24, 32px. Radius: `--radius-sm 8px` controls, `--radius-md 16px` cards inside a section and tables, `--radius-lg 24px` big boxes, `--radius-full` filters.
- Motion: `--motion-fast 100ms` press, `--motion-base 200ms` slides and fades, 250ms opening, `--motion-ease cubic-bezier(.25,.8,.25,1)`. Transform and opacity only.
- Icons: Font Awesome (`react-icons/fa`) only. Brand logos it lacks may come from `react-icons/si`.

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

C-09 to C-15 belonged to look D, which the owner rejected. Do not reuse those numbers.

### Kinds of screen (a new kind needs a preview and a yes)
Home sections, list, table, form, pop-up window, dashboard, sign in, page not found.

## 3. Rules
- Accessibility: text contrast at least 4.5:1 (3:1 large text); touch targets at least 44px; every icon-only control has an accessible name; honour `prefers-reduced-motion`.
- Wording: plain words; say what happened and what to do next.
- **When to animate:** press feedback, a state or value that changes, moving between screens, opening and closing, adding or removing a list item, waiting. Nothing else: no entrance animation on every section, no looping decoration. 150-300ms (press 100ms); reduce-motion fades instead.
- One style across every page. Need a new look? Change a token or component here first.
- Dark only. On 2026-12-24 the owner rejected the light look D after seeing it live: "revert to dark version, I hate this one".
- PR titles use conventional-commit types (`feat`, `fix`, `docs`, ...).

## 4. No AI slop (check every built screen; one hit = fix before the PR)
- Purple-to-blue gradients, glow, glass blur or gradient text.
- Emoji used as icons, or icons from more than one set.
- A wall of identical rounded cards, or cards inside cards inside cards, where a plain list would do.
- Big empty slogans instead of what the screen does.
- Decorative charts, made-up numbers, fake reviews or fake logos.
- Everything centred, everything the same size, no clear first thing to look at.
- Default library look with nothing from sections 1 and 2 applied.

Known hits today, to fix after approval: gradients in `HeroSection`, `page`, `Certifications`, `ExperienceEducation`, `Projects`, `not-found` and admin `.recommendSection` styles; emoji in public section headings, chips and several admin pages; looping pulses; entrance fades in `MotionWrappers.tsx`.

## 5. Automatic checks
- `npm run test:ui` : WCAG 2.2 AA (axe), responsive overflow, touch targets (the check allows 24px; the rule above is 44px), landmarks, reduced motion.

## 6. Approval log (append only)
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

## 7. How to change this guide
Propose a change with `/factory-design` (preview first), wait for the owner's written yes, then edit this file in the same pull request as the code.
