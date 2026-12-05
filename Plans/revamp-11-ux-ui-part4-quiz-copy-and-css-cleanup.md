# Revamp Feature 11 — UX/UI Audit Part 4 (Quiz Flow, Copy Consistency & CSS Cleanup)

**Workspace Root:** `d:\الكلية\Website project\site`  
**Target Builder:** DeepSeek v4  
**Depends On:** Parts 1–3 completed locally (`revamp-08`, `revamp-09`, `revamp-10`)  
**Architect / Lead:** Antigravity  
**Deployment Rule:** **LOCAL ONLY — DO NOT run `git push`, deploy, or publish live.** Keep all changes local so the owner can review and test feature-by-feature before going live.

---

## Goal

Complete the final 3 findings from the UX/UI Re-Audit (**#13**, **#14**, **#15**) across **4 atomic, self-contained features (`4A` → `4D`)**:

| Feature | Audit Findings Covered | Files Touched | Risk |
| --- | --- | --- | --- |
| **4A** — Quiz 1-Click Presets & Clean Step Numbering (`1`–`6`) | #13 | `assets/quiz.js`, `assets/styles.css` | Low |
| **4B** — Active Exam Keyboard Shortcuts & Full Result Review Filter | #13 | `assets/quiz.js`, `assets/styles.css` | Low |
| **4C** — Consistent Arabic Copy Register (Exact Line Map) | #14 | `assets/app.js`, `assets/quiz.js`, `assets/pomodoro.js` | Low |
| **4D** — Semantic Color Token Consolidation (62 Hexes) & Safe Dead CSS Pruning | #15 | `assets/styles.css` | Medium |

> **Execution Protocol for DeepSeek v4:** Implement **one feature at a time (`4A` → `4B` → `4C` → `4D`)**. Run each feature's verification command before advancing. Do **not** touch `data/`, `files/`, `scripts/`, or `bot/`.

---

## Critical Gotchas (مطبات حرجة — MUST Handle Explicitly)

1. **`startFromMistakes()` in `assets/quiz.js:1444` takes NO parameters!**
   - It reads `currentMistakeViewEntries()` (which uses `ui.mistakesSubject`, NOT `ui.subjectId`!).
   - **DO NOT** call `startFromMistakes(ui.subjectId)` from the Practice quick-preset button—that would ignore `ui.subjectId`. Instead, add a dedicated `startMistakesForSubject(subjectId)` helper (exact code in **4A** below).
2. **Guard Global Exam Keyboard Listener Against Duplicates & Overlays (`4B`):**
   - `bind(container)` (`quiz.js:668`) is called whenever `renderPractice` or `renderMistakes` mounts. Register `document.addEventListener("keydown", onExamKeydown)` ONLY ONCE using a module-level `var examKeysBound = false;` flag.
   - Ignore keypresses when `ui.screen !== "exam"`, `!ui.session`, `ui.session.finished`, any modifier key is pressed, `.app.inert === true`, `HubPomodoro.isPanelOpen()` is true, or focus is inside `INPUT`/`TEXTAREA`/`SELECT`.
3. **Never Persist Transient UI State to `localStorage`:**
   - `ui.resultFilter` (`"wrong"` | `"all"`) lives ONLY on the in-memory `ui` object (`quiz.js:89`). Reset it to `"wrong"` inside `finishSession()` (`quiz.js:1701`).
4. **Preserve All Parts 1–3 Fixes:**
   - Keep `var(--text-xs)` (`12px` floor) and real font weights (`400`, `500`, `700` — NEVER introduce `font-weight: 600` or `800`, and NEVER introduce `font-size < 12px`!).
   - Wrap all new `:hover` rules inside `@media (hover: hover)`.
   - Keep light + dark WCAG AA contrast (`>= 4.5:1`) intact when replacing hardcoded hexes in **4D**—NEVER break `[data-theme="dark"] .quiz-toast`, `.quiz-mark`, or `.btn-danger`!
5. **Preserve IIFE ES5-Compatible Style in `assets/quiz.js`:**
   - `assets/quiz.js` uses `var` and `function () {}` inside `(function () { "use strict"; ... })();`. Match its style cleanly.

---

## Feature 4A — Quiz 1-Click Presets & Clean Step Numbering

**Files:** `assets/quiz.js` (lines `751–852`, `1444–1461`, `2545–2610`), `assets/styles.css` (append at end)

### Step 1: Add `startMistakesForSubject(subjectId)` in `assets/quiz.js` (right after `startFromMistakes` at line `1460`)

```js
  function startMistakesForSubject(subjectId) {
    var entries = mistakeEntries().filter(function (entry) {
      return !subjectId || subjectId === "all" || entry.subjectId === subjectId;
    });
    if (!entries.length) return;
    startSession(
      "mistakes",
      !subjectId || subjectId === "all" ? "mistakes:all" : "mistakes:" + subjectId,
      {
        count: "all",
        mode: "practice",
        shuffle: true,
        revealMode: "instant",
      },
      entries.map(function (entry) {
        return entry.id;
      }),
    );
  }
```

### Step 2: Upgrade `builderCard()` in `assets/quiz.js` (lines `751–852`)

1. At the top of `builderCard()`, compute:
   ```js
   var totalForSubject = (ui.subjectId === "all" ? allQuestions() : bankFor(ui.subjectId)).length;
   var matchingMistakes = mistakeEntries().filter(function (entry) {
     return ui.subjectId === "all" || entry.subjectId === ui.subjectId;
   }).length;
   var presetsHtml =
     '<section class="quiz-panel quiz-presets-panel">' +
     "<h3>ابدأ بسرعة</h3>" +
     '<div class="quiz-presets">' +
     '<button type="button" class="quiz-preset-btn" data-quiz-action="preset-quick"' +
     (totalForSubject ? "" : " disabled") +
     ">" +
     '<span class="quiz-preset-icon" aria-hidden="true">' + ICONS.play + "</span>" +
     '<span class="quiz-preset-text"><strong>تدريب سريع</strong><span>10 أسئلة · تصحيح فوري</span></span>' +
     "</button>" +
     '<button type="button" class="quiz-preset-btn" data-quiz-action="preset-midterm"' +
     (totalForSubject ? "" : " disabled") +
     ">" +
     '<span class="quiz-preset-icon" aria-hidden="true">' + ICONS.clock + "</span>" +
     '<span class="quiz-preset-text"><strong>محاكاة امتحان</strong><span>30 سؤال · 30 دقيقة</span></span>' +
     "</button>" +
     (matchingMistakes > 0
       ? '<button type="button" class="quiz-preset-btn is-mistakes" data-quiz-action="preset-mistakes">' +
         '<span class="quiz-preset-icon" aria-hidden="true">' + ICONS.bolt + "</span>" +
         '<span class="quiz-preset-text"><strong>راجع أخطائي</strong><span>' +
         matchingMistakes +
         " سؤال للمراجعة</span></span></button>"
       : "") +
     "</div></section>";
   ```
2. Render `presetsHtml` right inside `<div class="quiz-builder">` before step `1`.
3. Fix the step numbering so there are **no unnumbered panels** and 1 fewer stacked box:
   - `<h3>1. اختر المادة</h3>`
   - `<h3>2. نطاق المحاضرات</h3>`
   - `<section class="quiz-panel quiz-two-col">` → `<h3>3. مستوى الصعوبة</h3>` + `<h3>4. عدد الأسئلة</h3>`
   - `<section class="quiz-panel quiz-two-col">` → `<h3>5. نمط الاختبار</h3>` + `<h3>6. إظهار الإجابات</h3>`
   - Move `<label class="quiz-switch"><input type="checkbox" data-quiz-shuffle ...><span>خلط الأسئلة عشوائيًا</span></label>` into `.quiz-summary` (or right above `.quiz-summary` inside a compact `.quiz-shuffle-row`) so there is no awkward orphan step `7`.

### Step 3: Wire Preset Click Handlers in `onClick()` (`assets/quiz.js` near line `2553`)

```js
    if (action === "preset-quick") {
      startSession("practice", ui.subjectId, {
        difficulty: "all",
        mode: "practice",
        revealMode: "instant",
        count: 10,
        shuffle: true,
        lectures: [],
      });
      return;
    }
    if (action === "preset-midterm") {
      startSession("practice", ui.subjectId, {
        difficulty: "all",
        mode: "timed",
        revealMode: "after",
        count: 30,
        shuffle: true,
        lectures: [],
      });
      return;
    }
    if (action === "preset-mistakes") {
      startMistakesForSubject(ui.subjectId);
      return;
    }
```

### Step 4: Add Preset CSS (`assets/styles.css` — append under `/* ---------- revamp 11: quiz presets & review ---------- */`)

```css
.quiz-presets {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(185px, 1fr));
  gap: 10px;
}

.quiz-preset-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 58px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface-2);
  color: var(--text);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: border-color 0.15s ease, background 0.15s ease, transform 0.12s ease;
}

.quiz-preset-btn:disabled {
  opacity: 0.48;
  cursor: not-allowed;
}

.quiz-preset-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: color-mix(in srgb, var(--accent) 14%, var(--surface));
  color: var(--accent-text);
}

.quiz-preset-btn.is-mistakes .quiz-preset-icon {
  background: color-mix(in srgb, var(--danger) 14%, var(--surface));
  color: var(--danger);
}

.quiz-preset-icon svg {
  width: 17px;
  height: 17px;
}

.quiz-preset-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.quiz-preset-text strong {
  font-size: var(--text-md, 0.875rem);
  font-weight: 700;
  line-height: 1.3;
}

.quiz-preset-text span {
  color: var(--muted);
  font-size: var(--text-xs, 0.75rem);
  line-height: 1.35;
}

@media (hover: hover) {
  .quiz-preset-btn:not(:disabled):hover {
    border-color: color-mix(in srgb, var(--accent) 50%, var(--border));
    background: var(--surface);
  }

  .quiz-preset-btn.is-mistakes:not(:disabled):hover {
    border-color: color-mix(in srgb, var(--danger) 50%, var(--border));
  }
}
```

### Verification (Feature 4A)
- [ ] `تدريب سريع` launches 10 shuffled questions in `instant` reveal mode for the active subject in 1 click.
- [ ] `محاكاة امتحان` launches 30 timed questions (30:00 timer) in `after` reveal mode in 1 click.
- [ ] `راجع أخطائي` launches ONLY active mistakes for the selected subject (or all subjects when `كل المواد` is active).
- [ ] Builder steps read consecutively `1` → `6` with zero unnumbered headings.

---

## Feature 4B — Active Exam Keyboard Shortcuts & Full Result Review Filter

**Files:** `assets/quiz.js` (lines `89–105`, `668–678`, `1670–1705`, `1732–1835`, `2545–2675`), `assets/styles.css`

### Step 1: Add `resultFilter` & `examKeysBound` in `assets/quiz.js`

1. Inside `var ui = { ... }` (line `89`): add `resultFilter: "wrong",`.
2. Right below `var timerId = null;` (line `106`): add `var examKeysBound = false;`.
3. Inside `finishSession()` (line `1704`): add `ui.resultFilter = "wrong";`.

### Step 2: Register Scoped Exam Keyboard Handler (`assets/quiz.js` inside `bind()` at line `668`)

```js
  function onExamKeydown(event) {
    if (ui.screen !== "exam" || !ui.session || ui.session.finished) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    var appEl = document.querySelector(".app");
    if (appEl && appEl.inert) return;
    var modalEl = document.getElementById("modal");
    if (modalEl && !modalEl.hidden) return;
    var uploadEl = document.getElementById("upload");
    if (uploadEl && !uploadEl.hidden) return;
    if (window.HubPomodoro && window.HubPomodoro.isPanelOpen()) return;
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;

    var question = currentQuestion();
    if (!question || !Array.isArray(question.options)) return;
    var key = String(event.key || "").toLowerCase();
    var optionIdx =
      key === "1" || key === "a" ? 0
      : key === "2" || key === "b" ? 1
      : key === "3" || key === "c" ? 2
      : key === "4" || key === "d" ? 3
      : -1;
    if (optionIdx >= 0 && optionIdx < question.options.length && !ui.session.revealed[question.id]) {
      event.preventDefault();
      answer(optionIdx);
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      nextQuestion();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      prevQuestion();
    }
  }
```

Inside `bind(container)` (`quiz.js:668`):
```js
    if (!examKeysBound) {
      examKeysBound = true;
      document.addEventListener("keydown", onExamKeydown);
    }
```

### Step 3: Add Desktop Shortcut Hint to `renderExam()` (`assets/quiz.js:1695`)

Right after the closing `</div>` of `.quiz-dots` (`quiz.js:1695`), append:
```js
      '<p class="quiz-kbd-hint">اختصارات لوحة المفاتيح: <kbd>1</kbd>–<kbd>4</kbd> للاختيار · <kbd>→</kbd> <kbd>←</kbd> للتنقل</p>' +
```

### Step 4: Upgrade `renderResult()` with `الأخطاء فقط / كل الأسئلة` Toggle (`assets/quiz.js:1732–1835`)

1. Collect **all** items instead of skipping correct answers:
   ```js
   var allItems = [];
   var wrong = [];
   session.ids.forEach(function (id) {
     var question = questionById[id];
     if (!question) return;
     var ans = session.answers[id];
     var isCorrect = ans === question.answer;
     var item = { question: question, answer: ans, isCorrect: isCorrect };
     allItems.push(item);
     if (!isCorrect) wrong.push(item);
   });
   var activeFilter = wrong.length === 0 ? "all" : ui.resultFilter === "all" ? "all" : "wrong";
   var shownItems = activeFilter === "all" ? allItems : wrong;
   ```
2. Render each card in `shownItems`:
   - If `item.isCorrect`: add `.is-correct` class to `.quiz-review-item` and show `<div class="quiz-review-answer"><span class="quiz-mark is-correct">` + `ICONS.check` + ` إجابتك صحيحة</span><p dir="auto">` + `esc(question.options[question.answer])` + `</p></div>` + explanation (when present).
   - If `!item.isCorrect`: render the exact existing wrong/unanswered comparison markup.
3. Replace the bottom review block (`quiz.js:1830-1832`) with:
   ```js
   '<section class="quiz-review">' +
   '<div class="quiz-review-head">' +
   "<h2>مراجعة الأسئلة</h2>" +
   '<div class="qchips" role="tablist" aria-label="تصفية مراجعة الأسئلة">' +
   '<button type="button" role="tab" class="qchip' + (activeFilter === "wrong" ? " is-active" : "") +
   '" aria-selected="' + (activeFilter === "wrong") + '" tabindex="' + (activeFilter === "wrong" ? "0" : "-1") +
   '" data-quiz-action="result-filter" data-value="wrong">الأخطاء فقط (' + wrong.length + ")</button>" +
   '<button type="button" role="tab" class="qchip' + (activeFilter === "all" ? " is-active" : "") +
   '" aria-selected="' + (activeFilter === "all") + '" tabindex="' + (activeFilter === "all" ? "0" : "-1") +
   '" data-quiz-action="result-filter" data-value="all">كل الأسئلة (' + allItems.length + ")</button>" +
   "</div></div>" +
   (shownItems.length
     ? reviewListHtml
     : '<div class="empty">' + ICONS.trophy +
       "<strong>كل الإجابات صحيحة</strong><span>يمكنك الضغط على «كل الأسئلة» لمراجعة التفسيرات.</span></div>") +
   "</section>"
   ```
4. In `onClick()` (`assets/quiz.js` near line `2605`), handle:
   ```js
   if (action === "result-filter") {
     ui.resultFilter = value === "all" ? "all" : "wrong";
     rerender();
     return;
   }
   ```

### Step 5: Add Result Filter & Shortcut Hint CSS (`assets/styles.css`)

```css
.quiz-kbd-hint {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: var(--text-xs, 0.75rem);
  text-align: center;
}

@media (hover: none), (max-width: 720px) {
  .quiz-kbd-hint {
    display: none;
  }
}

.quiz-review-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.quiz-review-item.is-correct {
  border-inline-start: 3px solid var(--success);
}
```

### Verification (Feature 4B)
- [ ] In an active exam on desktop: `1–4` and `A–D` pick options; `ArrowLeft` goes Next; `ArrowRight` goes Prev.
- [ ] Open Pomodoro or Search while on an active exam → pressing `1` or arrows does NOT change quiz state.
- [ ] Finish an exam → toggle `الأخطاء فقط` ↔ `كل الأسئلة` (and test ArrowLeft/ArrowRight on that tablist via Part 1's `bindTablistKeys`!).

---

## Feature 4C — Consistent Arabic Copy Register

**Exact verified line map** — replace each colloquial string with clean, natural Arabic matching the rest of the UI:

| File & Verified Line | Current String | Exact Replacement |
| --- | --- | --- |
| `assets/app.js:1255` | `أي كويز أو تسليم أو تنبيه جديد من الدكاترة والمعيدين هيظهر هنا تلقائياً.` | `أي كويز أو تسليم أو تنبيه جديد من الدكاترة والمعيدين سيظهر هنا تلقائيًا.` |
| `assets/app.js:3340` | `اختار سكشنك عشان نظبطلك يومك` | `اختر سكشنك لتخصيص صفحتك` |
| `assets/app.js:3341` | `الصفحة الرئيسية هتفتكر سكشنك وتعرضلك جدول النهاردة وبكرا، وآخر المحاضرات، والمطلوب من الدكاترة والمعيدين تلقائياً.` | `ستحفظ الصفحة الرئيسية سكشنك وتعرض لك جدول اليوم وغدًا، وأحدث المحاضرات، ومتطلبات الأسبوع تلقائيًا.` |
| `assets/app.js:3396` | `data-spy-label="جدول اليوم وبكرا"` | `data-spy-label="جدول اليوم وغدًا"` |
| `assets/app.js:3400` | `اليوم وبكرا · سكشن ${esc(state.section)}` | `اليوم وغدًا · سكشن ${esc(state.section)}` |
| `assets/app.js:3406` | `اليوم وبكرا إجازة — أقرب يوم دراسي:` | `اليوم وغدًا إجازة — أقرب يوم دراسي:` |
| `assets/app.js:3409` | `` `بكرا · ${sched.tomorrow.dayName}` `` | `` `غدًا · ${sched.tomorrow.dayName}` `` |
| `assets/app.js:3417` | `kicker: "المطلوب الأسبوع ده",` | `kicker: "متطلبات هذا الأسبوع",` |
| `assets/app.js:3425` | `data-spy-label="المطلوب الأسبوع ده"` | `data-spy-label="متطلبات هذا الأسبوع"` |
| `assets/app.js:3437` | `"آخر المحاضرات لمواد اليوم وبكرا"` | `"أحدث المحاضرات لمواد اليوم وغدًا"` |
| `assets/app.js:3516` | `لسه مفيش محاولات` | `لا توجد محاولات بعد` |
| `assets/app.js:3517` | `ابدأ اختبار سريع وهتلاقي هنا متوسط درجاتك وأخطاءك اللي محتاجة مراجعة.` | `ابدأ اختبارًا سريعًا لمتابعة متوسط درجاتك والأخطاء التي تحتاج إلى مراجعة.` |
| `assets/app.js:3528` | `عندك اختبار مكمّل:` | `لديك اختبار غير مكتمل:` |
| `assets/app.js:3529` | `كمّل من حيث ما وقفت` | `استكمل من حيث توقفت` |
| `assets/app.js:3531` | `>كمّل<` | `>استكمال<` |
| `assets/app.js:3684` | `completed ? "كمّل جلسة التركيز" : active ? "مؤقت التركيز شغّال" : "ابدأ جلسة تركيز"` | `completed ? "استكمل جلسة التركيز" : active ? "مؤقت التركيز يعمل الآن" : "ابدأ جلسة تركيز"` |
| `assets/quiz.js:1083` | `الصحيح (الغلط كان فين)` | `الإجابة الصحيحة` |
| `assets/quiz.js:1096` | `لسه غلط — راجع الشرح وحاول تاني.` | `إجابة غير صحيحة — راجع الشرح وحاول مجددًا.` |
| `assets/quiz.js:1103` | `"حل السؤال تاني"` | `"أعد حل السؤال"` |
| `assets/pomodoro.js:274` | `if (state.status === "running") return "شغّال";` | `if (state.status === "running") return "يعمل الآن";` |
| `assets/pomodoro.js:372` | `state.mode === "break" ? "إنهاء الاستراحة" : "خلصت بدري"` | `state.mode === "break" ? "إنهاء الاستراحة" : "إنهاء مبكر"` |
| `assets/pomodoro.js:494` | `مفيش محاضرات متاحة للمادة دي.` | `لا توجد محاضرات متاحة لهذه المادة.` |
| `assets/pomodoro.js:510` | `علّم اللي خلصته في الجلسة` | `حدّد المحاضرات التي أنجزتها` |
| `assets/pomodoro.js:530` | `خلصت الاستراحة، جاهز ترجع؟` | `انتهت الاستراحة، هل أنت مستعد للاستكمال؟` |
| `assets/pomodoro.js:552` | `نسب الجلسة لـ` | `تسجيل الجلسة للمادة` |

### Verification (Feature 4C)
- [ ] Run quick grep to confirm zero leftover colloquialisms:
  ```powershell
  Select-String -Path assets/app.js, assets/quiz.js, assets/pomodoro.js -Pattern "نظبطلك|لسه مفيش|الأسبوع ده|وبكرا|الغلط كان فين|حل السؤال تاني|لسه غلط|خلصت بدري|مفيش محاضرات"
  ```
  Must return **no matches**.

---

## Feature 4D — Semantic Color Token Consolidation & Safe Dead CSS Pruning

**Files:** `assets/styles.css` (currently 10,699 lines)

### Step 1: Add Missing Semantic Tokens in `:root` & `[data-theme="dark"]` (`assets/styles.css:71–125`)

```css
:root {
  /* existing tokens stay unchanged */
  --live: #0f8f65;
  --live-soft: rgba(16, 185, 129, 0.14);
  --warn-accent: #c78316;
  --quiz-pass: #16a34a;
  --quiz-fail: #dc2626;
}

[data-theme="dark"] {
  --live: #34d399;
  --live-soft: rgba(52, 211, 153, 0.16);
  --warn-accent: #f2be6b;
  --quiz-pass: #22c55e;
  --quiz-fail: #ef4444;
}
```

### Step 2: Replace the 62 Hardcoded Hex Literals in `assets/styles.css`

- Replace all `var(--accent, #2563eb)` fallback literals (`18`×) → `var(--accent)` (already defined in `:root`).
- Replace hardcoded `#10b981` / `#047857` live/current-period colors (`9`×) → `var(--live)` / `var(--live-soft)`.
- Replace hardcoded `#16a34a` quiz option/dot/toast border & tint colors (`13`×) → `var(--quiz-pass)` (KEEP `[data-theme="dark"] .quiz-toast, [data-theme="dark"] .quiz-mark.is-correct { color: #86efac; }` intact!).
- Replace hardcoded `#dc2626` quiz option/dot/danger border & tint colors (`16`×) → `var(--quiz-fail)` (KEEP `[data-theme="dark"] .quiz-mark.is-wrong, [data-theme="dark"] .btn-danger { color: #fca5a5; }` intact!).
- Replace hardcoded `#d97706` / `#d4942a` / `#a3670c` exam/countdown/blueprint amber colors (`6`×) → `var(--warn-accent)` (borders/tints) and `var(--warn)` (text in light mode, `#f2be6b` in dark mode).

### Step 3: Prune Verified Dead CSS Blocks (Zero HTML/JS References — Verified)

Delete ONLY these verified-unused CSS blocks (each confirmed `0` HTML/JS occurrences):
1. **`.top-links` & `.top-link*`** (10 rules — removed from `index.html` in Feature 2D).
2. **`.tab-collector`, `.tabs.is-collapsed*`, `.tab-pinned*`** (27 rules — replaced by compact pill bar in Feature 2C).
3. **`.kanban-board` & `.kanban-col*`** (23 rules — leftover from removed midterm kanban board).
4. **`.matrix-head` & `.net-matrix*`** (15 rules — leftover from pre-Revamp-02 table matrix; keep `.matrix-toolbar` which IS used for the study progress bar!).
5. **Duplicate `.home-focus-btn` block** — merge the base `.home-focus-btn` rules (`~8812`) with the later override (`~9556`) into a single canonical block.

> **DO NOT DELETE:** `.matrix-toolbar`, `.progress-head`, `.progress`, `.tabs-bar`, `.tabs`, `.tab`, `.footer`, `.social-link`, or any `.lec-card` / `.net-track` / `.net-book-strip` rule!

### Verification (Feature 4D)
- [ ] Run static check:
  ```powershell
  node -e "const css=require('fs').readFileSync('assets/styles.css','utf8'); console.log({lines:css.split(/\r?\n/).length, blue:(css.match(/#2563eb/gi)||[]).length, emerald:(css.match(/#10b981/gi)||[]).length, fw600:(css.match(/font-weight:\s*600\b/g)||[]).length, fw800:(css.match(/font-weight:\s*800\b/g)||[]).length});"
  ```
  Confirm `blue: 1` (only `:root { --home-theme: #2563eb; }`), `emerald: 0`, `fw600: 0`, `fw800: 0`, and CSS line count dropped noticeably.
- [ ] Visual check across ALL 5 views (`home`, `subject` matrix + networks + classic, `schedule`, `practice`, `mistakes`) + `Pomodoro` + `Preview modal` at `390px` & `1440px` in **Light** and **Dark** themes.

---

## Final Pre-Live Gate (LOCAL ONLY — Run After Completing 4A–4D)

1. **Bump Cache-Busting Query Strings in `index.html`:**
   - Update `?v=` to `?v=20261203e` on `assets/styles.css`, `assets/quiz.js`, `assets/pomodoro.js`, and `assets/app.js`.
2. **Run Repository CI Checks Locally:**
   ```powershell
   node scripts/build.mjs --check
   node scripts/check-pr.mjs
   ```
   Both must exit `0` with zero errors.
3. **Final Local Browser Sign-Off (`python -m http.server 8080` — DO NOT push live):**
   - Viewports: **`320px`**, **`390px`**, **`768px`**, **`1024px`**, **`1440px`**, and **`200%` zoom** (Light + Dark).
   - Flow check:
     - `امتحني` → 1-click `تدريب سريع` → answer with `1–4` & `←`/`→` → 2-step `إنهاء الاختبار` → switch `الأخطاء فقط` ↔ `كل الأسئلة`.
     - `أخطائي` → `أعد حل السؤال` → verify standardized Arabic feedback copy & dark contrast.
     - `Pomodoro` → verify standardized Arabic labels, `16px` mobile inputs, 2-step `إعادة ضبط`, break button contrast.
     - `Home`, `Subject` (including `computer-networks` & `information-theory` `محاضرة 10`), `Schedule`, `Footer` → zero visual regressions after CSS cleanup.
