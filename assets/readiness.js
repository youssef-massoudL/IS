(function () {
  "use strict";

  var STUDIED_KEY = "hub:studied";
  var MISTAKES_KEY = "hub:mistakes";
  var CORRECTED_KEY = "hub:corrected";
  var HISTORY_KEY = "hub:quizHistory";
  var DAY_MS = 24 * 60 * 60 * 1000;
  var CORE_WEIGHT = 0.45;
  var QUIZ_WEIGHT = 0.35;
  var MISTAKES_WEIGHT = 0.2;

  function trackedUnitsFor(subject) {
    if (window.HubData && typeof window.HubData.getTrackedUnits === "function") {
      return window.HubData.getTrackedUnits(subject);
    }
    var units = [];
    asArray(subject && subject.tracks).forEach(function (track) {
      asArray(track && track.units).forEach(function (unit) {
        if (unit && unit.id && unit.trackStudy) units.push(unit);
      });
    });
    return units;
  }

  function isUnitsSubject(subject) {
    return Boolean(subject && subject.layout === "units" && trackedUnitsFor(subject).length);
  }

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

  function asObject(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function asArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function startOfDay(date) {
    var copy = new Date(date.getTime());
    copy.setHours(0, 0, 0, 0);
    return copy;
  }

  function parseDate(value) {
    if (!value) return null;
    var date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function daysBetween(fromDate, toDate) {
    return Math.max(0, Math.round((startOfDay(toDate) - startOfDay(fromDate)) / DAY_MS));
  }

  function maxLecture(subject) {
    var max = 0;
    asArray(subject.sections).forEach(function (section) {
      asArray(section.files).forEach(function (file) {
        if (Number.isInteger(file.lecture)) max = Math.max(max, file.lecture);
      });
    });
    return max;
  }

  function studiedForSubject(subject) {
    var studied = asObject(readJson(STUDIED_KEY, {}));
    var count = 0;
    if (isUnitsSubject(subject)) {
      trackedUnitsFor(subject).forEach(function (unit) {
        if (studied[subject.id + ":" + unit.id]) count += 1;
      });
      return count;
    }
    var total = coreTotalFor(subject);
    for (var lecture = 1; lecture <= total; lecture += 1) {
      if (studied[subject.id + ":" + lecture]) count += 1;
    }
    return count;
  }

  function coreTotalFor(subject) {
    if (isUnitsSubject(subject)) return trackedUnitsFor(subject).length;
    return Math.max(1, maxLecture(subject));
  }

  function quizEntriesFor(subject, history) {
    return history.filter(function (entry) {
      return entry && entry.subjectId === subject.id;
    });
  }

  function quizAccuracyScore(entries) {
    if (!entries.length) return 0;
    var recent = entries.slice(0, 5);
    var total = 0;
    var weight = 0;
    recent.forEach(function (entry, index) {
      var weightForEntry = recent.length - index;
      var percent = Math.max(0, Math.min(100, Number(entry.percent) || 0));
      total += (percent / 100) * weightForEntry;
      weight += weightForEntry;
    });
    return weight ? total / weight : 0;
  }

  function mistakesForSubject(subjectId, store) {
    var active = 0;
    Object.keys(store.active).forEach(function (id) {
      var entry = store.active[id];
      var entrySubject =
        (entry && entry.subjectId) ||
        (store.questionById[id] && store.questionById[id].subjectId) ||
        "";
      if (entrySubject === subjectId) active += 1;
    });
    var fixed = 0;
    Object.keys(store.corrected).forEach(function (id) {
      var entry = store.corrected[id];
      var entrySubject =
        (entry && entry.subjectId) ||
        (store.questionById[id] && store.questionById[id].subjectId) ||
        "";
      if (entrySubject === subjectId) fixed += 1;
    });
    return { active: active, fixed: fixed };
  }

  function daysRemaining(subject, schedule, now) {
    var meta = (schedule && schedule.coursesMeta && schedule.coursesMeta[subject.id]) || null;
    var hasSubjectExam = Boolean(meta && meta.examDate);
    var candidates = [];
    if (hasSubjectExam) {
      var metaDate = parseDate(meta.examDate);
      if (metaDate) candidates.push(metaDate);
    }
    asArray(schedule && schedule.calendar).forEach(function (event) {
      if (!event) return;
      if (event.id !== "practical-oral" && event.id !== "final-exams") return;
      if (event.id === "final-exams" && hasSubjectExam) return;
      var date = parseDate(event.startDate);
      if (date) candidates.push(date);
    });
    var today = startOfDay(now);
    var upcoming = candidates.filter(function (date) {
      return startOfDay(date) >= today;
    });
    if (!upcoming.length) return null;
    upcoming.sort(function (a, b) {
      return a - b;
    });
    return daysBetween(now, upcoming[0]);
  }

  function firstUnstudied(subject) {
    var studied = asObject(readJson(STUDIED_KEY, {}));
    if (isUnitsSubject(subject)) {
      var units = trackedUnitsFor(subject);
      for (var index = 0; index < units.length; index += 1) {
        var unit = units[index];
        if (!studied[subject.id + ":" + unit.id]) {
          return {
            lecture: null,
            unitKey: unit.id,
            label: unit.studyLabel || unit.title || ((subject.unitNoun || "وحدة") + " " + (index + 1)),
          };
        }
      }
      return null;
    }
    var total = coreTotalFor(subject);
    for (var lecture = 1; lecture <= total; lecture += 1) {
      if (!studied[subject.id + ":" + lecture]) return { lecture: lecture, unitKey: null };
    }
    return null;
  }

  function buildStore(questions) {
    var questionById = {};
    Object.keys(asObject(questions)).forEach(function (subjectId) {
      var bank = questions[subjectId];
      var list = Array.isArray(bank) ? bank : Array.isArray(bank && bank.questions) ? bank.questions : [];
      list.forEach(function (question) {
        if (question && question.id) questionById[question.id] = question;
      });
    });
    return {
      active: asObject(readJson(MISTAKES_KEY, {})),
      corrected: asObject(readJson(CORRECTED_KEY, {})),
      history: asArray(readJson(HISTORY_KEY, [])),
      questionById: questionById,
    };
  }

  function highYieldMistakeCount(store, examStats, subjectId) {
    var statMap = (examStats && examStats.questions) || {};
    var count = 0;
    Object.keys(store.active).forEach(function (id) {
      var entry = store.active[id];
      var entrySubject =
        (entry && entry.subjectId) ||
        (store.questionById[id] && store.questionById[id].subjectId) ||
        "";
      if (entrySubject !== subjectId) return;
      var stat = statMap[id];
      if (!stat) return;
      if ((Number(stat.questionExamPct) || 0) > 0 || (Number(stat.topicExamPct) || 0) >= 20) {
        count += 1;
      }
    });
    return count;
  }

  function computeSubject(subject, schedule, examStats, questions, now) {
    var context = now instanceof Date ? now : new Date();
    var store = buildStore(questions);
    var subjectId = subject.id;
    var total = coreTotalFor(subject);
    var studied = Math.min(studiedForSubject(subject), total);
    var fileCoverage = total ? studied / total : 0;

    var quizEntries = quizEntriesFor(subject, store.history);
    var quizAccuracy = quizAccuracyScore(quizEntries);
    var hasQuizHistory = quizEntries.length > 0;

    var mistakes = mistakesForSubject(subjectId, store);
    var resolved;
    if (mistakes.active + mistakes.fixed === 0) {
      resolved = hasQuizHistory ? 1 : 0;
    } else {
      resolved = mistakes.fixed / (mistakes.active + mistakes.fixed);
    }

    var percent = Math.round(
      (fileCoverage * CORE_WEIGHT + quizAccuracy * QUIZ_WEIGHT + resolved * MISTAKES_WEIGHT) * 100,
    );
    percent = Math.max(0, Math.min(100, percent));

    var highYield = highYieldMistakeCount(store, examStats, subjectId);
    var unstudied = firstUnstudied(subject);
    var nextAction;
    if (highYield > 0) {
      nextAction = {
        type: "mistakes",
        sort: "exam-freq",
        label: "\u0631\u0627\u062c\u0639 \u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a \u0627\u0644\u0645\u062a\u0643\u0631\u0631\u0629",
      };
    } else if (mistakes.active > 0) {
      nextAction = {
        type: "mistakes",
        sort: "recent",
        label: "\u0631\u0627\u062c\u0639 \u0623\u062e\u0637\u0627\u0621 \u0627\u0644\u0645\u0627\u062f\u0629",
      };
    } else if (unstudied) {
      nextAction = {
        type: "lecture",
        lecture: unstudied.lecture,
        unitKey: unstudied.unitKey,
        label: unstudied.label
          ? "\u0627\u0633\u062a\u0643\u0645\u0644 " + unstudied.label
          : "\u0627\u0633\u062a\u0643\u0645\u0644 \u0627\u0644\u0645\u062d\u0627\u0636\u0631\u0629 " + unstudied.lecture,
      };
    } else {
      nextAction = {
        type: "quiz",
        label: "\u0627\u062e\u062a\u0628\u0631 \u0646\u0641\u0633\u0643 (\u0645\u062d\u0627\u0643\u0627\u0629 \u0627\u0645\u062a\u062d\u0627\u0646)",
      };
    }

    return {
      subjectId: subjectId,
      percent: percent,
      fileCoverage: Math.round(fileCoverage * 100),
      quizAccuracy: Math.round(quizAccuracy * 100),
      mistakesResolution: Math.round(resolved * 100),
      studied: studied,
      total: total,
      activeMistakes: mistakes.active,
      fixedMistakes: mistakes.fixed,
      highYieldMistakes: highYield,
      hasQuizHistory: hasQuizHistory,
      daysRemaining: daysRemaining(subject, schedule, context),
      nextAction: nextAction,
    };
  }

  function computeAll(data, schedule, examStats, questions, now) {
    var subjects = asArray(data && data.subjects).filter(function (subject) {
      if (window.HubData && typeof window.HubData.isStudySubject === "function") {
        return window.HubData.isStudySubject(subject);
      }
      return Boolean(subject && subject.id && !subject.isVirtual && !subject.excludeFromStudy);
    });
    return subjects.map(function (subject) {
      return computeSubject(subject, schedule, examStats, questions, now);
    });
  }

  function readinessTone(percent) {
    if (percent >= 75) return "good";
    if (percent >= 45) return "mid";
    return "low";
  }

  function renderSubjectCard(subject, schedule, examStats, questions) {
    var result = computeSubject(subject, schedule, examStats, questions);
    var tone = readinessTone(result.percent);
    var daysLabel =
      result.daysRemaining === null || result.daysRemaining === undefined
        ? "\u063a\u064a\u0631 \u0645\u062d\u062f\u062f"
        : result.daysRemaining + " \u064a\u0648\u0645";
    return (
      '<section class="readiness-card is-' +
      tone +
      '" data-readiness-card="' +
      esc(subject.id) +
      '" style="--accent:' +
      esc(subject.accent || "#4e8d9c") +
      '">' +
      '<div class="readiness-main">' +
      '<div class="readiness-ring" style="--pct:' +
      result.percent +
      '"><span>' +
      result.percent +
      "%</span><small>\u062c\u0627\u0647\u0632\u064a\u0629</small></div>" +
      '<div class="readiness-info">' +
      '<h3>\u062c\u0627\u0647\u0632\u064a\u0629 \u0627\u0644\u0645\u0627\u062f\u0629</h3>' +
      '<p>' +
      esc(result.nextAction.label) +
      "</p>" +
      '<div class="readiness-pills">' +
      '<span class="readiness-pill">\u0627\u0644\u0645\u0630\u0627\u0643\u0631\u0629 ' +
      result.studied +
      "/" +
      result.total +
      "</span>" +
      '<span class="readiness-pill">\u0623\u062e\u0637\u0627\u0621 \u0645\u0641\u062a\u0648\u062d\u0629 ' +
      result.activeMistakes +
      "</span>" +
      '<span class="readiness-pill">\u0645\u062a\u0628\u0642\u064a ' +
      esc(daysLabel) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<button type="button" class="btn btn-primary readiness-start" data-readiness-start="' +
      esc(subject.id) +
      '" data-readiness-action="' +
      esc(result.nextAction.type) +
      '" data-readiness-sort="' +
      esc(result.nextAction.sort || "") +
      '" data-readiness-lecture="' +
      esc(result.nextAction.lecture == null ? "" : result.nextAction.lecture) +
      '" data-readiness-unit="' +
      esc(result.nextAction.unitKey || "") +
      '">' +
      "\u0627\u0628\u062f\u0623 \u062c\u0644\u0633\u0629 25 \u062f\u0642\u064a\u0642\u0629 \u0639\u0644\u0649 \u0646\u0642\u0627\u0637 \u0636\u0639\u0641\u0643" +
      "</button>" +
      "</section>"
    );
  }

  function renderHomeCard(data, schedule, examStats, questions) {
    var results = computeAll(data, schedule, examStats, questions);
    if (!results.length) return "";
    var subjects = asArray(data && data.subjects);
    var rows = results
      .map(function (result) {
        var subject =
          subjects.find(function (entry) {
            return entry && entry.id === result.subjectId;
          }) || null;
        var tone = readinessTone(result.percent);
        return (
          '<a class="readiness-mini is-' +
          tone +
          '" href="#' +
          esc(result.subjectId) +
          '" style="--accent:' +
          esc((subject && subject.accent) || "#4e8d9c") +
          '">' +
          '<span class="readiness-mini-head"><span class="dot" style="background:' +
          esc((subject && subject.accent) || "#4e8d9c") +
          '"></span><span class="readiness-mini-name">' +
          esc((subject && subject.nameAr) || result.subjectId) +
          "</span><strong>" +
          result.percent +
          "%</strong></span>" +
          '<span class="readiness-mini-bar"><span style="width:' +
          result.percent +
          '%"></span></span>' +
          "</a>"
        );
      })
      .join("");
    return (
      '<section class="home-readiness" id="home-readiness" data-spy-section="home-readiness" data-spy-label="\u062a\u0642\u062f\u0645 \u0627\u0644\u0645\u0648\u0627\u062f">' +
      '<div class="home-readiness-head"><h2>\u062a\u0642\u062f\u0645 \u0627\u0644\u0645\u0648\u0627\u062f</h2><span>\u0627\u0644\u062c\u0627\u0647\u0632\u064a\u0629 \u0645\u0646 \u0627\u0644\u0645\u0630\u0627\u0643\u0631\u0629 \u0648\u0627\u0644\u0627\u062e\u062a\u0628\u0627\u0631\u0627\u062a \u0648\u0627\u0644\u0623\u062e\u0637\u0627\u0621</span></div>' +
      '<div class="home-readiness-list">' +
      rows +
      "</div>" +
      "</section>"
    );
  }

  window.HubReadiness = {
    computeSubject: computeSubject,
    computeAll: computeAll,
    renderSubjectCard: renderSubjectCard,
    renderHomeCard: renderHomeCard,
  };
})();
