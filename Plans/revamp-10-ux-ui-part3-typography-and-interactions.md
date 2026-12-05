# Revamp Feature 10 — UX/UI Audit Part 3 (Typography Scale, Real Font Weights & Interaction Polish)

**Workspace Root:** `d:\الكلية\Website project\site`  
**Target Builder:** Gemini 4 Hydrogen  
**Depends On:** `Plans/revamp-08-ux-ui-part1-blockers.md` (Part 1) & `Plans/revamp-09-ux-ui-part2-shell-and-navigation.md` (Part 2 — `?v=20261203c`)  
**Architect / Lead:** Antigravity  
**Deployment Rule:** **LOCAL ONLY — DO NOT push, deploy, or publish live.** Keep all changes local so the owner can review and test feature-by-feature before going live.

---

## Goal

Resolve Audit Findings **#11** and **#12** to make every dense screen effortless to read and tap across phones, touch laptops, and desktop monitors:

1. Introduce a semantic `rem` type scale with a strict **`12px` (`0.75rem`) floor** across all **180** current sub-12px rules (`8px–11.5px`).
2. Eliminate browser faux-bold synthesis by replacing all **33** `font-weight: 600` and **44** `font-weight: 800` rules with actual loaded weights in `assets/fonts/` (`300/400/500/700/900`).
3. Unify `.file` row clicks so clicking a file opens **Preview everywhere** (desktop & mobile), with `تحميل` as the explicit download button.
4. Gate `:hover` styles under `@media (hover: hover)` so touch taps never leave latched hover states, and add `overscroll-behavior: contain` to remaining scrollable overlays.

### Feature Map & Execution Order

| Feature | Audit Findings Covered | Files Touched | Risk |
| --- | --- | --- | --- |
| **3A** — Semantic Type Scale & `12px` Minimum Floor | #11 | `assets/styles.css` | Medium (check narrow-width wrapping) |
| **3B** — Eliminate Synthesized Font Weights (`600`/`800` → `500`/`700`) | #11 | `assets/styles.css` | Low |
| **3C** — Unified `.file` Row Preview Click (Desktop + Mobile) | #12 | `assets/app.js`, `assets/styles.css` | Low |
| **3D** — Touch Hover Gating (`@media (hover: hover)`) & Overlay Scroll Containment | #12 | `assets/styles.css` | Low |

> **Rule for Hydrogen:** Implement **one feature at a time (`3A` → `3D`)** and verify each checklist locally before moving on. Never push live without owner sign-off.

---

## Critical Global Gotchas (MUST Respect Across All 4 Features)

1. **Preserve Narrow-Width (`320px`) Reflow When Raising Micro Text:**
   - Raising `9.5px`/`10.5px` badges and rows to `12px`/`13.5px` increases inline width slightly! Check `.home-event` (`grid-template-columns`), `.home-quiz-stats`, `.pomo-kpi-grid`, `.lec-slot-pills`, and `.cal-card` at **`320px` and `390px`** so nothing clips or forces horizontal page scroll.
2. **Never Change `html { font-size }` Away from Browser Default (`16px`):**
   - Keep `1rem = 16px` so browser user font-size preferences and `200%` zoom work naturally.
3. **Preserve `isMobileView()` for PDF.js Viewer Selection:**
   - Feature 3C removes `isMobileView()` ONLY from `[data-file-primary]` click handling (`app.js:4265`). Keep `isMobileView()` inside `shouldUsePdfJsViewer()` (`app.js:4512`) so mobile browsers still use bundled PDF.js!
4. **Do NOT Break `:focus-visible` When Gating `:hover`:**
   - When wrapping `.foo:hover` in `@media (hover: hover)`, NEVER wrap `:focus-visible` or `:focus-within` rules inside `@media (hover: hover)`! Keep keyboard focus styles unconditional.

---

## Feature 3A — Semantic Type Scale & `12px` Minimum Floor

**Fixes the 180 sub-12px `font-size` declarations (`8px–11.5px`) across `assets/styles.css`.**

### Current Sub-12px Inventory (Verified)
- `8px` (1), `8.5px` (2), `9px` (7), `9.3px` (1), `9.5px` (18), `9.8px` (1), `10px` (23), `10.4px` (1), `10.5px` (46), `10.8px` (2), `11px` (35), `11.5px` (43) → **180 total**.

