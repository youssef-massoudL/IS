# Revamp Feature 08 — UX/UI Audit Part 1 (All 9 `HIGH` Blockers)

**Workspace Root:** `d:\الكلية\Website project\site`  
**Target Builder:** Gemini 4 Hydrogen  
**Depends On:** Existing vanilla SPA (`index.html`, `assets/styles.css`, `assets/hub-core.js`, `assets/app.js`, `assets/quiz.js`, `assets/pomodoro.js`)  
**Architect / Lead:** Antigravity  
**Status:** Ready for feature-by-feature execution & pre-live review

---

## Goal

Resolve all **9 `HIGH` blockers** from the UX/UI Re-Audit (Part 1) in **7 small, isolated, independently verifiable features (`1A` → `1G`)** so the owner can review, test, and sign off on each feature before pushing live.

### Feature Map & Execution Order

| Feature | Audit Findings Covered | Files Touched | Risk |
| --- | --- | --- | --- |
| **1A** — WCAG AA Color & Contrast Tokens | #1, #2 | `assets/styles.css`, `assets/pomodoro.js` | Low (CSS tokens) |
| **1B** — Shared Dialog Focus Manager (`HubDialog`) | #3 | `assets/hub-core.js`, `assets/app.js`, `assets/pomodoro.js`, `assets/quiz.js` | Medium (overlay UX) |
| **1C** — Semantic HTML: Remove Nested Interactive Elements | #4 | `assets/app.js`, `assets/styles.css` | Medium (click delegation) |
| **1D** — Skip Link, Valid ARIA Tablists & Arrow Navigation | #5 | `index.html`, `assets/app.js`, `assets/quiz.js`, `assets/pomodoro.js`, `assets/styles.css` | Low |
| **1E** — Focus Ring Restoration & iOS 16px Input Safety | #6 | `assets/styles.css` | Low |
| **1F** — Safe 2-Step Destructive Confirmations | #7 | `assets/quiz.js`, `assets/pomodoro.js`, `assets/styles.css` | Low |
| **1G** — Dynamic Search Facets, Natural Home DOM Order & Touch Targets | #8, #9 | `index.html`, `assets/app.js`, `assets/quiz.js`, `assets/styles.css` | Medium (layout/grid) |

> **Rule for Hydrogen:** Implement **one feature at a time** (or commit per feature) and run the feature's **Verification Checklist** before moving to the next feature. Bump `?v=` cache-busters in `index.html` at the end (see **Pre-Live Gate**).

---

## Critical Global Gotchas (MUST Respect Across All 7 Features)

1. **Zero Framework / Build-Tool Changes:** Pure vanilla HTML/CSS/ES2020+. Keep `assets/quiz.js` in its existing IIFE style and `assets/hub-core.js` compatible with all scripts loaded after it (`index.html:173-178`).
2. **Preserve `file://` & Offline Fallbacks:** Never require ESM imports that break when opened locally without a bundler (only existing PDF.js lazy import uses `import()`).
3. **Do NOT Break `HubStorage` Scoping:** Any new UI state (like confirmation flags) should remain ephemeral in-memory JS variables—never write temporary confirmation flags to `localStorage`.
4. **RTL First (`dir="rtl"`):** Use logical CSS properties (`inset-inline-*`, `margin-inline-*`, `padding-inline-*`, `text-align: start`). In RTL arrow-key tab navigation, `ArrowLeft` moves to the **next** tab visually (leftward) and `ArrowRight` moves to the **previous** tab visually (rightward).
5. **CI Guardrails:** Before pushing live, `node scripts/build.mjs --check` and `node scripts/check-pr.mjs` must both exit `0`.

---

## Feature 1A — WCAG AA Color & Contrast Token Fixes

**Fixes Audit Findings #1 & #2.** Every proposed color below has been mathematically verified against WCAG 2.x relative luminance (`>= 4.5:1` for text).

### Files & Exact Locations
- `assets/styles.css:71-120` (`:root` and `[data-theme="dark"]` base tokens)
- `assets/styles.css:1743-1755` (`--success`, `--warn` tokens)
- `assets/styles.css:4742-4745` (`.quiz-option.is-selected .quiz-option-letter`)
- `assets/styles.css:4838-4846` (`.quiz-toast`)
- `assets/styles.css:4982-4990` (`.quiz-mark.is-correct`, `.quiz-mark.is-wrong`)
- `assets/styles.css:5039-5047` (`.btn-danger`)
- `assets/styles.css:9184-9194` (`.pomo-controls .pomo-primary`)
- `assets/pomodoro.js:590` (panel `data-pomo-mode` attribute so CSS knows break vs. focus)

### Exact Changes

