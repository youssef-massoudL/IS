# Revamp Feature 09 — UX/UI Audit Part 2 (Shell, Global Sidebar, Mobile Chrome & Footer)

**Workspace Root:** `d:\الكلية\Website project\site`  
**Target Builder:** Gemini 4 Hydrogen  
**Depends On:** `Plans/revamp-08-ux-ui-part1-blockers.md` (Part 1 — Completed locally, `?v=20261203b`)  
**Architect / Lead:** Antigravity  
**Deployment Rule:** **LOCAL ONLY — DO NOT push, deploy, or publish live.** Keep all changes local so the owner can review and test feature-by-feature before going live.

---

## Goal

Fix the structural navigation and layout issues identified in Audit Findings **#10** and **#14**—and prepare a clean, uncluttered shell **before** 2.0 features (`Exam Readiness`, `Flashcards`, `Campus Pulse`) add new entry points:

1. Turn the `250px` desktop sidebar from an often-empty TOC box into a **Global Navigation + Live Subject Progress + Contextual TOC** sidebar.
2. Hide the redundant `118×118px` desktop subject tiles (`~135px` reclaimed above the fold) and eliminate the 2-click `كل المواد` collector barrier.
3. Replace mobile's `106×106px` square tiles with a **single-row `40px` scrollable pill strip** (`~70px` reclaimed above the fold).
4. Make **`الرئيسية`** a first-class mode in `#mode-switcher`, remove the duplicate `#schedule` icon, and move social links out of the crowded topbar.
5. Restore a real **`<footer>`** (reusing existing `.footer` CSS) showing `آخر تحديث` (`data.updated`), community links, and an upload/contribute trigger—and delete the dead `.topbar.is-stuck` scroll listener.

### Feature Map & Execution Order

| Feature | Audit Findings Covered | Files Touched | Risk |
| --- | --- | --- | --- |
| **2A** — Desktop & Drawer Global Sidebar (Nav + Subject Progress + Conditional TOC) | #10 | `index.html`, `assets/app.js`, `assets/styles.css` | Medium |
| **2B** — Hide Redundant Square Subject Tiles on Desktop (`>= 961px`) | #10 | `assets/styles.css`, `assets/app.js` | Low |
| **2C** — Compact Mobile Subject Pill Bar (`<= 960px`) | #10 | `assets/app.js`, `assets/styles.css` | Medium |
| **2D** — Streamlined Topbar & 4-Mode Switcher (`الرئيسية \| المواد \| جداول \| امتحني`) | #10 | `index.html`, `assets/app.js`, `assets/styles.css` | Low |
| **2E** — Restored Compact Footer (`data.updated` + Social Links) & Dead-Code Cleanup | #14 | `index.html`, `assets/app.js`, `assets/styles.css` | Low |

> **Rule for Hydrogen:** Implement **one feature at a time (`2A` → `2E`)** and verify each checklist locally before moving on. Never commit/push live without owner sign-off.

---

## Critical Global Gotchas (MUST Respect Across All 5 Features)

1. **Preserve All Part 1 Accessibility Fixes (`revamp-08`):**
   - Keep `skip-link`, `viewport-fit=cover`, `aria-current="page"` (never `aria-selected` on navigation links), `HubDialog` focus trapping, `>= 4.5:1` contrast (`--accent-text`, `--muted`, dark overrides), and `>= 36–40px` mobile touch targets.
2. **Reuse Existing Project CSS Classes First:**
   - `.sidebar-nav`, `.sidebar-link`, `.sidebar-link.is-active`, `.sidebar-icon`, `.sidebar-label`, `.sidebar-badge` ALREADY exist in `assets/styles.css` (around lines 5445–5515).
   - `.footer`, `.footer-side`, `.footer-links`, `.footer-social`, `.social-link`, `.social-link.telegram`, `.social-link.whatsapp` ALREADY exist in `assets/styles.css:1618-1691`.
   - Reuse them instead of inventing parallel class systems!
