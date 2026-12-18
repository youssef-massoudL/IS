(function () {
  "use strict";

  var REVIEWS_KEY = "hub:flashcards";
  var CUSTOM_KEY = "hub:flashcardsCustom";
  var PREFS_KEY = "hub:flashcardsPrefs";
  var DAILY_KEY = "hub:flashcardsDaily";
  var MISTAKES_KEY = "hub:mistakes";
  var DEFAULT_DAILY_NEW_CAP = 20;
  var CAP_PRESETS = [10, 20, 30, 50, 0];
  var MIN_EASE = 1.3;
  var MAX_EASE = 2.8;
  var DEFAULT_EASE = 2.5;
  var AGAIN_DELAY_MS = 10 * 60 * 1000;
  var DAY_MS = 24 * 60 * 60 * 1000;
  var SCOPES = ["due", "exam", "mistakes", "custom", "all"];
  var SCOPE_LABELS = {
    due: "المستحقة اليوم",
    exam: "الأكثر في الامتحانات",
    mistakes: "أخطائي",
    custom: "بطاقاتي المخصصة",
    all: "كل البطاقات",
  };

  var config = {
    banks: {},
    subjects: [],
    examStats: null,
    ensureBank: null,
    onSubjectChange: null,
    isActive: function () {
      return false;
    },
  };

  function isExamPeriodDom() {
    return typeof document !== "undefined" && document.documentElement.dataset.examPeriod === "1";
  }

  var ui = {
    subjectId: "all",
    lecture: "all",
    scope: "due",
    index: 0,
    flipped: false,
    filterOpen: typeof window !== "undefined" && !isExamPeriodDom() && window.innerWidth > 720,
    filterTouched: false,
    message: "",
  };

  var root = null;
  var boundRoot = null;
  var cardsCache = null;
  var sessionAgainIds = [];
  var keydownBound = false;
  var updatedBound = false;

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

  function writeJson(key, value) {
    if (window.HubStorage) {
      window.HubStorage.setJson(key, value);
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      void error;
    }
  }

  function asObject(value) {
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  }

  function asArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function subjectById(subjectId) {
    return (config.subjects || []).find(function (subject) {
      return subject && subject.id === subjectId;
    });
  }

  function subjectName(subjectId) {
    var subject = subjectById(subjectId);
    return subject ? subject.nameAr : subjectId;
  }

  function subjectAccent(subjectId) {
    var subject = subjectById(subjectId);
    return (subject && subject.accent) || "#4e8d9c";
  }

  function normalizeText(value) {
    return String(value == null ? "" : value)
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function getCustomCards() {
    return asArray(readJson(CUSTOM_KEY, [])).filter(function (card) {
      return card && card.id && card.front;
    });
  }

  function getReviews() {
    return asObject(readJson(REVIEWS_KEY, {}));
  }

  function todayKey() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function getPrefs() {
    var raw = asObject(readJson(PREFS_KEY, {}));
    var cap = Number(raw.dailyNewCap);
    if (cap === 0) return { dailyNewCap: 0 };
    if (Number.isFinite(cap) && cap > 0) return { dailyNewCap: Math.round(cap) };
    return { dailyNewCap: DEFAULT_DAILY_NEW_CAP };
  }

  function setDailyNewCap(nextCap) {
    var n = Number(nextCap);
    var value = n === 0 ? 0 : Number.isFinite(n) && n > 0 ? Math.round(n) : DEFAULT_DAILY_NEW_CAP;
    writeJson(PREFS_KEY, { dailyNewCap: value });
    dispatchUpdated({ source: "prefs", dailyNewCap: value });
    return value;
  }

  function getDailyState() {
    var today = todayKey();
    var raw = asObject(readJson(DAILY_KEY, {}));
    if (raw.date !== today) {
      return { date: today, newIds: [] };
    }
    var seen = {};
    var ids = asArray(raw.newIds).filter(function (id) {
      var key = String(id || "");
      if (!key || seen[key]) return false;
      seen[key] = true;
      return true;
    });
    return { date: today, newIds: ids };
  }

  function recordNewSeenToday(cardId) {
    var daily = getDailyState();
    if (daily.newIds.indexOf(cardId) === -1) {
      daily.newIds.push(cardId);
      writeJson(DAILY_KEY, daily);
    }
    return daily;
  }

  function expandReview(raw) {
    if (!raw || typeof raw !== "object") return null;
    return {
      dueAt: Number(raw.dueAt != null ? raw.dueAt : raw.d) || 0,
      intervalDays: Math.max(0, Number(raw.intervalDays != null ? raw.intervalDays : raw.i) || 0),
      ease: clamp(Number(raw.ease != null ? raw.ease : raw.e) || DEFAULT_EASE, MIN_EASE, MAX_EASE),
      reps: Math.max(0, Number(raw.reps != null ? raw.reps : raw.r) || 0),
      lapses: Math.max(0, Number(raw.lapses != null ? raw.lapses : raw.l) || 0),
      lastRatedAt: Number(raw.lastRatedAt != null ? raw.lastRatedAt : raw.t) || 0,
    };
  }

  function buildCards() {
    var stats = (config.examStats && config.examStats.questions) || {};
    var cards = [];
    Object.keys(asObject(config.banks)).forEach(function (subjectId) {
      var bank = config.banks[subjectId];
      var list = Array.isArray(bank) ? bank : asArray(bank && bank.questions);
      list.forEach(function (question) {
        if (!question || !question.id || !question.q) return;
        var options = asArray(question.options);
        var answerIndex = Number(question.answer);
        var answerText =
          Number.isInteger(answerIndex) && options[answerIndex] != null ? options[answerIndex] : "";
        var stat = stats[question.id] || null;
        cards.push({
          id: question.id,
          kind: "bank",
          subjectId: question.subjectId || subjectId,
          lecture:
            question.lecture != null && question.lecture !== "" && Number.isFinite(Number(question.lecture))
              ? Number(question.lecture)
              : null,
          lab:
            question.lab != null && question.lab !== "" && Number.isInteger(Number(question.lab)) && Number(question.lab) > 0
              ? Number(question.lab)
              : null,
          front: question.q,
          back: answerText,
          explanation: question.explanation || "",
          stat: stat,
        });
      });
    });
    getCustomCards().forEach(function (card) {
      cards.push({
        id: card.id,
        kind: "custom",
        subjectId: card.subjectId || "",
        lecture:
          card.lecture != null && card.lecture !== "" && Number.isFinite(Number(card.lecture))
            ? Number(card.lecture)
            : null,
        lab:
          card.lab != null && card.lab !== "" && Number.isInteger(Number(card.lab)) && Number(card.lab) > 0
            ? Number(card.lab)
            : null,
        front: card.front,
        back: card.back || "",
        explanation: card.sourceTitle ? "المصدر: " + card.sourceTitle : "",
        stat: null,
      });
    });
    return cards;
  }

  function allCards() {
    if (!cardsCache) cardsCache = buildCards();
    return cardsCache;
  }

  function isNewCard(card, reviews) {
    var review = expandReview(reviews[card.id]);
    return !review || !review.lastRatedAt;
  }

  function isReviewDue(card, reviews, now) {
    var review = expandReview(reviews[card.id]);
    return Boolean(review && review.lastRatedAt > 0 && review.dueAt <= now);
  }

  function isExamCard(card) {
    if (!card.stat) return false;
    var questionPct = Number(card.stat.questionExamPct) || 0;
    var topicPct = Number(card.stat.topicExamPct) || 0;
    return questionPct > 0 || topicPct >= 20;
  }

  function activeMistakeIds() {
    return asObject(readJson(MISTAKES_KEY, {}));
  }

  function compareCardsStable(a, b) {
    if (a.subjectId !== b.subjectId) return a.subjectId < b.subjectId ? -1 : 1;
    if (a.lecture !== b.lecture) return (a.lecture || 0) - (b.lecture || 0);
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  }

  function filteredCards(options) {
    var now = Date.now();
    var reviews = getReviews();
    var mistakes = activeMistakeIds();
    var subjectId = (options && options.subjectId) || ui.subjectId;
    var lecture = (options && options.lecture) || ui.lecture;
    var scope = (options && options.scope) || ui.scope;
    var matching = allCards().filter(function (card) {
      if (subjectId !== "all" && card.subjectId !== subjectId) return false;
      if (lecture !== "all" && Number(card.lecture) !== Number(lecture)) return false;
      return true;
    });

    if (scope === "due") {
      var reviewDueCards = [];
      var newCards = [];
      var againCards = [];
      matching.forEach(function (card) {
        if (isReviewDue(card, reviews, now)) {
          reviewDueCards.push(card);
        } else if (isNewCard(card, reviews)) {
          if (sessionAgainIds.indexOf(card.id) === -1) newCards.push(card);
          else againCards.push(card);
        } else if (sessionAgainIds.indexOf(card.id) !== -1) {
          againCards.push(card);
        }
      });
      reviewDueCards.sort(function (a, b) {
        var ra = expandReview(reviews[a.id]);
        var rb = expandReview(reviews[b.id]);
        var diff = (ra ? ra.dueAt : 0) - (rb ? rb.dueAt : 0);
        return diff || compareCardsStable(a, b);
      });
      newCards.sort(compareCardsStable);
      againCards.sort(function (a, b) {
        return sessionAgainIds.indexOf(a.id) - sessionAgainIds.indexOf(b.id);
      });
      var prefs = getPrefs();
      var daily = getDailyState();
      var allowedNew =
        prefs.dailyNewCap === 0
          ? newCards
          : newCards.slice(0, Math.max(0, prefs.dailyNewCap - daily.newIds.length));
      return reviewDueCards.concat(allowedNew).concat(againCards);
    }

    var list = matching.filter(function (card) {
      if (scope === "exam") return isExamCard(card);
      if (scope === "mistakes") return Boolean(mistakes[card.id]);
      if (scope === "custom") return card.kind === "custom";
      return true;
    });
    if (scope === "exam") {
      list.sort(function (a, b) {
        return (Number(b.stat && b.stat.questionExamPct) || 0) - (Number(a.stat && a.stat.questionExamPct) || 0);
      });
    } else {
      list.sort(compareCardsStable);
    }
    return list;
  }

  function lectureOptions(subjectId) {
    var seen = {};
    allCards().forEach(function (card) {
      if (subjectId !== "all" && card.subjectId !== subjectId) return;
      if (card.lecture == null) return;
      seen[card.lecture] = true;
    });
    return Object.keys(seen)
      .map(Number)
      .sort(function (a, b) {
        return a - b;
      });
  }

  function currentQueue() {
    return filteredCards({ subjectId: ui.subjectId, lecture: ui.lecture, scope: ui.scope });
  }

  function currentCard(queue) {
    if (!queue.length) return null;
    if (ui.index < 0 || ui.index >= queue.length) ui.index = 0;
    return queue[ui.index];
  }

  function reviewFor(cardId) {
    var review = expandReview(getReviews()[cardId]);
    return review || {
      dueAt: 0,
      intervalDays: 0,
      ease: DEFAULT_EASE,
      reps: 0,
      lapses: 0,
      lastRatedAt: 0,
    };
  }

  function nextInterval(rating, review) {
    var reps = review.reps;
    var interval = review.intervalDays;
    var ease = review.ease;
    if (rating === "again") return { minutes: 10, days: 0, reps: 0, ease: Math.max(MIN_EASE, ease - 0.2) };
    if (rating === "hard") {
      var hardDays = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
      return { days: hardDays, reps: reps + 1, ease: Math.max(MIN_EASE, ease - 0.15) };
    }
    if (rating === "good") {
      var goodDays = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(interval * ease);
      return { days: Math.max(1, goodDays), reps: reps + 1, ease: ease };
    }
    var easyDays = reps === 0 ? 3 : Math.round(interval * ease * 1.35);
    return { days: Math.max(1, easyDays), reps: reps + 1, ease: Math.min(MAX_EASE, ease + 0.15) };
  }

  function intervalLabel(rating, review) {
    var next = nextInterval(rating, review);
    if (next.minutes) return String(next.minutes) + " د";
    if (next.days >= 30) return Math.round(next.days / 30) + " شهر";
    if (next.days >= 7) return Math.round(next.days / 7) + " أسبوع";
    return String(next.days) + (next.days === 1 ? " يوم" : " أيام");
  }

  function rateCard(cardId, rating) {
    if (["again", "hard", "good", "easy"].indexOf(rating) === -1) return null;
    var reviews = getReviews();
    var existing = expandReview(reviews[cardId]);
    var wasNew = !existing || !existing.lastRatedAt;
    var current = existing || {
      dueAt: 0,
      intervalDays: 0,
      ease: DEFAULT_EASE,
      reps: 0,
      lapses: 0,
      lastRatedAt: 0,
    };
    var next = nextInterval(rating, current);
    var now = Date.now();
    var record = {
      dueAt: next.minutes ? now + AGAIN_DELAY_MS : now + next.days * DAY_MS,
      intervalDays: next.minutes ? 0 : next.days,
      ease: next.ease,
      reps: next.reps,
      lapses: current.lapses + (rating === "again" ? 1 : 0),
      lastRatedAt: now,
    };
    reviews[cardId] = record;
    writeJson(REVIEWS_KEY, reviews);
    if (wasNew) recordNewSeenToday(cardId);
    var againIdx = sessionAgainIds.indexOf(cardId);
    if (rating === "again") {
      if (againIdx !== -1) sessionAgainIds.splice(againIdx, 1);
      sessionAgainIds.push(cardId);
    } else if (againIdx !== -1) {
      sessionAgainIds.splice(againIdx, 1);
    }
    dispatchUpdated({ source: "rate", rating: rating });
    window.HubAnalytics?.trackEvent?.("flashcard_rate", {
      subject_id: ui.subjectId,
      rating: rating,
      was_new: wasNew,
      interval_days: record.intervalDays,
    });
    return record;
  }

  function dispatchUpdated(detail) {
    try {
      window.dispatchEvent(new CustomEvent("hub:flashcards-updated", { detail: detail || {} }));
    } catch (error) {
      void error;
    }
  }

  function getDueBreakdown(subjectId, lecture) {
    var now = Date.now();
    var reviews = getReviews();
    var dueReviewCount = 0;
    var newCount = 0;
    allCards().forEach(function (card) {
      if (subjectId && subjectId !== "all" && card.subjectId !== subjectId) return;
      if (lecture != null && lecture !== "all" && Number(card.lecture) !== Number(lecture)) return;
      if (isReviewDue(card, reviews, now)) dueReviewCount += 1;
      else if (isNewCard(card, reviews)) newCount += 1;
    });
    var prefs = getPrefs();
    var daily = getDailyState();
    var seenTodayCount = daily.newIds.length;
    var remainingNewQuota =
      prefs.dailyNewCap === 0 ? newCount : Math.max(0, prefs.dailyNewCap - seenTodayCount);
    return {
      dueReviewCount: dueReviewCount,
      newCount: newCount,
      seenTodayCount: seenTodayCount,
      cap: prefs.dailyNewCap,
      remainingNewQuota: remainingNewQuota,
      totalDue: dueReviewCount + (prefs.dailyNewCap === 0 ? newCount : Math.min(newCount, remainingNewQuota)),
    };
  }

  function getDueCount(subjectId) {
    return getDueBreakdown(subjectId || "all", "all").totalDue;
  }

  function addCustomCards(cardsArray) {
    var incoming = asArray(cardsArray);
    var existing = getCustomCards();
    var ids = {};
    var fronts = {};
    existing.forEach(function (card) {
      ids[card.id] = true;
      fronts[normalizeText(card.front)] = true;
    });
    var added = 0;
    incoming.forEach(function (raw, index) {
      if (!raw || !raw.front) return;
      var front = String(raw.front).trim();
      if (!front) return;
      var key = normalizeText(front);
      var id =
        raw.id ||
        "custom-" +
          Date.now().toString(36) +
          "-" +
          index.toString(36) +
          "-" +
          Math.random().toString(36).slice(2, 7);
      if (ids[id] || fronts[key]) return;
      ids[id] = true;
      fronts[key] = true;
      existing.push({
        id: id,
        subjectId: raw.subjectId || "",
        lecture: raw.lecture == null ? null : raw.lecture,
        front: front,
        back: raw.back || "",
        sourceTitle: raw.sourceTitle || "",
        page: raw.page == null ? null : raw.page,
        createdAt: raw.createdAt || new Date().toISOString(),
      });
      added += 1;
    });
    if (added) {
      writeJson(CUSTOM_KEY, existing);
      cardsCache = null;
      dispatchUpdated({ source: "custom", added: added });
    }
    return { added: added, total: existing.length };
  }

  function hasCustomCard(id, front) {
    var existing = getCustomCards();
    var targetId = id ? String(id) : "";
    var targetFront = front ? normalizeText(front) : "";
    return existing.some(function (card) {
      if (targetId && card.id === targetId) return true;
      if (targetFront && normalizeText(card.front) === targetFront) return true;
      return false;
    });
  }

  function removeCustomCard(id, front) {
    if (!id && !front) return { removed: false, total: getCustomCards().length };
    var existing = getCustomCards();
    var targetFront = front ? normalizeText(front) : "";
    var next = existing.filter(function (card) {
      return card.id !== id;
    });
    if (next.length === existing.length && targetFront) {
      next = existing.filter(function (card) {
        return normalizeText(card.front) !== targetFront;
      });
    }
    var removed = next.length !== existing.length;
    if (removed) {
      writeJson(CUSTOM_KEY, next);
      cardsCache = null;
      dispatchUpdated({ source: "custom", removed: existing.length - next.length });
    }
    return { removed: removed, total: next.length };
  }

  function subjectFilterMarkup() {
    var options = ['<option value="all">كل المواد</option>'];
    (config.subjects || []).forEach(function (subject) {
      if (!subject || subject.isVirtual || subject.excludeFromStudy) return;
      options.push(
        '<option value="' +
          esc(subject.id) +
          '"' +
          (ui.subjectId === subject.id ? " selected" : "") +
          ">" +
          esc(subject.nameAr) +
          "</option>",
      );
    });
    return options.join("");
  }

  function lectureFilterMarkup() {
    var options = ['<option value="all">كل المحاضرات</option>'];
    lectureOptions(ui.subjectId).forEach(function (lecture) {
      options.push(
        '<option value="' +
          lecture +
          '"' +
          (Number(ui.lecture) === lecture ? " selected" : "") +
          ">محاضرة " +
          lecture +
          "</option>",
      );
    });
    return options.join("");
  }

  function scopeMarkup() {
    return SCOPES.map(function (scope) {
      return (
        '<button type="button" class="fc-scope' +
        (ui.scope === scope ? " is-active" : "") +
        '" data-fc-scope="' +
        scope +
        '" role="tab" aria-selected="' +
        (ui.scope === scope) +
        '">' +
        esc(SCOPE_LABELS[scope]) +
        "</button>"
      );
    }).join("");
  }

  function badgesMarkup(card, reviews, now) {
    var parts = [
      '<span class="fc-badge" style="--accent:' +
        esc(subjectAccent(card.subjectId)) +
        '">' +
        esc(subjectName(card.subjectId)) +
        "</span>",
    ];
    if (isNewCard(card, reviews)) {
      parts.push('<span class="fc-badge fc-badge-new">جديد</span>');
    } else if (isReviewDue(card, reviews, now)) {
      parts.push('<span class="fc-badge fc-badge-due">مراجعة مستحقة</span>');
    }
    if (card.lab != null) parts.push('<span class="fc-badge">سكشن ' + card.lab + "</span>");
    else if (card.lecture != null) parts.push('<span class="fc-badge">محاضرة ' + card.lecture + "</span>");
    if (card.kind === "custom") parts.push('<span class="fc-badge fc-badge-custom">بطاقة مخصصة</span>');
    if (isExamCard(card) && card.stat) {
      var pct = Math.round(Number(card.stat.questionExamPct) || Number(card.stat.topicExamPct) || 0);
      parts.push('<span class="fc-badge fc-badge-exam">امتحان ' + pct + "%</span>");
    }
    return '<div class="fc-badges">' + parts.join("") + "</div>";
  }

  function renderCard(card, reviews, now) {
    var badges = badgesMarkup(card, reviews, now);
    return (
      '<article class="flashcard' +
      (ui.flipped ? " is-flipped" : "") +
      '" data-fc-card="' +
      esc(card.id) +
      '">' +
      '<div class="fc-face fc-front">' +
      badges +
      '<p class="fc-question" dir="auto">' +
      esc(card.front) +
      "</p>" +
      "</div>" +
      '<div class="fc-face fc-back">' +
      badges +
      '<p class="fc-answer" dir="auto">' +
      esc(card.back || "لا يوجد جواب محفوظ لهذه البطاقة.") +
      "</p>" +
      (card.explanation ? '<p class="fc-explanation" dir="auto">' + esc(card.explanation) + "</p>" : "") +
      "</div>" +
      "</article>"
    );
  }

  function renderEmpty(breakdown) {
    if (
      ui.scope === "due" &&
      breakdown &&
      breakdown.cap > 0 &&
      breakdown.seenTodayCount >= breakdown.cap &&
      breakdown.newCount > 0
    ) {
      return (
        '<div class="fc-empty fc-empty-capped">' +
        "<strong>أنجزت حد البطاقات الجديدة لليوم!</strong>" +
        "<span>راجعت " +
        breakdown.seenTodayCount +
        " بطاقة جديدة من أصل حدك اليومي (" +
        breakdown.cap +
        "). يمكنك زيادة الحد أو تصفح كل البطاقات.</span>" +
        '<div class="fc-empty-actions">' +
        '<button type="button" class="btn btn-primary" data-fc-action="bump-cap">زيادة حد اليوم (+10)</button>' +
        '<button type="button" class="btn" data-fc-scope="all">عرض كل البطاقات</button>' +
        "</div>" +
        "</div>"
      );
    }
    return (
      '<div class="fc-empty">' +
      "<strong>لا توجد بطاقات في هذا النطاق</strong>" +
      "<span>جرّب توسيع النطاق أو اختيار مادة أخرى، أو أضف بطاقات من ملخص المحاضرات.</span>" +
      '<button type="button" class="btn" data-fc-scope="all">عرض كل البطاقات</button>' +
      "</div>"
    );
  }

  function dailyCapOptionsMarkup(cap) {
    var values = CAP_PRESETS.slice();
    if (cap > 0 && values.indexOf(cap) === -1) {
      values.push(cap);
      values.sort(function (a, b) {
        if (a === 0) return 1;
        if (b === 0) return -1;
        return a - b;
      });
    }
    return values
      .map(function (val) {
        var label = val === 0 ? "بلا حد" : val + " / يوم";
        return (
          '<option value="' +
          val +
          '"' +
          (cap === val ? " selected" : "") +
          ">" +
          esc(label) +
          "</option>"
        );
      })
      .join("");
  }

  function paint() {
    if (!root) return;
    var now = Date.now();
    var reviews = getReviews();
    var queue = currentQueue();
    var card = currentCard(queue);
    if (!card) ui.flipped = false;
    var breakdown = getDueBreakdown(ui.subjectId, ui.lecture);
    var capLabel = breakdown.cap === 0 ? "بلا حد" : String(breakdown.cap);
    var reviewedCount = Object.keys(reviews).length;
    var activeSubject = (config.subjects || []).filter(function (subject) {
      return subject.id === ui.subjectId;
    })[0];
    var subjectLabelText =
      ui.subjectId === "all"
        ? "كل المواد"
        : (activeSubject && (activeSubject.nameAr || activeSubject.name)) || "كل المواد";
    var lectureLabelText = ui.lecture === "all" ? "" : " · محاضرة " + ui.lecture;
    var ratings = ["again", "hard", "easy"];
    var ratingLabels = { again: "معرفوش", hard: "صعب", easy: "سهل" };
    var ratingHtml = ratings
      .map(function (rating) {
        return (
          '<button type="button" class="fc-rate fc-rate-' +
          rating +
          '" data-fc-action="rate" data-rating="' +
          rating +
          '"><strong>' +
          ratingLabels[rating] +
          "</strong></button>"
        );
      })
      .join("");
    var skipHtml =
      '<button type="button" class="fc-skip" data-fc-action="skip">تخطي</button>';
    var dockHtml =
      '<div class="fc-dock">' +
      (ui.flipped
        ? '<div class="fc-ratings">' + ratingHtml + "</div>" + skipHtml
        : '<button type="button" class="btn btn-primary fc-flip" data-fc-action="flip">اقلب البطاقة</button>' +
          skipHtml) +
      "</div>";
    root.innerHTML =
      '<section class="fc-shell">' +
      '<details class="fc-filter-details" data-fc-filter-details' +
      (ui.filterOpen ? " open" : "") +
      ">" +
      '<summary class="fc-filter-summary">' +
      '<span class="fc-filter-summary-text">تصفية · ' +
      esc(subjectLabelText) +
      esc(lectureLabelText) +
      " · مستحق " +
      breakdown.dueReviewCount +
      "</span>" +
      '<span class="ci-summary-chevron" aria-hidden="true">▾</span>' +
      "</summary>" +
      '<div class="fc-toolbar">' +
      '<label class="fc-field">المادة<select data-fc-filter="subject">' +
      subjectFilterMarkup() +
      "</select></label>" +
      '<label class="fc-field">المحاضرة<select data-fc-filter="lecture">' +
      lectureFilterMarkup() +
      "</select></label>" +
      '<label class="fc-field fc-field-cap">الحد اليومي<select data-fc-pref="dailyNewCap" aria-label="الحد اليومي للبطاقات الجديدة">' +
      dailyCapOptionsMarkup(breakdown.cap) +
      "</select></label>" +
      "</div>" +
      "</details>" +
      '<div class="fc-toolbar-stats">' +
      "<span>مستحق: <strong>" +
      breakdown.dueReviewCount +
      "</strong></span>" +
      "<span>جديد اليوم: <strong>" +
      breakdown.seenTodayCount +
      " / " +
      esc(capLabel) +
      "</strong></span>" +
      "<span>تمت مراجعتها: <strong>" +
      reviewedCount +
      "</strong></span>" +
      "</div>" +
      '<div class="fc-scopes" role="tablist" aria-label="نطاق البطاقات">' +
      scopeMarkup() +
      "</div>" +
      (card
        ? '<div class="fc-progress"><span>بطاقة ' +
          (ui.index + 1) +
          " من " +
          queue.length +
          "</span><span>" +
          esc(SCOPE_LABELS[ui.scope]) +
          "</span></div>" +
          renderCard(card, reviews, now) +
          dockHtml +
          '<p class="fc-hint">مسافة أو Enter للقلب · 1-3 للتقييم بعد القلب</p>'
        : renderEmpty(breakdown)) +
      "</section>";
  }

  function resetSession() {
    ui.index = 0;
    ui.flipped = false;
    sessionAgainIds = [];
  }

  function advance(queue) {
    ui.flipped = false;
    if (!queue.length) {
      ui.index = 0;
      return;
    }
    ui.index = (ui.index + 1) % queue.length;
  }

  function onFilterChange(event) {
    var pref = event.target.closest('[data-fc-pref="dailyNewCap"]');
    if (pref) {
      setDailyNewCap(Number(pref.value));
      resetSession();
      paint();
      return;
    }
    var select = event.target.closest("[data-fc-filter]");
    if (!select) return;
    if (select.dataset.fcFilter === "subject") {
      ui.subjectId = select.value || "all";
      ui.lecture = "all";
      if (config.onSubjectChange) config.onSubjectChange(ui.subjectId);
      if (
        config.ensureBank &&
        (ui.subjectId === "all" || !config.banks[ui.subjectId])
      ) {
        var targetSubj = ui.subjectId === "all" ? null : ui.subjectId;
        Promise.resolve(config.ensureBank(targetSubj)).then(function () {
          if (config.isActive && config.isActive() && root) paint();
        });
      }
    } else {
      ui.lecture = select.value || "all";
    }
    window.HubAnalytics?.trackEvent?.("flashcard_filter", {
      subject_id: ui.subjectId,
      lecture: ui.lecture,
      scope: ui.scope,
    });
    resetSession();
    paint();
  }

  function onClick(event) {
    var bump = event.target.closest('[data-fc-action="bump-cap"]');
    if (bump) {
      var prefs = getPrefs();
      if (prefs.dailyNewCap > 0) setDailyNewCap(prefs.dailyNewCap + 10);
      resetSession();
      paint();
      return;
    }
    var rate = event.target.closest('[data-fc-action="rate"]');
    if (rate) {
      var queue = currentQueue();
      var card = currentCard(queue);
      if (!card) return;
      rateCard(card.id, rate.dataset.rating);
      if (ui.scope === "due") {
        ui.flipped = false;
      } else {
        advance(queue);
      }
      paint();
      return;
    }
    var flip = event.target.closest('[data-fc-action="flip"]');
    if (flip) {
      ui.flipped = true;
      paint();
      return;
    }
    var skip = event.target.closest('[data-fc-action="skip"]');
    if (skip) {
      advance(currentQueue());
      paint();
      return;
    }
    if (!ui.flipped && event.target.closest(".flashcard")) {
      var selection = window.getSelection ? window.getSelection() : null;
      if (!selection || selection.isCollapsed) {
        ui.flipped = true;
        paint();
        return;
      }
    }
    var scope = event.target.closest("[data-fc-scope]");
    if (scope) {
      ui.scope = SCOPES.indexOf(scope.dataset.fcScope) === -1 ? "due" : scope.dataset.fcScope;
      resetSession();
      paint();
    }
  }

  function isEditableTarget(target) {
    if (!target) return false;
    var tag = target.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
  }

  function onKeydown(event) {
    if (!config.isActive || !config.isActive()) return;
    if (isEditableTarget(event.target)) return;
    if (event.key === " " || event.key === "Enter") {
      if (ui.flipped) return;
      if (event.target && event.target.closest && event.target.closest("button, a")) return;
      var queue = currentQueue();
      if (!currentCard(queue)) return;
      event.preventDefault();
      ui.flipped = true;
      paint();
      return;
    }
    var ratings = { "1": "again", "2": "hard", "3": "easy" };
    var rating = ratings[event.key];
    if (!rating) return;
    var activeQueue = currentQueue();
    var card = currentCard(activeQueue);
    if (!card || !ui.flipped) return;
    event.preventDefault();
    rateCard(card.id, rating);
    if (ui.scope === "due") {
      ui.flipped = false;
    } else {
      advance(activeQueue);
    }
    paint();
  }

  function onFlashcardsUpdated(event) {
    var detail = (event && event.detail) || {};
    if (detail.source === "import" || detail.source === "sync") {
      cardsCache = null;
      sessionAgainIds = [];
      if (config.isActive && config.isActive() && root) paint();
    }
  }

  function updateData(options) {
    if (options && Array.isArray(options.subjects)) config.subjects = asArray(options.subjects);
    if (options && options.banks) config.banks = options.banks;
    if (options && options.examStats !== undefined) config.examStats = options.examStats;
    cardsCache = null;
  }

  function init(options) {
    options = options || {};
    config.banks = options.banks || {};
    config.subjects = asArray(options.subjects);
    config.examStats = options.examStats || null;
    if (typeof options.ensureBank === "function") config.ensureBank = options.ensureBank;
    if (typeof options.onSubjectChange === "function") config.onSubjectChange = options.onSubjectChange;
    config.isActive = typeof options.isActive === "function" ? options.isActive : function () {
      return false;
    };
    cardsCache = null;
    if (!keydownBound) {
      document.addEventListener("keydown", onKeydown);
      keydownBound = true;
    }
    if (!updatedBound) {
      window.addEventListener("hub:flashcards-updated", onFlashcardsUpdated);
      updatedBound = true;
    }
  }

  function render(container, options) {
    if (!container) return;
    root = container;
    options = options || {};
    if (!ui.filterTouched && isExamPeriodDom()) ui.filterOpen = false;
    if (options.subjectId) ui.subjectId = options.subjectId;
    if (options.lecture != null && options.lecture !== "") ui.lecture = options.lecture;
    if (options.scope && SCOPES.indexOf(options.scope) !== -1) ui.scope = options.scope;
    if (boundRoot !== root) {
      root.addEventListener("click", onClick);
      root.addEventListener("change", onFilterChange);
      root.addEventListener(
        "toggle",
        function (event) {
          var details = event.target;
          if (details && details.matches && details.matches("[data-fc-filter-details]")) {
            ui.filterOpen = details.open;
            ui.filterTouched = true;
          }
        },
        true,
      );
      boundRoot = root;
    }
    paint();
  }

  window.HubFlashcards = {
    init: init,
    updateData: updateData,
    render: render,
    rateCard: rateCard,
    addCustomCards: addCustomCards,
    hasCustomCard: hasCustomCard,
    removeCustomCard: removeCustomCard,
    getDueCount: getDueCount,
  };
})();