### Files & Exact Locations
- `assets/styles.css:71-100` (`:root` — add semantic type scale tokens)
- `assets/styles.css` throughout — especially:
  - Home dashboard (`revamp 06`: `.home-date`, `.home-section-pill`, `.home-day-label`, `.home-event-time`, `.home-event-main strong`, `.home-event-main > span`, `.home-event-status`, `.home-lec-subject`, `.home-lec-title`, `.home-lec-meta`, `.home-mini-btn`, `.home-quiz-stat span`, `.home-quiz-note`, `.home-quiz-tip`, `.home-focus-text`)
  - Pomodoro panel (`.pomo-kicker`, `.pomo-mode-pill`, `.pomo-status`, `.pomo-subject-line`, `.pomo-field`, `.pomo-preset`, `.pomo-custom`, `.pomo-stats`, `.pomo-lec-item`, `.pomo-kpi span`, `.pomo-track-*`)
  - Schedule & Calendar (`.tt-badge`, `.cal-status`, `.cal-dates`, `.cal-note`, `.period-num`, `.period-card strong`, `.period-time`, `.today-meta`, `.smart-date`)
  - Lecture Cards & Blueprint (`.lec-sub`, `.lec-slot-pill`, `.lec-slot-count`, `.fb-ch-badge`, `.fb-lec-link`, `.fb-topic-chip`, `.exam-format-pill`, `.ci-label`, `.ci-item strong`)
  - Badges & File Subtext (`.file-badge`, `.file-sub`, `.important-badge`, `.sidebar-badge`, `.sidebar-progress`, `.exam-subtab-badge`, `.quiz-mark`)

### Exact Changes

1. **Define semantic type tokens in `:root` (`assets/styles.css:96-100`):**
   ```css
   --text-xs: 0.75rem;      /* 12px — strict floor for badges, kickers, timestamps, pills */
   --text-sm: 0.8125rem;    /* 13px — secondary metadata, compact buttons, TOC links */
   --text-md: 0.875rem;     /* 14px — primary card rows, lecture titles, form controls */
   --text-base: 0.9375rem;  /* 15px — body copy */
   --text-lg: 1.125rem;     /* 18px — card/section headings */
   --text-xl: 1.375rem;     /* 22px — page titles */
   ```

2. **Apply role-based replacements systematically:**
   - **Tier 1 — Primary scannable card items (currently `11px–11.5px` → `var(--text-md)` / `14px`, or `var(--text-sm)` / `13px` in tight grids):**
     - `.home-event-main strong`, `.home-lec-title`, `.home-lec-subject`, `.pomo-track-name`, `.home-track-name`, `.ci-item strong`, `.cal-card strong`, `.period-card strong`, `.pomo-lec-item`, `.pomo-subject-line`, `.home-focus-text strong` → `var(--text-sm)` (`13px`) or `var(--text-md)` (`14px`).
   - **Tier 2 — Secondary metadata, helper notes, mini-buttons (currently `9.5px–11px` → `var(--text-xs)` / `12px` or `var(--text-sm)` / `13px`):**
     - `.home-event-main > span`, `.home-lec-meta`, `.home-date`, `.home-quiz-note`, `.home-quiz-tip`, `.home-empty span`, `.home-focus-empty p`, `.file-sub`, `.lec-sub`, `.cal-dates`, `.cal-note`, `.period-time`, `.pomo-stats`, `.pomo-complete-head p`, `.home-mini-btn`, `.pomo-preset`, `.pomo-controls .btn` → `var(--text-xs)` (`12px`) minimum (`var(--text-sm)` for multi-line paragraphs like `.home-quiz-tip` and `.home-focus-empty p`).
   - **Tier 3 — Micro badges, pills, kickers, counters (currently `8px–10.5px` → `var(--text-xs)` / `12px`):**
     - `.home-event-status`, `.home-event-type`, `.home-new-badge`, `.home-extra-badge`, `.home-studied-badge`, `.task-focus`, `.tt-badge`, `.cal-status`, `.lec-slot-pill`, `.exam-format-pill`, `.fb-topic-chip`, `.pomo-mode-pill`, `.pomo-status`, `.pomo-head-badge`, `.sidebar-badge`, `.sidebar-progress`, `.exam-subtab-badge`, `.ec-top-days`, `.pomo-top-time`, `.quiz-mark`, `.file-badge` → `var(--text-xs)` (`12px`).
     - **Single narrow exception:** `.file-badge` (`34×38px` PDF/PPTX icon box) may use `11px` uppercase monospace if `PPTX` wraps at `12px`—otherwise widen `.file-badge` to `38×38px` and keep `12px` (`0` exceptions is cleanest!).
   - **Line-height check:** Ensure every wrapping description (`.home-quiz-tip`, `.home-focus-empty p`, `.pomo-complete-head p`, `.fb-summary`, `.task-details`) uses unitless `line-height >= 1.5`.
   - **Grid width adjustments for `320px`:**
     - `.home-event`: widen the time column from `64px` (`58px` mobile) to `auto` (`grid-template-columns: auto auto minmax(0, 1fr) auto;`) or `76px` so `09:00–10:30` at `12px` mono never clips.