1. **Update light-mode semantic text tokens in `assets/styles.css` (`:root` lines 71–100 & 1743–1748):**
   - Keep `--accent: #4e8d9c` for decorative dots/borders/rings, and add `--accent-text: #2b6877` (`6.06:1` on `--surface`, `5.40:1` on `--accent-soft`) for accent-colored text & icons.
   - Update light tokens:
     ```css
     :root {
       --muted: #5b5668;        /* 6.82:1 on --surface, 6.36:1 on --bg, 6.25:1 on --surface-2, 5.71:1 on --surface-3 */
       --accent: #4e8d9c;       /* decorative accent */
       --accent-text: #2b6877;  /* 6.06:1 on --surface, 5.40:1 on --accent-soft */
       --danger: #a63848;       /* 6.18:1 on --surface, 5.00:1 on 14% tint */
     }

     [data-theme="dark"] {
       --accent-text: #7cc0cf;  /* >7:1 on dark --surface & --accent-soft */
     }
     ```
   - Update light status tokens at `assets/styles.css:1743-1748`:
     ```css
     :root {
       --success: #2c6b47;      /* 5.65:1 on --success-soft */
       --success-soft: #eaf4ec;
       --warn: #825312;         /* 5.86:1 on --warn-soft */
       --warn-soft: #f8f2dc;
     }
     ```
   - Replace `color: var(--accent)` with `color: var(--accent-text)` on text-bearing active states in `styles.css`:
     - `.filter-toggle.is-active` (`:5114`)
     - `.sidebar-toc-link.is-active` (`:5369`)
     - `.exam-subtab.is-active` (`:5775`)
     - `.search-toggle.is-active` (`:5987`)
     - `.notif-action-link` (`:7349`)
     - `.net-scope-pill.is-included` (`:7578`)
     - `.period-num` (`:4015`)

2. **Add `[data-theme="dark"]` overrides for Quiz status & danger elements (`assets/styles.css` near lines 4838–5047):**
   ```css
   [data-theme="dark"] .quiz-toast,
   [data-theme="dark"] .quiz-mark.is-correct {
     color: #86efac; /* 10.75:1 on 12% #16a34a / #1b1826 */
   }

   [data-theme="dark"] .quiz-mark.is-wrong {
     color: #fca5a5; /* 8.59:1 on 10% #dc2626 / #1b1826 */
   }

   [data-theme="dark"] .btn-danger {
     border-color: color-mix(in srgb, #f87171 45%, var(--border));
     color: #fca5a5; /* 9.18:1 on #1b1826 */
   }

   [data-theme="dark"] .btn-danger:hover {
     background: color-mix(in srgb, #f87171 14%, var(--surface));
     border-color: #f87171;
   }
   ```

3. **Fix `.quiz-option.is-selected .quiz-option-letter` (`assets/styles.css:4742-4745`):**
   - Reuse the project's proven `.btn-primary` contrast pairing so selected option letters (`A`/`B`/`C`/`D`) never fail regardless of subject accent or theme:
     ```css
     .quiz-option.is-selected .quiz-option-letter {
       background: var(--palette-indigo);
       color: #fcfbf7; /* 14.48:1 */
     }

     [data-theme="dark"] .quiz-option.is-selected .quiz-option-letter {
       background: var(--accent);
       color: #13111c; /* 7.16:1 */
     }
     ```

4. **Fix `.pomo-controls .pomo-primary` (`assets/styles.css:9184-9194` & `assets/pomodoro.js:590`):**
   - In `assets/pomodoro.js:590`, add `data-pomo-mode="${esc(state.mode)}"` to `<section class="pomo-panel" ...>`.
   - In `assets/styles.css:9184-9194`, stop forcing `#ffffff` on bright subject/break fills (`#85c79a` break was `1.97:1`!):
     ```css
     .pomo-controls .pomo-primary {
       flex: 1.4 1 120px;
       border-color: var(--palette-indigo);
       background: var(--palette-indigo);
       color: #fcfbf7; /* 14.48:1 */
     }

     .pomo-controls .pomo-primary:hover {
       background: color-mix(in srgb, var(--palette-indigo) 84%, var(--palette-teal));
     }

     [data-theme="dark"] .pomo-controls .pomo-primary {
       border-color: var(--accent);
       background: var(--accent);
       color: #13111c; /* 7.16:1 */
     }

     .pomo-panel[data-pomo-mode="break"] .pomo-controls .pomo-primary {
       border-color: #6ab582;
       background: #85c79a;
       color: #13111c; /* 9.45:1 in both light and dark modes */
     }
     ```

