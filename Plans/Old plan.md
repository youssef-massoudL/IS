# Phase 1 Implementation Plan — Client-Side & Build-Time Study Loop

**Workspace Root:** `d:\الكلية\Website project\site`  
**Target Builder:** DeepSeek v4  
**Reviewer:** Antigravity (after each feature or at Phase 1 completion)  
**Active Hub ID:** `fcis-is-y3-t1-2026` (`data/hubs.json` → `data/hubs/fcis-is-y3-t1-2026/`)

---

## Global Engineering Rules (Read Before Writing Any Code)

1. **Zero Backend & Zero External CDNs:** Everything in Phase 1 runs purely in the browser + Node build scripts (`scripts/*.mjs`). Do not add npm runtime dependencies or external API calls.
2. **Respect the Two Scaling Habits (`assets/hub-core.js`):**
   - **Storage:** NEVER call `localStorage` directly for hub state. Use `window.HubStorage.get/set/getJson/setJson/remove/keysWithPrefix` so all state stays scoped under `hub:<hubId>:*`.
   - **Data Loading:** NEVER hardcode `data/subjects.json` or `data/schedule.json`. Use `window.HubData` (or `scripts/hub-config.mjs` in Node scripts).
3. **Zero Regressions on Live UI:** Keep existing routes, `امتحني`, `أخطائي`, `تصحيح`, `Pomodoro`, `matrix/classic` views, and existing exported JSON/QR sync payloads 100% backward-compatible.
4. **Security & DOM Safety:**
   - Escape every dynamic string rendered into HTML using `esc(...)`.
   - Do not use `eval`, `new Function`, or unsanitized `innerHTML` with PDF text.
5. **Style & RTL Consistency:**
   - Match `assets/styles.css` CSS custom properties (`--accent`, `--surface`, `--surface-2`, `--border`, `--text`, `--text-soft`, `--palette-indigo`, `--palette-teal`, `--palette-sage`, `--palette-flower`) and support both light and `[data-theme="dark"]` modes and mobile breakpoints (`@media (max-width: 720px)` / `860px`).
6. **Cache Busting & Verification After Every Feature:**
   - Bump `?v=20261203b` (or newer) on any edited JS/CSS `<script>`/`<link>` in `index.html`.
   - Run:
     ```powershell
     node scripts/build.mjs --fix
     node scripts/build.mjs --check
     node scripts/check-pr.mjs
     node --check assets/*.js scripts/*.mjs
     ```

---

## Execution Order (Build Feature-by-Feature, Verify Each Before Moving On)

1. **Feature 1.1:** Deterministic Exam-Frequency Ranker (`امتحني` & `أخطائي` — Past Exams Only)
2. **Feature 1.2:** Smart "Exam Readiness" & Revision Planner
3. **Feature 1.3:** Spaced Repetition / Flashcard Mode
4. **Feature 1.4:** Custom Lectures Summarizer (Website Files Only — Deterministic PDF Scraper)
5. **Feature 1.5:** Study Wrapped / Weekly Progress Card (Shareable PNG)

*(Order rationale: Feature 1.1 produces `exam-stats.json`, which directly powers Feature 1.2 readiness weights, Feature 1.3 card badges, and Feature 1.4 high-yield bullet highlighting.)*

---

## Feature 1.1 — Deterministic Exam-Frequency Ranker (`امتحني` & `أخطائي`)

### Goal
Compute how often each question and topic appeared in **verified past exams** (Midterms, Finals, Oral/Practical exams)—**explicitly excluding general Q&A / book question files**—and use those percentages to rank mistakes in `أخطائي` and filter high-yield questions in `امتحني`.

### Files to Create / Modify
- **Create:** `scripts/build-exam-stats.mjs`
- **Create (generated):** `data/hubs/fcis-is-y3-t1-2026/exam-stats.json`
- **Modify:** `data/hubs/fcis-is-y3-t1-2026/subjects.json` (tag verified past-exam PDFs with `"isPastExam": true` and `"examLabel": "..."`)
- **Modify:** `scripts/hub-config.mjs` (add `examStatsPath` and `glossaryPath` to `resolveHubPaths`)
- **Modify:** `scripts/build.mjs` (validate & embed `window.__SITE_EXAM_STATS__` into `assets/data.js`)
- **Modify:** `scripts/check-pr.mjs` (validate `exam-stats.json` if present)
- **Modify:** `assets/hub-core.js` (add `HubData.loadExamStats(hubId)`)
- **Modify:** `assets/quiz.js`, `assets/styles.css`

