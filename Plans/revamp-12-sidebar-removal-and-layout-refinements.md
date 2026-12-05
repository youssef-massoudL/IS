# Revamp Feature 12 — Sidebar Removal, Subject Tabs Under `المواد`, Home Reorder & Quiz Hero Cleanup

**Workspace Root:** `d:\الكلية\Website project\site`  
**Target Builder:** DeepSeek v4 / Gemini 4 Hydrogen  
**Depends On:** UX/UI Audit Parts 1–4 completed locally (`?v=20261203e`)  
**Architect / Lead:** Antigravity  
**Deployment Rule:** **LOCAL ONLY — DO NOT push, deploy, or publish live.** Keep all changes local so the owner can review and test feature-by-feature before going live.

---

## Goal

Execute 4 targeted layout simplifications requested by the owner after local review:

1. **Delete the Sidebar Completely (`12A`):** Remove `<aside id="sidebar">`, `#sidebar-toggle`, `#sidebar-backdrop`, scroll-spy logic, and the 2-column `.app-shell` grid so every page gets full centered container width on desktop and one fewer header button on mobile.
2. **Subjects Navigation Under `المواد` (`12B`):** Show the compact subject pill bar (`#tabs-bar`) on **both desktop and mobile** strictly when `المواد` (`mode === "lectures"`) is active—containing only the 5 subjects (with live study-progress badges `3/7` / `✓`) since `الرئيسية` is already in `#mode-switcher`.
3. **Home Page Card Reorder (`12C`):** Move **`ملخص أدائك في امتحني`** + **`وقت مذاكرتك حسب المادة`** to the **top beside `جدول اليوم وغدًا`**, and place **`متطلبات هذا الأسبوع`** directly **under them**.
4. **Remove Top Info Hero Card from `امتحني` & `أخطائي` (`12D`):** Delete the `.feature-hero` banner card from the top of both `renderPractice()` and `renderMistakes()` so the performance strip, quick presets, builder, and mistakes list start immediately at the top of the page.

### Feature Map & Execution Order

| Feature | Scope | Files Touched | Risk |
| --- | --- | --- | --- |
| **12A** — Delete Sidebar, Backdrop, Toggle & Scroll-Spy | HTML + JS + CSS cleanup | `index.html`, `assets/app.js`, `assets/styles.css` | Medium (many refs across `app.js`) |
| **12B** — Subject Pill Bar Under `المواد` (Desktop + Mobile) | Show `#tabs-bar` on desktop & mobile under `المواد` only, with live progress badges | `assets/app.js`, `assets/styles.css` | Low |
| **12C** — Reorder Home Grid (`Quiz + Focus` top beside `Schedule`, `Tasks` under them) | DOM order + 2-column CSS Grid | `assets/app.js`, `assets/styles.css` | Low |
| **12D** — Remove `.feature-hero` from `امتحني` & `أخطائي` | Remove top info card + add `.sr-only` heading | `assets/quiz.js`, `assets/styles.css` | Low |

---

## Critical Gotchas (مطبات حرجة — MUST Handle Explicitly)

1. **DO NOT Leave `.tabs-bar { display: none; }` on Desktop!**
   - `assets/styles.css` currently has **TWO** `@media (min-width: 961px)` blocks that hide `.tabs-bar`: lines `5868–5870` AND lines `10236–10238`.
   - Once the sidebar is deleted in `12A`, if either rule remains, **desktop users will have zero subject navigation!** Delete BOTH rules in `12B`.
2. **Keep `getSubjectStudyRatio(subject)` When Deleting `renderSidebar()`:**
   - Do **NOT** delete `getSubjectStudyRatio(subject)` in `assets/app.js`—Feature `12B` reuses it to show live `3/7` / `✓` progress pills directly inside the `#tabs` subject buttons!
