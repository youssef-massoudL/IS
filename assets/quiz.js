(function () {
  "use strict";

  var ICONS = {
    question:
      '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2 1-1.2 1.9v.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="17" r="1" fill="currentColor"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none"><path d="M13 2 5 13.5h5.5L10 22l8-11.5h-5.5L13 2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5V12l3 1.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.4 4.4L19 7.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" fill="none"><path d="M12 4v10m0 0 3.5-3.5M12 14l-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 18.5h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    upload:
      '<svg viewBox="0 0 24 24" fill="none"><path d="M12 20V10m0 0 3.5 3.5M12 10l-3.5 3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 5.5h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none"><path d="M8.5 5.5v13l10-6.5-10-6.5Z" fill="currentColor"/></svg>',
    trash:
      '<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 7h15M9 7V4.5h6V7M6.5 7l.8 12.5h9.4L17.5 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    trophy:
      '<svg viewBox="0 0 24 24" fill="none"><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" stroke="currentColor" stroke-width="1.6"/><path d="M8 6H4.5v2A3.5 3.5 0 0 0 8 11.5M16 6h3.5v2A3.5 3.5 0 0 1 16 11.5M12 13v4M8.5 20h7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none"><path d="M19 12H5m0 0 6-6m-6 6 6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sync: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.6"/><path d="M14 14h3v3h-3zM20 14h1M14 20h1M20 20h1M17 20h1M20 17h1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  var esc = function (value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  };

  var store = {
    get: function (key, fallback) {
      if (fallback === undefined) fallback = null;
      if (window.HubStorage) return window.HubStorage.get(key, fallback);
      try {
        var val = localStorage.getItem(key);
        return val === null ? fallback : val;
      } catch (error) {
        return fallback;
      }
    },
    set: function (key, value) {
      if (window.HubStorage) return window.HubStorage.set(key, String(value));
      try {
        localStorage.setItem(key, String(value));
        return true;
      } catch (error) {
        return false;
      }
    },
    has: function (key) {
      if (window.HubStorage) return window.HubStorage.get(key, null) !== null;
      try {
        return localStorage.getItem(key) !== null;
      } catch (error) {
        return false;
      }
    },
    getJson: function (key, fallback) {
      if (window.HubStorage) return window.HubStorage.getJson(key, fallback);
      try {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (error) {
        return fallback;
      }
    },
    setJson: function (key, value) {
      if (window.HubStorage) {
        window.HubStorage.setJson(key, value);
        return true;
      }
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (error) {
        return false;
      }
    },
    remove: function (key) {
      if (window.HubStorage) {
        window.HubStorage.remove(key);
        return;
      }
      try {
        localStorage.removeItem(key);
      } catch (error) {
        return;
      }
    },
  };

  var MISTAKES_KEY = "hub:mistakes";
  var CORRECTED_KEY = "hub:corrected";
  var CONFIG_KEY = "hub:quizConfig";
  var HISTORY_KEY = "hub:quizHistory";
  var MAX_HISTORY = 40;
  var MAX_SYNC_HISTORY = 15;
  var MAX_SYNC_FLASHCARDS = 40;
  var FLASHCARDS_KEY = "hub:flashcards";
  var FLASHCARDS_CUSTOM_KEY = "hub:flashcardsCustom";
  var FOCUS_LOG_KEY = "hub:focusLog";
  var SECTION_KEY = "hub:mySection";
  var SECTION_PICKED_KEY = "hub:sectionPicked";
  var MAX_LECTURE = 7;
  var PASS_MARK = 50;

  var banks = {};
  var subjects = [];
  var questionById = {};
  var examStats = { subjects: {}, questions: {} };
  var ensureBankHook = null;
  var returnToSourceHook = null;
  var ui = {
    container: null,
    kind: null,
    subjectId: null,
    scope: "lectures",
    screen: "builder",
    config: null,
    session: null,
    message: "",
    mastered: 0,
    mistakesView: "active",
    mistakesSubject: "all",
    mistakesExamType: "all",
    mistakesLecture: "all",
    mistakesSort: "recent",
    retryingId: null,
    retryFeedback: null,
    finishConfirm: false,
    resultFilter: "wrong",
    customOpen: typeof window !== "undefined" && window.innerWidth > 720,
  };
  var timerId = null;
  var examKeysBound = false;
  var beforeUnloadBound = false;

  function hasActiveSession() {
    return Boolean(
      ui.screen === "exam" &&
        ui.session &&
        !ui.session.finished &&
        Object.keys(ui.session.answers || {}).length >= 0,
    );
  }

  var DIFFICULTY_LABELS = { all: "كل المستويات", easy: "سهل", medium: "متوسط", hard: "صعب" };
  var MODE_LABELS = {
    practice: "تدريب حر (بدون وقت)",
    timed: "محاكاة امتحان (مؤقّت)",
  };
  var REVEAL_LABELS = {
    after: "بعد انتهاء الامتحان",
    instant: "فوراً بعد كل سؤال",
  };
  var COUNT_LABELS = { 10: "10", 20: "20", 30: "30", 50: "50", all: "الكل" };
  var LAB_SHORT_LABELS = {
    "database-2": {
      1: "سكشن 1 · SQL",
      2: "سكشن 2 · T-SQL",
      3: "سكشن 3 · UDFs",
      4: "سكشن 4 · Procedures",
      5: "سكشن 5 · Triggers",
      6: "سكشن 6 · Security",
      7: "سكشن 7 · Transactions",
    },
  };

  function defaultConfig() {
    return {
      difficulty: "all",
      mode: "practice",
      revealMode: "after",
      count: 20,
      shuffle: true,
      lectures: [],
      labs: [],
      examsOnly: false,
    };
  }

  function updateData(options) {
    if (options && options.banks) {
      banks = options.banks;
      questionById = {};
      Object.keys(banks).forEach(function (subjectId) {
        var bank = banks[subjectId];
        var list = Array.isArray(bank) ? bank : Array.isArray(bank && bank.questions) ? bank.questions : [];
        list.forEach(function (question) {
          questionById[question.id] = question;
        });
      });
    }
    if (options && options.examStats !== undefined) {
      var stats = options.examStats;
      examStats =
        stats && typeof stats === "object"
          ? {
              subjects: stats.subjects && typeof stats.subjects === "object" ? stats.subjects : {},
              questions: stats.questions && typeof stats.questions === "object" ? stats.questions : {},
            }
          : { subjects: {}, questions: {} };
    }
  }

  function init(options) {
    ensureBankHook =
      options && typeof options.ensureBank === "function" ? options.ensureBank : ensureBankHook;
    returnToSourceHook =
      options && typeof options.onReturnToSource === "function" ? options.onReturnToSource : returnToSourceHook;
    subjects = ((options && options.subjects) || []).filter(function (subject) {
      if (window.HubData && typeof window.HubData.isStudySubject === "function") {
        return window.HubData.isStudySubject(subject);
      }
      return Boolean(subject && subject.id && !subject.isVirtual && !subject.excludeFromStudy);
    });
    updateData({
      banks: (options && options.banks) || {},
      examStats: options && options.examStats,
    });
    ui.config = store.getJson(CONFIG_KEY, defaultConfig());
    if (!ui.config || typeof ui.config !== "object") ui.config = defaultConfig();
    ui.config = Object.assign(defaultConfig(), ui.config);
    seedHistoryFromExamStates();
    if (!beforeUnloadBound) {
      beforeUnloadBound = true;
      window.addEventListener("beforeunload", function (event) {
        if (hasActiveSession()) {
          event.preventDefault();
          event.returnValue = "";
        }
      });
    }
  }

  function subjectById(id) {
    return (
      subjects.find(function (subject) {
        return subject.id === id;
      }) || null
    );
  }

  function bankFor(subjectId) {
    var bank = banks[subjectId];
    return Array.isArray(bank) ? bank : Array.isArray(bank && bank.questions) ? bank.questions : [];
  }

  function allQuestions() {
    var list = [];
    subjects.forEach(function (subject) {
      list = list.concat(bankFor(subject.id));
    });
    return list;
  }

  function isLabQuestion(question) {
    return Boolean(
      question &&
        (question.category === "lab" ||
          (question.lab != null && Number.isInteger(Number(question.lab)) && Number(question.lab) > 0)),
    );
  }

  function hasLabQuestions(subjectId) {
    return Boolean(subjectId && subjectId !== "all" && bankFor(subjectId).some(isLabQuestion));
  }

  function unitBadgeLabel(item) {
    var q = item && item.question ? item.question : item;
    var lab = item && item.lab != null ? item.lab : q && q.lab;
    if (lab != null && lab !== "" && Number.isInteger(Number(lab)) && Number(lab) > 0) {
      return "سكشن " + Number(lab);
    }
    var lec = item && item.lecture != null ? item.lecture : q && q.lecture;
    if (lec != null && lec !== "" && Number(lec) > 0) {
      return "محاضرة " + Number(lec);
    }
    return "عام";
  }

  function unitKeyFor(item) {
    var q = item && item.question ? item.question : item;
    var lab = item && item.lab != null ? item.lab : q && q.lab;
    if (lab != null && lab !== "" && Number.isInteger(Number(lab)) && Number(lab) > 0) {
      return "lab-" + Number(lab);
    }
    var lec = item && item.lecture != null ? item.lecture : q && q.lecture;
    if (lec != null && lec !== "" && Number(lec) > 0) {
      return "lec-" + Number(lec);
    }
    return "general";
  }

  function unitHeadingFromKey(key) {
    var s = String(key || "");
    if (s.indexOf("lab-") === 0) return "سكشن " + s.slice(4);
    if (s.indexOf("lec-") === 0) return "محاضرة " + s.slice(4);
    if (s && s !== "null" && s !== "undefined" && s !== "general") return "محاضرة " + s;
    return "عام";
  }

  function lecturesFor(subjectId) {
    var source = subjectId === "all" ? allQuestions() : bankFor(subjectId);
    var values = {};
    source.forEach(function (question) {
      if (!question || isLabQuestion(question)) return;
      if (question.lecture) values[question.lecture] = true;
    });
    return Object.keys(values)
      .map(Number)
      .sort(function (a, b) {
        return a - b;
      });
  }

  function labsFor(subjectId) {
    if (!subjectId || subjectId === "all") return [];
    var values = {};
    bankFor(subjectId).forEach(function (question) {
      if (isLabQuestion(question)) values[Number(question.lab)] = true;
    });
    return Object.keys(values)
      .map(Number)
      .sort(function (a, b) {
        return a - b;
      });
  }

  function questionExamStat(id) {
    return (id && examStats.questions && examStats.questions[id]) || null;
  }

  function subjectExamStat(subjectId) {
    return (subjectId && examStats.subjects && examStats.subjects[subjectId]) || null;
  }

  function poolFor(subjectId, config) {
    var source = subjectId === "all" ? allQuestions() : bankFor(subjectId);
    var scope = (config && config.scope) || ui.scope || "lectures";
    if (subjectId === "all" || !hasLabQuestions(subjectId)) scope = "lectures";
    if (scope === "labs") {
      var labs = Array.isArray(config && config.labs) ? config.labs : [];
      return source.filter(function (question) {
        if (!question || !question.id || !isLabQuestion(question)) return false;
        if (labs.length && labs.indexOf(Number(question.lab)) === -1) return false;
        if (config && config.difficulty !== "all" && question.difficulty !== config.difficulty) return false;
        return true;
      });
    }
    var lectures = Array.isArray(config && config.lectures) ? config.lectures : [];
    var matches = source.filter(function (question) {
      if (!question || !question.id || isLabQuestion(question)) return false;
      if (lectures.length && lectures.indexOf(Number(question.lecture)) === -1) return false;
      if (config && config.difficulty !== "all" && question.difficulty !== config.difficulty) return false;
      if (config && config.examsOnly) {
        var stat = questionExamStat(question.id);
        if (!stat || !(stat.examCount > 0)) return false;
      }
      return true;
    });
    if (!config || !config.examsOnly) return matches;
    return matches.sort(function (a, b) {
      var aStat = questionExamStat(a.id) || {};
      var bStat = questionExamStat(b.id) || {};
      return (
        (bStat.questionExamPct || 0) - (aStat.questionExamPct || 0) ||
        (bStat.topicExamPct || 0) - (aStat.topicExamPct || 0) ||
        String(a.id).localeCompare(String(b.id))
      );
    });
  }

  function shuffle(list) {
    var result = list.slice();
    for (var index = result.length - 1; index > 0; index -= 1) {
      var swap = Math.floor(Math.random() * (index + 1));
      var value = result[index];
      result[index] = result[swap];
      result[swap] = value;
    }
    return result;
  }

  function examKey(subjectId, scope) {
    return scope === "labs" ? "hub:examState:" + subjectId + ":labs" : "hub:examState:" + subjectId;
  }

  function historySubjectName(subjectId) {
    var subject = subjectById(subjectId);
    return subject ? subject.nameAr : "كل المواد";
  }

  function historySubjectAccent(subjectId) {
    var subject = subjectById(subjectId);
    return subject ? subject.accent : "#4e8d9c";
  }

  function sanitizeHistoryEntry(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    var total = Number(raw.total);
    if (!isFinite(total) || total <= 0) return null;
    var correct = Math.max(0, Math.min(total, Number(raw.correct) || 0));
    var answered = Math.max(0, Math.min(total, Number(raw.answered) || 0));
    var score = Number(raw.percent);
    if (!isFinite(score)) score = percent(correct, total);
    score = Math.max(0, Math.min(100, Math.round(score)));
    var subjectId =
      typeof raw.subjectId === "string" && raw.subjectId ? raw.subjectId : "all";
    var finishedAt = typeof raw.finishedAt === "string" ? raw.finishedAt : "";
    var id =
      typeof raw.id === "string" && raw.id
        ? raw.id
        : "qh-" + (Date.parse(finishedAt) || 0) + "-" + subjectId;
    return {
      id: id,
      subjectId: subjectId,
      mode: typeof raw.mode === "string" ? raw.mode : "practice",
      examTypeLabel: typeof raw.examTypeLabel === "string" ? raw.examTypeLabel : "",
      correct: correct,
      answered: answered,
      total: total,
      percent: score,
      finishedAt: finishedAt,
    };
  }

  function sortHistoryNewestFirst(list) {
    return list.sort(function (a, b) {
      return String(b.finishedAt || "").localeCompare(String(a.finishedAt || ""));
    });
  }

  function getHistory() {
    var raw = store.getJson(HISTORY_KEY, []);
    if (!Array.isArray(raw)) return [];
    return sortHistoryNewestFirst(
      raw
        .map(function (entry) {
          return sanitizeHistoryEntry(entry);
        })
        .filter(Boolean),
    );
  }

  function saveHistory(list) {
    var clean = sortHistoryNewestFirst(
      (Array.isArray(list) ? list : [])
        .map(function (entry) {
          return sanitizeHistoryEntry(entry);
        })
        .filter(Boolean),
    ).slice(0, MAX_HISTORY);
    store.setJson(HISTORY_KEY, clean);
    try {
      window.dispatchEvent(new CustomEvent("hub:quiz-updated"));
    } catch (error) {
      void error;
    }
    return clean;
  }

  function recordHistoryFromSession(session) {
    if (!session || !Array.isArray(session.ids)) return null;
    var total = session.ids.length;
    var answered = session.answers ? answeredCount(session) : 0;
    if (answered <= 0 || total <= 0) return null;
    var correct = correctCount(session);
    var finishedAt = session.finishedAt || new Date().toISOString();
    var subjectId = session.subjectId || "all";
    var entry = sanitizeHistoryEntry({
      id: "qh-" + (Date.parse(finishedAt) || Date.now()) + "-" + subjectId,
      subjectId: subjectId,
      mode: session.mode || "practice",
      examTypeLabel: session.examTypeLabel || "",
      correct: correct,
      answered: answered,
      total: total,
      percent: percent(correct, total),
      finishedAt: finishedAt,
    });
    if (!entry) return null;
    var list = getHistory().filter(function (item) {
      return item.id !== entry.id;
    });
    list.unshift(entry);
    saveHistory(list);
    return entry;
  }

  function seedHistoryFromExamStates() {
    if (store.has(HISTORY_KEY)) return;
    var examIds = ["all"].concat(
      subjects.map(function (subject) {
        return subject.id;
      }),
    );
    var seeded = [];
    examIds.forEach(function (subjectId) {
      var session = store.getJson(examKey(subjectId), null);
      if (!session || !session.finished || !session.score || !session.answers) return;
      var total = Number(session.score.total);
      if (!isFinite(total) || total <= 0) return;
      if (answeredCount(session) <= 0) return;
      var finishedAt = session.finishedAt || session.startedAt || "";
      var entry = sanitizeHistoryEntry({
        id: "qh-seed-" + subjectId + "-" + (Date.parse(finishedAt) || 0),
        subjectId: subjectId,
        mode: session.mode || "practice",
        examTypeLabel: session.examTypeLabel || "",
        correct: Number(session.score.correct) || 0,
        answered: answeredCount(session),
        total: total,
        percent: percent(Number(session.score.correct) || 0, total),
        finishedAt: finishedAt,
      });
      if (entry) seeded.push(entry);
    });
    store.setJson(HISTORY_KEY, sortHistoryNewestFirst(seeded).slice(0, MAX_HISTORY));
  }

  function mergeHistory(current, incoming) {
    var merged = [];
    var seen = {};
    (Array.isArray(current) ? current : [])
      .concat(Array.isArray(incoming) ? incoming : [])
      .forEach(function (raw) {
        var entry = sanitizeHistoryEntry(raw);
        if (!entry) return;
        var key = entry.id || entry.subjectId + "|" + entry.finishedAt;
        if (seen[key]) return;
        seen[key] = true;
        merged.push(entry);
      });
    return sortHistoryNewestFirst(merged).slice(0, MAX_HISTORY);
  }

  function getSummary() {
    var history = getHistory();
    var attempts = history.length;
    var scoreSum = 0;
    var bestScore = null;
    history.forEach(function (entry) {
      scoreSum += entry.percent;
      if (bestScore === null || entry.percent > bestScore) bestScore = entry.percent;
    });

    var bySubject = {};
    subjects.forEach(function (subject) {
      bySubject[subject.id] = {
        attempts: 0,
        avgScore: null,
        lastScore: null,
        activeMistakes: 0,
        mastered: 0,
      };
    });

    var subjectScoreSum = {};
    var subjectScoreCount = {};
    history.forEach(function (entry) {
      var bucket = bySubject[entry.subjectId];
      if (!bucket) return;
      bucket.attempts += 1;
      if (bucket.lastScore === null) bucket.lastScore = entry.percent;
      subjectScoreSum[entry.subjectId] = (subjectScoreSum[entry.subjectId] || 0) + entry.percent;
      subjectScoreCount[entry.subjectId] = (subjectScoreCount[entry.subjectId] || 0) + 1;
    });
    subjects.forEach(function (subject) {
      var count = subjectScoreCount[subject.id] || 0;
      if (count) {
        bySubject[subject.id].avgScore = Math.round(subjectScoreSum[subject.id] / count);
      }
    });

    var mistakes = mistakeEntries();
    mistakes.forEach(function (entry) {
      if (bySubject[entry.subjectId]) bySubject[entry.subjectId].activeMistakes += 1;
    });
    var corrected = correctedEntries();
    corrected.forEach(function (entry) {
      if (bySubject[entry.subjectId]) bySubject[entry.subjectId].mastered += 1;
    });

    var scoreRank = function (value) {
      return value === null ? 101 : value;
    };
    var weakest = null;
    var withMistakes = subjects
      .map(function (subject) {
        return { subject: subject, data: bySubject[subject.id] };
      })
      .filter(function (item) {
        return item.data.activeMistakes > 0;
      })
      .sort(function (a, b) {
        if (b.data.activeMistakes !== a.data.activeMistakes) {
          return b.data.activeMistakes - a.data.activeMistakes;
        }
        return scoreRank(a.data.avgScore) - scoreRank(b.data.avgScore);
      });
    if (withMistakes.length) weakest = withMistakes[0];
    if (!weakest) {
      var lowScores = subjects
        .map(function (subject) {
          return { subject: subject, data: bySubject[subject.id] };
        })
        .filter(function (item) {
          return (
            item.data.attempts > 0 &&
            item.data.avgScore !== null &&
            item.data.avgScore < 85
          );
        })
        .sort(function (a, b) {
          return a.data.avgScore - b.data.avgScore;
        });
      if (lowScores.length) weakest = lowScores[0];
    }

    var progress = null;
    ["all"]
      .concat(
        subjects.map(function (subject) {
          return subject.id;
        }),
      )
      .forEach(function (subjectId) {
        var session = store.getJson(examKey(subjectId), null);
        if (
          !session ||
          session.finished ||
          !Array.isArray(session.ids) ||
          !session.ids.length ||
          !session.answers ||
          answeredCount(session) <= 0
        ) {
          return;
        }
        var stamp = String(session.startedAt || "");
        if (!progress || stamp > progress.stamp) {
          progress = { stamp: stamp, subjectId: subjectId, session: session };
        }
      });

    var last = history[0] || null;
    return {
      attempts: attempts,
      avgScore: attempts ? Math.round(scoreSum / attempts) : null,
      bestScore: attempts ? bestScore : null,
      lastAttempt: last
        ? {
            id: last.id,
            subjectId: last.subjectId,
            subjectName: historySubjectName(last.subjectId),
            accent: historySubjectAccent(last.subjectId),
            correct: last.correct,
            answered: last.answered,
            total: last.total,
            percent: last.percent,
            mode: last.mode,
            examTypeLabel: last.examTypeLabel,
            finishedAt: last.finishedAt,
          }
        : null,
      activeMistakes: mistakes.length,
      masteredMistakes: corrected.length,
      weakestSubject: weakest
        ? {
            subjectId: weakest.subject.id,
            subjectName: weakest.subject.nameAr,
            accent: weakest.subject.accent,
            mistakes: weakest.data.activeMistakes,
            avgScore: weakest.data.avgScore,
          }
        : null,
      bySubject: bySubject,
      hasInProgress: progress
        ? {
            subjectId: progress.subjectId,
            subjectName: historySubjectName(progress.subjectId),
            answered: answeredCount(progress.session),
            total: progress.session.ids.length,
          }
        : null,
    };
  }

  function getMistakes() {
    var value = store.getJson(MISTAKES_KEY, {});
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function saveMistakes(value) {
    store.setJson(MISTAKES_KEY, value);
    try {
      window.dispatchEvent(new CustomEvent("hub:mistakes-updated"));
    } catch (error) {
      return;
    }
  }

  function getCorrected() {
    var value = store.getJson(CORRECTED_KEY, {});
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function saveCorrected(value) {
    store.setJson(CORRECTED_KEY, value);
  }

  function getMistakeQuestion(id) {
    return questionById[id] || null;
  }

  function isHardMistake(entry, question) {
    return (
      (Number(entry && entry.wrongCount) || 1) >= 2 ||
      Boolean(question && question.difficulty === "hard")
    );
  }

  function mistakeEntries() {
    var mistakes = getMistakes();
    return Object.keys(mistakes)
      .map(function (id) {
        var entry = mistakes[id];
        var question = getMistakeQuestion(id);
        if (!question) return null;
        return {
          id: id,
          wrongCount: Number(entry.wrongCount) || 1,
          correctStreak: Math.max(0, Number(entry.correctStreak) || 0),
          selectedAnswer:
            entry.selectedAnswer === undefined ? undefined : Number(entry.selectedAnswer),
          correctAnswer:
            entry.correctAnswer === undefined
              ? question.answer
              : Number(entry.correctAnswer),
          examType: entry.examType || "اختبار",
          lastAt: entry.lastAt || "",
          question: question,
          subjectId: entry.subjectId || question.subjectId,
          lecture: entry.lecture != null ? entry.lecture : question.lecture,
          lab: entry.lab != null ? entry.lab : question.lab || null,
          unitKey: unitKeyFor({ question: question, lecture: entry.lecture, lab: entry.lab }),
        };
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return String(b.lastAt).localeCompare(String(a.lastAt));
      });
  }

  function correctedEntries() {
    var corrected = getCorrected();
    return Object.keys(corrected)
      .map(function (id) {
        var entry = corrected[id];
        var question = getMistakeQuestion(id);
        if (!question) return null;
        return {
          id: id,
          wrongCount: Number(entry.wrongCount) || 1,
          previousSelectedAnswer:
            entry.previousSelectedAnswer === undefined
              ? undefined
              : Number(entry.previousSelectedAnswer),
          correctAnswer:
            entry.correctAnswer === undefined
              ? question.answer
              : Number(entry.correctAnswer),
          examType: entry.examType || "اختبار",
          subjectId: entry.subjectId || question.subjectId,
          lecture: entry.lecture != null ? entry.lecture : question.lecture,
          lab: entry.lab != null ? entry.lab : question.lab || null,
          unitKey: unitKeyFor({ question: question, lecture: entry.lecture, lab: entry.lab }),
          correctedAt: entry.correctedAt || "",
          lastWrongAt: entry.lastWrongAt || "",
          question: question,
        };
      })
      .filter(Boolean)
      .sort(function (a, b) {
        return String(b.correctedAt).localeCompare(String(a.correctedAt));
      });
  }

  function recordWrong(question, meta) {
    var mistakes = getMistakes();
    var corrected = getCorrected();
    var existing = mistakes[question.id] || {};
    var previousCorrected = corrected[question.id] || {};
    var now = new Date().toISOString();
    var selectedAnswer = meta && meta.selectedAnswer !== undefined ? meta.selectedAnswer : existing.selectedAnswer;
    var examType = (meta && meta.examType) || existing.examType || previousCorrected.examType || "اختبار";
    var wrongCount =
      (Number(existing.wrongCount) || 0) +
      (Number(previousCorrected.wrongCount) || 0) +
      1;
    mistakes[question.id] = {
      wrongCount: wrongCount,
      correctStreak: 0,
      selectedAnswer: selectedAnswer,
      correctAnswer: question.answer,
      examType: examType,
      subjectId: question.subjectId,
      lecture: question.lecture,
      lab: question.lab || null,
      firstAt: existing.firstAt || previousCorrected.lastWrongAt || now,
      lastAt: now,
    };
    if (previousCorrected && Object.keys(previousCorrected).length) delete corrected[question.id];
    saveMistakes(mistakes);
    saveCorrected(corrected);
  }

  function recordCorrect(question) {
    var mistakes = getMistakes();
    var corrected = getCorrected();
    var existing = mistakes[question.id];
    if (!existing) return { moved: false, streak: 0, needed: 1 };
    var needed = isHardMistake(existing, question) ? 2 : 1;
    var nextStreak = Math.max(0, Number(existing.correctStreak) || 0) + 1;
    if (nextStreak < needed) {
      existing.correctStreak = nextStreak;
      mistakes[question.id] = existing;
      saveMistakes(mistakes);
      return { moved: false, streak: nextStreak, needed: needed };
    }
    var now = new Date().toISOString();
    corrected[question.id] = {
      wrongCount: Number(existing.wrongCount) || 1,
      previousSelectedAnswer: existing.selectedAnswer,
      correctAnswer: question.answer,
      examType: existing.examType || "اختبار",
      subjectId: existing.subjectId || question.subjectId,
      lecture: existing.lecture != null ? existing.lecture : question.lecture,
      lab: existing.lab != null ? existing.lab : question.lab || null,
      lastWrongAt: existing.lastAt || now,
      correctedAt: now,
    };
    delete mistakes[question.id];
    saveMistakes(mistakes);
    saveCorrected(corrected);
    return { moved: true, streak: nextStreak, needed: needed };
  }

  function formatTime(milliseconds) {
    var total = Math.max(0, Math.floor(milliseconds / 1000));
    var minutes = Math.floor(total / 60);
    var seconds = total % 60;
    return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
  }

  function formatDate(value) {
    if (!value) return "";
    var date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    try {
      return new Intl.DateTimeFormat("ar-EG", { dateStyle: "medium", timeStyle: "short" }).format(date);
    } catch (error) {
      return date.toLocaleString();
    }
  }

  function percent(correct, total) {
    return total ? Math.round((correct / total) * 100) : 0;
  }

  function bind(container) {
    if (container.__quizBound) return;
    container.__quizBound = true;
    container.addEventListener("click", onClick);
    container.addEventListener("change", onChange);
    container.addEventListener(
      "toggle",
      function (event) {
        var details = event.target;
        if (details && details.matches && details.matches("[data-quiz-custom-details]")) {
          ui.customOpen = details.open;
        }
      },
      true,
    );
    if (!examKeysBound) {
      examKeysBound = true;
      document.addEventListener("keydown", onExamKeydown);
    }
  }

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

  function rerender() {
    if (!ui.container || !ui.container.isConnected) return;
    if (ui.kind === "mistakes") renderMistakes(ui.container, {});
    else renderPractice(ui.container, { subjectId: ui.subjectId, scope: ui.scope });
  }

  function setConfig(patch) {
    ui.config = Object.assign({}, ui.config, patch);
    store.setJson(CONFIG_KEY, ui.config);
  }

  function configChips(items, current, action) {
    return items
      .map(function (item) {
        return (
          '<button type="button" class="qchip' +
          (String(item.value) === String(current) ? " is-active" : "") +
          '" data-quiz-action="' +
          action +
          '" data-value="' +
          esc(item.value) +
          '">' +
          esc(item.label) +
          "</button>"
        );
      })
      .join("");
  }

  function subjectChips() {
    var items = [{ value: "all", label: "كل المواد" }].concat(
      subjects.map(function (subject) {
        return { value: subject.id, label: subject.nameAr };
      }),
    );
    return items
      .map(function (item) {
        return (
          '<button type="button" class="qchip' +
          (ui.subjectId === item.value ? " is-active" : "") +
          '" data-quiz-action="subject" data-value="' +
          esc(item.value) +
          '">' +
          esc(item.label) +
          "</button>"
        );
      })
      .join("");
  }

  function lectureChips() {
    var lectures = lecturesFor(ui.subjectId);
    if (!lectures.length) return '<span class="muted">لا توجد محاضرات في هذا النطاق.</span>';
    var selected = ui.config.lectures || [];
    var allOn = selected.length === 0;
    return (
      '<button type="button" class="qchip' +
      (allOn ? " is-active" : "") +
      '" data-quiz-action="lectures-all">كل المحاضرات</button>' +
      lectures
        .map(function (lecture) {
          var on = selected.indexOf(Number(lecture)) !== -1;
          return (
            '<button type="button" class="qchip' +
            (on ? " is-active" : "") +
            '" data-quiz-action="lecture" data-value="' +
            lecture +
            '">محاضرة ' +
            lecture +
            "</button>"
          );
        })
        .join("")
    );
  }

  function labChips() {
    var labs = labsFor(ui.subjectId);
    if (!labs.length) return '<span class="muted">لا توجد سكاشن في هذا النطاق.</span>';
    var selected = ui.config.labs || [];
    var allOn = selected.length === 0;
    var labels = LAB_SHORT_LABELS[ui.subjectId] || {};
    return (
      '<button type="button" class="qchip' +
      (allOn ? " is-active" : "") +
      '" data-quiz-action="labs-all">كل السكاشن</button>' +
      labs
        .map(function (lab) {
          var on = selected.indexOf(Number(lab)) !== -1;
          var text = labels[lab] || "سكشن " + lab;
          return (
            '<button type="button" class="qchip' +
            (on ? " is-active" : "") +
            '" data-quiz-action="lab" data-value="' +
            lab +
            '">' +
            esc(text) +
            "</button>"
          );
        })
        .join("")
    );
  }

  function practicalExamGuideHtml() {
    return (
      '<details class="quiz-custom-details quiz-practical-guide">' +
      '<summary class="quiz-custom-summary">' +
      '<span class="quiz-custom-title">دليل امتحان العملي + قوالب SSMS الجاهزة (12 درجة)</span>' +
      '<span class="quiz-custom-meta">6 قوالب + جداول مقارنة</span>' +
      '<span class="ci-summary-chevron" aria-hidden="true">▾</span>' +
      "</summary>" +
      '<div class="quiz-custom-body quiz-practical-body">' +
      '<section class="quiz-panel">' +
      "<h3>خطة الدرجات وقواعد النجاح في SSMS (من تجارب الطلاب)</h3>" +
      '<ul class="quiz-practical-checklist">' +
      "<li><strong>التقسيم (20 درجة):</strong> 4 أسئلة MCQ (بـ 8 درجات — تركّز على سكشن 6 و 7 + الدوال والـ Triggers) + سؤال عملي واحد على SSMS (بـ 12 درجة).</li>" +
      "<li><strong>أهم شرط للـ 12 درجة:</strong> أنشئ الـ Function أو Stored Procedure أو Trigger <strong>واستدعه بعد <code>GO</code></strong> عشان يرن ويظهر ناتج قدام المعيد!</li>" +
      "<li><strong>تجهيز الداتابيز:</strong> افتح Object Explorer وتأكد من اسم قاعدة البيانات المحملة على السيرفر، واكتب <code>USE [DBName]; GO</code> ثم <code>SELECT TOP (5) * FROM TableName;</code> لمعرفة أسماء الأعمدة بالضبط.</li>" +
      "<li><strong>استخدم <code>CREATE OR ALTER</code>:</strong> حتى تقدر تعدل وتعيد التشغيل بلا خطأ وجود الكائن مسبقًا، ولا تنسَ بادئة <code>dbo.</code> عند استدعاء أي Scalar Function.</li>" +
      "</ul>" +
      "</section>" +
      '<section class="quiz-panel">' +
      "<h3>القوالب الـ 6 الجاهزة للتطبيق المباشر في SSMS</h3>" +
      '<div class="quiz-code-grid">' +
      '<div class="quiz-code-card"><strong>1. Scalar Function — صافي ربح الفيلم بـ ID (نموذج الامتحان الفعلي)</strong><pre class="quiz-code-block" dir="ltr"><code>CREATE OR ALTER FUNCTION dbo.fn_GetMovieNetProfit (@MovieID INT)\nRETURNS DECIMAL(14,2)\nAS\nBEGIN\n    DECLARE @NetProfit DECIMAL(14,2);\n    SELECT @NetProfit = ISNULL(Revenue, 0) - ISNULL(Budget, 0)\n    FROM dbo.Movies WHERE MovieID = @MovieID;\n    RETURN ISNULL(@NetProfit, 0);\nEND;\nGO\nSELECT dbo.fn_GetMovieNetProfit(1) AS MovieNetProfit;</code></pre></div>' +
      '<div class="quiz-code-card"><strong>2. دوال الجداول (Inline TVF مقابل Multi-Statement TVF)</strong><pre class="quiz-code-block" dir="ltr"><code>-- Inline TVF (جملة SELECT واحدة بلا BEGIN/END)\nCREATE OR ALTER FUNCTION dbo.fn_AssetsByExchange (@Exch VARCHAR(20))\nRETURNS TABLE AS RETURN (\n    SELECT ticker_symbol, asset_name, current_market_price\n    FROM dbo.Asset WHERE exchange_code = @Exch\n);\nGO\nSELECT * FROM dbo.fn_AssetsByExchange(\'NASDAQ\');\n\n-- MSTVF (تعريف @Result TABLE وتنتهي بـ RETURN مجردة)\nCREATE OR ALTER FUNCTION dbo.fn_Students (@Type VARCHAR(10))\nRETURNS @Result TABLE (ID INT, FullName NVARCHAR(80))\nAS BEGIN\n    INSERT INTO @Result SELECT StudentID, FirstName + \' \' + LastName FROM Students;\n    RETURN;\nEND;\nGO\nSELECT * FROM dbo.fn_Students(\'Full\');</code></pre></div>' +
      '<div class="quiz-code-card"><strong>3. Stored Procedure (OUTPUT + تحديث البيانات)</strong><pre class="quiz-code-block" dir="ltr"><code>CREATE OR ALTER PROCEDURE dbo.usp_GetBalanceOut\n    @ClientId INT, @Balance DECIMAL(12,2) OUTPUT\nAS BEGIN\n    SET NOCOUNT ON;\n    SELECT @Balance = total_balance FROM dbo.Client WHERE client_id = @ClientId;\nEND;\nGO\nDECLARE @Out DECIMAL(12,2);\nEXEC dbo.usp_GetBalanceOut @ClientId = 1, @Balance = @Out OUTPUT;\nSELECT @Out AS Result;\n\n-- تعديل بيانات (مثال زيادة 50% لـ GPA &gt; 3.75):\nUPDATE Students SET Pocket_Money = Pocket_Money * 1.50\nWHERE StudentID = @StudentID AND GPA &gt; 3.75;</code></pre></div>' +
      '<div class="quiz-code-card"><strong>4. Transaction + @@ERROR داخل Procedure (التحويل البنكي)</strong><pre class="quiz-code-block" dir="ltr"><code>CREATE OR ALTER PROCEDURE dbo.usp_Transfer (@FromAcc INT, @ToAcc INT, @Amt DECIMAL(12,2))\nAS BEGIN\n    BEGIN TRANSACTION T1;\n    IF NOT EXISTS (SELECT 1 FROM Customers WHERE Accno = @FromAcc AND Balance &gt;= @Amt)\n    BEGIN RAISERROR(\'Insufficient funds\', 16, 1); ROLLBACK TRANSACTION T1; RETURN; END\n    UPDATE Customers SET Balance = Balance - @Amt WHERE Accno = @FromAcc;\n    IF (@@ERROR &lt;&gt; 0) BEGIN ROLLBACK TRANSACTION T1; RETURN; END\n    UPDATE Customers SET Balance = Balance + @Amt WHERE Accno = @ToAcc;\n    IF (@@ERROR &lt;&gt; 0) ROLLBACK TRANSACTION T1;\n    ELSE COMMIT TRANSACTION T1;\nEND;\nGO\nEXEC dbo.usp_Transfer 1, 2, 500;</code></pre></div>' +
      '<div class="quiz-code-card"><strong>5. Triggers (AFTER UPDATE بجدولي inserted/deleted + INSTEAD OF على View)</strong><pre class="quiz-code-block" dir="ltr"><code>CREATE OR ALTER TRIGGER dbo.trg_GuardSalary ON dbo.Employee\nAFTER UPDATE AS BEGIN\n    IF UPDATE(Salary) AND EXISTS (SELECT 1 FROM inserted WHERE Salary &lt;= 0)\n    BEGIN RAISERROR(\'Invalid salary\', 16, 1); ROLLBACK TRANSACTION; END\nEND;\nGO\n-- على View نستخدم INSTEAD OF فقط (مثل الأرشفة بدل الحذف):\nCREATE OR ALTER TRIGGER dbo.trg_ArchiveDel ON dbo.vw_Active_Assets\nINSTEAD OF DELETE AS BEGIN\n    INSERT INTO dbo.Asset_Archive SELECT ticker_symbol, asset_name FROM deleted;\nEND;</code></pre></div>' +
      '<div class="quiz-code-card"><strong>6. SQL Server Security (Logins, Users, Schemas, GRANT/REVOKE CASCADE/DENY)</strong><pre class="quiz-code-block" dir="ltr"><code>CREATE LOGIN [U1] WITH PASSWORD = \'Pass@123\', DEFAULT_DATABASE = [alpha];\nCREATE USER [U1] FOR LOGIN [U1] WITH DEFAULT_SCHEMA = [dbo];\nCREATE ROLE [Librarian];\nALTER ROLE [Librarian] ADD MEMBER [U1];\nALTER SCHEMA [Lib] TRANSFER [dbo].[Books];\nGRANT SELECT, UPDATE (Salary) ON dbo.Employee TO [Librarian] WITH GRANT OPTION;\nREVOKE GRANT OPTION FOR SELECT ON dbo.Employee FROM [Librarian] CASCADE;\nDENY DELETE ON dbo.Books TO [U1]; -- يتغلب على أي Role\nGRANT SELECT (Title, Year) ON dbo.Books TO public; -- لكل المستخدمين\nSELECT * FROM sys.server_principals; SELECT * FROM sys.database_principals;</code></pre></div>' +
      "</div>" +
      "</section>" +
      '<section class="quiz-panel">' +
      "<h3>مقارنة سريعة: Functions vs. Procedures vs. Triggers</h3>" +
      '<div class="quiz-table-wrap"><table class="quiz-cheat-table">' +
      "<thead><tr><th>الميزة</th><th>Function (UDF)</th><th>Stored Procedure</th><th>Trigger</th></tr></thead>" +
      "<tbody>" +
      "<tr><td>الاستدعاء</td><td>داخل <code>SELECT</code> / <code>FROM</code></td><td><code>EXEC proc_name</code></td><td>تلقائي عند الحدث (بلا <code>EXEC</code>)</td></tr>" +
      "<tr><td>المعاملات</td><td>Input فقط</td><td>Input و <code>OUTPUT</code></td><td>لا يقبل معاملات</td></tr>" +
      "<tr><td>تعديل الجداول / Transactions</td><td>ممنوع (Read-only)</td><td>مسموح</td><td>مسموح (و<code>ROLLBACK</code> يلغي الحدث)</td></tr>" +
      "</tbody></table></div>" +
      "</section>" +
      '<section class="quiz-panel">' +
      "<h3>مستويات العزل الـ 5 في SQL Server</h3>" +
      '<div class="quiz-table-wrap"><table class="quiz-cheat-table">' +
      "<thead><tr><th>المستوى</th><th>Dirty</th><th>Non-repeatable</th><th>Phantom</th><th>ملاحظة</th></tr></thead>" +
      "<tbody>" +
      "<tr><td><code>READ UNCOMMITTED</code></td><td>ممكن</td><td>ممكن</td><td>ممكن</td><td>أقل حماية</td></tr>" +
      "<tr><td><code>READ COMMITTED</code> (الافتراضي)</td><td>ممنوع</td><td>ممكن</td><td>ممكن</td><td>السلوك الافتراضي</td></tr>" +
      "<tr><td><code>REPEATABLE READ</code></td><td>ممنوع</td><td>ممنوع</td><td>ممكن</td><td>يحمي الصفوف المقروءة</td></tr>" +
      "<tr><td><code>SERIALIZABLE</code></td><td>ممنوع</td><td>ممنوع</td><td>ممنوع</td><td>يستخدم Range Locks</td></tr>" +
      "<tr><td><code>SNAPSHOT</code></td><td>ممنوع</td><td>ممنوع</td><td>ممنوع</td><td>نسخة لحظية للبيانات</td></tr>" +
      "</tbody></table></div>" +
      "</section>" +
      "</div></details>"
    );
  }

  function builderCard() {
    if (ui.scope === "labs" && !hasLabQuestions(ui.subjectId)) ui.scope = "lectures";
    var hasLabs = hasLabQuestions(ui.subjectId);
    var isLabs = ui.scope === "labs";
    var activeConfig = Object.assign({}, ui.config, { scope: ui.scope });
    var pool = poolFor(ui.subjectId, activeConfig);
    var session = store.getJson(examKey(ui.subjectId, ui.scope), null);
    var canResume = session && !session.finished && Array.isArray(session.ids) && session.ids.length;
    var subjectObj = subjectById(ui.subjectId);
    var subjectName = ui.subjectId === "all" ? "كل المواد" : (subjectObj || {}).nameAr || "";
    var subjectAccentColor = (subjectObj && subjectObj.accent) || "var(--palette-teal)";
    var lecCount = poolFor(ui.subjectId, { difficulty: "all", lectures: [], examsOnly: false, scope: "lectures" }).length;
    var labCount = hasLabs
      ? poolFor(ui.subjectId, { difficulty: "all", labs: [], scope: "labs" }).length
      : 0;
    var totalForSubject = isLabs ? labCount : lecCount;
    var matchingMistakes = mistakeEntries().filter(function (entry) {
      if (ui.subjectId !== "all" && entry.subjectId !== ui.subjectId) return false;
      if (hasLabs) {
        return isLabs ? isLabQuestion(entry.question) : !isLabQuestion(entry.question);
      }
      return true;
    }).length;
    var scopeSwitcherHtml = hasLabs
      ? '<section class="quiz-panel quiz-scope-panel" style="--accent:' +
        esc(subjectAccentColor) +
        '">' +
        "<h3>نوع الاختبار</h3>" +
        '<div class="guide-category-switch quiz-scope-switch" role="tablist" aria-label="اختر نوع الاختبار">' +
        '<button type="button" role="tab" aria-selected="' +
        (!isLabs ? "true" : "false") +
        '" class="guide-category-btn' +
        (!isLabs ? " is-active" : "") +
        '" data-quiz-action="scope" data-value="lectures">' +
        '<span>المحاضرات</span><span class="guide-category-count">' +
        lecCount +
        "</span></button>" +
        '<button type="button" role="tab" aria-selected="' +
        (isLabs ? "true" : "false") +
        '" class="guide-category-btn' +
        (isLabs ? " is-active" : "") +
        '" data-quiz-action="scope" data-value="labs">' +
        '<span>السكاشن والعملي (Labs)</span><span class="guide-category-count">' +
        labCount +
        "</span></button>" +
        "</div>" +
        "</section>"
      : "";
    var presetsHtml =
      '<section class="quiz-panel quiz-presets-panel">' +
      "<h3>ابدأ بسرعة</h3>" +
      '<div class="quiz-presets">' +
      '<button type="button" class="quiz-preset-btn" data-quiz-action="preset-quick"' +
      (totalForSubject ? "" : " disabled") +
      ">" +
      '<span class="quiz-preset-icon" aria-hidden="true">' + ICONS.play + "</span>" +
      '<span class="quiz-preset-text"><strong>' +
      (isLabs ? "تدريب عملي سريع" : "تدريب سريع") +
      "</strong><span>10 أسئلة · تصحيح فوري</span></span>" +
      "</button>" +
      '<button type="button" class="quiz-preset-btn" data-quiz-action="preset-midterm"' +
      (totalForSubject ? "" : " disabled") +
      ">" +
      '<span class="quiz-preset-icon" aria-hidden="true">' + ICONS.clock + "</span>" +
      '<span class="quiz-preset-text"><strong>' +
      (isLabs ? "محاكاة امتحان العملي" : "محاكاة امتحان") +
      "</strong><span>" +
      (isLabs ? "20 سؤال · 20 دقيقة" : "30 سؤال · 30 دقيقة") +
      "</span></span>" +
      "</button>" +
      (isLabs && ui.subjectId === "database-2"
        ? '<button type="button" class="quiz-preset-btn" data-quiz-action="preset-labs-hot"' +
          (totalForSubject ? "" : " disabled") +
          ">" +
          '<span class="quiz-preset-icon" aria-hidden="true">' + ICONS.bolt + "</span>" +
          '<span class="quiz-preset-text"><strong>تركيز امتحان العملي (سكشن 6 و 7 + الدوال والـ Triggers)</strong><span>15 سؤال · تصحيح فوري</span></span>' +
          "</button>"
        : "") +
      (matchingMistakes > 0
        ? '<button type="button" class="quiz-preset-btn is-mistakes" data-quiz-action="preset-mistakes">' +
          '<span class="quiz-preset-icon" aria-hidden="true">' + ICONS.bolt + "</span>" +
          '<span class="quiz-preset-text"><strong>راجع أخطائي</strong><span>' +
          matchingMistakes +
          " سؤال للمراجعة</span></span></button>"
        : "") +
      "</div>" +
      (canResume
        ? '<button type="button" class="btn quiz-resume-btn" data-quiz-action="resume">استكمل الجلسة السابقة</button>'
        : "") +
      "</section>";
    var subjectRail =
      '<section class="quiz-panel">' +
      "<h3>المادة</h3>" +
      '<div class="qchips quiz-subject-rail">' +
      subjectChips() +
      "</div>" +
      "</section>";
    var scopeFilterSection = isLabs
      ? '<section class="quiz-panel">' +
        "<h3>1. نطاق السكاشن (Labs)</h3>" +
        '<div class="qchips">' +
        labChips() +
        "</div>" +
        "</section>"
      : '<section class="quiz-panel">' +
        "<h3>1. نطاق المحاضرات</h3>" +
        '<div class="qchips">' +
        lectureChips() +
        "</div>" +
        "</section>" +
        '<section class="quiz-panel">' +
        "<h3>نطاق المصادر</h3>" +
        '<div class="qchips">' +
        '<button type="button" class="qchip' +
        (!ui.config.examsOnly ? " is-active" : "") +
        '" data-quiz-action="exams-only" data-value="all">كل الأسئلة</button>' +
        '<button type="button" class="qchip is-exam-filter' +
        (ui.config.examsOnly ? " is-active" : "") +
        '" data-quiz-action="exams-only" data-value="exams">' +
        "أسئلة الامتحانات السابقة فقط</button>" +
        "</div></section>";
    return (
      '<div class="quiz-builder">' +
      subjectRail +
      scopeSwitcherHtml +
      presetsHtml +
      '<details class="quiz-custom-details" data-quiz-custom-details' +
      (ui.customOpen ? " open" : "") +
      ">" +
      '<summary class="quiz-custom-summary">' +
      '<span class="quiz-custom-title">إعدادات مخصصة</span>' +
      '<span class="quiz-custom-meta">' +
      pool.length +
      " سؤال متاح</span>" +
      '<span class="ci-summary-chevron" aria-hidden="true">▾</span>' +
      "</summary>" +
      '<div class="quiz-custom-body">' +
      scopeFilterSection +
      '<section class="quiz-panel quiz-two-col">' +
      "<div><h3>2. مستوى الصعوبة</h3><div class=\"qchips\">" +
      configChips(
        Object.keys(DIFFICULTY_LABELS).map(function (value) {
          return { value: value, label: DIFFICULTY_LABELS[value] };
        }),
        ui.config.difficulty,
        "difficulty",
      ) +
      "</div></div>" +
      "<div><h3>3. عدد الأسئلة</h3><div class=\"qchips\">" +
      configChips(
        Object.keys(COUNT_LABELS).map(function (value) {
          return { value: value, label: COUNT_LABELS[value] };
        }),
        String(ui.config.count),
        "count",
      ) +
      "</div></div>" +
      "</section>" +
      '<section class="quiz-panel quiz-two-col">' +
      "<div><h3>4. نمط الاختبار</h3><div class=\"qchips\">" +
      configChips(
        Object.keys(MODE_LABELS).map(function (value) {
          var label =
            value === "timed"
              ? isLabs
                ? "محاكاة العملي (20 دقيقة)"
                : "محاكاة ميدترم (30 دقيقة)"
              : MODE_LABELS[value];
          return { value: value, label: label };
        }),
        ui.config.mode,
        "mode",
      ) +
      "</div></div>" +
      "<div><h3>5. إظهار الإجابات</h3><div class=\"qchips\">" +
      configChips(
        Object.keys(REVEAL_LABELS).map(function (value) {
          return {
            value: value,
            label: REVEAL_LABELS[value] + (value === "after" ? " (الافتراضي)" : ""),
          };
        }),
        ui.config.revealMode,
        "reveal-mode",
      ) +
      "</div></div>" +
      "</section>" +
      '<div class="quiz-shuffle-row">' +
      '<label class="quiz-switch"><input type="checkbox" data-quiz-shuffle ' +
      (ui.config.shuffle ? "checked" : "") +
      "><span>خلط الأسئلة عشوائيًا</span></label>" +
      "</div>" +
      "</div></details>" +
      (isLabs && ui.subjectId === "database-2" ? practicalExamGuideHtml() : "") +
      '<div class="quiz-summary">' +
      "<div><strong>" +
      pool.length +
      "</strong><span>" +
      (isLabs ? "سؤال متاح في سكاشن " : "سؤال متاح في ") +
      esc(subjectName) +
      "</span></div>" +
      "<div>" +
      '<button type="button" class="btn btn-primary" data-quiz-action="start" ' +
      (pool.length ? "" : "disabled") +
      ">" +
      ICONS.play +
      "<span>ابدأ الآن</span></button>" +
      "</div>" +
      "</div>" +
      (!isLabs && ui.config.examsOnly && !pool.length
        ? '<div class="quiz-note">لا توجد أسئلة امتحانات سابقة مسجلة لهذه المادة حالياً</div>'
        : "") +
      (ui.message ? '<div class="quiz-note">' + ui.message + "</div>" : "") +
      '<div class="quiz-tools">' +
      '<button type="button" class="btn btn-sm" data-quiz-action="export">' +
      ICONS.download +
      "<span>تصدير التقدم</span></button>" +
      '<button type="button" class="btn btn-sm" data-quiz-action="import">' +
      ICONS.upload +
      "<span>استيراد التقدم</span></button>" +
      '<a class="btn btn-sm" href="#mistakes">' +
      ICONS.bolt +
      "<span>بنك أخطائي</span></a>" +
      "</div>" +
      '<input type="file" accept="application/json,.json" data-quiz-import hidden>' +
      "</div>"
    );
  }

  function telemetryStat(icon, label, value, href) {
    var body =
      icon +
      "<span>" +
      esc(label) +
      "</span><strong>" +
      esc(value) +
      "</strong>";
    if (href) {
      return (
        '<a class="qt-stat" href="' + esc(href) + '">' + body + "</a>"
      );
    }
    return '<span class="qt-stat">' + body + "</span>";
  }

  function performanceStrip() {
    var summary = getSummary();
    if (
      summary.attempts <= 0 &&
      summary.activeMistakes <= 0 &&
      summary.masteredMistakes <= 0
    ) {
      return "";
    }
    var chips = "";
    if (summary.attempts > 0) {
      chips += telemetryStat(ICONS.question, "الاختبارات المكتملة", summary.attempts, "");
    }
    if (summary.avgScore !== null) {
      chips += telemetryStat(ICONS.trophy, "متوسط الدرجات", summary.avgScore + "%", "");
    }
    chips += telemetryStat(
      ICONS.bolt,
      "أخطاء للمراجعة",
      summary.activeMistakes,
      summary.activeMistakes > 0 ? "#mistakes" : "",
    );
    if (summary.masteredMistakes > 0) {
      chips += telemetryStat(ICONS.check, "أسئلة متقنة", summary.masteredMistakes, "");
    }
    return (
      '<div class="quiz-telemetry-strip" aria-label="ملخص أدائك في الاختبارات" style="--accent:' +
      historySubjectAccent(ui.subjectId) +
      '">' +
      chips +
      "</div>"
    );
  }

  function renderPractice(container, options) {
    bind(container);
    ui.container = container;
    var subjectId = (options && options.subjectId) || "all";
    var requestedScope =
      options && options.scope === "labs" && hasLabQuestions(subjectId) ? "labs" : options && options.scope === "lectures" ? "lectures" : null;
    if (ui.kind !== "practice" || ui.subjectId !== subjectId || (requestedScope && requestedScope !== ui.scope)) {
      ui.kind = "practice";
      ui.subjectId = subjectId;
      ui.scope = requestedScope || (hasLabQuestions(subjectId) && ui.scope === "labs" ? "labs" : "lectures");
      ui.screen = "builder";
      ui.session = null;
      ui.message = "";
      ui.mastered = 0;
    } else if (ui.scope === "labs" && !hasLabQuestions(subjectId)) {
      ui.scope = "lectures";
    }
    if (ui.screen === "exam" && ui.session) {
      renderExam(container);
      return;
    }
    if (ui.screen === "result" && ui.session) {
      renderResult(container);
      return;
    }
    setExamActiveClass(false);
    container.innerHTML =
      '<div class="feature-page quiz-page">' +
      '<h2 class="sr-only">بنك الأسئلة والامتحانات التفاعلية</h2>' +
      performanceStrip() +
      builderCard() +
      "</div>";
    startTimer();
  }

  function subjectName(subjectId) {
    var subject = subjectById(subjectId);
    return subject ? subject.nameAr : subjectId;
  }

  function subjectAccent(subjectId) {
    var subject = subjectById(subjectId);
    return subject ? subject.accent : "#c85f6b";
  }

  function optionText(question, index) {
    if (index === undefined || index === null || !question.options[index]) return "غير مسجل";
    return question.options[index];
  }

  function rawMistakeEntries() {
    return ui.mistakesView === "corrected" ? correctedEntries() : mistakeEntries();
  }

  function currentMistakeViewEntries() {
    var entries = rawMistakeEntries().filter(function (entry) {
      if (ui.mistakesSubject !== "all" && entry.subjectId !== ui.mistakesSubject) return false;
      if (ui.mistakesExamType !== "all" && entry.examType !== ui.mistakesExamType) return false;
      if (ui.mistakesLecture !== "all" && String(entry.unitKey) !== String(ui.mistakesLecture)) {
        return false;
      }
      return true;
    });
    if (ui.mistakesSort === "exam-freq") {
      entries.sort(function (a, b) {
        var aStat = questionExamStat(a.id) || {};
        var bStat = questionExamStat(b.id) || {};
        return (
          (bStat.questionExamPct || 0) - (aStat.questionExamPct || 0) ||
          (bStat.topicExamPct || 0) - (aStat.topicExamPct || 0) ||
          (Number(b.wrongCount) || 0) - (Number(a.wrongCount) || 0) ||
          String(b.lastAt).localeCompare(String(a.lastAt))
        );
      });
    }
    return entries;
  }

  function filterChips(entries, key, action, labelPrefix) {
    var values = [];
    entries.forEach(function (entry) {
      var value = String(entry[key]);
      if (values.indexOf(value) === -1) values.push(value);
    });
    values.sort(function (a, b) {
      if (key === "unitKey") {
        var al = a.indexOf("lab-") === 0 ? 1 : 0;
        var bl = b.indexOf("lab-") === 0 ? 1 : 0;
        if (al !== bl) return al - bl;
        var anum = Number(a.replace(/^[a-z]+-/, ""));
        var bnum = Number(b.replace(/^[a-z]+-/, ""));
        if (!Number.isNaN(anum) && !Number.isNaN(bnum)) return anum - bnum;
      }
      var an = Number(a);
      var bn = Number(b);
      if (!Number.isNaN(an) && !Number.isNaN(bn)) return an - bn;
      return a.localeCompare(b, "ar");
    });
    return values
      .map(function (value) {
        var selected =
          key === "unitKey" || key === "lecture"
            ? ui.mistakesLecture === value
            : ui.mistakesExamType === value;
        var label =
          key === "unitKey"
            ? unitHeadingFromKey(value)
            : labelPrefix
              ? labelPrefix + " " + value
              : value;
        return (
          '<button type="button" class="qchip' +
          (selected ? " is-active" : "") +
          '" data-quiz-action="' +
          action +
          '" data-value="' +
          esc(value) +
          '">' +
          esc(label) +
          "</button>"
        );
      })
      .join("");
  }

  function retryForm(entry, feedback) {
    var question = entry.question;
    return (
      '<div class="mistake-retry">' +
      '<div class="quiz-options">' +
      question.options
        .map(function (option, index) {
          var state = "";
          if (feedback) {
            if (index === entry.correctAnswer || index === question.answer) state = " is-correct";
            else if (index === feedback.selected) state = " is-wrong";
          }
          return (
            '<button type="button" class="quiz-option' +
            state +
            '" data-quiz-action="retry-single-answer" data-id="' +
            esc(entry.id) +
            '" data-value="' +
            index +
            '">' +
            '<span class="quiz-option-letter">' +
            String.fromCharCode(65 + index) +
            "</span>" +
            '<span dir="auto">' +
            esc(option) +
            "</span>" +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      "</div>"
    );
  }

  function examBadges(entry) {
    var stat = questionExamStat(entry.id);
    if (!stat || !(stat.totalExams > 0)) return "";
    var questionPct = Number(stat.questionExamPct) || 0;
    var topicPct = Number(stat.topicExamPct) || 0;
    if (!(questionPct > 0) && topicPct < 15) return "";
    var badges = "";
    if (questionPct > 0) {
      badges +=
        '<span class="chip chip-exam-freq">تكرر في ' +
        esc(stat.examCount || 0) +
        "/" +
        esc(stat.totalExams) +
        " امتحانات (" +
        esc(questionPct) +
        "%)</span>";
    }
    if (topicPct >= 15) {
      badges +=
        '<span class="chip chip-exam-topic">موضوعه ' + esc(topicPct) + "% من الامتحان</span>";
    }
    return badges;
  }

  function renderMistakeCard(entry) {
    var question = entry.question;
    var feedback = ui.retryFeedback && ui.retryFeedback.id === entry.id ? ui.retryFeedback : null;
    var hard = isHardMistake(entry, question);
    var streak = Math.max(0, Number(entry.correctStreak) || 0);
    return (
      '<article class="mistake-card" data-mistake-id="' +
      esc(entry.id) +
      '" style="--accent:' +
      subjectAccent(entry.subjectId) +
      '">' +
      '<div class="mistake-badges">' +
      '<span class="chip">' +
      esc(subjectName(entry.subjectId)) +
      "</span>" +
      '<span class="chip">' +
      esc(unitBadgeLabel(entry)) +
      "</span>" +
      '<span class="chip is-secondary-badge">' +
      esc(entry.examType) +
      "</span>" +
      '<span class="chip is-wrong">للمراجعة · أخطأت ' +
      entry.wrongCount +
      " مرة</span>" +
      (hard && streak > 0
        ? '<span class="chip is-streak">' + streak + "/2 نحو التصحيح</span>"
        : "") +
      examBadges(entry) +
      "</div>" +
      '<p class="mistake-question" dir="auto">' +
      esc(question.q) +
      "</p>" +
      '<div class="mistake-compare">' +
      '<div class="mistake-answer is-wrong"><span>اختيارك</span><p dir="auto">' +
      esc(optionText(question, entry.selectedAnswer)) +
      "</p></div>" +
      '<div class="mistake-answer is-correct"><span>الإجابة الصحيحة</span><p dir="auto">' +
      esc(optionText(question, entry.correctAnswer === undefined ? question.answer : entry.correctAnswer)) +
      "</p></div>" +
      "</div>" +
      '<div class="mistake-explanation"><strong>الشرح</strong><p dir="auto">' +
      esc(question.explanation || "لا يوجد شرح متاح لهذا السؤال.") +
      "</p></div>" +
      (feedback
        ? '<div class="retry-feedback ' +
          (feedback.correct ? "is-correct" : "is-wrong") +
          '">' +
          (feedback.correct
            ? feedback.movedToCorrected
              ? "أحسنت! تم نقل السؤال إلى تبويب تصحيح."
              : "إجابة صحيحة (" +
                (feedback.streak || 1) +
                "/" +
                (feedback.needed || 2) +
                ") — أجب صحيحًا مرة أخرى لنقله إلى تصحيح."
            : "إجابة غير صحيحة — راجع الشرح وحاول مجددًا.") +
          "</div>"
        : "") +
      '<div class="mistake-actions">' +
      '<button type="button" class="btn btn-sm" data-quiz-action="retry-single" data-value="' +
      esc(entry.id) +
      '">' +
      (ui.retryingId === entry.id ? "إغلاق المحاولة" : "أعد حل السؤال") +
      "</button>" +
      "</div>" +
      (ui.retryingId === entry.id ? retryForm(entry, feedback) : "") +
      "</article>"
    );
  }

  function correctedCard(entry) {
    var question = entry.question;
    return (
      '<article class="mistake-card is-corrected" style="--accent:' +
      subjectAccent(entry.subjectId) +
      '">' +
      '<div class="mistake-badges">' +
      '<span class="chip">' +
      esc(subjectName(entry.subjectId)) +
      "</span>" +
      '<span class="chip">' +
      esc(unitBadgeLabel(entry)) +
      "</span>" +
      '<span class="chip">' +
      esc(entry.examType) +
      "</span>" +
      '<span class="chip is-correct">تم التصحيح ' +
      esc(formatDate(entry.correctedAt)) +
      "</span>" +
      examBadges(entry) +
      "</div>" +
      '<p class="mistake-question" dir="auto">' +
      esc(question.q) +
      "</p>" +
      '<div class="mistake-compare">' +
      '<div class="mistake-answer is-wrong"><span>إجابتك السابقة</span><p dir="auto">' +
      esc(optionText(question, entry.previousSelectedAnswer)) +
      "</p></div>" +
      '<div class="mistake-answer is-correct"><span>الإجابة الصحيحة</span><p dir="auto">' +
      esc(optionText(question, entry.correctAnswer === undefined ? question.answer : entry.correctAnswer)) +
      "</p></div>" +
      "</div>" +
      '<div class="mistake-explanation"><strong>الشرح</strong><p dir="auto">' +
      esc(question.explanation || "لا يوجد شرح متاح لهذا السؤال.") +
      "</p></div>" +
      "</article>"
    );
  }

  function renderCorrectedGroups(entries) {
    if (!entries.length) {
      return (
        '<div class="empty">' +
        ICONS.trophy +
        "<strong>لا توجد أسئلة مصححة بعد</strong><span>حل سؤالًا من أخطائك بشكل صحيح مرة واحدة لينتقل إلى هنا.</span></div>"
      );
    }
    var tree = {};
    entries.forEach(function (entry) {
      tree[entry.subjectId] = tree[entry.subjectId] || {};
      tree[entry.subjectId][entry.examType] = tree[entry.subjectId][entry.examType] || {};
      var unitKey = entry.unitKey || unitKeyFor(entry);
      tree[entry.subjectId][entry.examType][unitKey] =
        tree[entry.subjectId][entry.examType][unitKey] || [];
      tree[entry.subjectId][entry.examType][unitKey].push(entry);
    });
    return Object.keys(tree)
      .map(function (subjectId) {
        var examTypes = tree[subjectId];
        return (
          '<section class="corrected-subject">' +
          '<h3 class="corrected-subject-head"><span class="dot" style="background:' +
          subjectAccent(subjectId) +
          '"></span>' +
          esc(subjectName(subjectId)) +
          "</h3>" +
          Object.keys(examTypes)
            .map(function (examType) {
              var lectures = examTypes[examType];
              return (
                '<div class="corrected-exam">' +
                '<h4 class="corrected-exam-head">' +
                esc(examType) +
                "</h4>" +
                Object.keys(lectures)
                  .sort(function (a, b) {
                    var al = a.indexOf("lab-") === 0 ? 1 : 0;
                    var bl = b.indexOf("lab-") === 0 ? 1 : 0;
                    if (al !== bl) return al - bl;
                    var an = Number(a.replace(/^[a-z]+-/, ""));
                    var bn = Number(b.replace(/^[a-z]+-/, ""));
                    if (!Number.isNaN(an) && !Number.isNaN(bn)) return an - bn;
                    return String(a).localeCompare(String(b));
                  })
                  .map(function (unitKey) {
                    var items = lectures[unitKey];
                    return (
                      '<div class="corrected-lecture">' +
                      '<h5 class="corrected-lecture-head">' +
                      esc(unitHeadingFromKey(unitKey)) +
                      '<span class="count">' +
                      items.length +
                      "</span></h5>" +
                      items.map(correctedCard).join("") +
                      "</div>"
                    );
                  })
                  .join("") +
                "</div>"
              );
            })
            .join("") +
          "</section>"
        );
      })
      .join("");
  }

  function renderMistakes(container, options) {
    bind(container);
    ui.container = container;
    if (options && options.subjectId) ui.mistakesSubject = options.subjectId;
    if (options && options.sort) {
      ui.mistakesSort = options.sort === "exam-freq" ? "exam-freq" : "recent";
    }
    if (ui.kind !== "mistakes") {
      ui.kind = "mistakes";
      ui.subjectId = "mistakes";
      ui.screen = "builder";
      ui.session = null;
      ui.message = "";
      ui.mastered = 0;
    }
    if (ui.screen === "exam" && ui.session) {
      renderExam(container);
      return;
    }
    if (ui.screen === "result" && ui.session) {
      renderResult(container);
      return;
    }
    setExamActiveClass(false);
    var activeEntries = mistakeEntries();
    var corrected = correctedEntries();
    var baseEntries = ui.mistakesView === "corrected" ? corrected : activeEntries;
    var viewEntries = currentMistakeViewEntries();
    var subjectCounts = {};
    baseEntries.forEach(function (entry) {
      subjectCounts[entry.subjectId] = (subjectCounts[entry.subjectId] || 0) + 1;
    });
    var subjectTabs =
      '<button type="button" class="qchip' +
      (ui.mistakesSubject === "all" ? " is-active" : "") +
      '" data-quiz-action="mistakes-subject-tab" data-value="all">كل المواد (' +
      baseEntries.length +
      ")</button>" +
      subjects
        .map(function (subject) {
          return (
            '<button type="button" class="qchip' +
            (ui.mistakesSubject === subject.id ? " is-active" : "") +
            '" data-quiz-action="mistakes-subject-tab" data-value="' +
            esc(subject.id) +
            '">' +
            esc(subject.nameAr) +
            " (" +
            (subjectCounts[subject.id] || 0) +
            ")</button>"
          );
        })
        .join("");
    var subjectFiltered = baseEntries.filter(function (entry) {
      return ui.mistakesSubject === "all" || entry.subjectId === ui.mistakesSubject;
    });
    var examTypeChips = filterChips(subjectFiltered, "examType", "mistakes-exam-type", "");
    var lectureSource = subjectFiltered.filter(function (entry) {
      return ui.mistakesExamType === "all" || entry.examType === ui.mistakesExamType;
    });
    var lectureChips = filterChips(lectureSource, "unitKey", "mistakes-lecture", "");
    var filters =
      ui.mistakesView === "corrected"
        ? '<div class="mistakes-filters">' +
          '<div class="filter-row"><span>نوع الاختبار</span><div class="qchips">' +
          '<button type="button" class="qchip' +
          (ui.mistakesExamType === "all" ? " is-active" : "") +
          '" data-quiz-action="mistakes-exam-type" data-value="all">الكل</button>' +
          examTypeChips +
          "</div></div>" +
          '<div class="filter-row"><span>الوحدة</span><div class="qchips">' +
          '<button type="button" class="qchip' +
          (ui.mistakesLecture === "all" ? " is-active" : "") +
          '" data-quiz-action="mistakes-lecture" data-value="all">الكل</button>' +
          lectureChips +
          "</div></div>" +
          "</div>"
        : "";
    var moreMenu =
      '<details class="hub-more-menu mistakes-more-menu">' +
      '<summary class="hub-more-summary" aria-label="خيارات إضافية">' +
      '<span class="hub-more-dots" aria-hidden="true">⋯</span>' +
      "</summary>" +
      '<div class="hub-more-panel">' +
      '<button type="button" class="btn btn-sm" data-quiz-action="open-sync">' +
      ICONS.sync +
      "<span>نقل تقدمي للموبايل</span></button>" +
      '<button type="button" class="btn btn-sm" data-quiz-action="export">' +
      ICONS.download +
      "<span>تصدير</span></button>" +
      '<button type="button" class="btn btn-sm" data-quiz-action="import">' +
      ICONS.upload +
      "<span>استيراد</span></button>" +
      "</div></details>";
    var sortChips =
      '<div class="qchips mistakes-sort-inline">' +
      '<span class="mistakes-sort-label">ترتيب</span>' +
      '<button type="button" class="qchip' +
      (ui.mistakesSort === "recent" ? " is-active" : "") +
      '" data-quiz-action="mistakes-sort" data-value="recent">الأحدث</button>' +
      '<button type="button" class="qchip' +
      (ui.mistakesSort === "exam-freq" ? " is-active" : "") +
      '" data-quiz-action="mistakes-sort" data-value="exam-freq">الأكثر تكراراً في الامتحانات</button>' +
      "</div>";
    var activeList = viewEntries.map(renderMistakeCard).join("");
    var correctedList = renderCorrectedGroups(viewEntries);
    var isEmpty = !viewEntries.length;
    container.innerHTML =
      '<div class="feature-page quiz-page">' +
      '<h2 class="sr-only">بنك أخطائي</h2>' +
      '<div class="mistakes-toolbar">' +
      '<div class="mistakes-top-row">' +
      '<div class="mistakes-view-tabs" role="tablist" aria-label="عرض بنك الأخطاء">' +
      '<button type="button" role="tab" aria-selected="' +
      (ui.mistakesView === "active") +
      '" tabindex="' +
      (ui.mistakesView === "active" ? "0" : "-1") +
      '" class="qchip' +
      (ui.mistakesView === "active" ? " is-active" : "") +
      '" data-quiz-action="mistakes-view" data-value="active">أخطائي (' +
      activeEntries.length +
      ")</button>" +
      '<button type="button" role="tab" aria-selected="' +
      (ui.mistakesView === "corrected") +
      '" tabindex="' +
      (ui.mistakesView === "corrected" ? "0" : "-1") +
      '" class="qchip' +
      (ui.mistakesView === "corrected" ? " is-active" : "") +
      '" data-quiz-action="mistakes-view" data-value="corrected">تصحيح (' +
      corrected.length +
      ")</button>" +
      "</div>" +
      moreMenu +
      "</div>" +
      '<div class="qchips mistakes-subject-tabs">' +
      subjectTabs +
      "</div>" +
      filters +
      '<div class="mistakes-actions">' +
      (ui.mistakesView === "active" && viewEntries.length
        ? '<button type="button" class="btn btn-primary" data-quiz-action="start-mistakes" data-value="all">' +
          ICONS.play +
          "<span>امتحن في أخطاء التبويب الحالي (" +
          viewEntries.length +
          ")</span></button>"
        : "") +
      (ui.mistakesView === "active" ? sortChips : "") +
      "</div>" +
      '<input type="file" accept="application/json,.json" data-quiz-import hidden>' +
      "</div>" +
      (ui.message ? '<div class="quiz-note">' + ui.message + "</div>" : "") +
      (ui.mistakesView === "active"
        ? isEmpty
          ? '<div class="empty">' +
            ICONS.trophy +
            "<strong>لا توجد أخطاء في هذا التبويب</strong><span>ابدأ اختبارًا، وسيظهر هنا كل سؤال تخطئ فيه.</span>" +
            '<a class="btn btn-sm" href="#practice">' +
            ICONS.question +
            "<span>ابدأ أول اختبار</span></a></div>"
          : '<div class="mistake-list">' + activeList + "</div>"
        : correctedList) +
      "</div>";
  }

  function sessionQuestions(session) {
    return session.ids
      .map(function (id) {
        return questionById[id];
      })
      .filter(Boolean);
  }

  function startSession(kind, subjectId, config, explicitIds) {
    var pool;
    var hasExplicit = Array.isArray(explicitIds);
    if (hasExplicit) {
      pool = explicitIds
        .map(function (id) {
          return questionById[id];
        })
        .filter(Boolean);
      if (!pool.length) {
        ui.message =
          kind === "mistakes"
            ? "لا توجد أسئلة في بنك الأخطاء ضمن هذا النطاق."
            : "لا توجد أسئلة مطابقة لهذا النطاق.";
        if (kind !== "mistakes") {
          var expBankSize = subjectId === "all" ? allQuestions().length : bankFor(subjectId).length;
          window.HubAnalytics?.trackError?.({
            error_code: expBankSize === 0 ? "empty_question_bank" : "empty_quiz_pool",
            context: "quiz.startSession.explicit",
            subject_id: subjectId,
            message: expBankSize === 0 ? "Question bank served 0 questions" : "Explicit quiz matched 0 questions",
            fatal: expBankSize === 0,
          });
        }
        rerender();
        return;
      }
      if (kind === "mistakes") {
        config = Object.assign({}, config, { count: "all", mode: "practice" });
      }
    } else {
      pool = poolFor(subjectId, config);
    }
    if (!pool.length) {
      ui.message = "لا توجد أسئلة مطابقة للفلاتر الحالية.";
      var bankSize = subjectId === "all" ? allQuestions().length : bankFor(subjectId).length;
      window.HubAnalytics?.trackError?.({
        error_code: bankSize === 0 ? "empty_question_bank" : "empty_quiz_pool",
        context: "quiz.startSession",
        subject_id: subjectId,
        message: bankSize === 0 ? "Question bank served 0 questions" : "Selected quiz filters matched 0 questions",
        fatal: bankSize === 0,
      });
      rerender();
      return;
    }
    if (config.shuffle) pool = shuffle(pool);
    var scope = (config && config.scope) || (hasExplicit ? "lectures" : ui.scope) || "lectures";
    if (subjectId === "all" || (scope === "labs" && !hasLabQuestions(subjectId))) scope = "lectures";
    var limit = config.count === "all" ? pool.length : Math.min(Number(config.count) || 20, pool.length);
    var chosen = pool.slice(0, limit);
    var revealMode = config.revealMode || "after";
    var examTypeLabel;
    if (config.examTypeLabel) {
      examTypeLabel = String(config.examTypeLabel);
    } else if (kind === "mistakes") {
      examTypeLabel = scope === "labs" ? "اختبار أخطاء السكاشن" : "اختبار أخطائي";
    } else if (scope === "labs") {
      examTypeLabel =
        config.mode === "timed"
          ? "محاكاة العملي (السكاشن)" + (revealMode === "instant" ? " (تصحيح فوري)" : " (بعد الانتهاء)")
          : revealMode === "instant"
            ? "تدريب عملي فوري (السكاشن)"
            : "تدريب السكاشن والعملي";
    } else if (config.mode === "timed") {
      examTypeLabel =
        "محاكاة ميدترم" + (revealMode === "instant" ? " (تصحيح فوري)" : " (بعد الانتهاء)");
    } else {
      examTypeLabel =
        revealMode === "instant" ? "تدريب فوري" : "تدريب حر (بعد الانتهاء)";
    }
    var timerMinutes = scope === "labs" ? 20 : 30;
    var session = {
      version: 1,
      kind: kind,
      subjectId: subjectId,
      scope: scope,
      mode: config.mode,
      revealMode: revealMode,
      examTypeLabel: examTypeLabel,
      ids: chosen.map(function (question) {
        return question.id;
      }),
      customIds: hasExplicit && kind !== "mistakes"
        ? chosen.map(function (question) {
            return question.id;
          })
        : null,
      returnTo: config.returnTo || null,
      index: 0,
      answers: {},
      revealed: {},
      startedAt: new Date().toISOString(),
      deadline: config.mode === "timed" ? Date.now() + timerMinutes * 60 * 1000 : null,
      finished: false,
      mastered: 0,
      score: null,
    };
    ui.session = session;
    ui.screen = "exam";
    ui.mastered = 0;
    ui.message = "";
    ui.finishConfirm = false;
    store.setJson(examKey(subjectId, scope), session);
    window.HubAnalytics?.trackEvent?.("quiz_start", {
      subject_id: subjectId,
      quiz_kind: kind,
      quiz_mode: config.mode || "practice",
      reveal_mode: revealMode,
      question_count: chosen.length,
      exam_type_label: examTypeLabel,
      is_custom: Boolean(hasExplicit && kind !== "mistakes"),
      exams_only: Boolean(config.examsOnly),
    });
    rerender();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startCustomQuiz(options) {
    options = options || {};
    var subjectId = options.subjectId || "all";
    var rawIds = Array.isArray(options.questionIds) ? options.questionIds : [];
    var seen = {};
    var validIds = [];
    rawIds.forEach(function (id) {
      if (!id || seen[id] || !questionById[id]) return;
      seen[id] = true;
      validIds.push(id);
    });
    ui.kind = "practice";
    ui.subjectId = subjectId;
    if (!validIds.length) {
      ui.screen = "builder";
      ui.session = null;
      ui.message = "لا توجد أسئلة متاحة لهذا الجزء حالياً.";
      window.HubAnalytics?.trackError?.({
        error_code: "empty_custom_quiz",
        context: "quiz.startCustomQuiz",
        subject_id: subjectId,
        message: "Custom quiz had 0 valid questionIds",
        fatal: false,
      });
      rerender();
      return false;
    }
    startSession(
      "practice",
      subjectId,
      {
        count: "all",
        mode: options.mode === "timed" ? "timed" : "practice",
        revealMode: options.revealMode === "after" ? "after" : "instant",
        shuffle: options.shuffle !== false,
        examTypeLabel: options.title || "اختبار الملخص",
        returnTo: options.returnTo || null,
      },
      validIds,
    );
    startTimer();
    return true;
  }

  function startFromMistakes() {
    var entries = currentMistakeViewEntries();
    if (!entries.length) return;
    startSession(
      "mistakes",
      "mistakes:filtered",
      {
        count: "all",
        mode: "practice",
        shuffle: ui.mistakesSort !== "exam-freq",
        revealMode: ui.config.revealMode || "after",
      },
      entries.map(function (entry) {
        return entry.id;
      }),
    );
  }

  function startMistakesForSubject(subjectId, scope) {
    var hasLabs = hasLabQuestions(subjectId);
    var entries = mistakeEntries().filter(function (entry) {
      if (subjectId && subjectId !== "all" && entry.subjectId !== subjectId) return false;
      if (hasLabs && (scope === "labs" || scope === "lectures")) {
        return scope === "labs" ? isLabQuestion(entry.question) : !isLabQuestion(entry.question);
      }
      return true;
    });
    if (!entries.length) return;
    startSession(
      "mistakes",
      !subjectId || subjectId === "all" ? "mistakes:all" : "mistakes:" + subjectId,
      {
        count: "all",
        mode: "practice",
        scope: scope || "lectures",
        shuffle: true,
        revealMode: "instant",
      },
      entries.map(function (entry) {
        return entry.id;
      }),
    );
  }

  function retrySingleAnswer(id, selected) {
    var question = getMistakeQuestion(id);
    if (!question) return;
    var entry =
      mistakeEntries().find(function (item) {
        return item.id === id;
      }) || {};
    if (selected === question.answer) {
      var result = recordCorrect(question);
      if (result.moved) ui.mastered += 1;
      ui.retryFeedback = {
        id: id,
        selected: selected,
        correct: true,
        movedToCorrected: result.moved,
        streak: result.streak,
        needed: result.needed,
      };
      ui.retryingId = null;
      ui.message = "";
    } else {
      recordWrong(question, {
        selectedAnswer: selected,
        examType: entry.examType || "إعادة حل سؤال",
      });
      ui.retryFeedback = {
        id: id,
        selected: selected,
        correct: false,
        movedToCorrected: false,
      };
      ui.retryingId = id;
      ui.message = "";
    }
    window.HubAnalytics?.trackEvent?.("mistake_retry", {
      subject_id: question.subjectId || undefined,
      question_id: id,
      is_correct: selected === question.answer,
      moved_to_mastered: Boolean(ui.retryFeedback && ui.retryFeedback.movedToCorrected),
    });
    rerender();
  }

  function currentQuestion() {
    if (!ui.session) return null;
    return questionById[ui.session.ids[ui.session.index]] || null;
  }

  function answeredCount(session) {
    return Object.keys(session.answers).length;
  }

  function correctCount(session) {
    var count = 0;
    session.ids.forEach(function (id) {
      var question = questionById[id];
      if (!question) return;
      if (session.answers[id] === question.answer) count += 1;
    });
    return count;
  }

  function timerUrgency(leftMs) {
    if (leftMs <= 60000) return "final";
    if (leftMs <= 5 * 60000) return "soon";
    return "calm";
  }

  function setExamActiveClass(active) {
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.toggle("is-exam-active", !!active);
    }
  }

  function examHeader(session, question, total, finishControl) {
    var subject = subjectById(question.subjectId);
    var leftMs = (session.deadline || Date.now()) - Date.now();
    var timer =
      session.mode === "timed"
        ? '<span class="quiz-timer" data-quiz-timer data-urgency="' +
          timerUrgency(leftMs) +
          '">' +
          formatTime(leftMs) +
          "</span>"
        : "";
    var exitControl = session.returnTo
      ? '<button type="button" class="btn btn-sm" data-quiz-action="return-source">' +
        ICONS.close +
        "<span>" +
        (session.returnTo.sectionId ? "العودة للبطاقة" : "العودة للملخص") +
        "</span></button>"
      : '<a class="btn btn-sm" href="#' +
        (session.kind === "mistakes"
          ? "mistakes"
          : "practice/" + esc(session.subjectId) + (session.scope === "labs" ? "/labs" : "")) +
        '" data-quiz-action="exit">' +
        ICONS.close +
        "<span>خروج</span></a>";
    return (
      '<div class="quiz-exam-head">' +
      '<div class="quiz-exam-title">' +
      exitControl +
      "<div><strong>" +
      esc(subject ? subject.nameAr : "") +
      "</strong><span>" +
      esc(unitBadgeLabel(question)) +
      " · " +
      esc(DIFFICULTY_LABELS[question.difficulty] || question.difficulty) +
      "</span></div>" +
      "</div>" +
      '<div class="quiz-exam-stats">' +
      '<span class="quiz-progress-label">السؤال ' +
      (ui.session.index + 1) +
      " من " +
      total +
      "</span>" +
      timer +
      (session.revealMode === "instant"
        ? '<span class="quiz-score">' + correctCount(session) + " صحيحة</span>"
        : '<span class="quiz-score">' + answeredCount(session) + " مُجابة</span>") +
      "</div>" +
      (finishControl || "") +
      "</div>" +
      '<div class="quiz-progress"><span style="width:' +
      Math.round(((session.index + 1) / total) * 100) +
      '%"></span></div>'
    );
  }

  function optionClass(session, question, index) {
    var selected = session.answers[question.id];
    var revealed = session.revealed[question.id];
    if (revealed) {
      if (index === question.answer) return " is-correct";
      if (index === selected) return " is-wrong";
    }
    if (selected === index) return " is-selected";
    return "";
  }

  function renderExam(container) {
    var session = ui.session;
    var total = session.ids.length;
    var question = currentQuestion();
    if (!question) {
      finishSession();
      return;
    }
    setExamActiveClass(true);
    var subject = subjectById(question.subjectId);
    var selected = session.answers[question.id];
    var revealed = session.revealed[question.id];
    var options = question.options
      .map(function (option, index) {
        return (
          '<button type="button" class="quiz-option' +
          optionClass(session, question, index) +
          '" data-quiz-action="answer" data-value="' +
          index +
          '" ' +
          (revealed ? "disabled" : "") +
          ">" +
          '<span class="quiz-option-letter">' +
          String.fromCharCode(65 + index) +
          "</span>" +
          '<span dir="auto">' +
          esc(option) +
          "</span>" +
          "</button>"
        );
      })
      .join("");
    var instant = session.revealMode === "instant";
    var isLast = session.index === total - 1;
    var answered = selected !== undefined;
    var unanswered = total - answeredCount(session);
    var finishControl = ui.finishConfirm
      ? '<div class="quiz-finish-confirm" role="group" aria-label="تأكيد إنهاء الاختبار">' +
        '<button type="button" class="btn btn-danger is-confirm" data-quiz-action="finish-confirm">' +
        (unanswered > 0
          ? "تأكيد الإنهاء (متبقي " + unanswered + " بدون إجابة)"
          : "تأكيد إنهاء الاختبار وعرض النتيجة") +
        "</button>" +
        '<button type="button" class="btn btn-ghost" data-quiz-action="finish-cancel">إلغاء</button>' +
        "</div>"
      : '<button type="button" class="btn btn-danger" data-quiz-action="finish">إنهاء الاختبار</button>';
    var explanation =
      revealed && question.explanation
        ? '<div class="quiz-explanation"><strong>التفسير</strong><p dir="auto">' +
          esc(question.explanation) +
          "</p></div>"
        : "";
    var toast =
      ui.mastered > 0
        ? '<div class="quiz-toast">تم إتقان ' + ui.mastered + " سؤال 🎉</div>"
        : "";
    container.innerHTML =
      '<div class="feature-page quiz-page">' +
      '<div class="quiz-exam" style="--accent:' +
      (subject ? subject.accent : "#4e8d9c") +
      '">' +
      toast +
      examHeader(session, question, total, finishControl) +
      '<div class="quiz-card">' +
      '<div class="quiz-card-meta"><span class="chip">' +
      esc(subject ? subject.nameAr : "") +
      "</span><span class=\"chip\">" +
      esc(unitBadgeLabel(question)) +
      "</span><span class=\"chip\">" +
      esc(DIFFICULTY_LABELS[question.difficulty] || question.difficulty) +
      "</span></div>" +
      '<h3 class="quiz-question" dir="auto">' +
      esc(question.q) +
      "</h3>" +
      '<div class="quiz-options">' +
      options +
      "</div>" +
      explanation +
      (instant && !revealed
        ? '<p class="quiz-hint">اختر إجابة لعرض التصحيح والتفسير فورًا.</p>'
        : !instant && !revealed
          ? '<p class="quiz-hint">ستظهر الإجابات بعد انتهاء الامتحان.</p>'
          : "") +
      "</div>" +
      '<div class="quiz-nav">' +
      '<button type="button" class="btn" data-quiz-action="prev" ' +
      (session.index === 0 ? "disabled" : "") +
      ">السابق</button>" +
      "<div>" +
      (instant && isLast
        ? '<button type="button" class="btn btn-primary" data-quiz-action="finish" ' +
          (answered ? "" : "disabled") +
          ">عرض النتيجة</button>"
        : instant
          ? '<button type="button" class="btn btn-primary" data-quiz-action="next" ' +
            (answered ? "" : "") +
            ">التالي</button>"
          : '<button type="button" class="btn btn-primary" data-quiz-action="next">' +
            (isLast ? "مراجعة وإنهاء" : "التالي") +
            "</button>") +
      "</div>" +
      "</div>" +
      '<div class="quiz-dots">' +
      session.ids
        .map(function (id, index) {
          var q = questionById[id];
          var state = session.answers[id] !== undefined ? " is-answered" : "";
          if (session.revealed[id] && q) {
            state = session.answers[id] === q.answer ? " is-correct" : " is-wrong";
          }
          return (
            '<button type="button" class="quiz-dot' +
            state +
            (index === session.index ? " is-current" : "") +
            '" data-quiz-action="jump" data-value="' +
            index +
            '"' +
            (index === session.index ? ' aria-current="step"' : "") +
            ' aria-label="السؤال ' +
            (index + 1) +
            '">' +
            (index + 1) +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      '<p class="quiz-kbd-hint">اختصارات لوحة المفاتيح: <kbd>1</kbd>–<kbd>4</kbd> للاختيار · <kbd>→</kbd> <kbd>←</kbd> للتنقل</p>' +
      "</div>" +
      "</div>";
    if (window.matchMedia && window.matchMedia("(max-width: 720px)").matches) {
      var currentDot = container.querySelector(".quiz-dot.is-current");
      if (currentDot && typeof currentDot.scrollIntoView === "function") {
        requestAnimationFrame(function () {
          currentDot.scrollIntoView({ behavior: "instant", block: "nearest", inline: "center" });
        });
      }
    }
    startTimer();
  }

  function finishSession(auto) {
    var session = ui.session;
    if (!session || session.finished) return;
    ui.finishConfirm = false;
    ui.resultFilter = "wrong";
    session.finished = true;
    session.finishedAt = new Date().toISOString();
    session.score = { correct: correctCount(session), total: session.ids.length, auto: Boolean(auto) };
    if (session.revealMode !== "instant") {
      session.ids.forEach(function (id) {
        var question = questionById[id];
        if (!question) return;
        var answer = session.answers[id];
        if (answer === undefined) return;
        if (answer === question.answer) {
          if (recordCorrect(question).moved) ui.mastered += 1;
        } else {
          recordWrong(question, {
            selectedAnswer: answer,
            examType: session.examTypeLabel,
          });
        }
      });
    }
    store.setJson(examKey(session.subjectId, session.scope), session);
    recordHistoryFromSession(session);
    var durationSec = session.startedAt
      ? Math.max(0, Math.round((Date.now() - Date.parse(session.startedAt)) / 1000))
      : undefined;
    window.HubAnalytics?.trackEvent?.("quiz_complete", {
      subject_id: session.subjectId,
      quiz_kind: session.kind,
      quiz_mode: session.mode || "practice",
      reveal_mode: session.revealMode || "after",
      question_count: session.ids.length,
      correct_count: session.score.correct,
      wrong_count: session.ids.length - session.score.correct,
      score_pct: percent(session.score.correct, session.ids.length),
      duration_sec: durationSec,
      auto_submitted: Boolean(auto),
      mastered_count: ui.mastered,
    });
    ui.screen = "result";
    clearTimer();
    setExamActiveClass(false);
    rerender();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderResult(container) {
    setExamActiveClass(false);
    var session = ui.session;
    var questions = sessionQuestions(session);
    var correct = correctCount(session);
    var total = session.ids.length;
    var unanswered = total - answeredCount(session);
    var score = percent(correct, total);
    var passed = score >= PASS_MARK;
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
    var reviewListHtml = shownItems
      .map(function (item) {
        var question = item.question;
        return (
          '<div class="quiz-review-item' +
          (item.isCorrect ? " is-correct" : "") +
          '">' +
          '<div class="quiz-review-q"><span class="chip">' +
          esc(unitBadgeLabel(question)) +
          "</span><p dir=\"auto\">" +
          esc(question.q) +
          "</p></div>" +
          (item.isCorrect
            ? '<div class="quiz-review-answer"><span class="quiz-mark is-correct">' +
              ICONS.check +
              ' إجابتك صحيحة</span><p dir="auto">' +
              esc(question.options[question.answer]) +
              "</p></div>"
            : '<div class="quiz-review-answer"><span class="quiz-mark is-correct">' +
              ICONS.check +
              ' الصحيحة</span><p dir="auto">' +
              esc(question.options[question.answer]) +
              "</p></div>" +
              (item.answer === undefined
                ? '<div class="quiz-review-answer"><span class="quiz-mark">لم تُجب</span></div>'
                : '<div class="quiz-review-answer"><span class="quiz-mark is-wrong">' +
                  ICONS.close +
                  ' إجابتك</span><p dir="auto">' +
                  esc(question.options[item.answer]) +
                  "</p></div>")) +
          (question.explanation
            ? '<div class="quiz-explanation"><strong>التفسير</strong><p dir="auto">' +
              esc(question.explanation) +
              "</p></div>"
            : "") +
          "</div>"
        );
      })
      .join("");
    var subject = subjectById(session.kind === "mistakes" ? null : session.subjectId);
    container.innerHTML =
      '<div class="feature-page quiz-page">' +
      '<div class="quiz-result-hero ' +
      (passed ? "is-pass" : "is-fail") +
      '">' +
      '<span class="eyebrow">' +
      ICONS.trophy +
      " نتيجة الاختبار</span>" +
      '<div class="quiz-result-score"><strong>' +
      score +
      "%</strong><span>" +
      correct +
      " من " +
      total +
      " صحيحة</span></div>" +
      "<h2>" +
      (passed ? "أداء جيد، استمر!" : "تحتاج مراجعة إضافية") +
      "</h2>" +
      '<div class="quiz-result-stats">' +
      '<span class="chip">' +
      ICONS.check +
      " صحيحة " +
      correct +
      "</span>" +
      '<span class="chip">' +
      ICONS.close +
      " خاطئة " +
      (total - correct - unanswered) +
      "</span>" +
      '<span class="chip">' +
      ICONS.question +
      " بدون إجابة " +
      unanswered +
      "</span>" +
      (session.mode === "timed" ? '<span class="chip">' + ICONS.clock + " محاكاة 30 دقيقة</span>" : "") +
      "</div>" +
      (ui.mastered > 0 ? '<div class="quiz-toast">تم إتقان ' + ui.mastered + " سؤال 🎉</div>" : "") +
      "</div>" +
      '<div class="quiz-result-actions">' +
      (session.returnTo
        ? '<button type="button" class="btn btn-primary" data-quiz-action="return-source">' +
          (session.returnTo.sectionId ? "العودة لنفس البطاقة في الملخص" : "العودة للملخص") +
          "</button>"
        : "") +
      '<button type="button" class="' +
      (session.returnTo ? "btn" : "btn btn-primary") +
      '" data-quiz-action="restart">إعادة بنفس الإعدادات</button>' +
      '<button type="button" class="btn" data-quiz-action="new">اختبار جديد</button>' +
      (wrong.length
        ?       '<button type="button" class="btn" data-quiz-action="retry-wrong">امتحن في الأخطاء</button>'
        : "") +
      '<a class="btn" href="#mistakes" data-quiz-action="go-mistakes">' + ICONS.bolt + "<span>بنك أخطائي</span></a>" +
      '<button type="button" class="btn btn-sm" data-quiz-action="export">' +
      ICONS.download +
      "<span>تصدير التقدم</span></button>" +
      '<input type="file" accept="application/json,.json" data-quiz-import hidden>' +
      "</div>" +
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
      "</section>" +
      "</div>";
    startTimer();
  }

  function startTimer() {
    clearTimer();
    var session = ui.session;
    if (!session || session.mode !== "timed" || session.finished) return;
    var tick = function () {
      var current = ui.session;
      if (!current || current !== session || current.finished) {
        clearTimer();
        return;
      }
      var left = (session.deadline || Date.now()) - Date.now();
      var el = ui.container && ui.container.querySelector("[data-quiz-timer]");
      if (el) {
        el.textContent = formatTime(left);
        el.setAttribute("data-urgency", timerUrgency(left));
      }
      if (left <= 0) {
        clearTimer();
        finishSession(true);
      }
    };
    tick();
    timerId = setInterval(tick, 1000);
  }

  function clearTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function answer(index) {
    var session = ui.session;
    var question = currentQuestion();
    if (!session || !question) return;
    if (session.revealed[question.id]) return;
    ui.finishConfirm = false;
    session.answers[question.id] = index;
    if (session.revealMode === "instant") {
      session.revealed[question.id] = true;
      if (index === question.answer) {
        if (recordCorrect(question).moved) ui.mastered += 1;
      } else {
        recordWrong(question, {
          selectedAnswer: index,
          examType: session.examTypeLabel,
        });
      }
    }
    store.setJson(examKey(session.subjectId, session.scope), session);
    rerender();
  }

  function nextQuestion() {
    var session = ui.session;
    if (!session) return;
    ui.finishConfirm = false;
    if (session.index < session.ids.length - 1) {
      session.index += 1;
      store.setJson(examKey(session.subjectId, session.scope), session);
      rerender();
    } else if (session.mode === "timed" || session.revealMode !== "instant") {
      finishSession();
    }
  }

  function prevQuestion() {
    var session = ui.session;
    if (!session || session.index === 0) return;
    ui.finishConfirm = false;
    session.index -= 1;
    store.setJson(examKey(session.subjectId, session.scope), session);
    rerender();
  }

  function jumpTo(index) {
    var session = ui.session;
    if (!session) return;
    var value = Number(index);
    if (!Number.isInteger(value) || value < 0 || value >= session.ids.length) return;
    ui.finishConfirm = false;
    session.index = value;
    store.setJson(examKey(session.subjectId, session.scope), session);
    rerender();
  }

  function retryWrong() {
    var session = ui.session;
    if (!session) return;
    var ids = session.ids.filter(function (id) {
      var question = questionById[id];
      return question && session.answers[id] !== question.answer;
    });
    if (!ids.length) return;
    startSession(
      "mistakes",
      "mistakes:retry",
      { count: "all", mode: "practice", shuffle: true, returnTo: session.returnTo || null },
      ids,
    );
  }

  function restart() {
    var session = ui.session;
    if (!session) return;
    var subjectId = session.kind === "mistakes" ? "mistakes" : session.subjectId;
    var scope = session.scope || "lectures";
    ui.screen = "builder";
    store.remove(examKey(session.subjectId, scope));
    rerender();
    if (session.kind === "mistakes") {
      startFromMistakes("all");
    } else if (Array.isArray(session.customIds) && session.customIds.length) {
      startCustomQuiz({
        subjectId: subjectId,
        questionIds: session.customIds,
        title: session.examTypeLabel,
        mode: session.mode,
        revealMode: session.revealMode,
        shuffle: true,
        returnTo: session.returnTo || null,
      });
    } else {
      startSession("practice", subjectId, Object.assign({}, ui.config, { scope: scope }));
    }
  }

  function compactFlashcards() {
    var reviews = store.getJson(FLASHCARDS_KEY, {});
    if (!reviews || typeof reviews !== "object" || Array.isArray(reviews)) return {};
    var ids = Object.keys(reviews)
      .sort(function (a, b) {
        var ra = Number(reviews[a] && (reviews[a].lastRatedAt || reviews[a].t)) || 0;
        var rb = Number(reviews[b] && (reviews[b].lastRatedAt || reviews[b].t)) || 0;
        return rb - ra;
      })
      .slice(0, MAX_SYNC_FLASHCARDS);
    var compact = {};
    ids.forEach(function (id) {
      var raw = reviews[id] || {};
      compact[id] = {
        d: Number(raw.dueAt != null ? raw.dueAt : raw.d) || 0,
        i: Number(raw.intervalDays != null ? raw.intervalDays : raw.i) || 0,
        e: Number(raw.ease != null ? raw.ease : raw.e) || 2.5,
        r: Number(raw.reps != null ? raw.reps : raw.r) || 0,
        l: Number(raw.lapses != null ? raw.lapses : raw.l) || 0,
        t: Number(raw.lastRatedAt != null ? raw.lastRatedAt : raw.t) || 0,
      };
    });
    return compact;
  }

  function todayKey() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function validSectionId(value) {
    var s = String(value == null ? "" : value).trim();
    if (!s) return null;
    if (window.HubData && typeof window.HubData.getSections === "function") {
      var list = window.HubData.getSections(window.__SITE_DATA__, window.__SITE_SCHEDULE__);
      return list.indexOf(s) !== -1 ? s : null;
    }
    var n = Number(s);
    if (!Number.isInteger(n) || n < 1) return null;
    var schedule = window.__SITE_SCHEDULE__;
    if (schedule && Array.isArray(schedule.sections) && schedule.sections.length) {
      return schedule.sections.map(String).indexOf(s) !== -1 ? s : null;
    }
    return n <= 11 ? String(n) : null;
  }

  function cleanSubjectMinutes(raw) {
    var out = {};
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
    Object.keys(raw).forEach(function (k) {
      if (!k) return;
      var val = Math.max(0, Math.round(Number(raw[k]) || 0));
      if (val > 0) out[k] = val;
    });
    return out;
  }

  function normalizeFocusLog(raw) {
    if (window.HubPomodoro && typeof window.HubPomodoro.normalizeLog === "function") {
      return window.HubPomodoro.normalizeLog(raw, { prune: true });
    }
    var src = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    var today = todayKey();
    var daily = {};
    if (src.daily && typeof src.daily === "object" && !Array.isArray(src.daily)) {
      Object.keys(src.daily).forEach(function (k) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return;
        var entry = src.daily[k];
        if (typeof entry === "number") {
          var t = Math.max(0, Math.round(entry) || 0);
          if (t > 0) daily[k] = { total: t, bySubject: {} };
          return;
        }
        if (!entry || typeof entry !== "object" || Array.isArray(entry)) return;
        var subs = cleanSubjectMinutes(entry.bySubject);
        var sum = Object.keys(subs).reduce(function (acc, key) {
          return acc + subs[key];
        }, 0);
        var total = Math.max(0, Math.round(Number(entry.total) || 0), sum);
        if (total > 0) daily[k] = { total: total, bySubject: subs };
      });
    }
    var log = {
      totalMinutes: Math.max(0, Math.round(Number(src.totalMinutes) || 0)),
      todayDate: typeof src.todayDate === "string" ? src.todayDate : today,
      todayMinutes: Math.max(0, Math.round(Number(src.todayMinutes) || 0)),
      sessionsCount: Math.max(0, Math.round(Number(src.sessionsCount) || 0)),
      bySubject: cleanSubjectMinutes(src.bySubject),
      daily: daily,
    };
    if (log.todayDate !== today) {
      log.todayDate = today;
      log.todayMinutes = daily[today] ? daily[today].total : 0;
    }
    return log;
  }

  function compactFocusLog() {
    var raw = store.getJson(FOCUS_LOG_KEY, null);
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    var log = normalizeFocusLog(raw);
    var dailyKeys = Object.keys(log.daily || {}).sort().reverse().slice(0, 30);
    var compactDaily = {};
    dailyKeys.forEach(function (k) {
      compactDaily[k] = log.daily[k];
    });
    if (
      !log.totalMinutes &&
      !log.sessionsCount &&
      !Object.keys(log.bySubject).length &&
      !dailyKeys.length
    ) {
      return null;
    }
    return {
      totalMinutes: log.totalMinutes,
      todayDate: log.todayDate,
      todayMinutes: log.todayMinutes,
      sessionsCount: log.sessionsCount,
      bySubject: log.bySubject,
      daily: compactDaily,
    };
  }

  function mergeFocusLog(currentRaw, incomingRaw) {
    var curr = normalizeFocusLog(currentRaw);
    var inc = normalizeFocusLog(incomingRaw);
    var today = todayKey();

    var mergedBySubject = {};
    Object.keys(curr.bySubject).forEach(function (k) {
      mergedBySubject[k] = curr.bySubject[k];
    });
    Object.keys(inc.bySubject).forEach(function (k) {
      mergedBySubject[k] = Math.max(mergedBySubject[k] || 0, inc.bySubject[k] || 0);
    });

    var mergedDaily = {};
    var allDates = Object.assign({}, curr.daily, inc.daily);
    Object.keys(allDates).forEach(function (dateKey) {
      var a = curr.daily[dateKey] || { total: 0, bySubject: {} };
      var b = inc.daily[dateKey] || { total: 0, bySubject: {} };
      var subs = {};
      Object.keys(a.bySubject || {}).forEach(function (s) {
        subs[s] = a.bySubject[s];
      });
      Object.keys(b.bySubject || {}).forEach(function (s) {
        subs[s] = Math.max(subs[s] || 0, b.bySubject[s] || 0);
      });
      var sum = Object.keys(subs).reduce(function (acc, s) {
        return acc + subs[s];
      }, 0);
      var total = Math.max(Number(a.total) || 0, Number(b.total) || 0, sum);
      if (total > 0) mergedDaily[dateKey] = { total: total, bySubject: subs };
    });

    var currToday = curr.todayDate === today ? curr.todayMinutes : 0;
    var incToday = inc.todayDate === today ? inc.todayMinutes : 0;
    var mergedToday = Math.max(
      currToday,
      incToday,
      mergedDaily[today] ? mergedDaily[today].total : 0,
    );

    return normalizeFocusLog({
      totalMinutes: Math.max(curr.totalMinutes, inc.totalMinutes),
      todayDate: today,
      todayMinutes: mergedToday,
      sessionsCount: Math.max(curr.sessionsCount, inc.sessionsCount),
      bySubject: mergedBySubject,
      daily: mergedDaily,
    });
  }

  function buildSyncPayload() {
    var payload = {
      v: 3,
      hubId: window.HubStorage ? window.HubStorage.getHubId() : "fcis-is-y3-t1-2026",
      ts: Date.now(),
      mistakes: getMistakes(),
      corrected: getCorrected(),
      config: Object.assign({}, ui.config || defaultConfig()),
      studied: store.getJson("hub:studied", {}),
      bookmarks: store.getJson("hub:bookmarks", {}),
      history: getHistory().slice(0, MAX_SYNC_HISTORY),
      flashcards: compactFlashcards(),
      focusGoal: window.HubPomodoro?.getFocusGoal?.() || 60,
    };
    var focusLog = compactFocusLog();
    if (focusLog) payload.focusLog = focusLog;
    var mySection = validSectionId(store.get(SECTION_KEY, null));
    if (mySection && store.get(SECTION_PICKED_KEY, null) === "1") {
      payload.mySection = mySection;
    }
    return payload;
  }

  function bytesToBase64Url(bytes) {
    var binary = "";
    var chunk = 0x8000;
    for (var index = 0; index < bytes.length; index += chunk) {
      binary += String.fromCharCode.apply(
        null,
        bytes.subarray ? bytes.subarray(index, index + chunk) : bytes.slice(index, index + chunk),
      );
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function base64UrlToBytes(value) {
    var base64 = String(value || "").replace(/-/g, "+").replace(/_/g, "/");
    while (base64.length % 4) base64 += "=";
    var binary = atob(base64);
    var bytes = new Uint8Array(binary.length);
    for (var index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes;
  }

  async function encodeSyncPayload(data) {
    var json = new TextEncoder().encode(JSON.stringify(data));
    if (typeof CompressionStream === "function") {
      try {
        var compressed = new Blob([json])
          .stream()
          .pipeThrough(new CompressionStream("deflate-raw"));
        var buffer = await new Response(compressed).arrayBuffer();
        return "HUB2:" + bytesToBase64Url(new Uint8Array(buffer));
      } catch (error) {
        void error;
      }
    }
    return "HUB1:" + bytesToBase64Url(json);
  }

  async function decodeSyncPayload(value) {
    var code = String(value || "").trim();
    var hashIndex = code.indexOf("#sync=");
    if (hashIndex !== -1) code = code.slice(hashIndex + 6);
    else if (code.indexOf("sync=") === 0) code = code.slice(5);
    if (code.indexOf("HUB2:") === 0) {
      if (typeof DecompressionStream !== "function") {
        throw new Error("compressed");
      }
      var compressedBytes = base64UrlToBytes(code.slice(5));
      var stream = new Blob([compressedBytes])
        .stream()
        .pipeThrough(new DecompressionStream("deflate-raw"));
      var buffer = await new Response(stream).arrayBuffer();
      return JSON.parse(new TextDecoder().decode(buffer));
    }
    if (code.indexOf("HUB1:") === 0) {
      return JSON.parse(new TextDecoder().decode(base64UrlToBytes(code.slice(5))));
    }
    throw new Error("invalid");
  }

  function buildSyncUrl(code) {
    if (location.protocol === "file:") return "";
    return location.origin + location.pathname + location.search + "#sync=" + code;
  }

  function qrSvg(text) {
    try {
      var qr = window.qrcode(0, "L");
      qr.addData(text);
      qr.make();
      return qr.createSvgTag({
        cellSize: 4,
        margin: 8,
        scalable: true,
        alt: "رمز QR لنقل التقدم",
      });
    } catch (error) {
      return "";
    }
  }

  function mergeMistakes(current, incoming) {
    var result = Object.assign({}, current);
    Object.keys(incoming || {}).forEach(function (id) {
      var before = result[id];
      var after = incoming[id];
      if (!after || typeof after !== "object") return;
      if (!before) {
        result[id] = after;
        return;
      }
      var beforeLast = String(before.lastAt || "");
      var afterLast = String(after.lastAt || "");
      var newest = afterLast >= beforeLast ? after : before;
      var merged = Object.assign({}, before, after, newest);
      merged.wrongCount = Math.max(
        Number(before.wrongCount) || 1,
        Number(after.wrongCount) || 1,
      );
      merged.correctStreak =
        afterLast === beforeLast
          ? Math.max(Number(before.correctStreak) || 0, Number(after.correctStreak) || 0)
          : Math.max(0, Number(newest.correctStreak) || 0);
      merged.lastAt = newest.lastAt || before.lastAt || after.lastAt || "";
      result[id] = merged;
    });
    return result;
  }

  function mergeCorrected(current, incoming) {
    var result = Object.assign({}, current);
    Object.keys(incoming || {}).forEach(function (id) {
      var before = result[id];
      var after = incoming[id];
      if (!after || typeof after !== "object") return;
      if (!before) {
        result[id] = after;
        return;
      }
      var newest =
        String(after.correctedAt || "") >= String(before.correctedAt || "") ? after : before;
      var merged = Object.assign({}, before, after, newest);
      merged.wrongCount = Math.max(
        Number(before.wrongCount) || 1,
        Number(after.wrongCount) || 1,
      );
      merged.correctedAt = newest.correctedAt || before.correctedAt || after.correctedAt || "";
      result[id] = merged;
    });
    return result;
  }

  function mergeStudied(current, incoming) {
    var result = Object.assign({}, current || {});
    Object.keys(incoming || {}).forEach(function (key) {
      if (incoming[key]) result[key] = true;
    });
    return result;
  }

  function mergeBookmarks(current, incoming) {
    var result = Object.assign({}, current || {});
    Object.keys(incoming || {}).forEach(function (key) {
      if (incoming[key]) result[key] = true;
    });
    return result;
  }

  function reconcileMistakes(mistakes, corrected) {
    Object.keys(corrected || {}).forEach(function (id) {
      if (!mistakes[id]) return;
      var wrongAt = String(mistakes[id].lastAt || "");
      var correctAt = String(corrected[id].correctedAt || "");
      if (correctAt >= wrongAt) delete mistakes[id];
      else delete corrected[id];
    });
  }

  function expandFlashcardRecord(raw) {
    if (!raw || typeof raw !== "object") return null;
    return {
      dueAt: Number(raw.dueAt != null ? raw.dueAt : raw.d) || 0,
      intervalDays: Number(raw.intervalDays != null ? raw.intervalDays : raw.i) || 0,
      ease: Number(raw.ease != null ? raw.ease : raw.e) || 2.5,
      reps: Number(raw.reps != null ? raw.reps : raw.r) || 0,
      lapses: Number(raw.lapses != null ? raw.lapses : raw.l) || 0,
      lastRatedAt: Number(raw.lastRatedAt != null ? raw.lastRatedAt : raw.t) || 0,
    };
  }

  function applySyncData(data, mode) {
    var incomingMistakes =
      data.mistakes && typeof data.mistakes === "object" && !Array.isArray(data.mistakes)
        ? data.mistakes
        : {};
    var incomingCorrected =
      data.corrected && typeof data.corrected === "object" && !Array.isArray(data.corrected)
        ? data.corrected
        : {};
    var incomingStudied =
      data.studied && typeof data.studied === "object" && !Array.isArray(data.studied)
        ? data.studied
        : {};
    var incomingBookmarks =
      data.bookmarks && typeof data.bookmarks === "object" && !Array.isArray(data.bookmarks)
        ? data.bookmarks
        : {};
    var hasBookmarks = Boolean(
      data.bookmarks && typeof data.bookmarks === "object" && !Array.isArray(data.bookmarks),
    );
    var hasHistory = Array.isArray(data.history);
    var incomingFlashcards =
      data.flashcards && typeof data.flashcards === "object" && !Array.isArray(data.flashcards)
        ? data.flashcards
        : null;
    var mistakes;
    var corrected;
    var studied;
    var bookmarks;
    if (mode === "replace") {
      mistakes = Object.assign({}, incomingMistakes);
      corrected = Object.assign({}, incomingCorrected);
      studied = Object.assign({}, incomingStudied);
      bookmarks = hasBookmarks
        ? Object.assign({}, incomingBookmarks)
        : store.getJson("hub:bookmarks", {});
    } else {
      mistakes = mergeMistakes(getMistakes(), incomingMistakes);
      corrected = mergeCorrected(getCorrected(), incomingCorrected);
      studied = mergeStudied(store.getJson("hub:studied", {}), incomingStudied);
      bookmarks = mergeBookmarks(store.getJson("hub:bookmarks", {}), incomingBookmarks);
    }
    reconcileMistakes(mistakes, corrected);
    saveMistakes(mistakes);
    saveCorrected(corrected);
    store.setJson("hub:studied", studied);
    if (hasBookmarks) {
      store.setJson("hub:bookmarks", bookmarks);
      window.dispatchEvent(new CustomEvent("hub:bookmarks-updated"));
    }
    if (hasHistory) {
      saveHistory(mode === "replace" ? mergeHistory([], data.history) : mergeHistory(getHistory(), data.history));
    }
    if (data.config && typeof data.config === "object" && !Array.isArray(data.config)) {
      ui.config = Object.assign(defaultConfig(), mode === "replace" ? data.config : ui.config, data.config);
      store.setJson(CONFIG_KEY, ui.config);
    }
    if (incomingFlashcards) {
      var currentCards = mode === "replace" ? {} : store.getJson(FLASHCARDS_KEY, {});
      var mergedCards = currentCards && typeof currentCards === "object" ? currentCards : {};
      Object.keys(incomingFlashcards).forEach(function (id) {
        var incoming = expandFlashcardRecord(incomingFlashcards[id]);
        if (!incoming) return;
        var existing = expandFlashcardRecord(mergedCards[id]);
        if (!existing || incoming.lastRatedAt >= existing.lastRatedAt) mergedCards[id] = incoming;
      });
      store.setJson(FLASHCARDS_KEY, mergedCards);
      window.dispatchEvent(new CustomEvent("hub:flashcards-updated", { detail: { source: "sync" } }));
    }
    var incomingFocus =
      data.focusLog && typeof data.focusLog === "object" && !Array.isArray(data.focusLog)
        ? data.focusLog
        : null;
    if (incomingFocus) {
      var nextFocus =
        mode === "replace"
          ? normalizeFocusLog(incomingFocus)
          : mergeFocusLog(store.getJson(FOCUS_LOG_KEY, null), incomingFocus);
      store.setJson(FOCUS_LOG_KEY, nextFocus);
      window.dispatchEvent(new CustomEvent("hub:focus-updated", { detail: { external: true } }));
    }
    var incomingGoal = Number(data.focusGoal);
    if (Number.isFinite(incomingGoal) && incomingGoal >= 5) {
      incomingGoal = Math.min(600, Math.round(incomingGoal));
      if (window.HubPomodoro?.setFocusGoal) {
        window.HubPomodoro.setFocusGoal(incomingGoal);
      } else {
        store.set("hub:focusGoal", String(incomingGoal));
        window.dispatchEvent(
          new CustomEvent("hub:focus-goal-updated", { detail: { goalMin: incomingGoal } }),
        );
      }
    }
    var incomingSection = validSectionId(data.mySection);
    if (incomingSection) {
      store.set(SECTION_KEY, incomingSection);
      store.set(SECTION_PICKED_KEY, "1");
      window.dispatchEvent(
        new CustomEvent("hub:section-updated", { detail: { section: incomingSection } }),
      );
    }
    return {
      mistakes: Object.keys(mistakes).length,
      corrected: Object.keys(corrected).length,
      studied: Object.keys(studied).length,
      bookmarks: Object.keys(bookmarks).length,
      history: getHistory().length,
      flashcards: getFlashcardCount(),
      focusMinutes: incomingFocus ? normalizeFocusLog(store.getJson(FOCUS_LOG_KEY, null)).totalMinutes : 0,
      mySection: incomingSection || null,
    };
  }

  function getFlashcardCount() {
    var cards = store.getJson(FLASHCARDS_KEY, {});
    return cards && typeof cards === "object" && !Array.isArray(cards) ? Object.keys(cards).length : 0;
  }

  function syncSummary(data) {
    var mistakes = data && data.mistakes && typeof data.mistakes === "object" ? data.mistakes : {};
    var corrected = data && data.corrected && typeof data.corrected === "object" ? data.corrected : {};
    var studied = data && data.studied && typeof data.studied === "object" ? data.studied : {};
    var bookmarks = data && data.bookmarks && typeof data.bookmarks === "object" ? data.bookmarks : {};
    var history = data && Array.isArray(data.history) ? data.history : [];
    var flashcards =
      data && data.flashcards && typeof data.flashcards === "object" ? data.flashcards : {};
    var parts = [
      Object.keys(mistakes).length + " خطأ",
      Object.keys(corrected).length + " مصحح",
      Object.keys(studied).length + " عنصر مذاكرة",
      Object.keys(bookmarks).length + " في المفضلة",
      Object.keys(flashcards).length + " بطاقة",
      history.length + " نتيجة",
    ];
    if (data && data.focusLog && typeof data.focusLog === "object" && !Array.isArray(data.focusLog)) {
      var mins = Math.max(0, Math.round(Number(data.focusLog.totalMinutes) || 0));
      if (mins > 0) parts.push(mins + " د تركيز");
    }
    var sec = validSectionId(data && data.mySection);
    if (sec) parts.push("سكشن " + sec);
    return parts.join(" · ");
  }

  function syncStatus(overlay, message, isError) {
    var status = overlay.querySelector("[data-sync-status]");
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", Boolean(isError));
  }

  function ensureSyncModal() {
    var overlay = document.getElementById("hub-sync-modal");
    if (overlay) return overlay;
    overlay = document.createElement("div");
    overlay.id = "hub-sync-modal";
    overlay.className = "hub-sync-overlay";
    overlay.hidden = true;
    overlay.addEventListener("click", onSyncClick);
    overlay.addEventListener("change", onSyncChange);
    overlay.addEventListener("keydown", onSyncKeydown);
    document.body.appendChild(overlay);
    return overlay;
  }

  function syncMarkup(code, url, svg) {
    var shareValue = url || code;
    var tooLarge = Boolean(url && url.length > 2200);
    var qrBlock = svg
      ? '<div class="sync-qr">' + svg + "</div>"
      : '<div class="sync-qr is-unavailable">' +
        ICONS.sync +
        "<span>" +
        (tooLarge
          ? "البيانات كبيرة على رمز QR — استخدم نسخ الكود أو ملف النسخ الاحتياطي."
          : url
            ? "تعذّر توليد رمز QR في هذا المتصفح."
            : "افتح الموقع عبر رابط ويب لتوليد رمز QR، أو استخدم نسخ الكود.") +
        "</span></div>";
    return (
      '<div class="sync-dialog" role="dialog" aria-modal="true" aria-labelledby="sync-title">' +
      '<header class="sync-head">' +
      '<div><span class="eyebrow">' +
      ICONS.sync +
      " نقل التقدم</span><h2 id=\"sync-title\">نقل تقدمي للموبايل</h2>" +
      "<p>انقل بنك أخطائك وقائمة التصحيح وسجل نتائج الاختبارات وإعدادات الاختبار وعناصر المذاكرة والملفات المحفوظة بين الأجهزة. البيانات تبقى داخل متصفحك.</p></div>" +
      '<button type="button" class="sync-close" data-sync-close aria-label="إغلاق">' +
      ICONS.close +
      "</button></header>" +
      '<div class="sync-grid">' +
      '<section class="sync-panel">' +
      "<h3>إرسال من هذا الجهاز</h3>" +
      '<div class="sync-qr-wrap">' +
      qrBlock +
      "</div>" +
      '<label class="sync-label" for="sync-share-value">رابط أو كود النقل</label>' +
      '<textarea id="sync-share-value" class="sync-code" data-sync-share readonly dir="ltr">' +
      esc(shareValue) +
      "</textarea>" +
      '<div class="sync-panel-actions">' +
      '<button type="button" class="btn btn-primary btn-sm" data-sync-copy>' +
      ICONS.sync +
      "<span>نسخ رابط / كود النقل</span></button>" +
      '<button type="button" class="btn btn-sm" data-sync-download>' +
      ICONS.download +
      "<span>تحميل نسخة احتياطية (JSON)</span></button>" +
      "</div>" +
      (tooLarge
        ? '<p class="sync-note">البيانات كبيرة على رمز QR — استخدم نسخ الكود أو ملف النسخ الاحتياطي.</p>'
        : "") +
      "</section>" +
      '<section class="sync-panel">' +
      "<h3>استقبال على هذا الجهاز</h3>" +
      '<label class="sync-label" for="sync-import-value">الصق كود HUB1/HUB2 أو رابط النقل</label>' +
      '<textarea id="sync-import-value" class="sync-code" data-sync-input dir="ltr" placeholder="HUB2:..."></textarea>' +
      '<div class="sync-modes" role="group" aria-label="طريقة التطبيق">' +
      '<button type="button" class="qchip is-active" data-sync-mode="merge">دمج مع الحالي (موصى به)</button>' +
      '<button type="button" class="qchip" data-sync-mode="replace">استبدال الكل</button>' +
      "</div>" +
      '<div class="sync-panel-actions">' +
      '<button type="button" class="btn btn-primary btn-sm sync-apply" data-sync-apply>' +
      ICONS.check +
      "<span>تطبيق النقل</span></button>" +
      '<button type="button" class="btn btn-sm" data-sync-upload>' +
      ICONS.upload +
      "<span>استيراد ملف (JSON)</span></button>" +
      '<input type="file" accept="application/json,.json" data-sync-file hidden>' +
      "</div>" +
      '<p class="sync-status" data-sync-status aria-live="polite"></p>' +
      "</section>" +
      "</div>" +
      "</div>"
    );
  }

  async function openSync(options) {
    options = options || {};
    var returnFocusEl = document.activeElement;
    var overlay = ensureSyncModal();
    var data = buildSyncPayload();
    var code;
    var url;
    var svg = "";
    try {
      code = await encodeSyncPayload(data);
      url = buildSyncUrl(code);
      svg = url && url.length <= 2200 ? qrSvg(url) : "";
      if (url && !svg) {
        var trimmed = Object.assign({}, data);
        if (trimmed.flashcards) {
          delete trimmed.flashcards;
          var code1 = await encodeSyncPayload(trimmed);
          var url1 = buildSyncUrl(code1);
          var svg1 = url1 && url1.length <= 2200 ? qrSvg(url1) : "";
          if (svg1) {
            code = code1;
            url = url1;
            svg = svg1;
          } else if (trimmed.focusLog && trimmed.focusLog.daily) {
            trimmed.focusLog = Object.assign({}, trimmed.focusLog);
            delete trimmed.focusLog.daily;
            var code2 = await encodeSyncPayload(trimmed);
            var url2 = buildSyncUrl(code2);
            var svg2 = url2 && url2.length <= 2200 ? qrSvg(url2) : "";
            if (svg2) {
              code = code2;
              url = url2;
              svg = svg2;
            }
          }
        } else if (trimmed.focusLog && trimmed.focusLog.daily) {
          trimmed.focusLog = Object.assign({}, trimmed.focusLog);
          delete trimmed.focusLog.daily;
          var code3 = await encodeSyncPayload(trimmed);
          var url3 = buildSyncUrl(code3);
          var svg3 = url3 && url3.length <= 2200 ? qrSvg(url3) : "";
          if (svg3) {
            code = code3;
            url = url3;
            svg = svg3;
          }
        }
      }
    } catch (error) {
      ui.message = "تعذّر تجهيز كود النقل.";
      rerender();
      return;
    }
    overlay.innerHTML = syncMarkup(code, url, svg);
    overlay.hidden = false;
    document.documentElement.style.overflow = "hidden";
    var input = null;
    if (options.importCode) {
      input = overlay.querySelector("[data-sync-input]");
      input.value = options.importCode;
      try {
        var incoming = await decodeSyncPayload(options.importCode);
        syncStatus(overlay, "تم قراءة كود النقل: " + syncSummary(incoming) + " — اختر دمج أو استبدال.", false);
      } catch (error) {
        syncStatus(overlay, "تعذّر قراءة كود النقل. تأكد من نسخه كاملًا.", true);
      }
    }
    window.HubDialog?.open(overlay.querySelector(".sync-dialog"), {
      initialFocusEl: options.importCode ? input : overlay.querySelector("[data-sync-close]"),
      returnFocusEl: returnFocusEl,
    });
  }

  function closeSync() {
    var overlay = document.getElementById("hub-sync-modal");
    if (!overlay) return;
    window.HubDialog?.close(overlay.querySelector(".sync-dialog"));
    overlay.hidden = true;
    overlay.innerHTML = "";
    document.documentElement.style.overflow = "";
  }

  function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy") ? resolve() : reject(new Error("copy"));
      } catch (error) {
        reject(error);
      } finally {
        area.remove();
      }
    });
  }

  async function applySyncFromModal(overlay) {
    var input = overlay.querySelector("[data-sync-input]");
    var raw = input ? input.value.trim() : "";
    if (!raw) {
      syncStatus(overlay, "الصق كود النقل أو رابطه أولًا.", true);
      input?.focus();
      return;
    }
    var modeEl = overlay.querySelector("[data-sync-mode].is-active");
    var mode = modeEl && modeEl.dataset.syncMode === "replace" ? "replace" : "merge";
    var data;
    try {
      data = await decodeSyncPayload(raw);
    } catch (error) {
      syncStatus(overlay, "الكود غير صالح أو غير مكتمل. انسخ الكود كاملًا وحاول مرة أخرى.", true);
      return;
    }
    if (!data || typeof data !== "object") {
      syncStatus(overlay, "لا تحتوي البيانات على تقدم صالح.", true);
      return;
    }
    if (
      mode === "replace" &&
      !window.confirm("سيتم استبدال بنك الأخطاء وقائمة التصحيح وعناصر المذاكرة والملفات المحفوظة وإعدادات الاختبار وسجل نتائج الاختبارات بالبيانات المستلمة. هل تريد المتابعة؟")
    ) {
      return;
    }
    var counts = applySyncData(data, mode);
    ui.message =
      (mode === "replace" ? "تم استبدال التقدم" : "تم دمج التقدم") +
      ": " +
      counts.mistakes +
      " خطأ، " +
      counts.corrected +
      " مصحح، " +
      counts.history +
      " نتيجة، " +
      counts.bookmarks +
      " في المفضلة.";
    syncStatus(overlay, "تم تطبيق النقل بنجاح. سيُحدَّث بنك الأخطاء والمفضلة الآن.", false);
    setTimeout(function () {
      closeSync();
      ui.screen = "builder";
      ui.session = null;
      rerender();
    }, 650);
  }

  function onSyncClick(event) {
    var overlay = event.currentTarget;
    if (event.target === overlay || event.target.closest("[data-sync-close]")) {
      closeSync();
      return;
    }
    var modeButton = event.target.closest("[data-sync-mode]");
    if (modeButton) {
      overlay.querySelectorAll("[data-sync-mode]").forEach(function (button) {
        button.classList.toggle("is-active", button === modeButton);
      });
      return;
    }
    if (event.target.closest("[data-sync-copy]")) {
      var share = overlay.querySelector("[data-sync-share]");
      if (!share) return;
      copyText(share.value)
        .then(function () {
          syncStatus(overlay, "تم نسخ رابط / كود النقل.", false);
        })
        .catch(function () {
          share.focus();
          share.select();
          syncStatus(overlay, "تعذّر النسخ تلقائيًا. الكود محدد، اضغط Ctrl+C.", true);
        });
      return;
    }
    if (event.target.closest("[data-sync-download]")) {
      exportProgress();
      syncStatus(overlay, "تم تجهيز ملف النسخة الاحتياطية.", false);
      return;
    }
    if (event.target.closest("[data-sync-upload]")) {
      overlay.querySelector("[data-sync-file]")?.click();
      return;
    }
    if (event.target.closest("[data-sync-apply]")) {
      applySyncFromModal(overlay);
    }
  }

  function onSyncChange(event) {
    if (!event.target.matches("[data-sync-file]")) return;
    var overlay = event.currentTarget;
    var file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    importProgress(file, {
      onComplete: function (ok, message) {
        syncStatus(overlay, message, !ok);
        if (ok) {
          setTimeout(function () {
            closeSync();
            ui.screen = "builder";
            ui.session = null;
            rerender();
          }, 650);
        }
      },
    });
  }

  function onSyncKeydown(event) {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeSync();
    }
  }

  function exportProgress() {
    var data = {
      version: 1,
      hubId: window.HubStorage ? window.HubStorage.getHubId() : "fcis-is-y3-t1-2026",
      exportedAt: new Date().toISOString(),
      mistakes: getMistakes(),
      corrected: getCorrected(),
      exams: {},
    };
    try {
      if (window.HubStorage) {
        window.HubStorage.keysWithPrefix("hub:examState:").forEach(function (match) {
          data.exams[match.logicalKey] = store.getJson(match.logicalKey, null);
        });
      } else {
        for (var index = 0; index < localStorage.length; index += 1) {
          var key = localStorage.key(index);
          if (key && key.indexOf("hub:examState:") === 0) {
            data.exams[key] = store.getJson(key, null);
          }
        }
      }
      data.studied = store.getJson("hub:studied", {});
      data.bookmarks = store.getJson("hub:bookmarks", {});
      data.history = getHistory();
      data.flashcards = store.getJson(FLASHCARDS_KEY, {});
      data.flashcardsCustom = store.getJson(FLASHCARDS_CUSTOM_KEY, []);
      data.focusLog = store.getJson(FOCUS_LOG_KEY, null);
      data.focusGoal = window.HubPomodoro?.getFocusGoal?.() || 60;
      data.mySection = store.get(SECTION_KEY, null);
    } catch (error) {
      ui.message = "تعذّر الوصول إلى التخزين المحلي في هذا المتصفح.";
      rerender();
      return;
    }
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var link = document.createElement("a");
    link.href = url;
    link.download = "hub-progress-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    ui.message = "تم تصدير ملف التقدم.";
    rerender();
  }

  function importProgress(file, options) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result || ""));
        if (!data || typeof data !== "object") throw new Error("invalid");
        var mistakes = data.mistakes && typeof data.mistakes === "object" ? data.mistakes : null;
        var corrected = data.corrected && typeof data.corrected === "object" ? data.corrected : null;
        var bookmarks =
          data.bookmarks && typeof data.bookmarks === "object" ? data.bookmarks : null;
        var history = Array.isArray(data.history) ? data.history : null;
        var flashcards =
          data.flashcards && typeof data.flashcards === "object" && !Array.isArray(data.flashcards)
            ? data.flashcards
            : null;
        var flashcardsCustom = Array.isArray(data.flashcardsCustom) ? data.flashcardsCustom : null;
        var focusLog =
          data.focusLog && typeof data.focusLog === "object" && !Array.isArray(data.focusLog)
            ? data.focusLog
            : null;
        var focusGoal = Number(data.focusGoal);
        focusGoal =
          Number.isFinite(focusGoal) && focusGoal >= 5
            ? Math.min(600, Math.round(focusGoal))
            : null;
        var mySection = validSectionId(data.mySection);
        if (
          !mistakes &&
          !corrected &&
          !data.exams &&
          !data.studied &&
          !bookmarks &&
          !history &&
          !flashcards &&
          !flashcardsCustom &&
          !focusLog &&
          !focusGoal &&
          !mySection
        ) {
          throw new Error("invalid");
        }
        if (
          !window.confirm(
            "سيتم استبدال بنك الأخطاء وقائمة التصحيح وجلسات الاختبار المحفوظة وعناصر المذاكرة والملفات المحفوظة وسجل نتائج الاختبارات وسجل التركيز بالبيانات الموجودة في الملف. هل تريد المتابعة؟",
          )
        ) {
          return;
        }
        if (mistakes) saveMistakes(mistakes);
        if (corrected) saveCorrected(corrected);
        if (history) saveHistory(mergeHistory([], history));
        if (data.exams && typeof data.exams === "object") {
          Object.keys(data.exams).forEach(function (key) {
            var idx = key.indexOf("examState:");
            if (idx === -1) return;
            var subjectKey = "hub:examState:" + key.slice(idx + "examState:".length);
            if (data.exams[key]) store.setJson(subjectKey, data.exams[key]);
          });
        }
        if (data.studied && typeof data.studied === "object") store.setJson("hub:studied", data.studied);
        if (bookmarks) store.setJson("hub:bookmarks", bookmarks);
        if (flashcards) store.setJson(FLASHCARDS_KEY, flashcards);
        if (flashcardsCustom) store.setJson(FLASHCARDS_CUSTOM_KEY, flashcardsCustom);
        if (focusLog) {
          store.setJson(FOCUS_LOG_KEY, normalizeFocusLog(focusLog));
          window.dispatchEvent(new CustomEvent("hub:focus-updated", { detail: { external: true } }));
        }
        if (focusGoal) {
          if (window.HubPomodoro?.setFocusGoal) {
            window.HubPomodoro.setFocusGoal(focusGoal);
          } else {
            store.set("hub:focusGoal", String(focusGoal));
            window.dispatchEvent(
              new CustomEvent("hub:focus-goal-updated", { detail: { goalMin: focusGoal } }),
            );
          }
        }
        if (mySection) {
          store.set(SECTION_KEY, mySection);
          store.set(SECTION_PICKED_KEY, "1");
          window.dispatchEvent(
            new CustomEvent("hub:section-updated", { detail: { section: mySection } }),
          );
        }
        window.dispatchEvent(new CustomEvent("hub:bookmarks-updated"));
        if (flashcards || flashcardsCustom) {
          window.dispatchEvent(new CustomEvent("hub:flashcards-updated", { detail: { source: "import" } }));
        }
        ui.message = "تم استيراد التقدم بنجاح.";
        ui.screen = "builder";
        ui.session = null;
        rerender();
        if (options && typeof options.onComplete === "function") {
          options.onComplete(true, "تم استيراد التقدم بنجاح.");
        }
      } catch (error) {
        ui.message = "الملف غير صالح. تأكد من اختيار ملف تصدير التقدم.";
        rerender();
        if (options && typeof options.onComplete === "function") {
          options.onComplete(false, "الملف غير صالح. تأكد من اختيار ملف تصدير التقدم.");
        }
      }
    };
    reader.readAsText(file);
  }

  function toggleLecture(value) {
    var lecture = Number(value);
    var selected = Array.isArray(ui.config.lectures) ? ui.config.lectures.slice() : [];
    var index = selected.indexOf(lecture);
    if (index === -1) selected.push(lecture);
    else selected.splice(index, 1);
    selected.sort(function (a, b) {
      return a - b;
    });
    setConfig({ lectures: selected });
    ui.message = "";
    rerender();
  }

  function toggleLab(value) {
    var lab = Number(value);
    var selected = Array.isArray(ui.config.labs) ? ui.config.labs.slice() : [];
    var index = selected.indexOf(lab);
    if (index === -1) selected.push(lab);
    else selected.splice(index, 1);
    selected.sort(function (a, b) {
      return a - b;
    });
    setConfig({ labs: selected });
    ui.message = "";
    rerender();
  }

  function onClick(event) {
    var trigger = event.target.closest("[data-quiz-action]");
    if (!trigger || trigger.closest("[data-quiz-import]")) return;
    var action = trigger.dataset.quizAction;
    var value = trigger.dataset.value;
    if (action === "subject") {
      ui.subjectId = value;
      if (!hasLabQuestions(value)) ui.scope = "lectures";
      setConfig({ lectures: [], labs: [] });
      ui.message = "";
      rerender();
      if (ensureBankHook && ((value === "all") || !banks[value])) {
        Promise.resolve(ensureBankHook(value === "all" ? null : value)).then(function () {
          if (ui.screen === "builder" && ui.subjectId === value) rerender();
        });
      }
      return;
    }
    if (action === "scope") {
      ui.scope = value === "labs" && hasLabQuestions(ui.subjectId) ? "labs" : "lectures";
      ui.message = "";
      rerender();
      return;
    }
    if (action === "lecture") {
      toggleLecture(value);
      return;
    }
    if (action === "lectures-all") {
      setConfig({ lectures: [] });
      rerender();
      return;
    }
    if (action === "lab") {
      toggleLab(value);
      return;
    }
    if (action === "labs-all") {
      setConfig({ labs: [] });
      rerender();
      return;
    }
    if (action === "difficulty") {
      setConfig({ difficulty: value });
      rerender();
      return;
    }
    if (action === "mode") {
      setConfig({ mode: value });
      rerender();
      return;
    }
    if (action === "reveal-mode") {
      setConfig({ revealMode: value });
      rerender();
      return;
    }
    if (action === "count") {
      setConfig({ count: value === "all" ? "all" : Number(value) });
      rerender();
      return;
    }
    if (action === "exams-only") {
      setConfig({ examsOnly: value === "exams" });
      ui.message = "";
      rerender();
      return;
    }
    if (action === "start") {
      startSession(
        ui.kind === "mistakes" ? "mistakes" : "practice",
        ui.subjectId,
        Object.assign({}, ui.config, { scope: ui.scope }),
      );
      return;
    }
    if (action === "preset-quick") {
      startSession("practice", ui.subjectId, {
        difficulty: "all",
        mode: "practice",
        revealMode: "instant",
        count: 10,
        shuffle: true,
        lectures: [],
        labs: [],
        scope: ui.scope,
      });
      return;
    }
    if (action === "preset-midterm") {
      startSession("practice", ui.subjectId, {
        difficulty: "all",
        mode: "timed",
        revealMode: "after",
        count: ui.scope === "labs" ? 20 : 30,
        shuffle: true,
        lectures: [],
        labs: [],
        scope: ui.scope,
      });
      return;
    }
    if (action === "preset-labs-hot") {
      startSession("practice", ui.subjectId, {
        difficulty: "all",
        mode: "practice",
        revealMode: "instant",
        count: 15,
        shuffle: true,
        lectures: [],
        labs: [3, 5, 6, 7],
        scope: "labs",
        examTypeLabel: "تركيز امتحان العملي (سكشن 3، 5، 6، 7)",
      });
      return;
    }
    if (action === "preset-mistakes") {
      startMistakesForSubject(ui.subjectId, ui.scope);
      return;
    }
    if (action === "resume") {
      var session = store.getJson(examKey(ui.subjectId, ui.scope), null);
      if (!session || !Array.isArray(session.ids)) return;
      session.revealMode = session.revealMode || "after";
      session.scope = session.scope || ui.scope || "lectures";
      if (!session.examTypeLabel) {
        session.examTypeLabel =
          session.scope === "labs"
            ? session.mode === "timed"
              ? "محاكاة العملي (السكاشن)"
              : "تدريب السكاشن والعملي"
            : session.mode === "timed"
              ? "محاكاة ميدترم"
              : "تدريب حر (بعد الانتهاء)";
      }
      ui.session = session;
      ui.screen = session.finished ? "result" : "exam";
      ui.mastered = 0;
      ui.finishConfirm = false;
      rerender();
      return;
    }
    if (action === "answer") {
      answer(Number(value));
      return;
    }
    if (action === "next") {
      nextQuestion();
      return;
    }
    if (action === "prev") {
      prevQuestion();
      return;
    }
    if (action === "jump") {
      jumpTo(value);
      return;
    }
    if (action === "finish") {
      ui.finishConfirm = true;
      rerender();
      ui.container?.querySelector('[data-quiz-action="finish-cancel"]')?.focus();
      return;
    }
    if (action === "finish-confirm") {
      ui.finishConfirm = false;
      finishSession();
      return;
    }
    if (action === "finish-cancel") {
      ui.finishConfirm = false;
      rerender();
      ui.container?.querySelector('[data-quiz-action="finish"]')?.focus();
      return;
    }
    if (action === "restart") {
      ui.finishConfirm = false;
      restart();
      return;
    }
    if (action === "new") {
      ui.finishConfirm = false;
      ui.screen = "builder";
      ui.session = null;
      rerender();
      return;
    }
    if (action === "go-mistakes") {
      ui.finishConfirm = false;
      ui.screen = "builder";
      ui.session = null;
      ui.message = "";
      ui.mastered = 0;
      rerender();
      if (location.hash !== "#mistakes") location.hash = "#mistakes";
      return;
    }
    if (action === "retry-wrong") {
      retryWrong();
      return;
    }
    if (action === "result-filter") {
      ui.resultFilter = value === "all" ? "all" : "wrong";
      rerender();
      return;
    }
    if (action === "return-source") {
      var returnTarget = ui.session && ui.session.returnTo;
      if (ui.session && !ui.session.finished) {
        window.HubAnalytics?.trackEvent?.("quiz_abandon", {
          subject_id: ui.session.subjectId,
          quiz_kind: ui.session.kind,
          answered_count: answeredCount(ui.session),
          question_count: ui.session.ids.length,
          reason: "return_source",
        });
      }
      ui.finishConfirm = false;
      ui.screen = "builder";
      ui.session = null;
      clearTimer();
      setExamActiveClass(false);
      if (typeof returnToSourceHook === "function") {
        returnToSourceHook(returnTarget);
      } else if (returnTarget && returnTarget.subjectId) {
        location.hash =
          "#guides/" +
          returnTarget.subjectId +
          (returnTarget.unitId ? "/" + returnTarget.unitId : "");
      } else {
        location.hash = "#guides";
      }
      return;
    }
    if (action === "exit") {
      if (ui.session && !ui.session.finished) {
        window.HubAnalytics?.trackEvent?.("quiz_abandon", {
          subject_id: ui.session.subjectId,
          quiz_kind: ui.session.kind,
          answered_count: answeredCount(ui.session),
          question_count: ui.session.ids.length,
          reason: "exit_button",
        });
      }
      ui.finishConfirm = false;
      ui.screen = "builder";
      ui.session = null;
      rerender();
      return;
    }
    if (action === "open-sync") {
      openSync();
      return;
    }
    if (action === "export") {
      exportProgress();
      return;
    }
    if (action === "import") {
      var input = ui.container.querySelector("[data-quiz-import]");
      if (input) input.click();
      return;
    }
    if (action === "start-mistakes") {
      startFromMistakes(value || ui.mistakesSubject || "all");
      return;
    }
    if (action === "mistakes-sort") {
      ui.mistakesSort = value === "exam-freq" ? "exam-freq" : "recent";
      ui.retryingId = null;
      ui.retryFeedback = null;
      rerender();
      return;
    }
    if (action === "mistakes-view") {
      ui.mistakesView = value === "corrected" ? "corrected" : "active";
      ui.mistakesExamType = "all";
      ui.mistakesLecture = "all";
      ui.retryingId = null;
      ui.retryFeedback = null;
      rerender();
      return;
    }
    if (action === "mistakes-subject-tab") {
      ui.mistakesSubject = value || "all";
      ui.mistakesExamType = "all";
      ui.mistakesLecture = "all";
      ui.retryingId = null;
      ui.retryFeedback = null;
      rerender();
      return;
    }
    if (action === "mistakes-exam-type") {
      ui.mistakesExamType = value || "all";
      ui.mistakesLecture = "all";
      rerender();
      return;
    }
    if (action === "mistakes-lecture") {
      ui.mistakesLecture = value || "all";
      rerender();
      return;
    }
    if (action === "retry-single") {
      ui.retryingId = ui.retryingId === value ? null : value;
      ui.retryFeedback = null;
      rerender();
      return;
    }
    if (action === "retry-single-answer") {
      retrySingleAnswer(trigger.dataset.id, Number(value));
      return;
    }
  }

  function onChange(event) {
    if (event.target.matches("[data-quiz-shuffle]")) {
      setConfig({ shuffle: event.target.checked });
      return;
    }
    if (event.target.matches("[data-quiz-import]")) {
      var file = event.target.files && event.target.files[0];
      event.target.value = "";
      importProgress(file);
    }
  }

  function startQuickPractice(subjectId) {
    var target = subjectId || ui.subjectId || "all";
    ui.kind = "practice";
    ui.subjectId = target;
    ui.scope = "lectures";
    startSession("practice", target, {
      difficulty: "all",
      mode: "practice",
      revealMode: "instant",
      count: 10,
      shuffle: true,
      lectures: [],
      labs: [],
      scope: "lectures",
    });
    startTimer();
  }

  window.HubQuiz = {
    init: init,
    updateData: updateData,
    reset: function () {
      closeSync();
      ui.screen = "builder";
      ui.session = null;
      ui.message = "";
      ui.mastered = 0;
      clearTimer();
      setExamActiveClass(false);
    },
    renderPractice: renderPractice,
    renderMistakes: renderMistakes,
    startCustomQuiz: startCustomQuiz,
    startQuickPractice: startQuickPractice,
    getSummary: getSummary,
    hasActiveSession: hasActiveSession,
    exportProgress: exportProgress,
    openSync: openSync,
    closeSync: closeSync,
    openSyncImport: function (payload) {
      return openSync({ importCode: payload });
    },
  };
})();