### Implementation Spec

#### A. Past-Exam Source Classification (Exams Only, NOT Q&A)
1. In `data/hubs/fcis-is-y3-t1-2026/subjects.json`, add `"isPastExam": true` and `"examLabel"` ONLY on genuine exam papers/compilations (do **not** tag `book-questions.pdf`, `q-and-a-d-ahmed-atwan-book.pdf`, `information-theory-question-bank*.pdf`, or generic study guides):
   - Verified past-exam PDFs already in `files/`:
     - `database-2`: `database-previous-exam-questions-first-6-lectures-midterm-youssef.pdf`, `الاسئلة-اللي-جات-ف-امتحانات-السنين-اللي-فاتت-على-الجزء-المقرر-علينا.pdf`, `مراجعة-الأسئلة-المتكررة-is313p-database-system-ii-3.pdf`
     - `research-methods`: `research-methods-previous-exam-questions-first-4-lectures-midterm.pdf`, `research-1-to-4-exam-questions-byamr-hesmam.pdf`
     - `system-analysis`: `previous-exam-questions-first-5-lectures-midterm-youssef-nageh.pdf`, `system-analysis-logical-design-is312p-solved-exams-1.pdf`, `mid-and-oral-solved-system-analysis.pdf`
2. Also parse explicit exam tags inside `questions/*.json` (currently `research-methods.json` has `[Source: Final 2026 Q10]`, etc.):
   - Match `/\[Source:\s*((?:Final|Midterm|Oral|Practical)[^\]]*?)(?:\s+Q\d+)?\s*\]/i` as distinct exam sources.
   - Explicitly **ignore** `[Source: Quizzes ...]`, `[Source: Sheet ...]`, or untagged Q&A items when counting `totalExams`.
3. **Graceful Zero-Exam Handling:** Subjects that currently have `totalExams === 0` (e.g. `computer-networks`, `information-theory` until real past exams are tagged) must store `totalExams: 0` cleanly—never produce `NaN%` or `0/0` badges in the UI!

#### B. Build Script (`scripts/build-exam-stats.mjs`)
1. Resolve active hub via `resolveHubPaths(SITE)` from `scripts/hub-config.mjs`.
2. **CRITICAL — `pdf.min.js` Worker Setup in Node.js:**
   Before calling `pdfjs.getDocument(...)` in Node, you **must** point `workerSrc` to the repo's `.min.js` worker via `pathToFileURL` (otherwise Node throws `Cannot find module '.../pdf.worker.mjs'`):
   ```js
   import { pathToFileURL } from "node:url";
   const pdfjs = await import(pathToFileURL(path.join(SITE, "assets/pdfjs/pdf.min.js")).href);
   pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(path.join(SITE, "assets/pdfjs/pdf.worker.min.js")).href;
   const doc = await pdfjs.getDocument({ data: new Uint8Array(fs.readFileSync(pdfPath)), useSystemFonts: true, disableFontFace: true }).promise;
   ```
3. Split extracted PDF text per exam source into normalized question chunks (`normalizeText`: strip `[Source: ...]`, blank placeholders `___` / `....`, option prefixes `a)/b)/c)/d)`, punctuation, lowercase, `normalizeAr`).
4. For each question `q` in `data/hubs/<hubId>/questions/*.json`:
   - Match `q.q` against each distinct past exam source using token-set / bigram Jaccard + TF-IDF cosine similarity (threshold `>= 0.72` for exact/near-identical question match, plus explicit `[Source: Final/Midterm ...]` tag match).
   - Compute:
     - `examCount`: number of distinct past exams containing this question
     - `totalExams`: total distinct past exams indexed for `q.subjectId`
     - `questionExamPct`: `totalExams > 0 ? Math.round((examCount / totalExams) * 100) : 0`
     - `examSources`: `string[]` (e.g. `["Final 2026", "Midterm 2025"]`)
   - Compute per-lecture/topic weight across all past-exam questions for each subject:
     - `topicExamPct`: `%` of matched past-exam questions in that subject belonging to `q.lecture`
     - `highYieldKeywords`: top weighted exam terms per `subjectId` (used by Feature 1.4).
