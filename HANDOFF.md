# HANDOFF — Calm-Focus colour overhaul (امتحني tab + whole site)

## What the user asked for
1. A **full research report**: human behaviour + colours that support long focus sessions, calm, steady concentration. It has to be usable for building the website.
2. **Recolour the امتحني (exam) tab** so it helps students get better results and makes **reviewing mistakes easier**.
3. Make the **whole site** support sharper focus and calm: attention stays sharp without the page feeling overwhelming.

## Codebase facts
- Static site with RTL Arabic, no build step. Files: `index.html`, `assets/styles.css` (~10.3k lines), `assets/quiz.js` (exam engine, IIFE `window.HubQuiz`), `assets/app.js`.
- The theme is set with `html[data-theme="dark"]`. Tokens are in `:root` near the top of styles.css (~line 71) and in a second `:root` block (~line 1890, `--success`, `--warn`, `--quiz-pass`, `--quiz-fail`).
- The exam tab is `state.feature` = `practice` | `mistakes` (app.js `activeTopMode()` ~L2850). Subtabs come from app.js ~L2773 (`.exam-subtab`, `.exam-subtab-badge`).
- quiz.js renderers: `builderCard` ~L793, `renderMistakeCard` ~L1098, `correctedCard` ~L1156, `renderMistakes` ~L1257, `examHeader` ~L1568 (timer `<span class="quiz-timer" data-quiz-timer>`), `renderExam` ~L1621 (sets inline `--accent` to the subject accent on `.quiz-exam`), `renderResult` ~L1786, `startTimer` tick ~L1917.
- Mistake cards also get an inline `style="--accent:<subject accent>"`.
- Cache-bust query strings live in `index.html` (`styles.css?v=20261204a`, `quiz.js?v=20261203f`).

