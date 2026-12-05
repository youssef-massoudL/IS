# Pre-Phase A Fixes Plan — Retention, Hygiene & Architecture

**Workspace Root:** `d:\الكلية\Website project\site`  
**Active Hub ID:** `fcis-is-y3-t1-2026` (`data/hubs.json` → `data/hubs/fcis-is-y3-t1-2026/`)  
**Scope:** Complete these 7 foundational, retention, and data-hygiene fixes *before* rewriting and executing Phase A for upcoming features.

---

## Global Engineering Rules

1. **Zero Backend & Zero External CDNs:** Everything runs purely in the browser + Node build/PR scripts (`scripts/*.mjs`). Do not add npm runtime dependencies or external API calls.
2. **Respect `assets/hub-core.js`:**
   - **Storage:** NEVER call `localStorage` directly for hub state. Use `window.HubStorage.get/set/getJson/setJson/remove/keysWithPrefix` so all state stays scoped under `hub:<hubId>:*`.
   - **Data Loading:** NEVER hardcode `data/subjects.json` or `data/schedule.json`. Use `window.HubData` (or `scripts/hub-config.mjs` in Node scripts).
3. **Backward Compatibility:** Existing `hub:focusLog`, `hub:mistakes`, `hub:corrected`, `hub:flashcards`, `hub:mySection`, and older `HUB1:`/`HUB2:`/`HUB3:` sync or JSON backup payloads must continue to load cleanly without data loss.
4. **Security & DOM Safety:** Escape every dynamic string rendered into HTML with `esc(...)`.
5. **Style, Theme & RTL Consistency:** Support both light and `[data-theme="dark"]`, RTL Arabic layout (`dir="rtl"`), and mobile viewports (`375px` / `@media (max-width: 720px)`).
6. **Cache Busting & Verification After Every Fix:**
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

1. **Fix 1:** Daily Focus History (180 Days), Streaks, Heatmap & Stopwatch Mode
2. **Fix 2:** Sync & Backup Parity (`hub:focusLog` + `hub:mySection`)
3. **Fix 3:** Flashcards Daily New-Card Cap & `جديد` vs. `مستحق` Separation
4. **Fix 4:** Two-Pass Mistake Mastery (`correctStreak >= 2`) + MCQ Quality Linter
5. **Fix 5:** Wire Dead Home Widgets & Subject-Switch Guard
6. **Fix 6:** Data-Drive Subjects, Units, Sections & Community Links
7. **Fix 7:** Split Initial Payload & Fix `no-store` Caching

*(Order rationale: Fix 1 establishes the 180-day `hub:focusLog.daily` schema so Fix 2 can serialize/merge it; Fix 3 and Fix 4 stabilize active recall and MCQ data hygiene; Fix 5 resolves dead Home UI and unsafe navigation/session loss; Fix 6 removes hardcoded cohort assumptions from JS; Fix 7 splits the ~1.40 MB initial `data.js` payload once manifest/data loading paths from Fix 6 are unified.)*

---

## Fix 1 — Daily Focus History (180 Days), Streaks, Heatmap & Stopwatch Mode

### Goal
Track per-day, per-subject focus minutes (`180` days), render a GitHub-style focus heatmap with streaks and weekly trends in `سجل وقتي`, and add a **Stopwatch (Count-Up)** mode alongside Pomodoro countdowns.

### Files to Modify
- `assets/pomodoro.js`
- `assets/styles.css`
- `assets/app.js` (update Home focus/hero copy if needed for stopwatch state; already listens to `hub:focus-updated` & `hub:pomodoro-changed`)

### Implementation Spec

#### 1. `hub:focusLog` Schema (`180`-Day Retention)
Extend `readLog()`, `addFocusLog(minutes, subjectId)`, and `clearFocusLog()` in `assets/pomodoro.js`:
```json
{
  "totalMinutes": 245,
  "todayDate": "2026-12-04",
  "todayMinutes": 50,
  "sessionsCount": 6,
  "bySubject": { "database-2": 120, "system-analysis": 125 },
  "daily": {
    "2026-12-04": {
      "total": 50,
      "bySubject": { "database-2": 25, "system-analysis": 25 }
    }
  }
}
```
- **`normalizeLog(raw)`:**
  - Normalize `daily` as a plain object keyed by `YYYY-MM-DD`.
  - Support legacy numeric entries (`typeof entry === "number"` → `{ total: entry, bySubject: {} }`).
  - Prune entries older than **180 days** from `todayKey()` on write.
  - Keep `totalMinutes`, `todayDate`, `todayMinutes`, `sessionsCount`, and `bySubject` intact for existing callers (`getSummary()`, `renderHomeFocusSlot()`).