5. Write `data/hubs/<hubId>/exam-stats.json` deterministically (sorted keys) with shape:
   ```json
   {
     "generatedAt": "2026-12-03",
     "subjects": { "<subjectId>": { "totalExams": 3, "examLabels": ["..."], "lecturePct": { "1": 25 }, "highYieldKeywords": ["..."] } },
     "questions": { "<questionId>": { "examCount": 2, "totalExams": 3, "questionExamPct": 67, "topicExamPct": 25, "examSources": ["..."] } }
   }
   ```
6. Update `scripts/build.mjs` to embed `window.__SITE_EXAM_STATS__ = ...;` into `assets/data.js`, and add `HubData.loadExamStats(hubId)` in `assets/hub-core.js`.

#### C. UI Changes (`assets/quiz.js` + `assets/styles.css`)
1. Accept `examStats` in `HubQuiz.init({ banks, subjects, examStats })` (passed from `assets/app.js` via `await window.HubData.loadExamStats()`).
2. **`أخطائي` (Mistakes Tab):**
   - Add `ui.mistakesSort = "recent" | "exam-freq"` (default `"recent"`).
   - Render sort pills next to the filters/tools bar:
     - `الأحدث`
     - `الأكثر تكراراً في الامتحانات`
   - When `ui.mistakesSort === "exam-freq"`, sort `currentMistakeViewEntries()` by:
     1. `questionExamPct` desc
     2. `topicExamPct` desc
     3. `entry.wrongCount` desc *(note: exact property name on `mistakeEntries()` is `wrongCount`, NOT `count`!)*
     4. `String(b.lastAt).localeCompare(String(a.lastAt))`
   - **CRITICAL — Preserve Sort Order in `startFromMistakes()`:**
     In `assets/quiz.js:1392`, `startSession()` runs `if (config.shuffle) pool = shuffle(pool);`. When launching from `أخطائي` with `ui.mistakesSort === "exam-freq"`, pass `{ shuffle: false }` in `startSession("mistakes", ...)` so the exam-frequency priority order is NOT scrambled!
   - On each mistake card (only when `totalExams > 0` and `questionExamPct > 0` or `topicExamPct >= 15`), render compact badge(s):
     - `تكرر في {examCount}/{totalExams} امتحانات ({questionExamPct}%)`
     - `موضوعه {topicExamPct}% من الامتحان`
3. **`امتحني` (Quiz Builder):**
   - Add `examsOnly: false` to `defaultConfig()`.
   - Add toggle/chip in `builderCard()`: **"نطاق المصادر"** (`كل الأسئلة` vs `أسئلة الامتحانات السابقة فقط`).
   - When `ui.config.examsOnly` is true, `poolFor()` filters to questions with `examCount > 0` and sorts by `questionExamPct` desc → `topicExamPct` desc (and if `pool.length === 0`, shows a clear Arabic empty note: `"لا توجد أسئلة امتحانات سابقة مسجلة لهذه المادة حالياً"`).

### Verification Checklist (Feature 1.1)
- [ ] `node scripts/build-exam-stats.mjs` runs cleanly in Node using `assets/pdfjs/pdf.min.js` + `pdf.worker.min.js` without worker errors.
- [ ] General Q&A files (`book-questions.pdf`, `q-and-a-*`, generic question banks) are **not** included in `totalExams`.
- [ ] Subjects with `totalExams === 0` show zero `NaN` or `0/0` badges.
- [ ] In `أخطائي`, toggling `الأكثر تكراراً في الامتحانات` reorders cards by `questionExamPct` → `topicExamPct` → `wrongCount`, and `"امتحن في أخطاء التبويب الحالي"` keeps that exact order (does not shuffle).
- [ ] `node scripts/build.mjs --check` & `node scripts/check-pr.mjs` pass.

---

## Feature 1.2 — Smart "Exam Readiness" & Revision Planner

### Goal
Connect **Exam Countdown** (`schedule.json`), **Studied Materials** (`hub:studied`), **Quiz Mastery & Mistakes** (`hub:mistakes`, `hub:corrected`, `hub:quizHistory`), and **Exam Topic Weights** (`exam-stats.json` from 1.1) into an actionable per-subject readiness score and 1-click study launcher.