3. **Keep `syncMistakesBadge()` Working for `.exam-subtab`:**
   - Inside `syncMistakesBadge()` (`app.js:2803`), remove ONLY the `sideBadge` lines (`sidebarEl?.querySelector("[data-sidebar-mistakes-badge]")`). Keep updating `.exam-subtab[href="#mistakes"]`!
4. **No `ReferenceError` Leftovers from Deleted Sidebar Variables:**
   - After deleting `sidebarEl`, `sidebarToggleEl`, `sidebarBackdropEl`, `sidebarQuery`, `renderSidebar`, `setSidebarOpen`, `setupScrollSpy`, `setActiveSpy`, `spyObserver`, and `state.sidebarOpen`, grep `assets/app.js` for `sidebar|ScrollSpy|ActiveSpy|spyObserver`—must return **0 matches**!
5. **Preserve Heading Hierarchy on `امتحني` & `أخطائي` (`12D`):**
   - Deleting `.feature-hero` removes the visible `<h2>` on Practice and Mistakes while leaving `<h3>` headings inside `.quiz-panel`. Add `<h2 class="sr-only">` (`بنك الأسئلة` / `بنك أخطائي`) so screen readers keep a clean `h1 → h2 → h3` outline.
6. **Preserve All Parts 1–4 Guardrails:**
   - Keep `var(--text-xs)` (`12px` floor), real font weights (`400`, `500`, `700`), `@media (hover: hover)`, and WCAG AA light + dark contrast.

---

## Feature 12A — Delete the Sidebar Completely

### Files & Exact Locations
- `index.html:58-61`, `95-98`, `118`
- `assets/app.js`: lines `62`, `84-86`, `1694`, `1806-1820`, `2803`, `2871-3021`, `3760-3843`, `4119`, `4126`, `4342-4417`, `4441`, `4448`, `5127`
- `assets/styles.css`: `.sidebar*`, `.sidebar-toggle`, `.sidebar-backdrop`, `html.sidebar-open`, and `@media (min-width: 961px) { .app-shell { grid-template-columns: 250px ... } }` (around lines `5411–5871`)

### Exact Changes

1. **HTML (`index.html`):**
   - Delete `#sidebar-toggle` button (`lines 58–61`).
   - Delete `<aside class="sidebar" id="sidebar" aria-label="التنقل وموقعك في الصفحة" hidden></aside>` (`line 96`).
   - Delete `<div class="sidebar-backdrop" id="sidebar-backdrop" hidden></div>` (`line 118`).
   - Keep `<div class="app-shell"><div class="main-col">...</div></div>` (single column, zero broken CSS selectors).

2. **JavaScript (`assets/app.js`):**
   - Remove `sidebarOpen: false,` from `state` (`line 62`).
   - Remove `const sidebarEl = $("#sidebar");`, `const sidebarToggleEl = $("#sidebar-toggle");`, `const sidebarBackdropEl = $("#sidebar-backdrop");` (`lines 84–86`).
   - Remove `syncSidebarSubjectProgress()` (`lines 1806–1816`) and its calls (`lines 1694`, `1819`) — will be replaced by `syncTabSubjectProgress(subjectId)` in Feature `12B`.
   - In `syncMistakesBadge()` (`line 2803`): delete the `sideBadge` block referencing `sidebarEl`.
   - Delete `spyObserver`, `setActiveSpy()`, `setupScrollSpy()`, `renderSidebar()`, `sidebarQuery`, and `setSidebarOpen()` (`lines 2871–3021`). **(Keep `getSubjectStudyRatio(subject)`!)**
   - Remove every call to `renderSidebar()`, `setupScrollSpy()`, and `setSidebarOpen(false)` across `render()` (`lines 3760–3818`), `route()` (`line 3843`), Home click handlers (`lines 4119`, `4126`), and `hub:focus-updated` (`line 5127`).
   - Delete all 4 listeners (`sidebarToggleEl`, `sidebarBackdropEl`, `sidebarEl`, `sidebarQuery`) at `lines 4342–4417`.
   - In the global `Escape` keydown listener (`lines 4441–4450`):
     - Delete `if (event.key === "Escape" && state.sidebarOpen) setSidebarOpen(false, { focus: true });`
     - Remove `!state.sidebarOpen &&` from the search-close `Escape` condition.