- **Analytics Helper (`HubPomodoro.getDailyStats({ days = 112 } = {})`):**
  - Return `{ daily, currentStreak, bestStreak, last7Total, prev7Total, trendPct }`:
    - `currentStreak`: consecutive days with `daily[d].total > 0` ending today (or yesterday if today is still `0`).
    - `bestStreak`: longest consecutive active run in `daily`.
    - `last7Total` vs. `prev7Total`: sum of the last 7 days vs. the preceding 7 days (guard divide-by-zero in `trendPct`).

#### 2. GitHub-Style Focus Heatmap & Streaks in `renderTrackerView()`
Inside the `tracker` (`سجل وقتي`) tab of `assets/pomodoro.js`:
- **Summary Strip:** `سلسلة الأيام: N يوم` (`أفضل سلسلة: M يوم`), plus `آخر 7 أيام: X` with delta vs. previous 7 days.
- **Heatmap Grid:** Last `16` weeks (`112` days) using CSS grid (`grid-auto-flow: column; grid-template-rows: repeat(7, 1fr);`) and 5 levels (`data-level="0..4"` for `0`, `1–24`, `25–59`, `60–119`, `120+` min), with `title` and `aria-label` per cell, styled for light and `[data-theme="dark"]` and responsive at `375px`.

#### 3. Stopwatch (Count-Up) Mode
- **State (`defaultState()` / `normalizeState()`):**
  - Allow `state.mode` ∈ `"focus" | "break" | "stopwatch"`.
  - Persist `state.elapsedMs` (accumulated ms across pauses) and `state.segmentStartAt` (epoch ms when running in stopwatch mode).
  - Add `elapsedMs()` helper returning `state.elapsedMs + (running ? Math.max(0, Date.now() - state.segmentStartAt) : 0)`.
- **UI & Lifecycle:**
  - In idle `renderSessionView()`, add mode toggle: **`بومودورو (مؤقت)`** vs. **`ساعة إيقاف (تصاعدي)`** (hide 15/25/45/60 preset chips in stopwatch mode).
  - `tick()` never auto-completes when `state.mode === "stopwatch"`.
  - `updateLive()` formats `elapsedMs()` into `[data-pomo-clock]` and `#pomo-top-time`.
  - `pauseSession()` freezes `state.elapsedMs = elapsedMs()` and clears `segmentStartAt`.
  - `canFinishEarly()` returns `elapsedMs() >= 60000` in stopwatch mode (`"إنهاء وحفظ الجلسة"`).
  - `finishSession()` sets `minutes = Math.max(1, Math.round(elapsedMs() / 60000))` and opens `renderCompletionView()` so stopwatch minutes save into `hub:focusLog` and the lecture checklist identically to Pomodoro.

### Verification Checklist (Fix 1)
- [ ] Completing Pomodoro or Stopwatch updates `hub:<hubId>:focusLog.daily["YYYY-MM-DD"]` and prunes `> 180` days.
- [ ] Stopwatch persists elapsed time across reloads in both `"running"` and `"paused"` states.
- [ ] Heatmap renders cleanly in light/dark themes and at `375px` width with zero horizontal overflow.

---

## Fix 2 — Sync & Backup Parity (`hub:focusLog` + `hub:mySection`)

### Goal
Include `hub:focusLog` and `hub:mySection` in `exportProgress()`, `importProgress()`, and QR/code sync (`buildSyncPayload()`, `applySyncData()`, `syncSummary()`).

### Files to Modify
- `assets/quiz.js`
- `assets/pomodoro.js` (listen/refresh on external `hub:focus-updated` or expose normalization helper)
- `assets/app.js` (listen for `hub:section-updated` to sync `#section-picker`, `state.section`, and home view)