### Files to Create / Modify
- **Create:** `assets/readiness.js` (`window.HubReadiness`)
- **Modify:** `index.html` (load `assets/readiness.js` before `assets/app.js`)
- **Modify:** `assets/pomodoro.js` (expose `openForSubject(subjectId, { durationMin, autoStart })` on `window.HubPomodoro`)
- **Modify:** `assets/quiz.js` (make `renderMistakes(container, options)` accept optional `{ subjectId, sort }` to pre-select subject tab and `"exam-freq"` sort)
- **Modify:** `assets/app.js` (support `#mistakes/<subjectId>` in `route()` & `renderMistakes()`, render readiness card inside `renderSubject()` and compact overview inside `renderHome()`)
- **Modify:** `assets/styles.css`

### Implementation Spec
1. **Pomodoro Helper (`assets/pomodoro.js`):**
   - Add `openForSubject(subjectId, { durationMin = 25, autoStart = false } = {})` to `window.HubPomodoro`:
     - If `state.status === "idle"`, set `state.subjectId = subjectById(subjectId)?.id || state.subjectId`, set `state.focusDurationMin = durationMin`, `state.durationMin = durationMin`, `state.remainingMs = durationMin * 60000`, save state.
     - Switch `panelTab = "timer"`, open the panel (`panelOpen = true`), optionally call `startTimer()` if `autoStart`, and `renderAll()`.
2. **Deep-Link Support for `#mistakes/<subjectId>` (`assets/app.js` + `assets/quiz.js`):**
   - In `assets/app.js` `route()` (`parsed.subjectId === "mistakes"`), store `state.mistakesSubject = parsed.sectionId || null` and `state.mistakesSort = null` (or pass via `openMistakesForSubject(subjectId, sort)`).
   - In `assets/quiz.js` `renderMistakes(container, options)`: if `options && options.subjectId`, set `ui.mistakesSubject = options.subjectId`; if `options && options.sort`, set `ui.mistakesSort = options.sort`.
3. **Readiness Calculation (`HubReadiness.computeSubject(subject, schedule, examStats)`):**
   - **File Coverage (45% weight):** Ratio of studied core items (`lectures` + `midterm-revision` items checked in `HubStorage.getJson("hub:studied", {})`) to total core items in that subject (guard divide-by-zero).
   - **Quiz Accuracy & Volume (35% weight):** Derived from `HubStorage.getJson("hub:quizHistory", [])` filtered to `entry.subjectId === subject.id` (use average recent percent scaled smoothly; `0` if no attempts).
   - **Mistakes Resolution (20% weight):** Let `active` = active mistakes for `subject.id`, `fixed` = corrected mistakes for `subject.id`. If `active + fixed === 0`, score `100%` of this slice *only when* quiz history exists, else `0%`; otherwise `fixed / (active + fixed)`.
   - **Days Remaining:** Compute from `schedule.calendar` (`practical-oral` / `final-exams` upcoming `startDate`, or `coursesMeta[subject.id].examDate` if defined).
   - **Next Action Priority (`nextAction`):**
     1. If `highYieldMistakes > 0` (mistakes with `questionExamPct > 0` or `topicExamPct >= 20`): `{ type: "mistakes", label: "راجع أخطاء الامتحانات المتكررة", subjectId, sort: "exam-freq" }`
     2. Else if `activeMistakes > 0`: `{ type: "mistakes", label: "راجع أخطاء المادة", subjectId, sort: "recent" }`
     3. Else if an unstudied lecture exists: `{ type: "lecture", label: "استكمل المحاضرة " + lecNum, subjectId, lecture: lecNum }`
     4. Else: `{ type: "quiz", label: "اختبر نفسك (محاكاة امتحان)", subjectId }`
4. **UI Hooks:**
   - **Subject Page (`renderSubject()` in `assets/app.js`):** Render `<section class="readiness-card">` right below `renderFinalBlueprint(subject)` showing:
     - Readiness progress ring/bar (`% جاهزية المادة`)
     - 3 compact pills: `المذاكرة X/Y`, `أخطاء مفتوحة N`, `متبقي D يوم`
     - Primary button: **"ابدأ جلسة 25 دقيقة على نقاط ضعفك"** → calls `window.HubPomodoro.openForSubject(subject.id, { durationMin: 25, autoStart: false })` and triggers `nextAction`.
   - **Home Page (`renderHome()`):** Add compact per-subject readiness mini-bars card (`تقدم المواد`).