3. **Never Break Hash Deep Links:**
   - `#home`, `#schedule`, `#practice`, `#practice/<subjectId>`, `#mistakes`, `#<subjectId>`, `#<subjectId>/lec-N`, `#<subjectId>/unit-X`, `#upload`, and `#sync=...` must continue working identically.
4. **Keep `syncMistakesBadge()` & Study Progress Live in Sidebar:**
   - When a student answers a quiz question (`hub:mistakes-updated` / `hub:quiz-updated`) or checks `تمت المذاكرة` (`data-study` / `handlePomodoroStudyChanged`), update the sidebar badges in place without requiring a full page reload.
5. **Respect `sidebarQuery` (`min-width: 961px`):**
   - On desktop (`>= 961px`), the sidebar is always visible (`position: sticky`). On mobile/tablet (`<= 960px`), it remains a slide-in drawer toggled by `#sidebar-toggle`, and clicking any navigation item inside it must call `setSidebarOpen(false)`.

---

## Feature 2A — Global Sidebar (Navigation + Live Subject Progress + Conditional TOC)

**Fixes the empty `250px` desktop sidebar on Search, Practice, Mistakes, and Classic Subject views.**

### Files & Exact Locations
- `index.html:57-60` (`#sidebar-toggle` label)
- `assets/app.js:1730-1755` (`handlePomodoroStudyChanged` — refresh sidebar progress)
- `assets/app.js:1840-1870` (`updateStudyProgress` — refresh sidebar progress)
- `assets/app.js:2818-2840` (`syncMistakesBadge` — sync sidebar mistakes badge too)
- `assets/app.js:2936-2988` (`renderSidebar`)
- `assets/app.js:4330-4344` (`sidebarEl` click handler)
- `assets/styles.css:5445-5555` (`.sidebar-*` styles — add tiny dot + progress pill rules)

### Exact Changes

1. **Rename mobile toggle label (`index.html:57-60`):**
   - Update `title="القائمة"`, `aria-label="القائمة والتنقل"`, and `<span>القائمة</span>` on `#sidebar-toggle` (so mobile users know it opens full site navigation + page sections).

2. **Add a tiny helper `getSubjectStudyRatio(subject)` in `assets/app.js` (near `getSemesterStudySummary()`):**
   - Uses existing `getStudied()`, `HOME_NETWORK_TRACKED`, and `lectureTotal(subject)`:
     ```js
     function getSubjectStudyRatio(subject) {
       const studiedMap = getStudied();
       if (subject.id === "computer-networks") {
         const total = HOME_NETWORK_TRACKED.length;
         const studied = HOME_NETWORK_TRACKED.filter((id) => Boolean(studiedMap[`${subject.id}:${id}`])).length;
         return { studied, total };
       }
       const total = lectureTotal(subject);
       let studied = 0;
       for (let lec = 1; lec <= total; lec += 1) {
         if (studiedMap[`${subject.id}:${lec}`]) studied += 1;
       }
       return { studied, total };
     }
     ```