### Implementation Spec
1. **Storage Keys (`assets/quiz.js`):**
   - `FOCUS_LOG_KEY = "hub:focusLog"`, `SECTION_KEY = "hub:mySection"`, `SECTION_PICKED_KEY = "hub:sectionPicked"`.
2. **JSON Export / Import (`exportProgress()` & `importProgress()`):**
   - Export `focusLog: store.getJson(FOCUS_LOG_KEY, null)` and `mySection: store.get(SECTION_KEY, null)`.
   - Accept backups containing only `focusLog` or `mySection` alongside existing fields.
   - Validate `focusLog` (plain object) and `mySection` (valid section ID), write via `store`, and dispatch `hub:focus-updated` and `hub:section-updated`.
3. **QR / Code Sync (`buildSyncPayload()`, `openSync()`, `applySyncData()`, `syncSummary()`):**
   - Include `mySection` and `compactFocusLog()` (retaining `totalMinutes`, `todayDate`, `todayMinutes`, `sessionsCount`, `bySubject`, and last `30` days of `daily`).
   - In `openSync()`, if `qrSvg(url)` still fails after dropping `data.flashcards`, also drop `data.focusLog.daily` and re-encode while keeping JSON export 100% lossless.
   - In `applySyncData(data, mode)`:
     - `"replace"` writes normalized incoming `focusLog`; `"merge"` merges `daily` per date (`Math.max` per subject and recomputed `total`), `bySubject` via `Math.max`, and takes `Math.max` for `totalMinutes`, `sessionsCount`, and `todayMinutes` (when `todayDate` matches).
     - Update `SECTION_KEY` + `SECTION_PICKED_KEY` and dispatch `hub:section-updated` and `hub:focus-updated`.
   - Include focus minutes and section in `syncSummary(data)` when present.

### Verification Checklist (Fix 2)
- [ ] Exported JSON includes `focusLog` (with `daily`) and `mySection`.
- [ ] Importing or syncing updates Pomodoro `سجل وقتي`, Home focus widget, and `#section-picker` immediately without reload.
- [ ] Legacy backups/codes without `focusLog` or `mySection` import cleanly; QR still renders with 180 days of focus logs + 200 flashcards.

---

## Fix 3 — Flashcards Daily New-Card Cap & `جديد` vs. `مستحق` Separation

### Goal
Cap daily **new** flashcards (default `20/day`, user-configurable) and separate **جديد** (never rated) from **مستحق** (previously rated and due now) so Day-1 users aren't hit with 1,900+ cards.

### Files to Modify
- `assets/flashcards.js`
- `assets/styles.css`
- `assets/app.js` (badge continues reading `window.HubFlashcards.getDueCount()`)

### Implementation Spec
1. **Storage Keys (`assets/flashcards.js`):**
   - `PREFS_KEY = "hub:flashcardsPrefs"` → `{ dailyNewCap: 20 }` (presets: `10`, `20`, `30`, `50`, `0` = بلا حد).
   - `DAILY_KEY = "hub:flashcardsDaily"` → `{ date: "YYYY-MM-DD", newIds: [] }`.
2. **Queue Logic (`filteredCards()` & `getDueCount()`):**
   - `isNewCard(card, reviews)`: `!review || !review.lastRatedAt`.
   - `isReviewDue(card, reviews, now)`: `Boolean(review && review.lastRatedAt > 0 && review.dueAt <= now)`.
   - In `"due"` scope: serve `isReviewDue` cards first (sorted by `dueAt` asc), then up to `Math.max(0, dailyNewCap - seenTodayCount)` new cards, then `sessionAgainIds` at the end.
   - In `rateCard(cardId, rating)`: check `wasNew` before saving; if `wasNew`, record `cardId` in `hub:flashcardsDaily.newIds` for `todayKey()`.
   - Update `getDueCount(subjectId)` to return `dueReviewCount + Math.min(newCount, remainingNewQuota)`.