3. **CSS (`assets/styles.css`):**
   - Delete `@media (min-width: 961px)` rules setting `.app-shell { grid-template-columns: 250px minmax(0, 1fr); gap: 18px; }` (`lines 5838–5841`).
   - Delete all `.sidebar`, `.sidebar-*`, `.sidebar-backdrop`, `.sidebar-toggle`, `html.sidebar-open`, and `@keyframes sidebar-in` rules (also check `@media (max-width: 960px)` and `@media (max-width: 860px)` for `.sidebar` / `.sidebar-toggle` references).
   - Verify `.app-shell` stays `display: grid; grid-template-columns: minmax(0, 1fr); align-items: start; margin-top: 8px;`.

### Verification (Feature 12A)
- [ ] Run grep check:
  ```powershell
  Select-String -Path index.html, assets/app.js, assets/styles.css -Pattern "sidebar|ScrollSpy|ActiveSpy|spyObserver"
  ```
  Must return **0 matches**.
- [ ] Open every view (`#home`, `#computer-networks`, `#schedule`, `#practice`, `#mistakes`, Search) on desktop (`1440px`) and mobile (`390px`) → zero console errors, full single-column width, no menu button in topbar.

---

## Feature 12B — Subject Navigation Bar Under `المواد` (Desktop + Mobile)

**Moves subject switching exclusively to `#tabs-bar` directly under `المواد` (`mode === "lectures"`) on both desktop and mobile.**

### Files & Exact Locations
- `assets/app.js:1519-1575` (`renderTabs`, `updateTabsScrollButtons`)
- `assets/app.js:1694,1819` (`handlePomodoroStudyChanged`, `updateStudyProgress` — live pill progress sync)
- `assets/app.js:3032-3042` (`renderModeSwitcher`)
- `assets/app.js:3805-3815` (`render` — remove `sidebarQuery` guard on `scrollIntoView`)
- `assets/styles.css:5868-5871`, `10218-10285` (remove desktop `display: none` and style desktop + mobile pill bar)

### Exact Changes

1. **Show `#tabs-bar` ONLY Under `المواد` (`assets/app.js:3032-3035`):**
   ```js
   function renderModeSwitcher() {
     const mode = activeTopMode();
     if (tabsBarEl) tabsBarEl.hidden = mode !== "lectures";
     if (!modeSwitcherEl) return;
     modeSwitcherEl.querySelectorAll("[data-mode]").forEach((btn) => {
       const active = btn.dataset.mode === mode;
       btn.classList.toggle("is-active", active);
       if (active) btn.setAttribute("aria-current", "page");
       else btn.removeAttribute("aria-current");
     });
   }
   ```