3. **Upgrade `renderSidebar()` (`assets/app.js:2936-2988`):**
   - Compute `mistakesCount` from `store.getJson("hub:mistakes", {})` (`Object.keys(...).length`).
   - Render **3 clean groups** (reusing `.sidebar-group`, `.sidebar-heading`, `.sidebar-nav`, `.sidebar-link`):
     1. **Group 1 — `الأقسام` (Main Nav):**
        - `الرئيسية` (`data-sidebar-route="home"`, icon `ICONS.home`, active when `!searching && state.feature === "home"`)
        - `الجدول الدراسي` (`data-sidebar-route="schedule"`, icon `ICONS.calendar`, active when `!searching && state.feature === "schedule"`)
        - `بنك الأسئلة` (`data-sidebar-route="practice"`, icon `ICONS.question`, active when `!searching && state.feature === "practice"`)
        - `بنك أخطائي` (`data-sidebar-route="mistakes"`, icon `ICONS.bolt`, active when `!searching && state.feature === "mistakes"`, badge `<span class="sidebar-badge" data-sidebar-mistakes-badge${mistakesCount ? "" : " hidden"}>${mistakesCount}</span>`)
     2. **Group 2 — `المواد الدراسية` (All Subjects):**
        - Maps `state.data.subjects`:
          ```html
          <button type="button" class="sidebar-link${isActive ? " is-active" : ""}"
            data-sidebar-subject="${esc(subject.id)}"
            ${isActive ? 'aria-current="page"' : ""}>
            <span class="sidebar-subject-dot" style="background:${esc(subject.accent)}" aria-hidden="true"></span>
            <span class="sidebar-label">${esc(subject.nameAr)}</span>
            ${total ? `<span class="sidebar-progress${studied === total ? " is-done" : ""}" data-sidebar-progress="${esc(subject.id)}">${studied === total ? "✓" : `${studied}/${total}`}</span>` : ""}
          </button>
          ```
     3. **Group 3 — `في هذه الصفحة` (Conditional TOC):**
        - Render ONLY when `spySections.length >= 2`!
        - When `spySections.length < 2` (Search, Practice, Mistakes, Classic View), omit Group 3 completely—the sidebar is already rich and purposeful with Groups 1 & 2!
   - Keep `.sidebar-top` (brand + close button) visible on mobile drawer (`<= 960px`) and optionally compact on desktop (`>= 961px` hides `.sidebar-top` since the main `.topbar` already displays the logo right above it—saves ~52px vertical space in the sticky sidebar!).

4. **Wire `sidebarEl` click delegation (`assets/app.js:4330-4344`):**
   - Handle `[data-sidebar-route]` and `[data-sidebar-subject]`:
     ```js
     const routeBtn = event.target.closest("[data-sidebar-route]");
     if (routeBtn) {
       setSidebarOpen(false);
       state.filtersOpen = false;
       clearSearch();
       navigate(routeBtn.dataset.sidebarRoute);
       window.scrollTo({ top: 0, behavior: "smooth" });
       return;
     }
     const subjBtn = event.target.closest("[data-sidebar-subject]");
     if (subjBtn) {
       setSidebarOpen(false);
       state.filtersOpen = false;
       clearSearch();
       navigate(subjBtn.dataset.sidebarSubject);
       window.scrollTo({ top: 0, behavior: "smooth" });
       return;
     }
     ```

5. **Keep Sidebar Badges Live (`assets/app.js`):**
   - In `syncMistakesBadge()`: also update `sidebarEl?.querySelector("[data-sidebar-mistakes-badge]")` (`hidden = !count`, `textContent = String(count)`).
   - Add a 6-line helper `syncSidebarSubjectProgress(subjectId)` called from `updateStudyProgress(subjectId)` (`app.js`) so checking/unchecking `تمت المذاكرة` (or completing a Pomodoro checklist) immediately updates `3/7` → `4/7` (or `✓`) in the sidebar!

6. **Minimal CSS Additions (`assets/styles.css`):**
   ```css
   .sidebar-subject-dot {
     width: 8px;
     height: 8px;
     flex: none;
     border-radius: 50%;
   }

   .sidebar-progress {
     flex: none;
     padding: 1px 7px;
     border-radius: 999px;
     background: var(--surface-2);
     color: var(--muted);
     font-size: 11px;
     font-weight: 700;
     font-variant-numeric: tabular-nums;
   }

   .sidebar-progress.is-done {
     background: var(--success-soft);
     color: var(--success);
   }

   @media (min-width: 961px) {
     .sidebar-top {
       display: none;
     }
   }
   ```
   - Ensure `.sidebar-link.is-active` uses `color: var(--text)` and high-contrast border/background (and `.sidebar-badge` uses `var(--danger)` which now passes `>= 5:1` from Feature 1A!).