3. **UI (`paint()` & `badgesMarkup()`):**
   - Toolbar stats show **`مستحق: X`** and **`جديد اليوم: Y / Cap`** separately, plus a compact `<select data-fc-pref="dailyNewCap">` control.
   - Badge each card **`جديد`** or **`مراجعة مستحقة`**.
   - When `"due"` queue is empty only because today's new-card cap was reached, show `"أنجزت حد البطاقات الجديدة لليوم!"` with `"زيادة حد اليوم (+10)"` and `"عرض كل البطاقات"` actions.

### Verification Checklist (Fix 3)
- [ ] Fresh user sees `20` cards in Day-1 `"due"` queue and `20` on the `البطاقات` badge (not `1947`).
- [ ] Rating 20 new cards triggers the daily-cap completion state; increasing the limit unlocks more new cards.
- [ ] Previously rated due cards (`dueAt <= now`) always appear in `مستحق` regardless of the daily new-card cap.

---

## Fix 4 — Two-Pass Mistake Mastery (`correctStreak >= 2`) + MCQ Quality Linter

### Goal
Require `correctStreak >= 2` before moving hard mistakes into `تصحيح`, and enforce MCQ formatting quality automatically in `scripts/check-pr.mjs`.

### Files to Modify
- `assets/quiz.js`
- `assets/styles.css`
- `scripts/check-pr.mjs`
- `data/hubs/<hubId>/questions/*.json` (clean any existing violations found during audit)

### Implementation Spec
1. **Two-Pass Mastery (`assets/quiz.js`):**
   - Helper `isHardMistake(entry, question)`: `(Number(entry && entry.wrongCount) || 1) >= 2 || (question && question.difficulty === "hard")`.
   - `recordWrong()`: reset `correctStreak: 0`.
   - `recordCorrect(question)`:
     - Let `needed = isHardMistake(existing, question) ? 2 : 1`.
     - Increment `nextStreak = (Number(existing.correctStreak) || 0) + 1`.
     - If `nextStreak < needed`: persist `existing.correctStreak = nextStreak` on `mistakes[question.id]` and return `{ moved: false, streak: nextStreak, needed }`.
     - Else: move to `corrected[question.id]`, remove from `mistakes`, and return `{ moved: true, streak: nextStreak, needed }`.
   - Update `retry-single-answer`, `finishSession()` (`ui.mastered`), `renderMistakeCard()` (`1/2 نحو التصحيح` chip + `"إجابة صحيحة (1/2) — أجب صحيحًا مرة أخرى لنقله إلى تصحيح."` feedback), and `mergeMistakes()` (`correctStreak` preservation).
2. **MCQ Quality Linter (`checkQuestionBanks()` in `scripts/check-pr.mjs`):**
   - Scan every hub's `questions/*.json` and report exact `file:id` errors for:
     1. Unbalanced LaTeX delimiters (`$$...$$`, single `$...$` ignoring `\$`, `\(...\)`, `\[...\]`, and unmatched `{`/`}` inside math segments ignoring `\{`/`\}`).
     2. Any option string with `String(opt).trim().length > 240`.
     3. Merged exam blocks matching `/•\s*20\d{2}\b/` in `q`, `options`, or `explanation`.
   - Run an initial audit across all 1,947 existing questions, fix any flagged entries in `questions/*.json`, and run `node scripts/build.mjs --fix`.

### Verification Checklist (Fix 4)
- [ ] Non-hard mistakes (`wrongCount === 1`) move to `تصحيح` in 1 correct answer; hard mistakes (`wrongCount >= 2` or `difficulty === "hard"`) require 2 consecutive correct answers (`1/2` → `تصحيح`), resetting to `0` if missed again.
- [ ] `node scripts/check-pr.mjs` exits `0` on the clean repo and fails with `file:id` on unbalanced LaTeX, options `> 240` chars, or `"• 2025"` blocks.

---

## Fix 5 — Wire Dead Home Widgets & Subject-Switch Guard

### Goal
Eliminate dead/orphaned Home widgets (`renderHomeTasksSlot`, `renderHomeLecturesCard`, `[data-home-lectures-toggle]`) and prevent accidental loss of active quiz or timer sessions when switching subjects or navigating.

### Files to Modify
- `assets/app.js`
- `assets/quiz.js`
- `assets/pomodoro.js`
- `assets/styles.css`

