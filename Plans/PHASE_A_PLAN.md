# Phase A Implementation Plan — Upcoming Study & Offline Features (Post-Fixes Baseline)

**Workspace Root:** `d:\الكلية\Website project\site`  
**Active Hub ID:** `fcis-is-y3-t1-2026` (`data/hubs.json` → `data/hubs/fcis-is-y3-t1-2026/`)  
**Scope:** Upcoming student-facing features built cleanly on top of the completed `Plans/FIXES_PLAN.md` foundation — zero backend, zero external CDNs, zero npm runtime dependencies.

---

## Verified Post-Fixes Baseline

Before starting any feature below, the codebase already provides:
- **Slim Bootstrap & Versioned Lazy Loading:** `assets/data.js` (~117 KB) embeds only `__SITE_HUB_ID__`, `__SITE_HUBS__`, `__SITE_BUILD_VERSION__`, `__SITE_DATA__`, and `__SITE_SCHEDULE__`. Per-subject banks live in `assets/banks/<hubId>/<subjectId>.js` (plus `exam-stats.js`) and load lazily via `HubData.loadSubjectQuestions(hubId, subjectId)` and `HubData.loadExamStats(hubId)` using `?v=__SITE_BUILD_VERSION__` cacheable fetches.
- **Data-Driven Manifest Helpers (`assets/hub-core.js`):** `HubData.getSubjectUnits(subject)`, `HubData.getTrackedUnits(subject)`, `HubData.getSections(manifest, schedule)`, and `!subject.isVirtual` replace hardcoded subject/unit/section assumptions.
- **Retention & Telemetry (`assets/pomodoro.js`):** `hub:focusLog` stores `daily: { "YYYY-MM-DD": { total, bySubject } }` pruned to 180 days, `HubPomodoro.getDailyStats({ days })` computes `currentStreak`, `bestStreak`, `last7Total`, `prev7Total`, and `trendPct`, and Stopwatch (Count-Up) mode is active alongside Pomodoro.
- **Active Recall & Hygiene (`assets/flashcards.js`, `assets/quiz.js`, `scripts/check-pr.mjs`):** Flashcards support 3 clean ratings (`معرفوش` / `صعب` / `سهل`), daily new-card cap (`hub:flashcardsPrefs`, `hub:flashcardsDaily`), and `"custom"` scope; Mistakes enforce `correctStreak >= 2` for hard items; `check-pr.mjs` lints all MCQs.

---

## Global Engineering Rules

1. **Zero Backend & Zero External CDNs:** Everything runs purely in the browser + Node build/PR scripts (`scripts/*.mjs`).
2. **Respect `assets/hub-core.js`:**
   - **Storage:** NEVER call `localStorage` directly for hub state. Use `window.HubStorage.get/set/getJson/setJson/remove/keysWithPrefix` so all state stays scoped under `hub:<hubId>:*`.
   - **Data Loading:** NEVER hardcode `data/subjects.json`, `data/schedule.json`, or `assets/data.js` bloat. Use `window.HubData` (and emit `assets/banks/<hubId>/*.js` fallbacks in `scripts/build.mjs` when `file://` support is needed).
3. **Backward Compatibility:** Preserve all existing routes, `امتحني`, `أخطائي`, `البطاقات`, `Pomodoro`/`Stopwatch`, and JSON/QR sync compatibility.
4. **Security & DOM Safety:** Escape every dynamic string rendered into HTML with `esc(...)`. Never use `eval`, `new Function`, or unsanitized `innerHTML` with PDF text.
5. **Style, Theme & RTL Consistency:** Support both light and `[data-theme="dark"]`, RTL Arabic layout (`dir="rtl"`), and mobile viewports (`375px` / `@media (max-width: 720px)`).
6. **Cache Busting & Verification After Every Feature:**
   - Bump `?v=YYYYMMDDx` on modified JS/CSS tags in `index.html`.
   - Run:
     ```powershell
     node scripts/build.mjs --fix
     node scripts/build.mjs --check
     node scripts/check-pr.mjs
     node --check assets/*.js scripts/*.mjs
     ```

---

## Execution Order