### Verification Checklist (Feature 2A)
- [ ] Desktop (`1280px` / `1440px`): Open **Search**, **Practice**, **Mistakes**, and **Classic Subject View** → the `250px` sidebar is NEVER empty; it shows Main Nav + all 5 subjects with study counts, and hides `في هذه الصفحة` when `< 2` spy sections exist.
- [ ] Desktop: Open **Home** and **Subject Matrix** → `في هذه الصفحة` appears below Subjects and scroll-spy still highlights active sections on scroll.
- [ ] Check `تمت المذاكرة` on any lecture → that subject's progress pill (`x/y`) updates immediately in the sidebar.
- [ ] Mobile (`390px`): Tap `القائمة` → drawer opens cleanly with all sections & subjects; tapping any subject navigates and closes the drawer.

---

## Feature 2B — Hide Redundant Square Subject Tiles on Desktop (`>= 961px`)

**Reclaims ~135px above the fold on desktop now that all 5 subjects live in the sticky sidebar.**

### Files & Exact Locations
- `assets/styles.css` (inside `@media (min-width: 961px)` near line 5690)
- `assets/app.js:3011-3021` (`renderModeSwitcher`)

### Exact Changes

1. **CSS (`assets/styles.css`, under `@media (min-width: 961px)`):**
   ```css
   @media (min-width: 961px) {
     .tabs-bar {
       display: none;
     }
   }
   ```
2. **Verify `render()` scroll-into-view guard (`assets/app.js` around line 3770):**
   - Only run `tabsEl.querySelector('.is-active')?.scrollIntoView(...)` when `!sidebarQuery.matches` (so desktop never scrolls a hidden container).
   - Also check `updateTabsScrollButtons()`: return early if `sidebarQuery.matches`.

### Verification Checklist (Feature 2B)
- [ ] Desktop (`1024px`, `1280px`, `1440px`): Home Hero and Subject Header appear immediately below the topbar with zero `118px` tile bar above them.
- [ ] Switching between subjects via desktop sidebar takes **1 click** (no `كل المواد` collector).
- [ ] Resizing browser window across `960px ↔ 962px` smoothly swaps between desktop sidebar and mobile pill strip with zero broken layout.

---

## Feature 2C — Compact Mobile Subject Pill Strip (`<= 960px`)

**Replaces `106×106px` square mobile tiles + 2-click `كل المواد` collector with a single-row `40px` horizontal pill bar.**

### Files & Exact Locations
- `assets/app.js:1519-1612` (`renderTabs`, `updateTabsScrollButtons`)
- `assets/app.js:3944-3965` (`tabsBarEl` click listener — remove `[data-collector]` branch)
- `assets/styles.css:6199-6640` (override/replace `.tabs-bar`, `.tabs`, `.tab`, `.tab-pinned` styles cleanly)

### Exact Changes