### Implementation Spec
1. **Wire Home Widgets (`assets/app.js`):**
   - Currently `renderHomeTasksSlot(focusSubjectIds)` (~L3317), `renderHomeLecturesCard(items, focusSubjectIds)` (~L3328), and the `[data-home-lectures-toggle]` click handler (~L4029) exist without being rendered inside `renderHome()` (~L3597).
   - Wire `renderHomeTasksSlot` and `renderHomeLecturesCard` into `renderHome()` cleanly using `focusSubjectIds` derived from `sched` (`today` + `tomorrow` entries) and recent lecture items from `homeRecentLectureItems()` (or if any sub-widget is intentionally retired, remove the dead function and dead handler cleanly — decide explicitly and keep zero dead code).
   - Verify layout spacing in `.home-page` / `.home-grid` on desktop and `375px` mobile.
2. **Active Exam & Subject-Switch Guard (`assets/quiz.js` + `assets/app.js`):**
   - Expose `HubQuiz.hasActiveSession()` returning `Boolean(ui.screen === "exam" && ui.session && Object.keys(ui.session.answers || {}).length >= 0)`.
   - In `route()` (`assets/app.js`), when `window.HubQuiz?.hasActiveSession?.()` is `true` and the user navigates away from `#practice` / `#mistakes` (or switches to `#practice/<otherSubject>`), prompt confirmation (`"لديك اختبار قيد التقدم. هل تريد مغادرته وفقدان الإجابات غير المحفوظة؟"`) or restore the previous hash on cancel instead of silently calling `window.HubQuiz?.reset()`.
   - Add a `beforeunload` guard in `assets/quiz.js` when an exam session is active (`ui.screen === "exam" && ui.session`).
   - In `assets/pomodoro.js` `openForSubject()`, when `state.status !== "idle"` and `subject.id !== state.subjectId`, show a subtle inline notice in the panel (`"جلسة نشطة حالياً لمادة X — أكملها أو أعد ضبطها أولاً"`) so the user understands why the subject didn't silently change.

### Verification Checklist (Fix 5)
- [ ] Every Home widget and click handler (`data-home-lectures-toggle`, `home-tasks-slot`, `home-lectures`) is either visibly wired and interactive or removed with zero dead functions.
- [ ] Navigating away or clicking another mode/subject during an active exam prompts confirmation and preserves the exam if cancelled.

---

## Fix 6 — Data-Drive Subjects, Units, Sections & Community Links

### Goal
Remove hardcoded cohort-specific IDs (`computer-networks`, `atwan-ch*`, `mahfouz-ch*`, `midterm-revision`, sections `1..11`, and Telegram/WhatsApp URLs) from JS so adding a new subject or cohort hub in `data/hubs.json` requires zero code edits.

### Files to Modify
- `data/hubs/fcis-is-y3-t1-2026/subjects.json`
- `data/hubs/fcis-is-y3-t1-2026/schedule.json`
- `assets/hub-core.js`
- `assets/app.js`
- `assets/readiness.js`
- `assets/quiz.js`
- `assets/flashcards.js`
- `scripts/check-pr.mjs` (validate `communityLinks` URLs & hub config schema)

### Implementation Spec
1. **Manifest-Driven Units & Tracks (`subjects.json` + `HubData`):**
   - Move `NETWORK_STUDY_ITEMS`, `atwanUnits`/`mahfouzUnits`, `HOME_NETWORK_UNITS`, `HOME_NETWORK_TRACKED`, and `NETWORK_CORE_UNITS` out of `assets/app.js` and `assets/readiness.js` into `subjects.json` on the subject entry:
     - `layout: "units"` (instead of `subject.id === "computer-networks"`)
     - `unitNoun: "فصل"`
     - `tracks: [{ id, title, sub, units: [{ id, badge, title, sub, studyLabel, inExam, trackStudy }] }]`
   - Expose `HubData.getSubjectUnits(subject)` and `HubData.getTrackedUnits(subject)` in `assets/hub-core.js` so `app.js` and `readiness.js` share one source of truth.
2. **Virtual / Non-Study Subject Flag:**
   - Mark `midterm-revision` with `"isVirtual": true` (or `"excludeFromStudy": true`) in `subjects.json` and filter on `!subject.isVirtual` instead of `subject.id !== "midterm-revision"` across `app.js`, `quiz.js`, `readiness.js`, `flashcards.js`, and `hub-core.js`.