### Verification Checklist (Feature 1A)
- [ ] Light mode: Inspect Home metadata, active tabs, search filter chips, notification links, and badges—all crisp & readable (`>= 4.5:1`).
- [ ] Dark mode: Trigger a quiz toast (`تم إتقان`), view wrong/correct marks on Quiz Result screen, and inspect `إنهاء الاختبار` (`.btn-danger`)—zero dark-on-dark text.
- [ ] Dark mode: Select an MCQ option—letter pill `A/B/C/D` has dark ink on teal background (`7.16:1`).
- [ ] Pomodoro: Start a focus session AND a 5-min break session in both light and dark themes—primary button label is crisp in every state.

---

## Feature 1B — Shared Dialog Focus Manager (`HubDialog`)

**Fixes Audit Finding #3.** Centralizes focus trapping, background `inert`, and focus restoration for all 4 overlays (`#modal`, `#upload`, `#pomo-panel`, `#hub-sync-modal`).

### Files & Exact Locations
- `assets/hub-core.js` (append `window.HubDialog` before the closing `})();`)
- `assets/app.js:4898-5011` (`openPreview`, `openYouTubeEmbed`, `closePreview`, `openUpload`, `closeUpload`)
- `assets/pomodoro.js:590,610-616,841-870` (`openPanel`, `closePanel`, `renderAll`)
- `assets/quiz.js:2250-2288,2397-2400` (`openSync`, `closeSync`, `onSyncKeydown`)

### Exact Changes

1. **Create `window.HubDialog` in `assets/hub-core.js`:**
   - Exposes `open(dialogEl, { initialFocusEl, modal = true, returnFocusEl })` and `close(dialogEl, { restoreFocus = true })`.
   - Behavior:
     - On `open`:
       - Records `returnFocusEl || document.activeElement` in a `WeakMap` (do not overwrite if the same dialog re-renders while already open!).
       - When `modal === true`: sets `document.querySelector(".app").inert = true` (check `in HTMLElement.prototype` safely) and attaches a single `keydown` listener on `dialogEl` that traps `Tab` / `Shift+Tab` across visible focusable descendants (`a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`).
       - Moves focus via `requestAnimationFrame` to `initialFocusEl || firstFocusable || dialogEl` (ensuring `tabindex="-1"` on `dialogEl` if needed).
     - On `close`:
       - Removes the `keydown` trap listener.
       - Restores `document.querySelector(".app").inert = false` ONLY if no other tracked modal dialog is currently open.
       - Restores focus to the saved trigger element if it is still `isConnected` and `restoreFocus !== false`.

2. **Wire `#modal` and `#upload` in `assets/app.js`:**
   - In `openPreview()` (`:4951`) and `openYouTubeEmbed()` (`:4968`): call `window.HubDialog?.open(modalEl.querySelector(".modal-card"), { initialFocusEl: modalEl.querySelector("[data-close]") })`.
   - In `closePreview()` (`:4988`): call `window.HubDialog?.close(modalEl.querySelector(".modal-card"))`.
   - In `openUpload()` (`:4999`): call `window.HubDialog?.open(uploadEl.querySelector(".modal-card"), { initialFocusEl: uploadEl.querySelector("[data-close-upload]") })`.
   - In `closeUpload()` (`:5004`): call `window.HubDialog?.close(uploadEl.querySelector(".modal-card"))`.

3. **Wire `#hub-sync-modal` in `assets/quiz.js`:**
   - In `openSync()` (`:2265`): call `window.HubDialog?.open(overlay.querySelector(".sync-dialog"), { initialFocusEl: options.importCode ? input : overlay.querySelector("[data-sync-close]") })`.
   - In `closeSync()` (`:2282`): call `window.HubDialog?.close(overlay.querySelector(".sync-dialog"))` **before** `overlay.innerHTML = ""`.
   - Ensure `Escape` closes sync modal even when focus is inside `overlay` (`onSyncKeydown` already exists—verify it calls `closeSync()` on `Escape`).