5. **Live Reactivity:** Re-render readiness on `hub:mistakes-updated`, `hub:quiz-updated`, `hub:focus-updated`, and when studied checkboxes toggle.

### Verification Checklist (Feature 1.2)
- [ ] Marking a lecture as studied or fixing a mistake updates the subject readiness `%` live.
- [ ] Clicking `"ابدأ جلسة 25 دقيقة على نقاط ضعفك"` opens Pomodoro pre-selected to that subject AND navigates to `#mistakes/<subjectId>` (sorted by exam frequency) or next unstudied lecture.
- [ ] Clean starter state (no `NaN`, no crashes) when `hub:studied`, `hub:quizHistory`, and `hub:mistakes` are all empty.

---

## Feature 1.3 — Spaced Repetition / Flashcard Mode

### Goal
Turn existing `questions/*.json` banks (and custom cards saved from the Summarizer in 1.4) into an SM-2 spaced-repetition flashcard deck scoped per hub via `HubStorage`.

### Files to Create / Modify
- **Create:** `assets/flashcards.js` (`window.HubFlashcards`)
- **Modify:** `index.html` (load `assets/flashcards.js` before `assets/app.js`)
- **Modify:** `assets/app.js`:
  - Add `"flashcards"` as a 3rd subtab inside `examSubtabsHtml(active)` (`#flashcards` — `"بطاقات المراجعة"`) + `syncFlashcardsBadge()` showing today's due count.
  - Update `activeTopMode()` (`assets/app.js:2988`) so `state.feature === "flashcards"` activates the `"exam"` topbar tab (`امتحني`).
  - Add `parsed.subjectId === "flashcards"` handling in `route()` (supporting `#flashcards` and `#flashcards/<subjectId>`) and `renderFlashcards()` in `render()`.
- **Modify:** `assets/quiz.js` (include flashcards in JSON export/import and safely bounded QR sync)
- **Modify:** `assets/styles.css`

### Implementation Spec
1. **Storage Schema (via `HubStorage`):**
   - `hub:flashcards` → `{ [cardId]: { dueAt: number, intervalDays: number, ease: number, reps: number, lapses: number, lastRatedAt: number } }`
   - `hub:flashcardsCustom` → `Array<{ id, subjectId, lecture, front, back, sourceTitle, page, createdAt }>`
2. **SM-2 Scheduling (`rateCard(cardId, rating)` where `rating ∈ {"again", "hard", "good", "easy"}`):**
   - `"again"`: `reps = 0`, `lapses += 1`, `intervalDays = 0`, `dueAt = Date.now() + 10 * 60 * 1000`, `ease = Math.max(1.3, ease - 0.2)` (and re-insert card later in current session queue)
   - `"hard"`: `intervalDays = reps === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.2))`, `reps += 1`, `ease = Math.max(1.3, ease - 0.15)`
   - `"good"`: `intervalDays = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(intervalDays * ease)`, `reps += 1`
   - `"easy"`: `intervalDays = reps === 0 ? 3 : Math.round(intervalDays * ease * 1.35)`, `reps += 1`, `ease = Math.min(2.8, ease + 0.15)`
   - Dispatch `window.dispatchEvent(new CustomEvent("hub:flashcards-updated"))` on every save.
3. **Deck Filtering & Queue:**
   - Filters: Subject (`كل المواد` or specific subject), Lecture, Deck Scope (`المستحقة اليوم فقط` / `بطاقات الامتحانات المتكررة` / `بطاقاتي المخصصة` / `كل البطاقات`).
4. **Card Flip UX:**
   - **Front:** Question / prompt + subject accent + lecture chip + optional `تكرر في الامتحانات` badge (from `exam-stats.json`).
   - **Back:** Correct option/answer + `explanation` + 4 rating buttons showing next interval preview (`أعده الآن` · `1 يوم` · `3 أيام` · `6 أيام`).
   - **Keyboard Shortcuts:** `Space` / `Enter` to flip, `1`–`4` to rate (only when `state.feature === "flashcards"` and focus is not inside `<input>`/`<textarea>`/`<select>`).