1. **Feature A.1:** Website-Only Custom Lectures Summarizer (`assets/summarizer.js` + `glossary.json`)
2. **Feature A.2:** Study Wrapped / Weekly & Term Progress Card (`assets/wrapped.js`)
3. **Feature A.3:** Daily Focus Goal & "خطة النهارده" Smart Revision Planner (`assets/readiness.js`, `assets/pomodoro.js`, `assets/app.js`)
4. **Feature A.4:** Unified Notes Hub & Exam-Night Printable Cheat Sheet (`assets/notes.js`, `assets/styles.css`)
5. **Feature A.5:** Offline-First PWA & Selective Subject Caching (`manifest.webmanifest`, `sw.js`, `assets/app.js`)

*(Order rationale: A.1 creates `hub:summaryNotes` and pushes custom cards into `HubFlashcards`; A.2 leverages `HubPomodoro.getDailyStats()` for shareable weekly/term visuals; A.3 connects daily focus goals, due flashcards, exam countdowns, and readiness into a single daily plan; A.4 unifies A.1's `hub:summaryNotes` with inline lecture notes and printable sheets; A.5 wraps the finalized shell and selective subject PDFs for offline exam prep.)*

---

## Feature A.1 — Website-Only Custom Lectures Summarizer

### Goal
Allow students to generate **custom, structured study summaries strictly from the website's own verified PDFs** (zero user file uploads), powered by the existing `pdf.js` loader, bilingual glossary tagging, lazy per-subject question explanations, and `exam-stats.json` high-yield keyword boosting.

### Files to Create / Modify
- **Create:** `assets/summarizer.js` (`window.HubSummarizer`)
- **Create:** `data/hubs/fcis-is-y3-t1-2026/glossary.json` (~120–250 curated EN → AR key terms across all active subjects)
- **Create (optional maintainer helper):** `scripts/build-ocr.mjs` (helper for optional `data/hubs/<hubId>/ocr/<fileId>.json` sidecars on scanned PDFs)
- **Modify:** `scripts/build.mjs` (emit `assets/banks/<hubId>/glossary.js` fallback for `file://` mode instead of bloating `assets/data.js`, and include `glossary` in `buildVersion` hash — already hashed)
- **Modify:** `assets/hub-core.js` (update `loadGlossary(hubId)` to use `?v=<buildVersion>`, `{ cache: "default" }`, and in-memory caching matching `loadExamStats`)
- **Modify:** `index.html` (load `assets/summarizer.js` and add `#modal-summarize` `"لخّص المحاضرة"` button inside `#modal .modal-actions`)
- **Modify:** `assets/app.js`:
  - Expose `window.HubPdf = { loadPdfJs }` from `loadPdfJs()` (~L4417).
  - In `openPreview(file)` (~L4896): show `#modal-summarize` whenever `ext === "pdf"` (on both desktop and mobile) and bind click to `window.HubSummarizer.openForFile(file, subject)`.
  - Add `"ملخص مخصص"` button in `subject-toolbar` (`renderSubject()`) calling `window.HubSummarizer.openForSubject(subject)`.
- **Modify:** `assets/styles.css`

### Implementation Spec
1. **Strict Website-Only Scope:** Picker lists only PDFs from `state.data.subjects` (respecting `!subject.isVirtual`). **Zero `<input type="file">`**.
2. **Controls:**
   - Single PDF OR **Combine Multiple PDFs** from the chosen subject.
   - Page range (`من صفحة` / `إلى صفحة`) and optional Arabic/English keyword filter.
   - 4 Output Tabs: `خريطة الشرائح (Outline)`, `أهم النقاط (Bullets)`, `التعريفات والقوانين (Definitions & Formulas)`, `جداول مقارنة (Tables)`.
3. **Deterministic Extraction Engine (`window.HubPdf.loadPdfJs()`):**
   - Check optional `data/hubs/<hubId>/ocr/<fileId>.json` first (quietly ignore 404).
   - Group `page.getTextContent()` items into visual lines (`transform[5]` tolerance `±3px`), compute median font height, strip repeated headers/footers (`>= 40%` of pages in top/bottom 12% Y-bands) and standalone page numbers.
   - Render compact canvas thumbnails (`~260px` wide) for image-only pages (`< 30` chars and no OCR sidecar) labeled `"صفحة مصورة / رسم توضيحي (ص N)"`.
   - Boost lines matching `examStats.subjects[subjectId].highYieldKeywords` (`🔥 هام للامتحان`).
4. **Glossary & Lazy Question Cross-Linking:**
   - Attach inline Arabic gloss chips from `HubData.loadGlossary()`.
   - Load only the active subject's questions lazily via `HubData.loadSubjectQuestions(hubId, subjectId)` and display up to 5 matching Arabic `explanation` items for `(subjectId, file.lecture)` under `"توضيحات عربية مرتبطة من بنك الأسئلة"`.
5. **Hub Actions:**
   - **"حفظ في ملاحظاتي"**: Saves summary to `HubStorage` (`hub:summaryNotes`, max 30 entries).
   - **"حوّلها لبطاقات مراجعة"**: Converts extracted Definitions & Heading→Bullet items into custom cards via `window.HubFlashcards.addCustomCards(...)` and updates the `"custom"` scope immediately.
   - **"نسخ برومبت جاهز للـ AI"**: Copies structured Markdown wrapped in an Egyptian-Arabic tutor prompt.

### Verification Checklist (Feature A.1)
- [ ] `#modal-summarize` works on both desktop and mobile PDF previews, plus `"ملخص مخصص"` in `subject-toolbar`, with zero `<input type="file">`.
- [ ] Summarizing a lecture strips repeated headers/page numbers, renders inline glossary chips, and lazily loads only that subject's question explanations.
- [ ] `"حوّلها لبطاقات مراجعة"` inserts deduplicated cards visible under `البطاقات` → `بطاقاتي المخصصة`.

---

## Feature A.2 — Study Wrapped / Weekly & Term Progress Card

### Goal
Generate a clean, shareable `1080×1350` PNG summary card of the student's study week or full term privately on `<canvas>`, powered directly by the 180-day `hub:focusLog.daily` store built in `Plans/FIXES_PLAN.md`.

### Files to Create / Modify
- **Create:** `assets/wrapped.js` (`window.HubWrapped`)
- **Modify:** `index.html` (load `assets/wrapped.js`)
- **Modify:** `assets/pomodoro.js` (add `"بطاقة إنجازي الأسبوعي"` button inside `renderTrackerView()`)
- **Modify:** `assets/app.js` (add trigger button inside `renderHomeFocusSlot()`)
- **Modify:** `assets/styles.css`

### Implementation Spec
1. **Data Aggregation (`HubWrapped.collectStats(days = 7)`):**
   - Call `window.HubPomodoro.getDailyStats({ days })` to read `daily`, `currentStreak`, `bestStreak`, `last7Total`, and `trendPct` (plus `totalMinutes` / `bySubject` from `getSummary()` for `"إجمالي الترم"` mode).
   - Aggregate `hub:quizHistory` (attempts in range + average accuracy `%`), `hub:corrected` (mastered mistakes), `hub:flashcards` (reviewed count), and `hub:studied` (excluding `subject.isVirtual`).
   - Resolve top subjects dynamically from `state.data.subjects` (never hardcoding subject IDs).
2. **Canvas Renderer (`1080 × 1350` PNG):**
   - `await document.fonts.ready` before drawing so `"Thmanyah Serif Display"` and `"Thmanyah Serif Text"` render crisply.
   - Dark-indigo gradient (`#13111c` → `#281c59`) with `#4e8d9c` / `#85c79a` accents, `ctx.direction = "rtl"`, metric grid (focus minutes, active streak, quiz accuracy, mastered mistakes + flashcards), top-subjects bars, optional sanitized plain-text nickname, and dynamic cohort title footer (`state.data.title`).
   - Range switcher: **"هذا الأسبوع (7 أيام)"** vs. **"إجمالي الترم"**.
3. **Preview Modal & Export:**
   - Responsive preview modal managed via `window.HubDialog.open/close`.
   - **تحميل الصورة (PNG):** `canvas.toBlob()` → `<a download="study-wrapped-YYYY-MM-DD.png">`.
   - **مشاركة:** `navigator.share({ files: [file], title })` when `navigator.canShare?.({ files: [file] })` is true, falling back to download.

### Verification Checklist (Feature A.2)
- [ ] Weekly (7-day) and Term totals, streaks, and per-subject bars match `hub:focusLog.daily` and `hub:quizHistory`.
- [ ] Starter state (0 minutes, 0 quizzes) renders cleanly with an encouraging message and zero `NaN` / `Infinity`.
- [ ] PNG download/share works cleanly on desktop and `375px` mobile.

---

## Feature A.3 — Daily Focus Goal & "خطة النهارده" Smart Revision Planner

### Goal
Turn passive metrics (countdown, due flashcards, readiness, focus heatmap, high-yield mistakes) into a concrete daily target and 3-step **"خطة النهارده"** checklist on Home.

### Files to Modify
- `assets/pomodoro.js` (daily goal setting + goal ring/bar + heatmap goal-met indicator)
- `assets/readiness.js` (`buildDailyPlan(data, schedule, examStats, questions)`)
- `assets/quiz.js` (include `focusGoal` in `exportProgress`, `importProgress`, and `buildSyncPayload`)
- `assets/app.js` (render compact **"خطة النهارده"** card on Home + live updates on `hub:focus-updated`, `hub:flashcards-updated`, `hub:mistakes-updated`, `hub:quiz-updated`)
- `assets/styles.css`

### Implementation Spec
1. **Configurable Daily Focus Goal (`hub:focusGoal`):**
   - Default `60` min/day; presets `30`, `60`, `90`, `120`, `180` inside Pomodoro `سجل وقتي` and Home Focus card.
   - Show progress (`todayMinutes / goalMin`) and mark days meeting `daily[d].total >= goalMin` cleanly in the 180-day heatmap.
   - Sync `focusGoal` in JSON export/import and QR sync payloads.
2. **"خطة النهارده" (`HubReadiness.buildDailyPlan(...)`):**
   - Generate up to 3 prioritized, actionable tasks for today:
     1. **Spaced Recall:** If `HubFlashcards.getDueCount() > 0`, link to `#flashcards` (`مراجعة N بطاقة مستحقة اليوم`).
     2. **Urgent Exam Weak Spots:** Pick the subject with the lowest readiness or nearest upcoming exam (`schedule.calendar` / `coursesMeta`) that has open mistakes (`#mistakes/<subjectId>` sorted by exam frequency) or an unstudied core unit (`HubData.getTrackedUnits(subject)` / lecture).
     3. **Daily Focus Target:** Remaining minutes to reach `hub:focusGoal` (`كمّل N دقيقة تركيز للهدف اليومي`), launching Pomodoro/Stopwatch pre-selected to the priority subject.

### Verification Checklist (Feature A.3)
- [ ] Changing daily focus goal updates Home Focus progress, Pomodoro tracker, and heatmap goal markers immediately.
- [ ] Completing flashcards, studying a unit, or logging focus minutes updates **"خطة النهارده"** live without page reload.
- [ ] `focusGoal` round-trips cleanly in JSON backup and sync.

---

## Feature A.4 — Unified Notes Hub & Exam-Night Printable Cheat Sheet

### Goal
Give students one central place (**"ملاحظاتي"**) for lecture notes, saved PDF summaries (from A.1), and bookmarked files, plus an ink-friendly A4 printable revision sheet for exam night.

### Files to Create / Modify
- **Create:** `assets/notes.js` (`window.HubNotes`)
- **Modify:** `index.html` (load `assets/notes.js`, add `"ملاحظاتي"` quick access button in topbar or Home hero)
- **Modify:** `assets/app.js` (add compact inline `"ملاحظة"` toggle button on `.lec-card` / `.matrix-row`, mount unified Notes modal/view)
- **Modify:** `assets/quiz.js` (include `summaryNotes` and `lectureNotes` in JSON `exportProgress()` / `importProgress()` — excluded from QR payload to protect QR density)
- **Modify:** `assets/styles.css` (inline note popover/editor + `@media print` A4 cheat-sheet layout hiding chrome, navbars, and buttons)

### Implementation Spec
1. **Per-Lecture Personal Notes (`hub:lectureNotes`):**
   - Keyed by `${subjectId}:${unitOrLectureKey}` (`{ text, updatedAt }`) via `HubStorage`.
   - Compact note icon indicator on lecture/unit cards when non-empty.
2. **Unified Notes Drawer / Modal (`HubNotes.open(subjectId?)`):**
   - Filterable by subject (driven from `state.data.subjects` where `!subject.isVirtual`).
   - 3 tabs: `ملخصاتي المحفوظة` (`hub:summaryNotes`), `ملاحظات المحاضرات` (`hub:lectureNotes`), `الملفات المفضلة` (`hub:bookmarks`).
   - Search, edit, delete, and `"طباعة ورقة مراجعة"` action.
3. **Printable Exam-Night Sheet (`@media print`):**
   - Generates a clean, high-contrast black-on-white A4 printable layout for a selected subject combining: saved summaries + personal lecture notes + active high-yield mistakes (`examCount > 0` or `wrongCount >= 2`).
   - Calling `window.print()` prints only the cheat-sheet container while hiding `.topbar`, `.tabs-bar`, `.pomo-panel`, and modals.

### Verification Checklist (Feature A.4)
- [ ] Saving/editing a lecture note persists under `hub:<hubId>:lectureNotes` and survives reload.
- [ ] JSON export/import preserves both `hub:summaryNotes` and `hub:lectureNotes`; QR sync stays compact.
- [ ] Print preview renders clean RTL A4 typography without dark-mode ink waste or overlapping UI chrome.

---

## Feature A.5 — Offline-First PWA & Selective Subject Caching

### Goal
Let students install the hub on their phone/desktop and optionally cache a specific subject's PDFs/slides for offline studying on campus or transit without downloading all 233 MB of `files/` upfront.

### Files to Create / Modify
- **Create:** `manifest.webmanifest`
- **Create:** `sw.js` (root scope Service Worker, pure vanilla JS)
- **Modify:** `scripts/build.mjs` (inject/update cache version token or emit `assets/sw-manifest.json` listing core app shell + current hub JSON assets)
- **Modify:** `index.html` (`<link rel="manifest" href="manifest.webmanifest">` + SW registration guarded by `location.protocol !== "file:"`)
- **Modify:** `assets/app.js` (per-subject `"حفظ للأوفلاين"` Cache Storage manager in `subject-actions` / `subject-toolbar` + subtle offline status pill)
- **Modify:** `assets/styles.css`

### Implementation Spec
1. **App Shell & Versioned JSON Caching (`sw.js`):**
   - Cache core shell (`index.html`, `assets/*.css`, `assets/*.js`, `assets/pdfjs/*`, fonts) under `hub-shell-<buildVersion>`.
   - Stale-while-revalidate / cache-first for `?v=<buildVersion>` JSON assets (`subjects.json`, `schedule.json`, `exam-stats.json`, `glossary.json`, `questions/*.json`), deleting old `hub-shell-*` caches on `activate`.
   - Never cache external analytics requests (`googletagmanager.com`, `cloudflareinsights.com`).
2. **Selective Subject PDF Caching (`assets/app.js`):**
   - Inside each subject header/toolbar, add `"حفظ للأوفلاين"` button using `caches.open("hub-files-" + hubId)` to fetch and store that subject's files sequentially with a live progress counter (`تم حفظ X / Y ملف · N MB`) and a `"مسح الكاش"` toggle.
   - Display a subtle `"وضع الأوفلاين"` banner when `navigator.onLine === false`, highlighting which files are cached locally.
3. **Graceful `file://` Guard:**
   - Register `sw.js` only when `"serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")`.

### Verification Checklist (Feature A.5)
- [ ] Opening the site offline (via DevTools Offline toggle after first visit) loads Home, Schedule, Question Banks, Flashcards, and any selectively cached subject PDFs cleanly.
- [ ] Updating `__SITE_BUILD_VERSION__` evicts stale shell caches without breaking user `localStorage` (`HubStorage`).
- [ ] `node scripts/build.mjs --check` and `node scripts/check-pr.mjs` pass (add `manifest.webmanifest` / `sw.js` to tracked/allowed checks if needed).

---

## Final Phase A Review Gate

Before marking Phase A complete, verify:
1. `node scripts/build.mjs --fix`
2. `node scripts/build.mjs --check` (exits `0`)
3. `node scripts/check-pr.mjs` (exits `0`)
4. `node --check` on every new/modified `.js` and `.mjs` file (all exit `0`)
5. CSS brace balance check (`open === close`)
6. Browser verification across desktop & `375px` mobile in both light and `[data-theme="dark"]` modes covering A.1–A.5.