1. **Simplify `renderTabs()` (`assets/app.js:1519-1605`):**
   - **Delete** the `collapsed` / `tab-collector` (`كل المواد`) logic so all 5 subjects are ALWAYS directly visible and clickable in 1 tap!
   - Render `الرئيسية` (inside `#midterm-pin` OR directly as the first pill inside `#tabs` so the whole bar scrolls cleanly as one unified row—putting `الرئيسية` pinned or first in `#tabs` with `gap: 8px` is super clean; keeping `#midterm-pin` empty or placing `الرئيسية` directly inside `#tabs` avoids a separate fixed wrapper eating 90px of narrow `320px` screens!).
   - **Recommended:** Render `الرئيسية` as the first pill inside `#tabs` (and hide `#midterm-pin` or leave it empty so `.midterm-pin:empty { display: none; }` collapses it automatically):
     ```js
     function renderTabs() {
       const searching = searchActive();
       const featureActive = Boolean(state.feature) && !searching;
       const regularSubjects = state.data.subjects;

       if (!tabsEl.dataset.mounted) {
         const homePill = `<button class="tab tab-home" type="button" data-route="home" style="--tab-accent:var(--home-theme)">
           <span class="tab-home-icon" aria-hidden="true">${ICONS.home}</span>
           <span>الرئيسية</span>
         </button>`;
         const subjectTabs = regularSubjects
           .map(
             (subject) => `<button class="tab" type="button"
               data-subject="${subject.id}" style="--tab-accent:${subject.accent}">
               <span class="dot" aria-hidden="true"></span>
               <span>${esc(subject.nameAr)}</span>
             </button>`,
           )
           .join("");
         tabsEl.innerHTML = homePill + subjectTabs;
         tabsEl.dataset.mounted = "1";
       }

       if (midtermPinEl) midtermPinEl.innerHTML = "";

       const homeBtn = tabsEl.querySelector(".tab-home");
       if (homeBtn) {
         const homeActive = !searching && state.feature === "home";
         homeBtn.classList.toggle("is-active", homeActive);
         if (homeActive) homeBtn.setAttribute("aria-current", "page");
         else homeBtn.removeAttribute("aria-current");
       }

       tabsEl.querySelectorAll(".tab[data-subject]").forEach((btn) => {
         const active = !featureActive && !searching && btn.dataset.subject === state.subjectId;
         btn.classList.toggle("is-active", active);
         if (active) btn.setAttribute("aria-current", "page");
         else btn.removeAttribute("aria-current");
       });

       tabsEl.classList.remove("is-collapsed", "is-no-anim");
       requestAnimationFrame(updateTabsScrollButtons);
     }
     ```
   - In `tabsBarEl` click listener (`app.js:3944-3965`): remove the dead `[data-collector]` branch and `state.tabsExpanded` toggles.

2. **Compact Pill Strip CSS (`assets/styles.css` — add a dedicated `/* ---------- revamp 09: compact pill tabs ---------- */` block near the end so cascade wins cleanly):**
   ```css
   .tabs-bar {
     position: relative;
     display: flex;
     align-items: center;
     gap: 6px;
     padding: 4px 0 8px;
     margin-bottom: 6px;
   }

   .tabs {
     display: flex;
     align-items: center;
     gap: 8px;
     padding: 2px 2px 4px;
     overflow-x: auto;
     scrollbar-width: none;
     -webkit-overflow-scrolling: touch;
     scroll-snap-type: x proximity;
     mask-image: linear-gradient(to left, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
     -webkit-mask-image: linear-gradient(to left, transparent 0, #000 18px, #000 calc(100% - 18px), transparent 100%);
   }

   .tabs::-webkit-scrollbar {
     display: none;
   }

   .tabs .tab {
     flex: none;
     flex-direction: row;
     align-items: center;
     justify-content: center;
     gap: 7px;
     width: auto;
     min-width: 0;
     height: 40px;
     padding: 0 14px;
     border-radius: 999px;
     white-space: nowrap;
     scroll-snap-align: start;
     overflow: visible;
     will-change: auto;
   }

   .tabs .tab > span:not(.dot):not(.tab-home-icon) {
     display: inline;
     max-width: none;
     min-width: 0;
     font-size: 13.5px;
     font-weight: 700;
     line-height: 1.2;
     -webkit-line-clamp: unset;
   }

   .tabs .tab .dot {
     width: 8px;
     height: 8px;
     flex: none;
     margin: 0;
     background: var(--tab-accent, var(--accent));
   }

   .tabs .tab-home-icon {
     display: grid;
     place-items: center;
     width: 16px;
     height: 16px;
     color: var(--home-theme);
   }

   .tabs .tab-home-icon svg {
     width: 16px;
     height: 16px;
   }

   .tabs .tab.is-active,
   .tabs .tab[aria-current="page"] {
     border-color: color-mix(in srgb, var(--tab-accent, var(--accent)) 55%, var(--border));
     background: color-mix(in srgb, var(--tab-accent, var(--accent)) 13%, var(--surface));
     color: var(--text);
     box-shadow: none;
   }
   ```
   - **Gotcha Check:** When `tabs` is NOT overflowing (e.g., wide tablet at `900px` where all 6 pills fit), omit the `mask-image` fade so the edge pills aren't slightly dimmed! Toggle `.tabs.is-scrollable` inside `updateTabsScrollButtons()` (`tabsEl.classList.toggle("is-scrollable", canScroll)`) and apply `mask-image` ONLY on `.tabs.is-scrollable`.

