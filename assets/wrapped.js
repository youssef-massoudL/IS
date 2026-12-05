(function () {
  "use strict";

  var WIDTH = 1080;
  var HEIGHT = 1350;
  var NICKNAME_KEY = "hub:wrappedName";
  var HISTORY_KEY = "hub:quizHistory";
  var CORRECTED_KEY = "hub:corrected";
  var FLASHCARDS_KEY = "hub:flashcards";
  var STUDIED_KEY = "hub:studied";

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

  function nickname() {
    return String(readText(NICKNAME_KEY, "") || "")
      .replace(/[<>&"']/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 24);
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
    var quizAccuracy = answered ? Math.round((correct / answered) * 100) : 0;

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
          accent: (subjectById[subjectId] && subjectById[subjectId].accent) || "#4e8d9c",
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
        flashcardsReviewed === 0,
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
    if (ctx.measureText(value).width <= maxWidth) return value;
    while (value.length > 2 && ctx.measureText(value + "…").width > maxWidth) {
      value = value.slice(0, -1);
    }
    return value + "…";
  }

  function drawMetric(ctx, x, y, width, height, label, value, hint, accent) {
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    roundRect(ctx, x, y, width, height, 26);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.11)";
    ctx.lineWidth = 2;
    roundRect(ctx, x, y, width, height, 26);
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(x + width - 34, y + 36, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.66)";
    ctx.font = '500 27px "Thmanyah Serif Text", Georgia, serif';
    ctx.textAlign = "right";
    ctx.fillText(label, x + width - 24, y + 52);
    ctx.fillStyle = "#ffffff";
    ctx.font = '700 56px "Thmanyah Serif Display", "Thmanyah Serif Text", Georgia, serif';
    ctx.fillText(fitText(ctx, value, width - 48), x + width - 24, y + 128);
    if (hint) {
      ctx.fillStyle = "rgba(255,255,255,0.52)";
      ctx.font = '400 23px "Thmanyah Serif Text", Georgia, serif';
      ctx.fillText(fitText(ctx, hint, width - 48), x + width - 24, y + 166);
    }
  }

  function drawCanvas(stats) {
    var canvas = document.createElement("canvas");
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    var ctx = canvas.getContext("2d");
    var gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    gradient.addColorStop(0, "#13111c");
    gradient.addColorStop(0.62, "#211843");
    gradient.addColorStop(1, "#281c59");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = "#4e8d9c";
    ctx.beginPath();
    ctx.arc(80, 170, 190, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#85c79a";
    ctx.beginPath();
    ctx.arc(1010, 1130, 250, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.direction = "rtl";
    ctx.textAlign = "right";
    ctx.textBaseline = "alphabetic";

    ctx.fillStyle = "#85c79a";
    ctx.font = '700 26px "Thmanyah Serif Text", Georgia, serif';
    ctx.fillText("STUDY WRAPPED · " + stats.rangeLabel, 980, 92);

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 78px "Thmanyah Serif Display", "Thmanyah Serif Text", Georgia, serif';
    ctx.fillText(stats.mode === "week" ? "حصيلتك الدراسية" : "مشوارك الدراسي", 980, 198);

    ctx.fillStyle = "rgba(255,255,255,0.62)";
    ctx.font = '400 30px "Thmanyah Serif Text", Georgia, serif';
    ctx.fillText(stats.nickname ? "يا " + stats.nickname + "، دي حصيلة الفترة:" : "دي حصيلة الفترة:", 980, 246);

    var cardWidth = 434;
    var cardHeight = 188;
    drawMetric(ctx, 62, 320, cardWidth, cardHeight, "دقائق التركيز", formatMinutes(stats.focusMinutes), stats.trendPct ? "تغيّر " + stats.trendPct + "%" : "وقت مركّز", "#4e8d9c");
    drawMetric(ctx, 584, 320, cardWidth, cardHeight, "السلسلة الحالية", stats.currentStreak + " يوم", "أطول سلسلة " + stats.bestStreak + " يوم", "#85c79a");
    drawMetric(ctx, 62, 548, cardWidth, cardHeight, "دقة الاختبارات", stats.quizAccuracy + "%", stats.quizAttempts + " محاولة", "#c85f6b");
    drawMetric(ctx, 584, 548, cardWidth, cardHeight, "أخطاء تم إتقانها", String(stats.masteredMistakes), "من بنك الأسئلة", "#a67c52");
    drawMetric(ctx, 62, 776, 956, 146, "بطاقات راجعتها", String(stats.flashcardsReviewed), stats.studiedCount + " وحدة متذاكرة", "#7c6ad9");

    ctx.fillStyle = "#ffffff";
    ctx.font = '700 36px "Thmanyah Serif Display", "Thmanyah Serif Text", Georgia, serif';
    ctx.fillText("أكتر مواد خدت وقتك", 980, 998);

    if (stats.topSubjects.length) {
      stats.topSubjects.forEach(function (subject, index) {
        var y = 1048 + index * 60;
        var max = stats.topSubjects[0].minutes || 1;
        var trackX = 180;
        var trackW = 470;
        var barWidth = Math.max(10, Math.round((subject.minutes / max) * trackW));
        ctx.fillStyle = "rgba(255,255,255,0.82)";
        ctx.font = '500 26px "Thmanyah Serif Text", Georgia, serif';
        ctx.textAlign = "right";
        ctx.fillText(fitText(ctx, subject.name, 300), 980, y + 6);
        ctx.fillStyle = "rgba(255,255,255,0.10)";
        roundRect(ctx, trackX, y - 15, trackW, 22, 11);
        ctx.fill();
        ctx.fillStyle = subject.accent || "#4e8d9c";
        roundRect(ctx, trackX + trackW - barWidth, y - 15, barWidth, 22, 11);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.68)";
        ctx.font = '500 22px "Thmanyah Serif Text", Georgia, serif';
        ctx.fillText(fitText(ctx, formatMinutes(subject.minutes), 100), 160, y + 6);
      });
    } else if (stats.starter) {
      ctx.fillStyle = "rgba(255,255,255,0.66)";
      ctx.font = '400 30px "Thmanyah Serif Text", Georgia, serif';
      ctx.fillText("لسه البداية — أول جلسة تركيز هتظهر هنا.", 980, 1080);
    }

    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.font = '400 24px "Thmanyah Serif Text", Georgia, serif';
    ctx.fillText(fitText(ctx, stats.cohortTitle, 700), 980, 1298);
    ctx.textAlign = "left";
    ctx.fillText(stats.dateLabel, 70, 1298);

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
        navigator.share({ files: [file], title: "Study Wrapped" }).catch(function () {});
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
      writeText(NICKNAME_KEY, event.target.value);
      refreshCanvas();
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
