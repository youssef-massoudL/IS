(function () {
  "use strict";

  var WIDTH = 1080;
  var HEIGHT = 1350;
  var NICKNAME_KEY = "hub:wrappedName";
  var HISTORY_KEY = "hub:quizHistory";
  var CORRECTED_KEY = "hub:corrected";
  var FLASHCARDS_KEY = "hub:flashcards";
  var STUDIED_KEY = "hub:studied";
  var FONT_TEXT = '"Thmanyah Serif Text", Georgia, serif';
  var FONT_DISPLAY = '"Thmanyah Serif Display", "Thmanyah Serif Text", Georgia, serif';
  var FONT_MONO = '"SFMono-Regular", ui-monospace, "Cascadia Mono", Consolas, monospace';

  var state = {
    mode: "week",
    stats: null,
    overlay: null,
    dialog: null,
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function readJson(key, fallback) {
    if (window.HubStorage) return window.HubStorage.getJson(key, fallback);
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeText(key, value) {
    if (window.HubStorage) {
      window.HubStorage.set(key, value);
      return;
    }
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      void error;
    }
  }

  function readText(key, fallback) {
    if (window.HubStorage) return window.HubStorage.get(key, fallback);
    try {
      return localStorage.getItem(key) || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function asArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function asObject(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function number(value) {
    var n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }

  function startOfDay(date) {
    var copy = new Date(date.getTime());
    copy.setHours(0, 0, 0, 0);
    return copy;
  }

  function dateKey(date) {
    return (
      date.getFullYear() +
      "-" +
      String(date.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(date.getDate()).padStart(2, "0")
    );
  }

  function inRange(iso, start) {
    if (!iso) return false;
    var time = Date.parse(iso);
    return Number.isFinite(time) && time >= start.getTime();
  }

  function rangeStart(days) {
    var start = startOfDay(new Date());
    start.setDate(start.getDate() - (days - 1));
    return start;
  }

  function formatMinutes(minutes) {
    var mins = Math.max(0, Math.round(number(minutes)));
    if (mins < 60) return mins + " د";
    var hours = Math.floor(mins / 60);
    var rem = mins % 60;
    return rem ? hours + "س " + rem + "د" : hours + " ساعة";
  }

  function subjectName(subject) {
    return (subject && (subject.nameAr || subject.name || subject.id)) || "مادة";
  }

  function accentColor(value, fallback) {
    var accent = String(value || "").trim();
    if (!accent) return fallback;
    var match = /^var\(\s*(--[\w-]+)\s*\)$/.exec(accent);
    if (!match) return accent;
    try {
      var resolved = window.getComputedStyle(document.documentElement).getPropertyValue(match[1]).trim();
      return resolved || fallback;
    } catch (error) {
      return fallback;
    }
  }

  function cleanNickname(value) {
    return String(value == null ? "" : value)
      .replace(/[<>&"']/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 24);
  }

  function nickname() {
    return cleanNickname(readText(NICKNAME_KEY, ""));
  }

  function countStudiedCoreUnits(studied, subjects) {
    var count = 0;
    subjects.forEach(function (subject) {
      if (!subject || !subject.id) return;
      var tracked =
        window.HubData && typeof window.HubData.getTrackedUnits === "function"
          ? window.HubData.getTrackedUnits(subject)
          : [];
      if (tracked.length) {
        tracked.forEach(function (unit) {
          if (unit && unit.id && studied[subject.id + ":" + unit.id]) count += 1;
        });
        return;
      }
      var maxLecture = 0;
      asArray(subject.sections).forEach(function (section) {
        asArray(section.files).forEach(function (file) {
          if (Number.isInteger(file && file.lecture)) {
            maxLecture = Math.max(maxLecture, file.lecture);
          }
        });
      });
      for (var lecture = 1; lecture <= maxLecture; lecture += 1) {
        if (studied[subject.id + ":" + lecture]) count += 1;
      }
    });
    return count;
  }

  function collectStats(days) {
    var mode = Number(days) === 7 ? "week" : "term";
    var span = mode === "week" ? 7 : 180;
    var start = rangeStart(span);
    var pomodoro = window.HubPomodoro;
    var dailyStats = pomodoro && pomodoro.getDailyStats ? pomodoro.getDailyStats({ days: span }) : null;
    var summary = pomodoro && pomodoro.getSummary ? pomodoro.getSummary() : null;
    var daily = (dailyStats && dailyStats.daily) || {};
    var bySubject = {};
    var focusMinutes = 0;

    if (mode === "week") {
      Object.keys(daily).forEach(function (key) {
        if (key < dateKey(start)) return;
        var entry = daily[key] || {};
        focusMinutes += number(entry.total);
        Object.keys(entry.bySubject || {}).forEach(function (subjectId) {
          bySubject[subjectId] = number(bySubject[subjectId]) + number(entry.bySubject[subjectId]);
        });
      });
    } else {
      focusMinutes = number(summary && summary.totalMinutes);
      bySubject = Object.assign({}, (summary && summary.bySubject) || {});
    }

    var history = asArray(readJson(HISTORY_KEY, [])).filter(function (entry) {
      return inRange(entry && entry.finishedAt, start);
    });
    var answered = 0;
    var correct = 0;
    history.forEach(function (entry) {
      answered += Math.max(0, number(entry.answered) || number(entry.total));
      correct += Math.max(0, number(entry.correct));
    });
    var quizAccuracy = answered ? Math.min(100, Math.max(0, Math.round((correct / answered) * 100))) : 0;

    var corrected = asObject(readJson(CORRECTED_KEY, {}));
    var masteredMistakes = Object.keys(corrected).filter(function (id) {
      return inRange(corrected[id] && corrected[id].correctedAt, start);
    }).length;

    var flashcards = asObject(readJson(FLASHCARDS_KEY, {}));
    var flashcardsReviewed = Object.keys(flashcards).filter(function (id) {
      var entry = flashcards[id] || {};
      return number(entry.lastRatedAt) >= start.getTime();
    }).length;

    var subjects = asArray(window.__SITE_DATA__ && window.__SITE_DATA__.subjects).filter(function (subject) {
      return subject && !subject.isVirtual && !subject.excludeFromStudy;
    });
    var subjectById = {};
    subjects.forEach(function (subject) {
      subjectById[subject.id] = subject;
    });
    var studied = asObject(readJson(STUDIED_KEY, {}));
    var studiedCount = countStudiedCoreUnits(studied, subjects);

    var topSubjects = Object.keys(bySubject)
      .map(function (subjectId) {
        return {
          id: subjectId,
          name: subjectName(subjectById[subjectId]),
          accent: accentColor(subjectById[subjectId] && subjectById[subjectId].accent, "#6aaab8"),
          minutes: Math.max(0, number(bySubject[subjectId])),
        };
      })
      .filter(function (entry) {
        return entry.minutes > 0;
      })
      .sort(function (a, b) {
        return b.minutes - a.minutes;
      })
      .slice(0, 4);

    return {
      mode: mode,
      days: span,
      rangeLabel: mode === "week" ? "آخر 7 أيام" : "الفصل الدراسي كامل",
      focusMinutes: focusMinutes,
      currentStreak: Math.max(0, number(dailyStats && dailyStats.currentStreak)),
      bestStreak: Math.max(0, number(dailyStats && dailyStats.bestStreak)),
      trendPct: Math.max(-100, Math.min(999, Math.round(number(dailyStats && dailyStats.trendPct)))),
      quizAttempts: history.length,
      quizAccuracy: quizAccuracy,
      masteredMistakes: masteredMistakes,
      flashcardsReviewed: flashcardsReviewed,
      studiedCount: studiedCount,
      topSubjects: topSubjects,
      nickname: nickname(),
      cohortTitle: (window.__SITE_DATA__ && window.__SITE_DATA__.title) || "IS Study Hub",
      dateLabel: new Date().toLocaleDateString("ar-EG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      starter:
        focusMinutes === 0 &&
        history.length === 0 &&
        masteredMistakes === 0 &&
        flashcardsReviewed === 0 &&
        studiedCount === 0,
    };
  }

  function roundRect(ctx, x, y, width, height, radius) {
    var r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function fitText(ctx, text, maxWidth) {
    var value = String(text || "");
    if (maxWidth <= 0) return "";
    if (ctx.measureText(value).width <= maxWidth) return value;
    while (value.length > 0 && ctx.measureText(value + "…").width > maxWidth) {
      value = value.slice(0, -1);
    }
    return value ? value + "…" : "";
  }

  function drawMetric(ctx, x, y, width, height, tag, label, value, hint, accent) {
    ctx.save();
    ctx.fillStyle = "#1b1826";
    roundRect(ctx, x, y, width, height, 8);
    ctx.fill();
    ctx.strokeStyle = "#322e45";
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, width, height, 8);
    ctx.stroke();

    ctx.save();
    roundRect(ctx, x, y, width, height, 8);
    ctx.clip();
    ctx.fillStyle = "#221f30";
    ctx.fillRect(x, y, width, 46);
    ctx.fillStyle = "#322e45";
    ctx.fillRect(x, y + 46, width, 1);
    ctx.restore();

    ctx.fillStyle = accent;
    ctx.fillRect(x + width - 4, y + 2, 4, height - 4);

    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.fillStyle = accent;
    ctx.font = "700 18px " + FONT_MONO;
    ctx.fillText(tag, x + 18, y + 30);

    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillStyle = "#cbc7bc";
    ctx.font = "500 22px " + FONT_TEXT;
    ctx.fillText(fitText(ctx, label, width - 160), x + width - 22, y + 31);

    var valueY = height <= 168 ? y + 106 : y + 122;
    var hintY = y + height - 22;
    ctx.fillStyle = "#eeece4";
    ctx.font = "700 50px " + FONT_DISPLAY;
    ctx.fillText(fitText(ctx, value, width - 48), x + width - 24, valueY);

    if (hint) {
      ctx.fillStyle = "#9893a3";
      ctx.font = "400 21px " + FONT_TEXT;
      ctx.fillText(fitText(ctx, hint, width - 48), x + width - 24, hintY);
    }
    ctx.restore();
  }

  function drawCanvas(stats) {
    var canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    var ctx = canvas.getContext("2d");
    var winX = 40;
    var winY = 40;
    var winW = 1000;
    var winH = 1270;

    ctx.fillStyle = "#0d0c14";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    roundRect(ctx, winX, winY, winW, winH, 12);
    ctx.fillStyle = "#13111c";
    ctx.fill();
    ctx.strokeStyle = "#413c58";
    ctx.lineWidth = 2;
    roundRect(ctx, winX, winY, winW, winH, 12);
    ctx.stroke();

    ctx.save();
    roundRect(ctx, winX, winY, winW, winH, 12);
    ctx.clip();
    ctx.fillStyle = "#1b1826";
    ctx.fillRect(winX, winY, winW, 64);
    ctx.fillStyle = "#322e45";
    ctx.fillRect(winX, winY + 64, winW, 2);
    ctx.restore();

    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.fillStyle = "#dc7a85";
    ctx.beginPath();
    ctx.arc(76, 72, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d9ad5c";
    ctx.beginPath();
    ctx.arc(102, 72, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#85c79a";
    ctx.beginPath();
    ctx.arc(128, 72, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.direction = "ltr";
    ctx.textAlign = "right";
    ctx.fillStyle = "#9893a3";
    ctx.font = "400 19px " + FONT_MONO;
    ctx.fillText("study-wrapped — bash — 1080x1350", 1008, 78);

    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.font = "500 22px " + FONT_MONO;
    var prompt = "~/study-hub";
    var dollar = " $ ";
    var command = "wrapped --range=" + stats.mode + (stats.nickname ? ' --user="' + stats.nickname + '"' : "");
    var promptWidth = ctx.measureText(prompt).width;
    var dollarWidth = ctx.measureText(dollar).width;
    var commandWidth = Math.max(0, winW - 72 - promptWidth - dollarWidth);
    command = fitText(ctx, command, commandWidth);
    ctx.fillStyle = "#6aaab8";
    ctx.fillText(prompt, 76, 160);
    ctx.fillStyle = "#85c79a";
    ctx.fillText(dollar, 76 + promptWidth, 160);
    ctx.fillStyle = "#eeece4";
    ctx.fillText(command, 76 + promptWidth + dollarWidth, 160);

    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillStyle = "#eeece4";
    ctx.font = "700 66px " + FONT_DISPLAY;
    ctx.fillText(stats.mode === "week" ? "حصيلتك الدراسية" : "مشوارك الدراسي", 1004, 236);

    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillStyle = "#9893a3";
    ctx.font = "400 24px " + FONT_TEXT;
    ctx.fillText(
      (stats.nickname ? "// يا " + stats.nickname + " — " : "// ") + stats.rangeLabel,
      1004,
      282
    );

    var colW = 452;
    var rowH = 188;
    drawMetric(ctx, 72, 320, colW, rowH, "[FOCUS]", "دقائق التركيز", formatMinutes(stats.focusMinutes), stats.trendPct ? "تغيّر " + (stats.trendPct > 0 ? "+" : "") + stats.trendPct + "%" : "وقت مركّز", "#6aaab8");
    drawMetric(ctx, 556, 320, colW, rowH, "[STREAK]", "السلسلة الحالية", stats.currentStreak + " يوم", "أطول سلسلة " + stats.bestStreak + " يوم", "#85c79a");
    drawMetric(ctx, 72, 532, colW, rowH, "[QUIZ]", "دقة الاختبارات", stats.quizAccuracy + "%", stats.quizAttempts + " محاولة", "#dc7a85");
    drawMetric(ctx, 556, 532, colW, rowH, "[MISTAKES]", "أخطاء تم إتقانها", String(stats.masteredMistakes), "من بنك الأسئلة", "#d9ad5c");
    drawMetric(ctx, 72, 744, 936, 164, "[CARDS]", "بطاقات راجعتها", String(stats.flashcardsReviewed), stats.studiedCount + " وحدة متذاكرة", "#9d8df1");

    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.fillStyle = "#85c79a";
    ctx.font = "500 20px " + FONT_MONO;
    ctx.fillText("$ top --subjects --limit=4", 72, 968);

    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillStyle = "#eeece4";
    ctx.font = "700 30px " + FONT_DISPLAY;
    ctx.fillText("أكتر مواد خدت وقتك", 1004, 968);

    if (stats.topSubjects.length) {
      var maxMinutes = stats.topSubjects[0].minutes || 1;
      stats.topSubjects.forEach(function (subject, index) {
        var y = 1020 + index * 52;
        var trackX = 200;
        var trackW = 490;
        var barH = 18;
        var barWidth = Math.min(trackW, Math.max(10, Math.round((subject.minutes / maxMinutes) * trackW)));

        ctx.direction = "rtl";
        ctx.textAlign = "right";
        ctx.fillStyle = "#eeece4";
        ctx.font = "500 23px " + FONT_TEXT;
        ctx.fillText(fitText(ctx, subject.name, 290), 1004, y + 6);

        ctx.fillStyle = "#221f30";
        roundRect(ctx, trackX, y - 14, trackW, barH, 3);
        ctx.fill();
        ctx.strokeStyle = "#322e45";
        ctx.lineWidth = 1;
        roundRect(ctx, trackX, y - 14, trackW, barH, 3);
        ctx.stroke();

        ctx.fillStyle = subject.accent || "#6aaab8";
        roundRect(ctx, trackX + trackW - barWidth, y - 14, barWidth, barH, 3);
        ctx.fill();

        ctx.direction = "ltr";
        ctx.textAlign = "left";
        ctx.fillStyle = "#cbc7bc";
        ctx.font = "500 20px " + FONT_MONO;
        ctx.fillText(fitText(ctx, formatMinutes(subject.minutes), 112), 72, y + 6);
      });
    } else {
      ctx.fillStyle = "#1b1826";
      roundRect(ctx, 72, 1004, 936, 92, 8);
      ctx.fill();
      ctx.strokeStyle = "#322e45";
      ctx.lineWidth = 1;
      roundRect(ctx, 72, 1004, 936, 92, 8);
      ctx.stroke();

      ctx.direction = "ltr";
      ctx.textAlign = "left";
      ctx.fillStyle = "#cbc7bc";
      ctx.font = "500 22px " + FONT_TEXT;
      var status = stats.starter
        ? "> status: idle — ابدأ أول جلسة تركيز وهتظهر إحصائياتك هنا ▌"
        : "> focus_log: 0m — لسه مفيش جلسات تركيز مسجلة في الفترة دي ▌";
      ctx.fillText(fitText(ctx, status, 900), 90, 1058);
    }

    ctx.fillStyle = "#322e45";
    ctx.fillRect(72, 1236, 936, 2);

    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.fillStyle = "#9893a3";
    ctx.font = "400 22px " + FONT_TEXT;
    ctx.fillText(fitText(ctx, stats.cohortTitle, 640), 1004, 1280);

    ctx.direction = "ltr";
    ctx.textAlign = "left";
    ctx.font = "500 20px " + FONT_MONO;
    var ok = "[OK] ";
    var date = dateKey(new Date());
    ctx.fillStyle = "#85c79a";
    ctx.fillText(ok, 72, 1280);
    ctx.fillStyle = "#9893a3";
    ctx.fillText(date, 72 + ctx.measureText(ok).width, 1280);

    ctx.restore();
    return canvas;
  }

  function downloadCanvas() {
    var canvas = state.overlay && state.overlay.querySelector("canvas");
    if (!canvas) return;
    canvas.toBlob(function (blob) {
      if (!blob) return;
      var link = document.createElement("a");
      link.download = "study-wrapped-" + dateKey(new Date()) + ".png";
      link.href = URL.createObjectURL(blob);
      link.click();
      setTimeout(function () {
        URL.revokeObjectURL(link.href);
      }, 2000);
    }, "image/png");
  }

  function shareCanvas() {
    var canvas = state.overlay && state.overlay.querySelector("canvas");
    if (!canvas) return;
    canvas.toBlob(function (blob) {
      if (!blob) return;
      var file = new File([blob], "study-wrapped-" + dateKey(new Date()) + ".png", {
        type: "image/png",
      });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: "Study Wrapped" }).catch(function (error) {
          if (!error || error.name !== "AbortError") downloadCanvas();
        });
      } else {
        downloadCanvas();
      }
    }, "image/png");
  }

  function refreshCanvas() {
    if (!state.overlay) return;
    var host = state.overlay.querySelector("[data-wrapped-canvas]");
    if (!host) return;
    state.stats = collectStats(state.mode === "week" ? 7 : 180);
    var canvas = drawCanvas(state.stats);
    host.replaceChildren(canvas);
    var note = state.overlay.querySelector("[data-wrapped-note]");
    if (note) {
      note.textContent = state.stats.starter
        ? "لسه البداية — ابدأ جلسة تركيز أو حل أسئلة وارجع تاني."
        : "";
    }
  }

  var keydownBound = false;
  var inputTimer = null;

  function onKeydown(event) {
    if (event.key === "Escape" && state.overlay && !state.overlay.hidden) {
      event.stopPropagation();
      close();
    }
  }

  function buildOverlay() {
    state.overlay = document.createElement("div");
    state.overlay.className = "wrapped-overlay";
    state.overlay.hidden = true;
    state.overlay.innerHTML = '<div class="wrapped-dialog" role="dialog" aria-modal="true" aria-label="ملخص الإنجاز"></div>';
    document.body.appendChild(state.overlay);
    if (!keydownBound) {
      document.addEventListener("keydown", onKeydown);
      keydownBound = true;
    }
    state.overlay.addEventListener("click", function (event) {
      if (event.target === state.overlay || event.target.closest("[data-wrapped-close]")) {
        close();
        return;
      }
      var mode = event.target.closest("[data-wrapped-mode]");
      if (mode) {
        state.mode = mode.dataset.wrappedMode === "term" ? "term" : "week";
        state.overlay.querySelectorAll("[data-wrapped-mode]").forEach(function (button) {
          button.classList.toggle("is-active", button.dataset.wrappedMode === state.mode);
        });
        refreshCanvas();
        return;
      }
      if (event.target.closest("[data-wrapped-download]")) {
        downloadCanvas();
        return;
      }
      if (event.target.closest("[data-wrapped-share]")) {
        shareCanvas();
      }
    });
    state.overlay.addEventListener("input", function (event) {
      if (!event.target.matches("[data-wrapped-name]")) return;
      writeText(NICKNAME_KEY, cleanNickname(event.target.value));
      if (inputTimer) clearTimeout(inputTimer);
      inputTimer = setTimeout(function () {
        inputTimer = null;
        refreshCanvas();
      }, 120);
    });
  }

  function open(mode) {
    if (!state.overlay) buildOverlay();
    state.mode = mode === "term" ? "term" : "week";
    var dialog = state.overlay.querySelector(".wrapped-dialog");
    dialog.innerHTML =
      '<header class="wrapped-head"><div><h3>ملخص إنجازي</h3><p>كارت للمشاركة من بياناتك على الجهاز فقط</p></div>' +
      '<button type="button" class="icon-btn" data-wrapped-close aria-label="إغلاق"><svg viewBox="0 0 24 24" fill="none"><path d="m7 7 10 10M17 7 7 17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button></header>' +
      '<div class="wrapped-controls">' +
      '<div class="wrapped-tabs" role="tablist"><button type="button" data-wrapped-mode="week" class="' +
      (state.mode === "week" ? "is-active" : "") +
      '">آخر 7 أيام</button><button type="button" data-wrapped-mode="term" class="' +
      (state.mode === "term" ? "is-active" : "") +
      '">الفصل كامل</button></div>' +
      '<label class="wrapped-name">اسمك (اختياري)<input type="text" maxlength="24" data-wrapped-name value="' +
      esc(nickname()) +
      '" placeholder="مثال: أحمد"></label>' +
      "</div>" +
      '<div class="wrapped-preview" data-wrapped-canvas></div>' +
      '<p class="wrapped-note" data-wrapped-note></p>' +
      '<div class="wrapped-actions"><button type="button" class="btn btn-primary" data-wrapped-download>تحميل PNG</button><button type="button" class="btn btn-ghost" data-wrapped-share>مشاركة</button><button type="button" class="btn btn-ghost" data-wrapped-close>إغلاق</button></div>';
    state.overlay.hidden = false;
    document.documentElement.style.overflow = "hidden";
    refreshCanvas();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        if (state.overlay && !state.overlay.hidden) refreshCanvas();
      });
    }
    window.HubDialog?.open?.(dialog, {
      initialFocusEl: dialog.querySelector("[data-wrapped-close]"),
    });
  }

  function close() {
    if (!state.overlay) return;
    if (inputTimer) {
      clearTimeout(inputTimer);
      inputTimer = null;
    }
    window.HubDialog?.close?.(state.overlay.querySelector(".wrapped-dialog"));
    state.overlay.hidden = true;
    document.documentElement.style.overflow = "";
  }

  window.HubWrapped = {
    collectStats: collectStats,
    open: open,
    close: close,
  };
})();