### Verification Checklist (Feature 2C)
- [ ] Mobile (`320px`, `390px`, `768px`): `#tabs-bar` renders as a sleek `40px` pill strip showing `الرئيسية` + all 5 subjects with visible scroll fade when overflowing.
- [ ] Switching from `شبكات الحاسب` to `قواعد البيانات 2` takes **1 tap** (no `كل المواد` step).
- [ ] Active pill auto-scrolls into view smoothly when deep-linking to `#system-analysis`.
- [ ] Zero horizontal page overflow at `320px`.

---

## Feature 2D — Streamlined Topbar & First-Class `الرئيسية` Mode

**Removes duplicate `#schedule`, moves social links out of the crowded header, and makes `الرئيسية` always 1 click away from every view.**

### Files & Exact Locations
- `index.html:35-89` (`#mode-switcher` and `.topbar-end`)
- `assets/app.js:3004-3021` (`activeTopMode`, `renderModeSwitcher`)
- `assets/app.js:4346-4360` (`modeSwitcherEl` click handler)
- `assets/styles.css` (`.mode-switcher` / mobile topbar spacing)

### Exact Changes

1. **Upgrade `#mode-switcher` (`index.html:35-39`):**
   ```html
   <nav class="mode-switcher" id="mode-switcher" aria-label="الأقسام الرئيسية">
     <button class="mode-tab is-active" type="button" data-mode="home" aria-current="page">الرئيسية</button>
     <button class="mode-tab" type="button" data-mode="lectures">المواد</button>
     <button class="mode-tab" type="button" data-mode="schedule">جداول</button>
     <button class="mode-tab" type="button" data-mode="exam">امتحني</button>
   </nav>
   ```

2. **Delete `.top-links` from `.topbar-end` (`index.html:75-88`):**
   - `#schedule` was a duplicate of `جداول`, and Telegram / WhatsApp IS / WhatsApp CIS move into the Footer in Feature 2E.
   - Now `.topbar-end` contains ONLY `.top-actions` (6 focused study controls: Search, Notifications, Countdown, Mobile Menu toggle, Section Picker, Pomodoro, Theme).

3. **Update `activeTopMode()` & `renderModeSwitcher()` (`assets/app.js:3004-3021`):**
   ```js
   function activeTopMode() {
     const searching = searchActive() || state.filtersOpen;
     if (searching) return null;
     if (state.feature === "home") return "home";
     if (state.feature === "schedule") return "schedule";
     if (state.feature === "practice" || state.feature === "mistakes") return "exam";
     return "lectures";
   }

   function renderModeSwitcher() {
     const mode = activeTopMode();
     // Show mobile subject pill bar on Home and Subject views (hide on Schedule, Exam, Search)
     if (tabsBarEl) tabsBarEl.hidden = mode !== "lectures" && mode !== "home";
     if (!modeSwitcherEl) return;
     modeSwitcherEl.querySelectorAll("[data-mode]").forEach((btn) => {
       const active = btn.dataset.mode === mode;
       btn.classList.toggle("is-active", active);
       if (active) btn.setAttribute("aria-current", "page");
       else btn.removeAttribute("aria-current");
     });
   }
   ```

4. **Update `modeSwitcherEl` click handler (`assets/app.js:4346-4360`):**
   ```js
   if (mode === "home") {
     navigate("home");
   } else if (mode === "lectures") {
     navigate(state.lastSubject || defaultSubjectId());
   } else if (mode === "schedule") {
     navigate("schedule");
   } else if (mode === "exam") {
     navigate("practice");
   }
   ```
   - **UX Win:** From **anywhere** (`جداول`, `امتحني`, `أخطائي`, or any subject), clicking `الرئيسية` ALWAYS goes Home, and clicking `المواد` ALWAYS jumps straight into your active/last subject!