### Verification Checklist (Feature 3A)
- [ ] Run static check:
  ```powershell
  node -e "const css=require('fs').readFileSync('assets/styles.css','utf8'); const bad=[...css.matchAll(/font-size:\s*(\d+(?:\.\d+)?)px/g)].filter(m=>parseFloat(m[1])<12); console.log('Remaining <12px:', bad.length);"
  ```
  Result should be **`0`** (or strictly documented if `.file-badge` is kept at `11px`).
- [ ] Visual check at **`320px`**, **`390px`**, and **`1440px`** on Home, Subject Matrix, Schedule, Practice, and Pomodoro: zero clipped badges, zero horizontal page overflow, clearly legible Arabic text in both light & dark modes.

---

## Feature 3B — Eliminate Synthesized Font Weights

**Matches declared CSS `font-weight` values to the exact WOFF2 files in `assets/fonts/` (`300/400/500/700/900`).**

### Loaded Font Faces (`assets/styles.css:1-69`)
- `Thmanyah Serif Text`: `300`, `400`, `500`, `700`
- `Thmanyah Serif Display`: `500`, `700`, `900`
- **Not shipped:** `600` (currently used **33×**) and `800` (currently used **44×**).

### Files & Exact Locations
- `assets/styles.css` (all occurrences of `font-weight: 600` and `font-weight: 800`, plus any `font-weight: 300` below `18px`)

### Exact Changes

1. **Replace `font-weight: 800` → `font-weight: 700`** across all 44 declarations (uses native `Bold.woff2` instead of browser faux-bold).
2. **Replace `font-weight: 600` (33 declarations) by semantic role:**
   - Buttons, titles, badges, active states (`.btn`, `.mode-tab`, `.exam-subtab`, `.file-title`, `.sidebar-link.is-active`, `.sidebar-toc-link.is-active`, `.sidebar-badge`, `.exam-subtab-badge`, `.quiz-result-score span`, `.mistake-main p`, `.modal-title-wrap h2`) → **`700`** (`Bold.woff2`).
   - Subtle labels, muted headings, metadata chips (`.sidebar-heading`, `.mistake-meta`, `.fb-topic-chip`, `.lec-slot-pill.is-empty`, `.ec-link`, `.section-picker`) → **`500`** (`Medium.woff2`).
3. **Check `font-weight: 300`:** Verify no rule sets `font-weight: 300` on text smaller than `18px`.

### Verification Checklist (Feature 3B)
- [ ] Run static check:
  ```powershell
  node -e "const css=require('fs').readFileSync('assets/styles.css','utf8'); console.log('600:', (css.match(/font-weight:\s*600\b/g)||[]).length, '800:', (css.match(/font-weight:\s*800\b/g)||[]).length);"
  ```
  Output: `600: 0 800: 0`.
- [ ] Visual check in Chrome/Edge on Windows: Arabic serif headings, buttons, and badges look noticeably sharper with zero double-stroked faux-bolding.

---

## Feature 3C — Unified `.file` Row Preview Click (Desktop + Mobile)

**Fixes the inconsistent mental model where clicking a file row downloads on desktop (`!isMobileView()`) but previews on phones and touch laptops.**

### Files & Exact Locations
- `assets/app.js:1595-1625` (`fileRow` markup & hint text)
- `assets/app.js:4261-4274` (`[data-file-primary]` click handler)
- `assets/styles.css` (`.hint-desktop`, `.hint-mobile`, `.file-hint`, `.file-primary`)

### Exact Changes

1. **Unify `[data-file-primary]` click handler (`assets/app.js:4261-4274`):**
   - Always open `openPreview(file)` when clicking `[data-file-primary]`, regardless of viewport width or pointer type!
     ```js
     const primaryBtn = event.target.closest("[data-file-primary]");
     if (primaryBtn) {
       const row = primaryBtn.closest(".file");
       if (!row) return;
       const subject = state.data.subjects.find((entry) => entry.id === row.dataset.subject);
       const file =
         subject && subjectFiles(subject).find((entry) => entry.path === row.dataset.file);
       if (file) openPreview(file);
     }
     ```
   - Keep `<a class="dl-pill" href="..." download="...">` (`app.js:1622`) as the dedicated 1-click download button on every device (it already has `.is-downloading` visual feedback at `app.js:4255`).
   - Check if `downloadRow()` (`app.js:1627-1639`) has any remaining callers; if unused, delete it cleanly.