5. **CRITICAL — QR Sync Size Guard (`assets/quiz.js`):**
   - `exportProgress()` / `importProgress()` (JSON file): include **full** `flashcards` and `flashcardsCustom` (backward-compatible when missing in older JSON backups).
   - `buildSyncPayload()` (QR code): `qrSvg()` fails if payload exceeds ~2.9 KB. Only include at most `MAX_SYNC_FLASHCARDS = 40` most recently rated entries in compact form (and skip flashcards from QR payload if `qrSvg()` would overflow), while keeping JSON export/import 100% lossless!
6. **Public API (`window.HubFlashcards`):**
   - `init({ banks, subjects, examStats })`
   - `render(container, options)`
   - `addCustomCards(cardsArray)` (deduplicates by `id` or normalized `front` text; returns `{ added, total }`)
   - `getDueCount(subjectId?)`

### Verification Checklist (Feature 1.3)
- [ ] `#flashcards` opens cleanly under the `امتحني` mode switcher with 3 subtabs (`تدريب وامتحان` · `بنك أخطائي` · `بطاقات المراجعة`).
- [ ] Rating cards persists to `hub:<hubId>:flashcards` and updates the due-count badge immediately.
- [ ] `exportProgress()` / `importProgress()` preserve full flashcards + custom cards; QR code still renders reliably even with 200+ reviewed flashcards.

---

## Feature 1.4 — Custom Lectures Summarizer (Website Files Only — Deterministic PDF Scraper)

### Goal
Allow students to build **custom, structured study summaries strictly from the website's own verified PDFs** (zero user file uploads), using `assets/pdfjs/pdf.min.js` + deterministic structural extraction, bilingual glossary tagging, cross-linked question explanations, and exam-topic highlighting.