## DONE (all in `assets/styles.css`)
1. **New tokens** in `:root` and in dark mode: `--fb-correct / -text` (bluish green #1f7a5c / #17614a), `--fb-wrong / -text` (terracotta #b5523b / #953d2a), `--fb-review / -text` (ochre #b07a1e / #7a5310), `--fb-insight / -text` (calm blue #3d6f9e / #2c5a85), `--fb-on-fill`, `--focus-glow`. Dark values: #5fbf9c/#7fd3b4, #e08a73/#eda08c, #d9ad5c/#e8c37c, #7fa9d6/#a3c4e8, on-fill #13111c.
   - `--quiz-pass` → `var(--fb-correct)` and `--quiz-fail` → `var(--fb-wrong)`, in both themes.
   - `--home-theme` changed from saturated #2563eb/#60a5fa to #3d6f9e/#7fa9d6.
   - Contrast is checked: every text/background pairing passes WCAG AA. The checker is at `C:\Users\MEGA-TECH\.gemini\antigravity\brain\0dfe36e5-3a9c-4f55-942a-e4b4a0f06d89\scratch\contrast.mjs` (`node <path>`).
2. **Body ambient background** (light and dark): removed the rose/pink radial glow, replaced it with soft sage, and lowered the intensities.
3. **Exam screen**:
   - `.quiz-timer` is neutral now, with a small dot. It has `[data-urgency="soon"]` (ochre) and `[data-urgency="final"]` (terracotta) styles. **The JS for these still has to be written** (see TODO 1).
   - `.quiz-card` is the single focal element: 3px accent top border and `--shadow`.
   - Correct option gets a filled letter plus an inset ring. Wrong option is dashed, has quieter text with a thin strike-through, and uses the terracotta letter.
   - `.quiz-explanation` is now a calm-blue "insight" panel with full-contrast text.
   - `.quiz-dot` correct/wrong use tinted fills instead of solid. Wrong dots get a dashed border (a cue that doesn't depend on colour, for colour-blind users).
   - `.quiz-nav .btn-danger:not(.is-confirm)` ("إنهاء الاختبار") is neutral. The danger colour shows only on hover and on the confirm step.
   - `.btn-danger` uses `var(--danger)`. The hardcoded dark-mode reds are gone, and the dark confirm uses #a63848.
   - Result hero: `.is-fail` uses an ochre glow instead of red. The `.is-pass` score shows in the correct colour.
   - `.quiz-mark` and `.quiz-toast` now use tokens.
4. **Mistakes bank**:
   - `.mistake-card` inline-start border is ochre (= "to review"). The `.is-corrected` card keeps the green border (unchanged rule).
   - `.chip.is-wrong` ("أخطأت N مرة") is ochre.
   - `.mistake-answer.is-wrong` is quiet, dashed and struck through. `.mistake-answer.is-correct` is the strongest box in the card.
   - `.mistake-explanation` uses the insight-blue panel. `.retry-feedback` uses tokens, and a wrong retry shows ochre.
5. `.exam-subtab-badge` and the `.quiz-preset-btn.is-mistakes` icon/hover are ochre instead of red. The notification badge (`#b91c1c`) is now `var(--danger)` with `--fb-on-fill` text.

## TODO (in order)
1. **Timer urgency JS**. In `assets/quiz.js`, inside `startTimer` → `tick`, after `el.textContent = formatTime(left);` add:
   ```js
   el.setAttribute("data-urgency", left <= 60000 ? "final" : left <= 5 * 60000 ? "soon" : "calm");
   ```
   Also add `data-urgency="calm"` to the initial span in `examHeader`.
2. **Append a new section at the end of styles.css**, `/* ---------- revamp 12: calm-focus color system ---------- */`, containing:
   - The subject-identity dot on the first chip of a mistake card: `.mistake-card .mistake-badges .chip:first-child::before { content:""; width:8px; height:8px; border-radius:50%; background: var(--accent); margin-inline-end:6px; display:inline-block; }`. `--accent` is the inline subject accent.
   - `.quiz-review-item:not(.is-correct) { border-inline-start: 3px solid var(--fb-review); }`
   - A calmer ambient for the exam pages: `body:has(.quiz-page)` gets a single faint `var(--focus-glow)` radial over `var(--bg)`. During an active exam, `body:has(.quiz-exam)` gets an almost flat `var(--bg)`. Write both for `[data-theme="dark"]` too.
   - `::selection { background: color-mix(in srgb, var(--accent) 22%, transparent); }`
   - Optional: a pomodoro break that is sage-based (already uses #85c79a, fine).
3. Remaining hardcoded reds/greens that are fine to leave: the YouTube brand reds (`.is-yt`, `.yt-circle`), `.file-badge.pdf`, `.notif-tag.is-exam`, and `.doc-tag` (~L6374/6392). Optional cleanup only.
4. **Bump cache-bust versions** in `index.html` for `styles.css` and `quiz.js` (for example `v=20261204b`).
5. **Verify**:
   - `node --check assets/quiz.js`
   - Brace balance of styles.css (count `{` vs `}`)
   - `Select-String assets\styles.css -Pattern '#b91c1c|#15803d|#166534|#86efac|#fca5a5'` should return only the intentional leftovers.
   - Visual check of `#practice`, an active exam, the result screen and `#mistakes` in light and dark mode, if a browser is available. A local server must run in the same command as the probe when sandboxed.
6. **Write the research report**. Make it a markdown artifact in the brain dir **and** copy it to `docs/color-focus-research.md`, which the CSS comments already reference. Suggested structure:
   1. Executive summary
   2. How colour affects attention: arousal is driven by **saturation/brightness more than hue**. Keep surfaces low-chroma and spend saturation only on signals.
   3. Evidence table (citations below)
   4. Principles for the exam tab: one focal element (isolation effect), a neutral timer, feedback framed as information rather than punishment, emphasis on the correct answer (hypercorrection), and cues that don't rely on colour alone (WCAG 1.4.1; about 8% of men have red-green colour blindness)
   5. Site-wide principles: positive polarity (dark text on an off-white background) is the default, dark mode avoids pure black, AA contrast, calm ambient, colour gets a role only when it carries meaning
   6. The token table (above), with roles and contrast ratios
   7. Before/after list of the changes made
   8. Caveats: the red-impairs-performance effect did **not** replicate robustly (Gnambs 2020 meta-analysis). The design rests on clarity, contrast and feedback research, with colour priming only as a tie-breaker.
   9. Future ideas: a focus-mode toggle, spaced review of mistakes, a sage break screen.

   **Verified citations to use:**
   - Elliot, Maier, Moller, Friedman & Meinhardt (2007), *J Exp Psych: General* 136(1) 154–168 — red and achievement.
   - Gnambs, Appel & Batinic (2010), *Computers in Human Behavior* 26, 1625–1631 — a red progress bar or forward button impaired web-test scores, **men only**.
   - Gnambs (2020), *Psychonomic Bulletin & Review* 27, 1374–1382 — meta-analysis, 67 effects / 38 samples, no evidential value after correcting for publication bias.
   - Mehta & Zhu (2009), *Science* 323, 1226–1229 — red helps detail tasks, blue helps creative tasks.
   - Lichtenfeld et al. (2012), *PSPB* 38(6) 784–797 — green and creativity.
   - Lee et al. (2015), *J Environ Psych* 42, 182–189 — a 40-second green micro-break sustained attention.
   - Kaplan (1995), *J Environ Psych* 15(3) 169–182 — Attention Restoration Theory.
   - Valdez & Mehrabian (1994), *J Exp Psych: General* 123(4) 394–409.
   - Wilms & Oberfeld (2018), *Psychological Research* 82(5) 896–914 — chroma drives arousal.
   - Al-Ayash et al. (2016), *Color Res & Appl* 41(2) 196–205 — pale colours felt calmer; vivid colours gave higher reading scores; red and yellow raised heart rate; blue was the most relaxing.
   - Küller, Mikellides & Janssens (2009), *Color Res & Appl* 34(2) 141–152.
   - Piepenbrock, Mayr, Mund & Buchner (2013), *Ergonomics* 56(7) 1116–1124 — positive polarity.
   - Rutchick, Slepian & Ferris (2010), *Eur J Soc Psych* 40(5) 704–708 — red pen.
   - Dukes & Albanesi (2013), *Social Science Journal* 50(1) 96–100 — red-ink feedback was perceived as harsher.
   - Hattie & Timperley (2007), *Rev Ed Research* 77(1) 81–112.
   - Kluger & DeNisi (1996), *Psych Bulletin* 119(2) 254–284.
   - Butterfield & Metcalfe (2001) — hypercorrection.
   - Metcalfe (2017), *Annual Rev Psych* 68, 465–489 — learning from errors.
   - Treisman & Gelade (1980) — colour is preattentive.
   - Sweller (1988) — cognitive load.
   - Elliot & Maier (2014), *Annual Rev Psych* 65, 95–120.
7. Final reply to the user: link the report and the changed files. Keep it short. Note that the timer now stays calm until the last 5 minutes.