5. **Verify 4-Tab Fit at `320px` (`assets/styles.css`):**
   - Under `@media (max-width: 620px)` / `@media (max-width: 860px)`: ensure `.mode-tab` has `padding: 0 8px; font-size: 13px; min-height: 36px;` so all 4 Arabic words (`الرئيسية`, `المواد`, `جداول`, `امتحني`) fit cleanly on one row even at `320px` without wrapping or clipping!

### Verification Checklist (Feature 2D)
- [ ] From `جداول` and `امتحني`, click `الرئيسية` → goes directly to `#home` (`aria-current="page"` highlights `الرئيسية`).
- [ ] From `#home`, click `المواد` → opens your last-visited (or first) subject directly.
- [ ] Inspect `.topbar` at `320px`, `390px`, `860px`, and `1440px`: no duplicate `#schedule` icon, no 4-row wrap, all 4 mode tabs fit cleanly on 1 line at `320px`.

---

## Feature 2E — Restored Compact Footer & Dead-Code Cleanup

**Surfaces `data.updated` (freshness trust), houses the community links moved from the topbar, exposes `#upload`, and removes the dead `.topbar.is-stuck` scroll listener.**

### Files & Exact Locations
- `index.html:128-131` (add `<footer class="footer" id="site-footer">` inside `.app` right after `</div><!-- .app-shell -->`)
- `assets/app.js:5041-5044` (`setFooter`)
- `assets/app.js:5182-5185` (remove dead `.topbar.is-stuck` scroll listener)
- `assets/styles.css:1618-1691` (existing `.footer` styles — verify touch heights & contrast)

### Exact Changes

1. **Add `<footer class="footer" id="site-footer"></footer>` in `index.html`:**
   - Place right after `</div>` closing `.app-shell` (line 129), inside `<div class="app">`, before `<div class="sidebar-backdrop">`.

2. **Populate footer in `setFooter()` (`assets/app.js:5041-5044`):**
   ```js
   function setFooter() {
     $("#site-title").textContent = state.data.title;
     $("#site-subtitle").textContent = state.data.subtitle;
     const footerEl = $("#site-footer");
     if (!footerEl) return;
     const updated = state.data.updated ? formatDateShort(state.data.updated) : "";
     footerEl.innerHTML = `
       <div class="footer-meta">
         <strong>${esc(state.data.title)}</strong>
         ${updated ? `<span class="footer-sep" aria-hidden="true">·</span><span>آخر تحديث: ${esc(updated)}</span>` : ""}
       </div>
       <div class="footer-side">
         <div class="footer-social" aria-label="روابط الدفعة">
           <a class="social-link telegram" href="https://t.me/Materials_IS_2027" target="_blank" rel="noopener">
             <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m4 11.5 15.5-7-3 15-5-4-2.5 2.5-.5-4.5L4 11.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m8.5 14 8-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
             <span>تليجرام</span>
           </a>
           <a class="social-link whatsapp" href="https://chat.whatsapp.com/Lo9Mw7ck8VOGmLm3aj0slp" target="_blank" rel="noopener">
             <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.2a8.5 8.5 0 1 1 15.5-4.6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.8c.3 2.5 2 4.2 4.5 4.5l1-1 1.8 1c-.3.9-1.3 1.4-2.3 1.2-3.1-.5-5.6-3-6.1-6.1-.2-1 .3-2 1.2-2.3l1 1.8-1.1.9Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
             <span>واتساب IS</span>
           </a>
           <a class="social-link whatsapp" href="https://chat.whatsapp.com/LwuhcrKpEwJ6XfvAQ7Vdk3" target="_blank" rel="noopener">
             <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.2a8.5 8.5 0 1 1 15.5-4.6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.8c.3 2.5 2 4.2 4.5 4.5l1-1 1.8 1c-.3.9-1.3 1.4-2.3 1.2-3.1-.5-5.6-3-6.1-6.1-.2-1 .3-2 1.2-2.3l1 1.8-1.1.9Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>
             <span>واتساب CIS</span>
           </a>
         </div>
         <div class="footer-links">
           <a class="social-link" href="#upload">إضافة ملفات</a>
         </div>
       </div>`;
   }
   ```