### Files to Create / Modify
- **Create:** `assets/summarizer.js` (`window.HubSummarizer`)
- **Create:** `data/hubs/fcis-is-y3-t1-2026/glossary.json` (curated EN → AR key terms per subject, ~120–250 core terms across all 5 subjects)
- **Create (optional maintainer script):** `scripts/build-ocr.mjs` (helper script documenting/loading optional `data/hubs/<hubId>/ocr/<fileId>.json` sidecars if scanned PDFs are pre-OCR'd later)
- **Modify:** `scripts/build.mjs` (embed `window.__SITE_GLOSSARY__` if present)
- **Modify:** `scripts/check-pr.mjs` (validate `glossary.json`)
- **Modify:** `assets/hub-core.js` (add `HubData.loadGlossary(hubId)`)
- **Modify:** `index.html` (load `assets/summarizer.js` + add `"لخّص المحاضرة"` button `#modal-summarize` inside `#modal .modal-actions`)
- **Modify:** `assets/app.js`:
  - Expose `window.HubPdf = { loadPdfJs }` so `assets/summarizer.js` shares the exact same cached `pdfjs` loader!
  - In `openPreview(file)` (`assets/app.js:4898`): show `#modal-summarize` whenever `ext === "pdf"` (so BOTH desktop `<iframe>` users AND mobile `pdfjs` users have 1-click access!), and bind click to `window.HubSummarizer.openForFile(file, subject)`.
  - Add a **"ملخص مخصص"** button inside `subject-toolbar` (`renderSubject()`) opening `window.HubSummarizer.openForSubject(subject)`.
- **Modify:** `assets/styles.css`

### Implementation Spec
1. **Strict Website-Only Scope:** File picker ONLY lists PDFs from `state.data.subjects`. **NO `<input type="file">`** anywhere in `assets/summarizer.js`.
2. **Custom Selection Controls:**
   - **Source Mode:** Single PDF OR **Combine Multiple PDFs** from the selected subject (checkbox list of lectures/files).
   - **Page Range:** `من صفحة [1]` إلى `[N]` (applies cleanly to single PDF; optional per-file cap when combining multiple).
   - **Topic / Keyword Filter:** Optional filter string (Arabic/English normalized).
   - **Output Mode Tabs:**
     - `خريطة الشرائح (Outline)` — slide titles + clickable page jump links (`openPreview` / page cue)
     - `أهم النقاط (Bullets)` — top-ranked bullet takeaways
     - `التعريفات والقوانين (Definitions & Formulas)` — terms, acronyms, formulas (`=`, `∑`, `log`)
     - `جداول مقارنة (Tables)` — detected `vs. / difference between / advantages & disadvantages / steps` blocks
3. **Deterministic PDF Scraping Engine (`window.HubPdf.loadPdfJs()`):**
   - For each selected PDF:
     - First check optional pre-OCR sidecar `data/hubs/<hubId>/ocr/<fileId>.json` (ignore 404 quietly).
     - Load PDF via `pdfjs.getDocument(file.path).promise` with progress indicator (`جاري تحليل صفحة X من Y...`).
     - If a page has `< 30` extracted characters and no OCR sidecar: render a small canvas thumbnail (`width ~260px`) of that page inline with label `"صفحة مصورة / رسم توضيحي (ص N)"`.
     - From `page.getTextContent()`:
       - Group text items into visual lines by `transform[5]` (Y tolerance `±3px`), sorted top-to-bottom, X-sorted appropriately.
       - Compute median font height across the document (`Math.hypot(transform[0], transform[1])` or `item.height`).
       - Strip repeated headers/footers appearing on `>= 40%` of pages in the top/bottom 12% Y-bands, plus standalone page numbers.
       - Classify **Headings** (`fontScale >= 1.2 * median` or bold `fontName` + concise line), **Bullets**, **Definitions** (`Term: ...`, `X is defined as`, `refers to`, `المقصود بـ`), **Formulas**, and **Comparison Pairs** (`vs.`, `advantages/disadvantages`, `steps`).
       - **High-Yield Exam Boost:** Match against `examStats.subjects[subjectId].highYieldKeywords` (from Feature 1.1) — boost matching lines and tag them with `🔥 هام للامتحان`.
4. **Shrinking Non-AI Limitations Deterministically:**
   - **Inline Arabic Glossary (`glossary.json`):** Match course terms in English bullets (case-insensitive word boundaries) and render compact inline Arabic gloss chips (`DSLAM → مجمع خطوط DSL`).
   - **Cross-Linked Arabic Question Explanations:** Match `(subjectId, file.lecture)` against `questions/*.json` items containing Arabic `explanation` strings and display up to 5 relevant Arabic explanations under `"توضيحات عربية مرتبطة من بنك الأسئلة"`.
5. **Hub Actions on Generated Summary:**
   - **"حفظ في ملاحظاتي"**: Saves summary into `HubStorage` (`hub:summaryNotes`, max 30 notes, viewable/deletable inside the summarizer modal).
   - **"حوّلها لبطاقات مراجعة"**: Converts extracted Definitions & Heading→Bullet items into cards and calls `window.HubFlashcards.addCustomCards(...)` with toast confirmation (`تمت إضافة N بطاقة إلى بطاقات المراجعة`).
   - **"نسخ برومبت جاهز للـ AI"**: Copies a structured Markdown digest wrapped in an Egyptian-Arabic study-tutor prompt (`navigator.clipboard.writeText`).

### Verification Checklist (Feature 1.4)
- [ ] `#modal-summarize` appears on **both desktop and mobile** whenever a PDF modal is opened, plus `"ملخص مخصص"` in the subject toolbar.
- [ ] Zero `<input type="file">` exists anywhere in the summarizer.
- [ ] Summarizing Computer Networks Lecture 1 strips repeated headers/page numbers, extracts clean headings/definitions/bullets, and attaches Arabic glossary chips.
- [ ] Combining 2 lectures and filtering by page range work cleanly without freezing the UI.
- [ ] Scanned/image-only pages show inline thumbnail previews instead of blank/garbage text.
- [ ] `"حوّلها لبطاقات مراجعة"` inserts cards into `HubFlashcards` cleanly.

---

## Feature 1.5 — Study Wrapped / Weekly Progress Card (Shareable PNG)

### Goal
Generate a clean, shareable 1080×1350 PNG summary card of the student's study week/term using their local logs (`hub:focusLog`, `hub:quizHistory`, `hub:studied`, `hub:corrected`), rendered privately on `<canvas>`.

### Files to Create / Modify
- **Create:** `assets/wrapped.js` (`window.HubWrapped`)
- **Modify:** `index.html` (load `assets/wrapped.js`)
- **Modify:** `assets/pomodoro.js`:
  - **CRITICAL — Daily History Tracking:** Currently `hub:focusLog` (`assets/pomodoro.js:167-200`) only stores `{ totalMinutes, todayDate, todayMinutes, sessionsCount, bySubject }` without per-day history. Extend `readLog()`, `addFocusLog()`, and `clearFocusLog()` backward-compatibly to also maintain `daily: { "YYYY-MM-DD": minutes }` (pruned to last 90 days) so weekly totals and daily streaks work accurately!
  - Add **"بطاقة إنجازي الأسبوعي"** button inside the `tracker` (`سجل وقتي`) tab of the Pomodoro panel.
- **Modify:** `assets/app.js` (add trigger button inside `renderHomeFocusSlot()`)
- **Modify:** `assets/styles.css`

### Implementation Spec
1. **Data Aggregation (`HubWrapped.collectStats(days = 7)` via `HubStorage`):**
   - **Focus Minutes:** Sum `log.daily[date]` for the last `days` dates (if `log.daily` is empty for an existing user who logged minutes prior to this update, fall back gracefully to `log.todayMinutes` for weekly or `log.totalMinutes` with a `"إجمالي الترم"` toggle!).
   - **Active Streak:** Count consecutive active days ending today (or yesterday) where `log.daily[d] > 0` OR a `hub:quizHistory` entry finished on date `d`.
   - **Top Subject:** Ranked by focus minutes (`log.bySubject`) with fallback to studied files (`hub:studied`) or quiz count (`hub:quizHistory`).
   - **Quiz Metrics:** Quizzes solved in range, average accuracy `%`, mistakes mastered (`hub:corrected` count), and flashcards reviewed (`hub:flashcards` count).
2. **Canvas Card Renderer (`1080 × 1350` PNG):**
   - `await document.fonts.ready` before drawing so `"Thmanyah Serif Display"` and `"Thmanyah Serif Text"` render crisply.
   - Dark-indigo gradient card (`#13111c` → `#281c59` with `#4e8d9c` / `#85c79a` accents), RTL Arabic alignment (`ctx.direction = "rtl"`), metric grid, top-subjects horizontal progress bars, optional user-entered nickname (sanitized plain text, never persisted unless desired), and footer (`سنة تالتة — نظم المعلومات`).
   - Support switching card range between **"هذا الأسبوع (7 أيام)"** and **"إجمالي الترم"**.
3. **Modal Preview & Share Actions:**
   - Preview rendered card cleanly inside a responsive modal.
   - **تحميل الصورة (PNG):** `canvas.toBlob()` → `<a download="study-wrapped-YYYY-MM-DD.png">`.
   - **مشاركة:** Uses `navigator.share({ files: [file], title })` when `navigator.canShare?.({ files: [file] })` is true, falling back to PNG download.

### Verification Checklist (Feature 1.5)
- [ ] Completing a Pomodoro session updates `hub:<hubId>:focusLog.daily[YYYY-MM-DD]` without breaking existing `totalMinutes`, `todayMinutes`, `sessionsCount`, or `bySubject`.
- [ ] Card renders crisply with Arabic Thmanyah fonts and proper RTL layout (no clipped/overlapping text).
- [ ] Starter state (0 focus minutes, 0 quizzes) renders cleanly with an encouraging message and zero `NaN` / `Infinity`.
- [ ] PNG download works on desktop and mobile.

---

## Final Review Gate (Before Handing Back to Antigravity for Code Review)

Before reporting any feature (or Phase 1) complete, DeepSeek v4 must run and report **exact** output of:
1. `node scripts/build-exam-stats.mjs`
2. `node scripts/build.mjs --fix`
3. `node scripts/build.mjs --check` (must exit `0`)
4. `node scripts/check-pr.mjs` (must exit `0`)
5. `node --check` on every new/modified `.js` and `.mjs` file
6. Manual browser verification checklist across desktop + mobile viewport (`375px` width) in both light and dark themes:
   - Legacy `localStorage` intact under `HubStorage`
   - `أخطائي` exam-frequency sort + non-shuffled retry + `امتحني` high-yield filter
   - Subject Readiness card + 1-click weak-spot Pomodoro launch + `#mistakes/<subjectId>` deep-link
   - Flashcards 3rd subtab under `امتحني` + SM-2 rating + JSON export/import + QR sync still valid
   - Website-only PDF Summarizer from both desktop & mobile PDF modal + subject toolbar (single + multi-lecture, page slice, glossary glosses, export to flashcards, zero file upload input)
   - Study Wrapped PNG generation (Weekly + Term toggle) & download