4. **Wire `#pomo-panel` in `assets/pomodoro.js`:**
   - `#pomo-panel` is a floating non-blocking tool panel on desktop (students can still read PDFs while it's open!), so use `{ modal: false }` on desktop (`>= 641px`) or focus-on-open + restore-on-close without blocking `.app` scrolling, while still moving focus into `[data-pomo-close]` when `openPanel()` opens it and restoring focus to `returnFocusEl` (usually `#pomo-toggle` or `.home-focus-btn`) when `closePanel()` closes it!
   - **Critical Gotcha:** `renderAll()` replaces `root.innerHTML` when clicking presets/tabs/buttons inside Pomodoro! Save `pomoTriggerEl` ONLY when `panelOpen` transitions `false → true`, and do **NOT** yank focus back to `[data-pomo-close]` on internal re-renders—only move focus on initial open, and restore `pomoTriggerEl.focus()` when `panelOpen` transitions `true → false`.

### Verification Checklist (Feature 1B)
- [ ] Open any file preview (`#modal`) via keyboard `Enter` → focus lands inside modal; pressing `Tab` cycles ONLY inside `#modal` (never reaches topbar/links behind it); pressing `Escape` closes modal and returns focus to the file button that opened it.
- [ ] Open `#upload` (`#upload` hash or link) → focus traps inside dialog; `Escape` restores focus.
- [ ] Open Quiz Sync modal (`نقل تقدمي للموبايل`) → focus traps inside dialog; `Escape` closes and returns focus to `نقل تقدمي للموبايل`.
- [ ] Open Pomodoro via `#pomo-toggle` → focus enters panel; changing duration preset does NOT steal focus; pressing `Escape` closes panel and returns focus to `#pomo-toggle`.

---

## Feature 1C — Semantic HTML Cleanup (Remove Nested Interactive Elements)

**Fixes Audit Finding #4.** Eliminates `<div role="button">` wrapping `<a>` and `<div tabindex="0">` wrapping `<button>`/`<a>`.

### Files & Exact Locations
- `assets/app.js:2161-2170` (`renderReviewBlock`)
- `assets/app.js:4176-4184,4237-4243` (`.section-head` click & keydown handlers)
- `assets/app.js:1602-1645` (`fileRow`)
- `assets/app.js:4186-4207,4244-4257` (`.file` click & keydown handlers)
- `assets/styles.css:808-838,957-985,2939-2946` (`.file`, `.review-head`)

### Exact Changes

1. **Refactor `.review-head` (`assets/app.js:2161-2170`):**
   - Replace the `<div class="section-head review-head" role="button" tabindex="0">` wrapper with a non-interactive `<div class="section-head review-head">` containing TWO sibling interactive elements:
     - Native `<button class="review-head-toggle" type="button" aria-expanded="${open}">` holding `.section-icon`, `.section-titles`, and `.chevron` (or keep `.chevron` at the end of the button).
     - Sibling `<a class="btn btn-sm" href="${practiceHref}">اختبر نفسك</a>`.
   - Update `app.js:4176` click delegation so clicking `.review-head-toggle` (or `.section-head` on regular sections which are already native `<button class="section-head">`) toggles `section.dataset.open` and updates `aria-expanded` on the button itself.
   - Delete the redundant `.section-head[role="button"]` keydown listener at `app.js:4238-4243` (native `<button>` handles `Enter`/`Space` automatically!).
   - Style `.review-head-toggle` in `styles.css` as `flex: 1; min-width: 0; display: flex; align-items: center; gap: 10px; padding: 0; border: 0; background: transparent; color: inherit; text-align: start; cursor: pointer;`.

2. **Refactor `.file` row (`assets/app.js:1619-1644`):**
   - Remove `tabindex="0"` and `title` from the outer `<div class="${className}" data-file="..." ...>`.
   - Make the primary clickable region (`.file-badge` + `.file-main`) a native `<button class="file-primary" type="button" data-file-primary>`—or keep `.file-study` checkbox **outside** `<button class="file-primary">` when `options.studyKey` is present (classic view!).
   - **Critical Gotcha (Classic View `studyKey`):** In `renderClassicSections()` (`app.js:2355-2363`), `options.studyKey` renders `<label class="study-check file-study"><input type="checkbox">...</label>` inside `.file-main`! Do **NOT** place `<label><input>` inside `<button class="file-primary">`—place `.file-study` as a sibling right after `.file-primary` (or inside `.file-body` alongside `.file-primary`)!
   - Replace `<span class="dl-pill">` with a real `<a class="dl-pill" href="${esc(file.path)}" download="${esc(file.path.split("/").pop())}" aria-label="تحميل ${esc(file.title)}">...</a>` so downloads work via keyboard, right-click "Save link as", and screen readers!
   - Keep `.file-actions` (info button, bookmark button, YouTube link, HTML run link, preview button, download `<a>`) as clean sibling controls of `.file-primary`.
   - Update click handler (`app.js:4186-4207`): clicking `[data-file-primary]` runs the primary action (and delete the custom `.file` keydown handler at `app.js:4244-4257` because native `<button>` and `<a>` handle `Enter`/`Space` natively!).
   - **Note on Desktop vs. Mobile Primary Action:** In Part 1 (this feature), preserve existing primary behavior (`!isMobileView()` or preview if approved—confirm with user whether to unify to Preview now or in Phase 3; unifying to Preview in `file-primary` is a 3-line simplification if approved).

### Verification Checklist (Feature 1C)
- [ ] Inspect DOM in DevTools: zero `<button>` or `<a>` elements nested inside any `[role="button"]` or `[tabindex="0"]` ancestor.
- [ ] Review block: Tab lands on the section toggle button, then separately on `اختبر نفسك` link; pressing `Space`/`Enter` on toggle collapses/expands the review section without navigating.
- [ ] Subject Matrix, Classic View (with `تمت المذاكرة` checkbox!), Bookmarks strip, and Search Results: Tab reaches file primary button → study checkbox (if present) → info → bookmark → preview → download link cleanly.

---

## Feature 1D — Skip Link, Valid ARIA Tablists & Roving Arrow Navigation

**Fixes Audit Finding #5.**

### Files & Exact Locations
- `index.html:21-38,111-120,126`
- `assets/app.js:1509-1583,2992-3001,3944-3964`
- `assets/quiz.js:1320-1331`
- `assets/pomodoro.js:581-589,1057-1070`
- `assets/styles.css` (skip-link styles)

### Exact Changes

1. **Add Skip-to-Content link (`index.html:21-22`, `index.html:126`, `assets/styles.css`):**
   - Immediately inside `<body>` (before `<div class="app">`):
     ```html
     <a class="skip-link" href="#view">تخطي إلى المحتوى الرئيسي</a>
     ```
   - Add `tabindex="-1"` to `<main id="view" class="view" tabindex="-1" aria-live="polite"></main>` so `#view` receives programmatic focus when the skip link is activated.
   - Style `.skip-link` in `assets/styles.css`:
     ```css
     .skip-link {
       position: fixed;
       top: 8px;
       inset-inline-start: 8px;
       z-index: 200;
       padding: 10px 16px;
       border-radius: 10px;
       background: var(--palette-indigo);
       color: #fcfbf7;
       font-size: 14px;
       font-weight: 700;
       transform: translateY(-140%);
       transition: transform 0.15s ease-out;
     }

     [data-theme="dark"] .skip-link {
       background: var(--accent);
       color: #13111c;
     }

     .skip-link:focus-visible {
       transform: translateY(0);
     }
     ```

2. **Fix Navigation vs. Tablist ARIA Roles:**
   - **`#mode-switcher` (`index.html:34-38`, `app.js:2992-3001`):** These are top-level navigation views, not tab panels. Remove `aria-selected` and use `aria-current="page"` on the active `.mode-tab` (`active ? btn.setAttribute("aria-current", "page") : btn.removeAttribute("aria-current")`).
   - **`#tabs` & `#midterm-pin` (`index.html:111-120`, `app.js:1523-1569`):** These are subject navigation buttons inside `<nav aria-label="المواد">`. Remove `role="tab"` and `aria-selected`, and use `aria-current="page"` + `.is-active` class (updating CSS selectors `.tab[aria-selected="true"]` → `.tab[aria-current="page"], .tab[aria-selected="true"]` so zero styles break!).
   - **`.mistakes-view-tabs` (`assets/quiz.js:1320-1331`):** This IS a true tablist (`role="tablist"`). Add `role="tab"`, `aria-selected="${active}"`, and roving `tabindex="${active ? "0" : "-1"}"` on both buttons (`أخطائي`, `تصحيح`).
   - **`.pomo-tabs` (`assets/pomodoro.js:582-588`):** Already has `role="tablist"` and `role="tab"` + `aria-selected`. Add roving `tabindex="${isActive ? "0" : "-1"}"`.

3. **Add RTL Arrow-Key Navigation on True Tablists (`.mistakes-view-tabs`, `.pomo-tabs`, `.exam-subtabs`):**
   - Add a tiny reusable `bindTablistKeys(rootEl)` helper in `assets/hub-core.js` (or delegated `keydown` listener on `document` for `[role="tablist"] [role="tab"]`):
     - In `dir="rtl"`: `ArrowLeft` → next tab (wrapping), `ArrowRight` → previous tab (wrapping), `Home` → first tab, `End` → last tab.
     - Calls `nextTab.focus()` and `nextTab.click()` (automatic activation, matching existing instant-switch UI).

### Verification Checklist (Feature 1D)
- [ ] Press `Tab` once on page load → `تخطي إلى المحتوى الرئيسي` appears cleanly at top-start; pressing `Enter` moves focus straight to `<main id="view">`.
- [ ] Check Accessibility Tree in Chrome DevTools: zero orphaned `role="tab"` without `role="tablist"`, zero `aria-selected` on non-tab buttons.
- [ ] In `أخطائي / تصحيح` and Pomodoro `المؤقت / سجل وقتي`: pressing `ArrowLeft` / `ArrowRight` switches tabs and keeps focus on the newly active tab.

---

## Feature 1E — Focus Indicator Restoration & iOS 16px Input Safety

**Fixes Audit Finding #6.**

### Files & Exact Locations
- `assets/styles.css:9090-9106` (`.pomo-field select`)
- `assets/styles.css:9152-9167` (`.pomo-custom input`)
- `assets/styles.css:9493-9525` (`@media (max-width: 640px)` / add `@media (max-width: 860px)` mobile input rule)

### Exact Changes

1. **Remove bare `outline: none` on `.pomo-field select` (`:9100`) and `.pomo-custom input` (`:9162`):**
   - Replace with a high-contrast `:focus-visible` ring matching the rest of the app:
     ```css
     .pomo-field select:focus-visible,
     .pomo-custom input:focus-visible {
       outline: 2px solid var(--accent-text);
       outline-offset: 2px;
       border-color: var(--accent-text);
     }
     ```
2. **Prevent iOS Safari auto-zoom on Pomodoro form controls:**
   - Under `@media (max-width: 860px)` in `assets/styles.css`:
     ```css
     .pomo-field select,
     .pomo-custom input {
       font-size: 16px;
     }
     ```
   - Also check `.pomo-custom input` width (`74px` → `82px` on mobile) so 3-digit values like `120` at `16px` never clip.

### Verification Checklist (Feature 1E)
- [ ] Tab into Pomodoro's subject `<select>` and custom duration `<input>` in both light and dark modes → clear `2px` focus ring visible (`>= 3:1` contrast).
- [ ] Open Pomodoro at `390px` viewport (or iOS Safari) and check computed `font-size` of `.pomo-field select` and `.pomo-custom input` → `16px` (zero page auto-zoom).

---

## Feature 1F — Safe 2-Step Destructive Confirmations

**Fixes Audit Finding #7.** Replaces browser `window.confirm` on Quiz Finish and adds missing confirmation on Pomodoro Reset, both using the same calm inline 2-step pattern already proven in `pomodoro.js` (`clearConfirm`).

### Files & Exact Locations
- `assets/quiz.js:89-105` (`ui` state — add `finishConfirm: false`)
- `assets/quiz.js:1631-1649` (`renderExam` `.quiz-nav`)
- `assets/quiz.js:2567-2590` (`onClick` handlers for `finish`, `cancel-finish`, and resetting `ui.finishConfirm` on `answer`/`next`/`prev`/`jump`)
- `assets/pomodoro.js:30` (add `let resetConfirm = false;`)
- `assets/pomodoro.js:362-370` (`renderSessionView` `.pomo-controls`)
- `assets/pomodoro.js:742-756,841-870,907-937` (reset confirmation toggle & cleanup)
- `assets/styles.css:5039-5047,9195-9198` (`.is-confirm` active danger styling)

### Exact Changes

1. **Quiz `إنهاء الاختبار` (`assets/quiz.js`):**
   - Add `finishConfirm: false` to `ui` state (`:103`). Reset `ui.finishConfirm = false` whenever the user answers, navigates (`next`, `prev`, `jump`), exits, or starts a new session.
   - In `renderExam()` (`:1648`), when `ui.finishConfirm` is `true`:
     - Compute `unanswered = total - answeredCount(session)`.
     - Render an inline confirmation group in `.quiz-nav`:
       ```html
       <div class="quiz-finish-confirm" role="group" aria-label="تأكيد إنهاء الاختبار">
         <button type="button" class="btn btn-danger is-confirm" data-quiz-action="finish-confirm">
           ${unanswered > 0 ? `تأكيد الإنهاء (متبقي ${unanswered} بدون إجابة)` : "تأكيد إنهاء الاختبار وعرض النتيجة"}
         </button>
         <button type="button" class="btn btn-ghost" data-quiz-action="finish-cancel">إلغاء</button>
       </div>
       ```
   - In `onClick()` (`:2583-2586`):
     - `action === "finish"`: sets `ui.finishConfirm = true; rerender();` (replaces `window.confirm`!).
     - `action === "finish-confirm"`: sets `ui.finishConfirm = false; finishSession();`.
     - `action === "finish-cancel"`: sets `ui.finishConfirm = false; rerender();`.
   - **Bonus:** Keep the `exit` action (`:2610`) clean as well (exit already saves session progress to `localStorage`, so it's non-destructive—either keep or remove unnecessary `window.confirm` if progress is saved!).

2. **Pomodoro `إعادة ضبط` (`assets/pomodoro.js`):**
   - Add `let resetConfirm = false;` next to `clearConfirm` (`:30`). Reset `resetConfirm = false` in `closePanel()`, `openPanel()`, `pauseSession()`, `resumeSession()`, `finishSession()`, and tab switches.
   - In `renderSessionView()` (`:369`), render:
     ```html
     <button class="btn btn-ghost pomo-reset${resetConfirm ? " is-confirm" : ""}" type="button" data-pomo-reset>
       ${resetConfirm ? "تأكيد إعادة الضبط؟" : "إعادة ضبط"}
     </button>
     ```
     (and when `resetConfirm` is `true`, optionally render a small `إلغاء` button `[data-pomo-reset-cancel]` beside it).
   - In `handleAction()` (`:915-918`):
     ```js
     if (target.closest("[data-pomo-reset-cancel]")) {
       resetConfirm = false;
       renderAll();
       return;
     }
     if (target.closest("[data-pomo-reset]")) {
       if (!resetConfirm) {
         resetConfirm = true;
         renderAll();
         return;
       }
       resetConfirm = false;
       resetSession();
       return;
     }
     ```
   - Style `.btn-danger.is-confirm` and `.pomo-reset.is-confirm` with solid high-contrast danger treatment in light (`background: var(--danger); color: #fcfbf7;`) and dark (`background: #b91c1c; color: #fcfbf7;`).

### Verification Checklist (Feature 1F)
- [ ] Start a 20-question quiz, answer 2 questions, click `إنهاء الاختبار` → shows `تأكيد الإنهاء (متبقي 18 بدون إجابة)` + `إلغاء` (no native browser popup); clicking `إلغاء` returns to normal; clicking `تأكيد الإنهاء` finishes and grades.
- [ ] Start a Pomodoro session, click `إعادة ضبط` once → switches to `تأكيد إعادة الضبط؟` without resetting the clock; clicking `إلغاء` or `إيقاف مؤقت` cancels confirmation; clicking confirm resets session.

---

## Feature 1G — Dynamic Search Facets, Natural Home DOM Order & Accessible Touch Targets

**Fixes Audit Findings #8 & #9.**

### Files & Exact Locations
- `index.html:5` (viewport meta `viewport-fit=cover`)
- `assets/app.js:619-626` (`renderFacets` lecture range)
- `assets/app.js:3673-3695` (`renderHome` DOM order)
- `assets/quiz.js:1650-1670` (`.quiz-dot` numbered buttons)
- `assets/styles.css:1864-1881,4803-4836,8087-8100,8472-8487,8655-8679,8786-8801,9857-9868,9941-9945`

### Exact Changes

1. **Dynamic Lecture Facets (`assets/app.js:619-626`):**
   - Compute the lecture ceiling dynamically from the active subject filter (or across all subjects when `state.facets.subject === "all"`):
     ```js
     const facetSubjects =
       state.facets.subject !== "all"
         ? [subjectById(state.facets.subject)].filter(Boolean)
         : state.data.subjects;
     const highestLecture = Math.max(
       7,
       ...facetSubjects.map((subject) => maxLecture(subject)),
     );
     const lectureRow = [
       { value: "all", label: "كل المحاضرات" },
       ...Array.from({ length: highestLecture }, (_, index) => ({
         value: String(index + 1),
         label: `محاضرة ${index + 1}`,
       })),
       { value: "reviews", label: "مراجعات شاملة" },
     ];
     ```
   - Also guard against stale facet values: if user selects `محاضرة 10` then switches subject filter to a subject with only 6 lectures, either keep `10` active (empty state with `مسح الفلاتر`) or auto-reset `state.facets.lecture = "all"` when switching `subject` facet if `Number(state.facets.lecture) > maxLecture(nextSubject)`. (Resetting when out-of-range is cleaner UX!)

2. **Natural DOM Order on `.home-grid` (`assets/app.js:3681-3694`, `assets/styles.css:8087-8100,8655-8679,9941-9945`):**
   - Currently DOM has two `.home-col` wrappers (`[schedule, lectures]` + `[tasks, quiz, focus]`) and mobile uses `display: contents` + `order: 1..5` to interleave them (`schedule → tasks → lectures → quiz → focus`).
   - **Replace with a flat 5-child CSS Grid in priority order:**
     ```html
     <div class="home-grid">
       ${renderHomeScheduleCard(sched)}
       ${renderHomeTasksSlot(sched.focusSubjectIds)}
       ${renderHomeLecturesCard(lectures, sched.focusSubjectIds)}
       ${renderHomeQuizSlot()}
       ${renderHomeFocusSlot()}
     </div>
     ```
   - In `assets/styles.css`:
     - On desktop (`> 900px`): use `display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: start; gap: 14px;` with explicit column placement that preserves left-to-right/RTL reading order (`home-schedule-card` col 1 row 1, `home-tasks-slot` col 2 row 1, `home-lectures-card` col 1 row 2, `home-quiz-slot` col 2 row 2, `home-focus-slot` col 2 row 3 — or auto-flow 2-column grid!).
     - On mobile (`<= 900px`): simply `grid-template-columns: 1fr;` — **zero `order:` rules and zero `display: contents`**, so DOM order, screen-reader order, and keyboard Tab order match visual order 100%!
   - **Gotcha Check:** Verify `refreshHomeTasksSlot()` (`app.js:3518`) and `refreshHomeQuizSlot()` (`app.js:3525`) still find `[data-home-tasks-slot]` and `[data-home-quiz-slot]`—both remain intact!

3. **Safe Area Inset Fix (`index.html:5`):**
   - Update viewport meta to:
     ```html
     <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
     ```

4. **Accessible Touch Targets & Numbered Quiz Navigator (`assets/quiz.js:1650-1670`, `assets/styles.css`):**
   - **`.quiz-dot` (`quiz.js:1659-1666`, `styles.css:4803-4836`):**
     - Render `(index + 1)` inside each `.quiz-dot` button and add `aria-current="step"` on the current question (`index === session.index`).
     - Style `.quiz-dot` as a numbered `28×28px` rounded-square pill (`min-width: 28px; height: 28px; font-size: 11.5px; font-weight: 700; font-variant-numeric: tabular-nums;`), expanding to `34×34px` on `@media (max-width: 720px)` / `@media (pointer: coarse)`.
     - Make `.quiz-dots` horizontally scrollable or neatly wrapped with `gap: 6px` so 30–50 questions remain clean and tappable without bloating vertically.
   - **`.home-mini-btn` (`styles.css:8472-8487`) & `.pomo-track-go` (`styles.css:9857-9868`):**
     - Raise `.home-mini-btn` from `height: 26px` → `min-height: 32px; padding: 4px 11px;` (and `min-height: 38px` at `<= 620px`).
     - Raise `.pomo-track-go` from `height: 22px` → `min-height: 28px; padding: 0 10px;` (and `min-height: 36px` at `<= 640px`).
   - **Topbar Countdown & Pomodoro Pills (`styles.css:1832-1886,8765-8801`):**
     - Instead of hanging `.ec-top-days` and `.pomo-top-time` at `position: absolute; bottom: -5px` outside a `38×38px` square button, let `#ec-top-toggle` and `#pomo-toggle` widen cleanly as inline pill buttons (`width: auto; min-width: 38px; padding: 0 10px; gap: 6px;`) whenever their text badge is visible (`:not(:has([hidden]))` or via `.has-badge` class toggled in JS), with `.ec-top-days` and `.pomo-top-time` positioned inline (`position: static; transform: none; font-size: 11px;`)! Zero clipping or bottom overhang at any viewport width.

### Verification Checklist (Feature 1G)
- [ ] Open Search → Filter → `المحاضرة`: chips `محاضرة 1` through `محاضرة 10` appear when `الكل` or `نظرية المعلومات` is selected, and filtering `محاضرة 10` returns the matching Information Theory files!
- [ ] On `<= 900px`, Tab through the Home page from top to bottom: focus moves sequentially `Hero → Schedule → Tasks → Lectures → Quiz → Focus` without jumping backward/forward.
- [ ] Start a 30-question quiz on desktop & `360px` mobile: question navigator shows numbered `28–34px` buttons with clear current/answered/correct/wrong states.
- [ ] Start Pomodoro & expand/collapse Exam Countdown at `320px` and `390px`: topbar pills stay inside the button border with zero bottom overlap.

---

## Pre-Live Gate (Run After Completing Features 1A–1G)

1. **Bump Cache-Busting Query Strings in `index.html`:**
   - Update `?v=` on `assets/styles.css`, `assets/hub-core.js`, `assets/quiz.js`, `assets/pomodoro.js`, and `assets/app.js` (e.g. `?v=20261203b`).
2. **Run Repository CI Checks:**
   ```powershell
   node scripts/build.mjs --check
   node scripts/check-pr.mjs
   ```
   Both must exit `0` with zero warnings/errors.
3. **Run Contrast & Static Verification:**
   - Re-verify all light & dark token pairs (`>= 4.5:1` for text, `>= 3:1` for UI focus/borders).
   - Verify zero remaining `outline: none` without a `>= 3:1` `:focus-visible` replacement.
4. **Live Browser Walkthrough (Before Pushing Live):**
   - Test viewports: **`320px`**, **`390px`**, **`768px`**, **`1024px`**, **`1440px`**, plus **`200%` browser zoom**.
   - Test both **Light** and **Dark** themes.
   - Verify keyboard-only pass: Skip link → Top nav → Subject → Review toggle → File Preview modal (`Tab` trap + `Escape` focus restore) → Search (`محاضرة 10`) → Quiz (numbered nav + 2-step Finish confirm) → Pomodoro (16px inputs + 2-step Reset confirm + break mode button contrast).