2. **Render Only the 5 Subjects (With Live Study Progress Pills) in `renderTabs()` (`assets/app.js:1519-1575`):**
   ```js
   function syncTabSubjectProgress(subjectId) {
     if (!tabsEl || !subjectId) return;
     const subject = subjectById(subjectId);
     if (!subject) return;
     const pill = tabsEl.querySelector(`[data-tab-progress="${CSS.escape(subjectId)}"]`);
     if (!pill) return;
     const { studied, total } = getSubjectStudyRatio(subject);
     pill.textContent = total && studied === total ? "✓" : `${studied}/${total}`;
     pill.classList.toggle("is-done", total > 0 && studied === total);
   }

   function renderTabs() {
     const searching = searchActive();
     const featureActive = Boolean(state.feature) && !searching;
     const regularSubjects = state.data.subjects;

     if (!tabsEl.dataset.mounted) {
       const subjectTabs = regularSubjects
         .map((subject) => {
           const { studied, total } = getSubjectStudyRatio(subject);
           const progressHtml = total
             ? `<span class="tab-progress${studied === total ? " is-done" : ""}" data-tab-progress="${esc(subject.id)}">${studied === total ? "✓" : `${studied}/${total}`}</span>`
             : "";
           return `<button class="tab" type="button"
             data-subject="${subject.id}" style="--tab-accent:${subject.accent}">
             <span class="dot" aria-hidden="true"></span>
             <span>${esc(subject.nameAr)}</span>
             ${progressHtml}
           </button>`;
         })
         .join("");
       tabsEl.innerHTML = subjectTabs;
       tabsEl.dataset.mounted = "1";
     }

     if (midtermPinEl) midtermPinEl.innerHTML = "";

     tabsEl.querySelectorAll(".tab[data-subject]").forEach((btn) => {
       const active = !featureActive && !searching && btn.dataset.subject === state.subjectId;
       btn.classList.toggle("is-active", active);
       if (active) btn.setAttribute("aria-current", "page");
       else btn.removeAttribute("aria-current");
       syncTabSubjectProgress(btn.dataset.subject);
     });

     tabsEl.classList.remove("is-collapsed", "is-no-anim");
     requestAnimationFrame(updateTabsScrollButtons);
   }

   function updateTabsScrollButtons() {
     if (!tabsEl || !tabsPrevEl || !tabsNextEl) return;
     const canScroll = tabsEl.scrollWidth > tabsEl.clientWidth + 4;
     tabsEl.classList.toggle("is-scrollable", canScroll);
     tabsPrevEl.hidden = !canScroll;
     tabsNextEl.hidden = !canScroll;
   }
   ```
   - Call `syncTabSubjectProgress(subjectId)` inside `updateStudyProgress(subjectId)` and `handlePomodoroStudyChanged(subjectId)` so toggling `تمت المذاكرة` updates the tab badge live!
   - In `render()` (`line 3808`): remove the `if (!sidebarQuery.matches)` check so active tab always scrolls smoothly into view when needed.

3. **CSS (`assets/styles.css`):**
   - **DELETE** both `@media (min-width: 961px) { .tabs-bar { display: none; } }` blocks (`lines 5868–5870` and `10236–10238`).
   - Add clean `.tab-progress` & desktop alignment styling under `.tabs-bar`:
     ```css
     .tabs-bar {
       position: relative;
       display: flex;
       align-items: center;
       justify-content: center;
       gap: 6px;
       padding: 6px 0 12px;
       margin-bottom: 10px;
       border-bottom: 1px solid color-mix(in srgb, var(--border) 65%, transparent);
     }

     .tabs {
       justify-content: flex-start;
     }

     @media (min-width: 961px) {
       .tabs {
         flex-wrap: wrap;
         justify-content: center;
         overflow: visible;
       }
     }

     .tab-progress {
       display: inline-flex;
       align-items: center;
       padding: 1px 7px;
       border-radius: 999px;
       background: var(--surface-2);
       color: var(--muted);
       font-size: var(--text-xs, 0.75rem);
       font-weight: 700;
       font-variant-numeric: tabular-nums;
     }

     .tab.is-active .tab-progress {
       background: color-mix(in srgb, var(--tab-accent, var(--accent)) 18%, var(--surface));
       color: var(--text);
     }

     .tab-progress.is-done {
       background: var(--success-soft);
       color: var(--success);
     }
     ```

### Verification (Feature 12B)
- [ ] Click `الرئيسية` (`#home`), `جداول` (`#schedule`), `امتحني` (`#practice`), or Search → `#tabs-bar` is **hidden** on both desktop and mobile.
- [ ] Click `المواد` → `#tabs-bar` appears cleanly centered on desktop (`1440px`) and horizontally scrollable on mobile (`390px`) showing all 5 subjects with live `x/y` progress badges.
- [ ] Check `تمت المذاكرة` on a lecture → active subject pill's `x/y` badge increments immediately.

---