3. **Manifest-Driven Sections & Community Links:**
   - Read available section IDs/range from `schedule.sections` / `subjects.sectionsCount` (defaulting safely to `1..11` when omitted) instead of hardcoding `1..11` in `app.js`.
   - Move Telegram/WhatsApp footer links (`assets/app.js:4969-4981`) into `subjects.json` (`communityLinks: [{ id, kind, label, url }]`), rendered dynamically with `esc(...)` and validated by `scripts/check-pr.mjs`.

### Verification Checklist (Fix 6)
- [ ] Zero hardcoded `atwan-ch*`, `mahfouz-ch*`, `computer-networks`, `midterm-revision`, `1..11`, or social URLs remain in `assets/*.js`.
- [ ] Computer Networks hub (`renderNetworksHub`), Readiness, Home, Pomodoro checklist, and Footer render identically before and after data-driving.

---

## Fix 7 — Split Initial Payload & Fix `no-store` Caching

### Goal
Shrink the initial `assets/data.js` bundle (~1.40 MB currently because all 5 question banks and `exam-stats.json` are embedded upfront) and stop bypassing HTTP cache with `{ cache: "no-store" }` on every static JSON fetch.

### Files to Modify
- `scripts/build.mjs`
- `assets/hub-core.js`
- `assets/app.js`
- `assets/quiz.js`
- `assets/flashcards.js`
- `assets/readiness.js`
- `index.html`

### Implementation Spec
1. **Slim Initial `assets/data.js` (`scripts/build.mjs`):**
   - Embed only lightweight bootstrap globals in `assets/data.js`:
     - `window.__SITE_HUB_ID__`
     - `window.__SITE_HUBS__`
     - `window.__SITE_BUILD_VERSION__` (deterministic hash or build timestamp string)
     - `window.__SITE_DATA__` (subjects manifest)
     - `window.__SITE_SCHEDULE__` (schedule)
   - Stop embedding full `window.__SITE_QUESTIONS__` (~980 KB) and `window.__SITE_EXAM_STATS__` into `assets/data.js` on HTTP origins (optionally emit per-bank `.js` fallback scripts only if `file://` offline compatibility is required, or load via `fetch` on HTTP and warn gracefully on `file://`).
2. **On-Demand Question & Stats Loading (`assets/hub-core.js` + callers):**
   - Cache loaded JSON in-memory per hub inside `HubData` (`questionsCache[hubId][subjectId]`, `examStatsCache[hubId]`, `glossaryCache[hubId]`).
   - Add `HubData.loadSubjectQuestions(hubId, subjectId)` and keep `HubData.loadQuestions(hubId, subjects)` fetching in parallel with deduplicated in-flight promises.
   - Defer loading question banks + `exam-stats.json` until needed:
     - Home page & lecture pages load `exam-stats.json` lazily (or in idle callback) for Readiness without blocking initial boot.
     - `#practice`, `#mistakes`, `#flashcards`, or question search trigger `ensureQuestionsLoaded(subjectId?)` with a lightweight loading state before mounting `HubQuiz` / `HubFlashcards`.
3. **Versioned Cacheable Fetches (`assets/hub-core.js`):**
   - Replace `{ cache: "no-store" }` with versioned URLs (`?v=${encodeURIComponent(window.__SITE_BUILD_VERSION__ || "dev")}`) and `{ cache: "default" }` (keeping `data/hubs.json` lightweight with standard revalidation) so browsers reuse cached question banks and manifests across reloads while invalidating automatically on every new build.

### Verification Checklist (Fix 7)
- [ ] `assets/data.js` size drops from ~1.40 MB to `< 180 KB` (manifest + schedule only).
- [ ] Initial Home load fetches zero question banks unless user opens `امتحني` / `أخطائي` / `البطاقات` / question search.
- [ ] Repeat visits serve versioned JSON assets from HTTP cache (no `cache: "no-store"` in `assets/hub-core.js`), and bumping `build.mjs` invalidates stale JSON cleanly.
- [ ] `node scripts/build.mjs --check` and `node scripts/check-pr.mjs` exit `0`.