3. **Polish existing `.footer` / `.social-link` CSS (`assets/styles.css:1618-1691`):**
   - Bump `.social-link` from `height: 28px; font-size: 10.5px;` → `min-height: 34px; padding: 0 11px; font-size: 12px;` (respects `12px` floor & touch ergonomics!).
   - Style `.footer-meta` as `display: flex; flex-wrap: wrap; align-items: center; gap: 6px; color: var(--muted); font-size: 12.5px;` with `.footer-meta strong { color: var(--text-soft); font-weight: 700; }`.

4. **Delete dead scroll listener (`assets/app.js:5182-5185`):**
   - Remove the 4 lines toggling `.topbar.is-stuck` on `window.scroll` (`.topbar` is `position: relative`, so `.is-stuck` does nothing).

### Verification Checklist (Feature 2E)
- [ ] Bottom of every page displays `سنة تالتة — الترم الأول · آخر تحديث: ٣ ديسمبر ٢٠٢٦` + Telegram, WhatsApp IS, WhatsApp CIS, and `إضافة ملفات` (`#upload`).
- [ ] Clicking `إضافة ملفات` opens `#upload` dialog with `HubDialog` focus trap; closing returns focus to the footer link.
- [ ] No console errors on scroll; `window.scroll` no longer toggles `.topbar.is-stuck`.

---

## Pre-Live Gate (LOCAL ONLY — Run Before Any Commit/Push)

1. **Bump Cache-Busting Query Strings in `index.html`:**
   - Update `?v=20261203b` → `?v=20261203c` on `assets/styles.css` and `assets/app.js` (and any other modified JS).
2. **Run Repository CI Checks Locally:**
   ```powershell
   node scripts/build.mjs --check
   node scripts/check-pr.mjs
   ```
   Both must exit `0`.
3. **Local Browser Walkthrough (`python -m http.server 8080` or local preview — DO NOT deploy):**
   - **Desktop (`1440px` & `1024px`):**
     - Sidebar shows `الأقسام` + all 5 subjects with progress counts + conditional `في هذه الصفحة` TOC.
     - `#tabs-bar` is hidden on desktop; Home Hero / Subject Header sits directly beneath `.topbar`.
     - Open Search, Practice, Mistakes, and Classic View → sidebar stays useful (never empty).
   - **Mobile (`390px` & `320px`):**
     - Topbar fits cleanly in 2 rows (no duplicate `#schedule`, no social-link clutter); all 4 `#mode-switcher` tabs fit on 1 line at `320px`.
     - Compact `40px` pill strip appears on Home & Subject views with 1-tap switching across `الرئيسية` and all 5 subjects; zero horizontal page overflow.
     - `القائمة` button opens drawer with full nav + subjects + TOC.
   - **Footer & Themes:**
     - Footer displays `آخر تحديث`, Telegram, WhatsApp IS/CIS, and `#upload` cleanly in both **Light** and **Dark** themes.

---

### What Comes Next (Not in Part 2)
Once Part 2 is reviewed locally, you can choose either:
- **UX/UI Part 3** (Typography `12px` floor & real font weights `500/700`, unified file-row Preview click, `@media (hover: hover)` touch polish) + **Part 4** (Quiz presets, keyboard shortcuts, result review filter, CSS dedup), **OR**
- Jump directly into **`2implementation_plan.md` Track A** (starting with **1.5 Exam-Frequency Ranker** → **1.1 Exam Readiness** → **1.2 Flashcards**), now that the shell, sidebar, and mobile header have room for them.