## Feature 12C — Reorder Home Dashboard Layout

**Moves `ملخص أدائك في امتحني` + `وقت مذاكرتك حسب المادة` up beside `جدول اليوم وغدًا`, and places `متطلبات هذا الأسبوع` directly under them.**

### Desktop Visual Map (`> 900px`, RTL: Col 1 = Right/Start, Col 2 = Left/End)

| Column 1 (Start / Right) | Column 2 (End / Left) |
| --- | --- |
| **`جدول اليوم وغدًا`** (`home-schedule-card`, rows 1–2) | **`ملخص أدائك في امتحني`** (`home-quiz-slot`, row 1) |
| ↑ *(spans rows 1–2)* | **`وقت مذاكرتك حسب المادة`** (`home-focus-slot`, row 2) |
| **`أحدث المحاضرات`** (`home-lectures-card`, row 3) | **`متطلبات هذا الأسبوع`** (`home-tasks-slot`, row 3 — **under them!**) |

### Files & Exact Locations
- `assets/app.js:3729-3747` (`renderHome`)
- `assets/styles.css:8066-8096` & `8666-8674` (`.home-grid` placement)

### Exact Changes

1. **Update DOM order in `renderHome()` (`assets/app.js:3737-3746`):**
   ```js
   viewEl.innerHTML = `<div class="home-page">
     ${renderHomeHero(now)}
     <div class="home-grid">
       ${renderHomeScheduleCard(sched)}
       ${renderHomeQuizSlot()}
       ${renderHomeFocusSlot()}
       ${renderHomeTasksSlot(sched.focusSubjectIds)}
       ${renderHomeLecturesCard(lectures, sched.focusSubjectIds)}
     </div>
   </div>`;
   ```
   - Matches exact mobile visual reading order (`Schedule → Quiz → Focus → Tasks → Lectures`) with zero CSS `order:` hacks!

2. **Update `.home-grid` placement in `assets/styles.css` (`lines 8066–8096`):**
   ```css
   .home-grid {
     display: grid;
     grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
     align-items: start;
     gap: 14px;
   }

   .home-schedule-card {
     grid-column: 1;
     grid-row: 1 / span 2;
   }

   .home-quiz-slot {
     grid-column: 2;
     grid-row: 1;
   }

   .home-focus-slot {
     grid-column: 2;
     grid-row: 2;
   }

   .home-tasks-slot {
     grid-column: 2;
     grid-row: 3;
   }

   .home-lectures-card {
     grid-column: 1;
     grid-row: 3;
   }
   ```
   - Keep `@media (max-width: 900px)` resetting `.home-grid { grid-template-columns: minmax(0, 1fr); }` and `.home-grid > * { grid-column: auto; grid-row: auto; }` (`lines 8666–8674`).
   - **Layout Polish Check:** Verify on desktop (`1280px` & `1440px`) in BOTH states (empty quiz/focus AND populated quiz/focus). If `home-schedule-card` is slightly shorter than `quiz + focus` on an off-day, `align-items: start` keeps spacing clean; if you prefer zero gap between `Schedule` and `Lectures` regardless of height, use a 2-column flex/grid wrapper `.home-col` ONLY on desktop if needed—test first with the flat 5-child CSS Grid above so keyboard Tab order stays 100% linear!

### Verification (Feature 12C)
- [ ] Desktop (`1280px`, `1440px`): Top row shows `جدول اليوم وغدًا` on the right beside `ملخص أدائك في امتحني` + `وقت مذاكرتك حسب المادة` on the left, with `متطلبات هذا الأسبوع` sitting directly beneath `Quiz + Focus`.
- [ ] Mobile (`390px`): Cards stack cleanly in exact Tab order: `جدول اليوم وغدًا` → `ملخص أدائك في امتحني` → `وقت مذاكرتك حسب المادة` → `متطلبات هذا الأسبوع` → `أحدث المحاضرات`.
- [ ] Toggle a task checkbox on Home (`handleTaskDoneChange`) & finish a quiz → `refreshHomeTasksSlot()` and `refreshHomeQuizSlot()` still update in place with zero errors.