2. **Simplify `fileRow()` hint copy & title (`assets/app.js:1597-1611`):**
   - Change `title="معاينة أو تحميل الملف"` → `title="معاينة الملف"`.
   - Replace:
     ```html
     <span class="file-hint hint-desktop">اضغط للتحميل</span>
     <span class="file-hint hint-mobile">اضغط للمعاينة</span>
     ```
     with a single device-neutral cue:
     ```html
     <span class="file-hint">معاينة</span>
     ```
   - Remove the `.hint-desktop` / `.hint-mobile` toggle rules in `assets/styles.css` (`:925-927`, `:1717-1725`).

### Verification Checklist (Feature 3C)
- [ ] Desktop (`1440px`): Clicking any PDF, MD, TXT, or Image row opens the in-site Preview modal (no surprise file download!).
- [ ] Desktop & Mobile: Clicking the `تحميل` pill downloads the file directly and flashes `.is-downloading`.
- [ ] Mobile (`390px`): Clicking the row opens PDF.js Preview modal identically to desktop.

---

## Feature 3D — Touch Hover Gating (`@media (hover: hover)`) & Overlay Scroll Containment

**Prevents stuck `:hover` backgrounds after taps on touch devices and stops scroll chaining behind open drawers/menus.**

### Files & Exact Locations
- `assets/styles.css` (global interactive `:hover` rules + `@media (hover: none)` around line 6065)
- `assets/styles.css:7288,7459` (`.sync-dialog`)
- `assets/styles.css:7620` (`.notif-list`)

### Exact Changes

1. **Wrap interactive `:hover` rules in `@media (hover: hover)`:**
   - Move hover-only background/border/elevation transitions for high-frequency interactive surfaces inside `@media (hover: hover)`:
     - `.btn:hover`, `.btn-primary:hover`, `.btn-danger:hover`, `.icon-btn:hover`
     - `.tab:hover`, `.mode-tab:hover`, `.exam-subtab:hover`, `.sidebar-link:hover`, `.sidebar-toc-link:hover`
     - `.file:hover`, `.file:hover .dl-pill`, `.act:hover`, `.lec-card:hover`, `.lec-chevron-btn:hover`
     - `.home-event:hover`, `.home-lec-item:hover`, `.home-mini-btn:hover`, `.home-focus-btn:hover`, `.onboard-sec-btn:hover`
     - `.quiz-option:hover:not(:disabled)`, `.qchip:hover`, `.facet-chip:hover`, `.pomo-preset:hover`, `.pomo-mini-btn:hover`, `.social-link:hover`
   - Remove the incomplete `@media (hover: none)` reset block (currently only resets 6 selectors) once hover rules are properly gated under `@media (hover: hover)`.
   - Add `-webkit-tap-highlight-color: transparent;` on controls with explicit `:active` feedback (`.btn`, `.icon-btn`, `.mode-tab`, `.tab`, `.quiz-option`, `.file-primary`).

2. **Add `overscroll-behavior: contain` to remaining scrollable overlays (`assets/styles.css`):**
   - `.notif-list` (`styles.css:7620`): add `overscroll-behavior: contain;`.
   - `.sync-dialog` (`styles.css:7288`): add `overscroll-behavior: contain;`.
   - `.pomo-lec-list` (`styles.css` Pomodoro checklist): add `overscroll-behavior: contain;`.

### Verification Checklist (Feature 3D)
- [ ] Emulate a touch device in Chrome DevTools (`Device Toolbar` → touch pointer): tap `.file-primary`, `.home-event`, `.quiz-option`, `.btn`, `.tab` → zero sticky hover highlight left behind after tapping!
- [ ] Desktop mouse pointer: all hover feedback works identically as before.
- [ ] Open Notifications panel (`#notif-panel`) and Quiz Sync modal (`#hub-sync-modal`), scroll to bottom inside them → background page does NOT scroll.

---

## Pre-Live Gate (Part 3 — LOCAL ONLY)

1. Bump `?v=20261203c` → `?v=20261203d` on `assets/styles.css` and `assets/app.js` in `index.html`.
2. Run locally:
   ```powershell
   node scripts/build.mjs --check
   node scripts/check-pr.mjs
   ```
3. Verify at `320px`, `390px`, `1024px`, `1440px`, and `200%` zoom (Light + Dark).