---

## Feature 12D — Remove Top Info Hero Card from `امتحني` & `أخطائي`

**Removes the redundant `.feature-hero` banner from both `renderPractice()` and `renderMistakes()` so actionable controls sit immediately above the fold.**

### Files & Exact Locations
- `assets/quiz.js:993-1024` (`renderPractice`)
- `assets/quiz.js:1373-1389` (`renderMistakes`)
- `assets/styles.css` (add `.sr-only` utility if not already present)

### Exact Changes

1. **Update `renderPractice()` (`assets/quiz.js:993-1024`):**
   - Delete lines `993–1019` (`var subject`, `var backId`, and `<div class="feature-hero">...</div>`) and replace with:
     ```js
     container.innerHTML =
       '<div class="feature-page quiz-page">' +
       '<h2 class="sr-only">بنك الأسئلة والامتحانات التفاعلية</h2>' +
       performanceStrip() +
       builderCard() +
       "</div>";
     ```

2. **Update `renderMistakes()` (`assets/quiz.js:1373-1389`):**
   - Delete lines `1375–1388` (`<div class="feature-hero">...</div>`) and replace with:
     ```js
     container.innerHTML =
       '<div class="feature-page quiz-page">' +
       '<h2 class="sr-only">بنك أخطائي</h2>' +
       '<div class="mistakes-toolbar">' +
     ```
   - *(Keep everything from `<div class="mistakes-toolbar">` onward completely unchanged!)*

3. **Ensure `.sr-only` utility exists in `assets/styles.css`:**
   ```css
   .sr-only {
     position: absolute;
     width: 1px;
     height: 1px;
     padding: 0;
     margin: -1px;
     overflow: hidden;
     clip: rect(0, 0, 0, 0);
     white-space: nowrap;
     border: 0;
   }
   ```

### Verification (Feature 12D)
- [ ] Open `امتحني` (`#practice`) → `.exam-subtabs` (`بنك الأسئلة` | `أخطائي`) is immediately followed by `performanceStrip()` (if attempts exist) and the **ابدأ بسرعة** 1-click presets + builder — zero top hero box!
- [ ] Open `أخطائي` (`#mistakes`) → `.exam-subtabs` is immediately followed by `أخطائي (X)` | `تصحيح (Y)`, subject chips, actions, and mistake cards — zero top hero box!
- [ ] Accessibility check: both views still expose an `<h2>` heading (`sr-only`) above the `<h3>` panels.

---

## Pre-Live Gate (LOCAL ONLY — Run After Completing 12A–12D)

1. **Bump Cache-Busting Query Strings in `index.html`:**
   - Update `?v=20261203e` → `?v=20261203f` on `assets/styles.css`, `assets/quiz.js`, and `assets/app.js`.
2. **Run Repository CI Checks Locally:**
   ```powershell
   node scripts/build.mjs --check
   node scripts/check-pr.mjs
   ```
   Both must exit `0`.
3. **Local Browser Walkthrough (`python -m http.server 8080` — DO NOT push live):**
   - **Desktop (`1440px`, `1024px`) & Mobile (`390px`, `320px`), Light & Dark:**
     - Zero sidebar anywhere; `#sidebar-toggle` gone from topbar.
     - `#tabs-bar` hidden on `الرئيسية`, `جداول`, `امتحني`, and Search; visible on `المواد` on BOTH desktop and mobile with live `x/y` progress pills.
     - `الرئيسية`: `ملخص أدائك في امتحني` + `وقت مذاكرتك حسب المادة` sit at top beside `جدول اليوم وغدًا`, with `متطلبات هذا الأسبوع` directly under them.
     - `امتحني` & `أخطائي`: zero top `.feature-hero` info card; presets/builder and mistakes toolbar start cleanly at the top.
