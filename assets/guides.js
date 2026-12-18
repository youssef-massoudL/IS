(function () {
  "use strict";

  var LANG_STORAGE_KEY = "guides:lang";
  var LAST_UNIT_PREFIX = "guides:lastUnit:";
  var EXAM_CIRCLE_ICON =
    '<svg class="guide-inline-icon guide-exam-circle" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="9.5" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.9"/>' +
    '<path d="M12 7.5v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
    '<circle cx="12" cy="16.4" r="1.05" fill="currentColor"/>' +
    "</svg>";

  function loadInitialLang() {
    try {
      if (window.HubStorage && typeof window.HubStorage.get === "function") {
        var saved = window.HubStorage.get(LANG_STORAGE_KEY, "en");
        return saved === "ar" ? "ar" : "en";
      }
    } catch {
      // Ignore storage read errors
    }
    return "en";
  }

  var ui = {
    lang: loadInitialLang(), // "en" (default) | "ar"
    subjectId: null,
    category: "lecture", // "lecture" | "section"
    mode: "single", // "single" | "merge"
    mergeDrawerOpen: false,
    tocOpen: typeof window !== "undefined" && window.innerWidth > 720,
    tocExpanded: false,
    track: "all",
    unitId: null,
    selectedUnitIds: [],
    tab: "summary", // "summary" | "defs" | "tables" | "qa"
    summarySearch: "",
    examOnly: false,
    defsFilter: "all", // "all" | "defs" | "formulas"
    defsSearch: "",
    qaFilter: "all", // "all" | "exam" | "hard"
    qaSectionId: null,
    qaSearch: "",
    qaRevealAll: false,
    qaRevealedIds: {},
    statusMessage: "",
    readingFocus: false,
  };

  var activeCtx = null;
  var boundContainer = null;
  var focusKeyBound = false;

  function isExamPeriodDom() {
    return typeof document !== "undefined" && document.documentElement.dataset.examPeriod === "1";
  }

  function syncReadingFocusClass() {
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.toggle("is-guide-focus", Boolean(ui.readingFocus));
    }
  }

  function exitFocus() {
    if (!ui.readingFocus) {
      syncReadingFocusClass();
      return;
    }
    ui.readingFocus = false;
    syncReadingFocusClass();
    if (activeCtx && activeCtx.container && activeCtx.container.isConnected) {
      renderView();
    }
  }

  function saveLastUnit(subjectId, unitId) {
    if (!subjectId || !unitId) return;
    var key = LAST_UNIT_PREFIX + subjectId;
    try {
      if (window.HubStorage && typeof window.HubStorage.set === "function") {
        window.HubStorage.set(key, String(unitId));
        return;
      }
      localStorage.setItem(key, String(unitId));
    } catch {
      // Ignore storage write errors
    }
  }

  function loadLastUnit(subjectId) {
    if (!subjectId) return null;
    var key = LAST_UNIT_PREFIX + subjectId;
    try {
      if (window.HubStorage && typeof window.HubStorage.get === "function") {
        return window.HubStorage.get(key, null);
      }
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function isEn() {
    return ui.lang !== "ar";
  }

  function setLang(nextLang) {
    ui.lang = nextLang === "ar" ? "ar" : "en";
    try {
      if (window.HubStorage && typeof window.HubStorage.set === "function") {
        window.HubStorage.set(LANG_STORAGE_KEY, ui.lang);
      }
    } catch {
      // Ignore storage write errors
    }
  }

  function pickText(enVal, arVal) {
    return isEn()
      ? (enVal != null && String(enVal).trim() !== "" ? enVal : arVal)
      : (arVal != null && String(arVal).trim() !== "" ? arVal : enVal);
  }

  function hasArabic(str) {
    return /[\u0600-\u06FF]/.test(String(str || ""));
  }

  /**
   * Escapes text safely and isolates inline Latin technical phrases inside
   * Arabic prose with <bdi dir="ltr">...</bdi> so mixed RTL/LTR strings never scramble.
   */
  function formatBidi(text) {
    var raw = String(text == null ? "" : text);
    if (!raw) return "";
    if (!hasArabic(raw)) {
      return '<bdi dir="ltr">' + esc(raw) + "</bdi>";
    }
    var atom = "(?:[A-Za-z0-9_./+\\-:#\\u2013]+|\\([A-Za-z0-9_./+\\-:#\\u2013 ,]+\\))";
    var re = new RegExp(
      "([A-Za-z][A-Za-z0-9_./+\\-:#\\u2013]*(?:\\([A-Za-z0-9_./+\\-:#\\u2013 ,]+\\))?(?:\\s+" +
        atom +
        ")*)",
      "g",
    );
    var out = "";
    var lastIndex = 0;
    var match;
    while ((match = re.exec(raw)) !== null) {
      if (match.index > lastIndex) {
        out += esc(raw.slice(lastIndex, match.index));
      }
      var core = match[1];
      while (core.length > 0 && /[.,:;!?\s]/.test(core[core.length - 1])) {
        core = core.slice(0, -1);
      }
      out += '<bdi dir="ltr">' + esc(core) + "</bdi>";
      lastIndex = match.index + core.length;
    }
    if (lastIndex < raw.length) {
      out += esc(raw.slice(lastIndex));
    }
    return out;
  }

  function normalizeTerm(term) {
    return String(term || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function collectSubjectFileMap(subject) {
    var map = {};
    if (!subject || !Array.isArray(subject.sections)) return map;
    var isPreferred = function (f) {
      var ext = String((f && f.ext) || "").toLowerCase();
      return ext === "pdf" || ext === "md" || ext === "sql";
    };
    subject.sections.forEach(function (sec) {
      (sec.files || []).forEach(function (file) {
        if (!file || !file.id) return;
        var existing = map[file.id];
        if (!existing || (!isPreferred(existing) && isPreferred(file))) {
          map[file.id] = file;
        }
      });
    });
    return map;
  }

  function buildVirtualGuide(subject, questions) {
    var lecSet = {};
    if (subject && Array.isArray(subject.sections)) {
      subject.sections.forEach(function (sec) {
        (sec.files || []).forEach(function (file) {
          if (file && Number.isInteger(file.lecture) && file.lecture > 0) {
            lecSet[file.lecture] = true;
          }
        });
      });
    }
    (questions || []).forEach(function (q) {
      if (q && Number.isInteger(Number(q.lecture)) && Number(q.lecture) > 0) {
        lecSet[Number(q.lecture)] = true;
      }
    });
    var lecs = Object.keys(lecSet)
      .map(Number)
      .sort(function (a, b) {
        return a - b;
      });

    var units = lecs.map(function (lec) {
      var sources = [];
      if (subject && Array.isArray(subject.sections)) {
        subject.sections.forEach(function (sec) {
          (sec.files || []).forEach(function (file) {
            if (file && file.lecture === lec && file.kind !== "questions" && file.kind !== "solution") {
              sources.push({ fileId: file.id, kind: file.kind || "lecture" });
            }
          });
        });
      }
      return {
        id: "lec-" + lec,
        order: lec,
        track: null,
        label: "Lecture " + lec,
        shortLabel: "Lec " + lec,
        shortLabelEn: "Lec " + lec,
        labelAr: "المحاضرة " + lec,
        lectureNumbers: [lec],
        questionIdPrefixes: [],
        sources: sources,
        overviewAr: "",
        overviewEn: "",
        sections: [],
        definitions: [],
        formulas: [],
        comparisons: [],
        isVirtual: true,
      };
    });

    if (!units.length) {
      units.push({
        id: "all",
        order: 1,
        track: null,
        label: (subject && subject.name) || "All Topics",
        shortLabel: "الكل",
        shortLabelEn: "All",
        labelAr: (subject && subject.nameAr) || "كل المحتوى",
        lectureNumbers: [],
        questionIdPrefixes: [],
        sources: [],
        overviewAr: "",
        overviewEn: "",
        sections: [],
        definitions: [],
        formulas: [],
        comparisons: [],
        isVirtual: true,
      });
    }

    return {
      version: 1,
      subjectId: subject ? subject.id : "",
      isVirtual: true,
      presets: [],
      units: units,
    };
  }

  function normalizeGuide(rawGuide, subject, questions) {
    if (!rawGuide || !Array.isArray(rawGuide.units) || !rawGuide.units.length) {
      return buildVirtualGuide(subject, questions);
    }
    var sorted = rawGuide.units.slice().sort(function (a, b) {
      return (Number(a.order) || 0) - (Number(b.order) || 0);
    });
    return {
      version: rawGuide.version || 1,
      subjectId: rawGuide.subjectId || (subject && subject.id) || "",
      updatedAt: rawGuide.updatedAt || "",
      isVirtual: false,
      presets: Array.isArray(rawGuide.presets) ? rawGuide.presets : [],
      units: sorted,
    };
  }

  function distinctTracks(units) {
    var list = [];
    var seen = {};
    (units || []).forEach(function (unit) {
      var tr = typeof unit.track === "string" ? unit.track.trim() : "";
      if (tr && !seen[tr]) {
        seen[tr] = true;
        list.push(tr);
      }
    });
    return list;
  }

  function shortUnitLabel(unit) {
    if (isEn() && unit.shortLabelEn) return unit.shortLabelEn;
    if (!isEn() && unit.shortLabel) return unit.shortLabel;
    if (unit.shortLabel && !hasArabic(unit.shortLabel)) return unit.shortLabel;
    var m = String(unit.label || "").match(/^([A-Za-z]+\s*\d+)/);
    if (m) return m[1];
    return isEn() ? (unit.label || unit.id) : (unit.labelAr || unit.label || unit.id);
  }

  function unitTrackLabel(unit) {
    if (!unit) return "";
    return isEn() ? (unit.trackEn || unit.track || "") : (unit.track || unit.trackEn || "");
  }

  function unitCategory(unit) {
    return unit && unit.category === "section" ? "section" : "lecture";
  }

  function unitsForCategory(guide, category) {
    var target = category === "section" ? "section" : "lecture";
    return (guide.units || []).filter(function (u) {
      return unitCategory(u) === target;
    });
  }

  function unitById(guide, id) {
    return (guide.units || []).find(function (u) {
      return u.id === id;
    });
  }

  function activeUnitsForView(guide, tracks, categoryPool) {
    var basePool = Array.isArray(categoryPool) && categoryPool.length ? categoryPool : guide.units;
    var pool =
      tracks.length >= 2 && ui.track !== "all"
        ? basePool.filter(function (u) {
            return u.track === ui.track;
          })
        : basePool;
    if (!pool.length) pool = basePool;

    if (ui.mode === "merge") {
      var selectedSet = {};
      ui.selectedUnitIds.forEach(function (id) {
        selectedSet[id] = true;
      });
      var merged = pool.filter(function (u) {
        return selectedSet[u.id];
      });
      if (!merged.length && pool.length) {
        merged = [pool[0]];
        ui.selectedUnitIds = [pool[0].id];
      }
      return merged;
    }

    var current = pool.find(function (u) {
      return u.id === ui.unitId;
    });
    if (!current) {
      current = pool[0];
      ui.unitId = current ? current.id : null;
    }
    return current ? [current] : [];
  }

  function resolveUnitQuestions(unit, allQuestions) {
    if (!Array.isArray(allQuestions) || !allQuestions.length) return [];
    if (unit.isVirtual && (!unit.lectureNumbers || !unit.lectureNumbers.length)) {
      return allQuestions.slice();
    }
    var seen = {};
    var out = [];
    var byId = {};
    allQuestions.forEach(function (q) {
      if (q && q.id) byId[q.id] = q;
    });

    (unit.sections || []).forEach(function (sec) {
      (sec.linkedQuestionIds || []).forEach(function (qid) {
        if (byId[qid] && !seen[qid]) {
          seen[qid] = true;
          out.push(byId[qid]);
        }
      });
    });

    var prefixes = Array.isArray(unit.questionIdPrefixes) ? unit.questionIdPrefixes.filter(Boolean) : [];
    if (prefixes.length) {
      allQuestions.forEach(function (q) {
        if (!q || !q.id || seen[q.id]) return;
        for (var i = 0; i < prefixes.length; i += 1) {
          if (q.id.indexOf(prefixes[i]) === 0) {
            seen[q.id] = true;
            out.push(q);
            break;
          }
        }
      });
    } else if (Array.isArray(unit.lectureNumbers) && unit.lectureNumbers.length) {
      var lecSet = {};
      unit.lectureNumbers.forEach(function (n) {
        lecSet[Number(n)] = true;
      });
      allQuestions.forEach(function (q) {
        if (!q || !q.id || seen[q.id]) return;
        if (lecSet[Number(q.lecture)]) {
          seen[q.id] = true;
          out.push(q);
        }
      });
    }

    return out;
  }

  function resolveUnitsQuestions(units, allQuestions) {
    var seen = {};
    var out = [];
    units.forEach(function (unit) {
      resolveUnitQuestions(unit, allQuestions).forEach(function (q) {
        if (q && q.id && !seen[q.id]) {
          seen[q.id] = true;
          out.push(q);
        }
      });
    });
    return out;
  }

  function sectionExamStats(sec, examStats) {
    var linked = Array.isArray(sec.linkedQuestionIds) ? sec.linkedQuestionIds : [];
    var statsMap = (examStats && examStats.questions) || {};
    var maxExamCount = 0;
    var examHitQuestions = 0;
    linked.forEach(function (qid) {
      var st = statsMap[qid];
      if (st && Number(st.examCount) > 0) {
        examHitQuestions += 1;
        if (Number(st.examCount) > maxExamCount) maxExamCount = Number(st.examCount);
      }
    });
    return {
      linkedCount: linked.length,
      maxExamCount: maxExamCount,
      examHitQuestions: examHitQuestions,
      isExamHot: maxExamCount > 0,
    };
  }

  function collectMergedData(units, allQuestions, fileMap) {
    var sections = [];
    var definitions = [];
    var seenDefTerms = {};
    var formulas = [];
    var comparisons = [];
    var sources = [];
    var seenSourceIds = {};

    units.forEach(function (unit) {
      var badge = shortUnitLabel(unit);
      (unit.sources || []).forEach(function (src) {
        if (src && src.fileId && !seenSourceIds[src.fileId]) {
          seenSourceIds[src.fileId] = true;
          var file = fileMap[src.fileId];
          sources.push({
            fileId: src.fileId,
            kind: src.kind || (file && file.kind) || "summary",
            title: (file && file.title) || src.fileId,
          });
        }
      });

      (unit.sections || []).forEach(function (sec) {
        sections.push({
          unitId: unit.id,
          unitBadge: badge,
          lectureNumber: Array.isArray(unit.lectureNumbers) && unit.lectureNumbers.length ? unit.lectureNumbers[0] : null,
          section: sec,
        });
      });

      (unit.definitions || []).forEach(function (def) {
        var key = normalizeTerm(def.term);
        if (key && seenDefTerms[key]) return;
        if (key) seenDefTerms[key] = true;
        definitions.push({
          unitId: unit.id,
          unitBadge: badge,
          lectureNumber: Array.isArray(unit.lectureNumbers) && unit.lectureNumbers.length ? unit.lectureNumbers[0] : null,
          def: def,
        });
      });

      (unit.formulas || []).forEach(function (f, fIdx) {
        formulas.push({
          unitId: unit.id,
          unitBadge: badge,
          unitFormulaIdx: fIdx,
          lectureNumber: Array.isArray(unit.lectureNumbers) && unit.lectureNumbers.length ? unit.lectureNumbers[0] : null,
          formula: f,
        });
      });

      (unit.comparisons || []).forEach(function (cmp) {
        comparisons.push({
          unitId: unit.id,
          unitBadge: badge,
          comparison: cmp,
        });
      });
    });

    var questions = resolveUnitsQuestions(units, allQuestions);
    return {
      sections: sections,
      definitions: definitions,
      formulas: formulas,
      comparisons: comparisons,
      sources: sources,
      questions: questions,
    };
  }

  function buildMarkdownExport(subject, units, merged) {
    var lines = [];
    var en = isEn();
    var subjectName = en
      ? (subject && (subject.name || subject.nameAr)) || ""
      : (subject && (subject.nameAr || subject.name)) || "";
    if (units.length === 1) {
      var uTitle = en ? (units[0].label || units[0].labelAr) : (units[0].labelAr || units[0].label);
      lines.push("# " + subjectName + " — " + uTitle);
      if (!en && units[0].label) lines.push("*" + units[0].label + "*");
    } else {
      lines.push(
        en
          ? "# " + subjectName + " — Merged Review (" + units.length + " units)"
          : "# " + subjectName + " — مراجعة مدمجة (" + units.length + " وحدات)",
      );
    }
    lines.push("");

    units.forEach(function (unit) {
      lines.push("## " + (en ? (unit.label || unit.labelAr) : (unit.labelAr || unit.label)));
      var overview = pickText(unit.overviewEn, unit.overviewAr);
      if (overview) {
        lines.push("");
        lines.push(overview);
      }
      lines.push("");
      (unit.sections || []).forEach(function (sec) {
        var secHeading = en ? (sec.heading || sec.headingAr) : (sec.headingAr || sec.heading);
        lines.push("### " + secHeading + (sec.pages ? (en ? " (p. " : " (ص ") + sec.pages + ")" : ""));
        if (!en && sec.heading && sec.heading !== sec.headingAr) lines.push("*" + sec.heading + "*");
        lines.push("");
        var sum = pickText(sec.summaryEn, sec.summaryAr);
        if (sum) lines.push(sum);
        var pts = en && Array.isArray(sec.pointsEn) && sec.pointsEn.length ? sec.pointsEn : sec.points;
        if (Array.isArray(pts) && pts.length) {
          lines.push("");
          pts.forEach(function (pt) {
            lines.push("- " + pt);
          });
        }
        var trap = pickText(sec.examTrapEn, sec.examTrap);
        if (trap) {
          lines.push("");
          lines.push((en ? "> **Exam Trap:** " : "> **فخ امتحان:** ") + trap);
        }
        lines.push("");
      });
    });

    if (merged.definitions.length) {
      lines.push(en ? "## Definitions & Key Terms" : "## التعريفات والمصطلحات");
      lines.push("");
      merged.definitions.forEach(function (item) {
        var d = item.def;
        var mean = pickText(d.meaningEn, d.meaning);
        lines.push("- **" + d.term + "**" + (!en && d.ar ? " (" + d.ar + ")" : "") + ": " + mean);
      });
      lines.push("");
    }

    if (merged.formulas.length) {
      lines.push(en ? "## Formulas & Rules" : "## القوانين والمعادلات");
      lines.push("");
      merged.formulas.forEach(function (item) {
        var f = item.formula;
        var vars = pickText(f.variablesEn, f.variables);
        var use = pickText(f.whenToUseEn, f.whenToUse);
        lines.push("- **" + f.name + "**: `" + f.expression + "`");
        if (vars) lines.push((en ? "  - Variables: " : "  - المتغيرات: ") + vars);
        if (use) lines.push((en ? "  - When to use: " : "  - متى نستخدمه: ") + use);
      });
      lines.push("");
    }

    if (merged.comparisons.length) {
      lines.push(en ? "## Comparison Tables" : "## جداول المقارنة");
      lines.push("");
      merged.comparisons.forEach(function (item) {
        var c = item.comparison;
        var cols = en && Array.isArray(c.columnsEn) && c.columnsEn.length ? c.columnsEn : c.columns;
        var rows = en && Array.isArray(c.rowsEn) && c.rowsEn.length ? c.rowsEn : c.rows;
        lines.push("### " + c.title);
        lines.push("");
        lines.push("| " + cols.join(" | ") + " |");
        lines.push("| " + cols.map(function () { return "---"; }).join(" | ") + " |");
        rows.forEach(function (row) {
          lines.push("| " + row.join(" | ") + " |");
        });
        lines.push("");
      });
    }

    return lines.join("\n");
  }

  function buildAiPrompt(subject, units, merged) {
    var en = isEn();
    var title = en
      ? (subject && (subject.name || subject.nameAr)) || ""
      : (subject && (subject.nameAr || subject.name)) || "";
    var unitNames = units
      .map(function (u) {
        return en ? u.label || u.labelAr : u.labelAr + " (" + u.label + ")";
      })
      .join(" + ");

    var head = en
      ? 'You are a university professor helping me review "' +
        title +
        '" in clear academic English using exact exam terminology.\n' +
        "Scope: " +
        unitNames +
        ".\n" +
        "Please:\n" +
        "1) Quiz me with 5 progressively harder exam-style questions and explain why the correct option wins.\n" +
        "2) Highlight the highest-yield exam traps and comparisons.\n\n"
      : 'أنت دكتور جامعي تشرح لي مادة "' +
        title +
        '" بالعامية المصرية المهذبة مع الحفاظ على المصطلحات الإنجليزية الدقيقة.\n' +
        "النطاق المطلوب: " +
        unitNames +
        ".\n" +
        "المطلوب:\n" +
        "1) اختبار فهمي بـ 5 أسئلة سريعة متدرجة الصعوبة مع شرح سبب اختيار الإجابة.\n" +
        "2) توضيح أهم الفخاخ الامتحانية والمقارنات.\n\n";

    if (merged.sections.length) {
      var snippet = merged.sections
        .slice(0, 8)
        .map(function (item) {
          var s = item.section;
          var h = en ? s.heading : s.headingAr + " (" + s.heading + ")";
          var sum = pickText(s.summaryEn, s.summaryAr);
          return "- " + h + ": " + sum;
        })
        .join("\n");
      return head + (en ? "Key summary points:\n" : "ملخص النقاط الأساسية:\n") + snippet;
    }
    return (
      head +
      (en
        ? "Available question bank items in this scope: " + merged.questions.length + " questions."
        : "عدد الأسئلة المتاحة في البنك لهذا النطاق: " + merged.questions.length + " سؤال.")
    );
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return false;
        },
      );
    }
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      area.remove();
      return Promise.resolve(Boolean(ok));
    } catch {
      return Promise.resolve(false);
    }
  }

  function renderUnbuiltNotice(subject, units, merged) {
    var en = isEn();
    var links = merged.sources
      .map(function (src) {
        return (
          '<button type="button" class="chip guide-source-btn" data-guide-open-file="' +
          esc(src.fileId) +
          '">📄 ' +
          esc(src.title) +
          "</button>"
        );
      })
      .join("");
    return (
      '<div class="guide-unbuilt-card">' +
      "<h3>" +
      (en ? "Comprehensive Study Guide Under Preparation" : "الملخص الشامل للمادة دي قيد التجهيز") +
      "</h3>" +
      "<p>" +
      (en
        ? "You can study live questions and explanations right now in the <strong>Q&A Bank</strong> tab, or open a lecture slide directly."
        : "تقدر تذاكر الأسئلة وإجاباتها دلوقتي من تبويب <strong>«الأسئلة وإجاباتها»</strong> (شغّال لايف من بنك الأسئلة)، أو تفتح ملف المحاضرة مباشرة.") +
      "</p>" +
      (links ? '<div class="guide-source-links">' + links + "</div>" : "") +
      '<div class="guide-unbuilt-actions">' +
      '<button type="button" class="btn btn-primary" data-guide-tab="qa">' +
      (en ? "View Q&A Bank (" : "عرض الأسئلة وإجاباتها (") +
      merged.questions.length +
      ")</button>" +
      '<button type="button" class="btn" data-guide-action="copy-prompt">' +
      (en ? "Copy AI Prompt" : "نسخ برومبت للـ AI") +
      "</button>" +
      "</div>" +
      "</div>"
    );
  }

  function cardSubjectName(subject) {
    return isEn()
      ? (subject && (subject.name || subject.nameAr)) || ""
      : (subject && (subject.nameAr || subject.name)) || "";
  }

  function buildSectionCard(subject, item) {
    var en = isEn();
    var sec = item.section;
    var headingEn = sec.heading || sec.headingAr || "";
    var headingAr = sec.headingAr || sec.heading || "";
    var front = en
      ? headingEn
      : headingAr + (sec.heading && sec.heading !== sec.headingAr ? " (" + sec.heading + ")" : "");
    var parts = [];
    var sum = pickText(sec.summaryEn, sec.summaryAr);
    if (sum) parts.push(sum);
    var pts = en && Array.isArray(sec.pointsEn) && sec.pointsEn.length ? sec.pointsEn : sec.points;
    if (Array.isArray(pts) && pts.length) {
      parts.push(
        pts
          .map(function (pt) {
            return "• " + pt;
          })
          .join("\n"),
      );
    }
    var trap = pickText(sec.examTrapEn, sec.examTrap);
    if (trap) {
      parts.push((en ? "Exam Trap: " : "فخ امتحان: ") + trap);
    }
    return {
      id: "guide-sec-" + subject.id + "-" + item.unitId + "-" + sec.id,
      subjectId: subject.id,
      lecture: item.lectureNumber,
      front: front,
      back: parts.join("\n\n"),
      sourceTitle: cardSubjectName(subject) + " — " + item.unitBadge,
      page: sec.pages || null,
    };
  }

  function buildDefCard(subject, item) {
    var en = isEn();
    var d = item.def;
    var mean = pickText(d.meaningEn, d.meaning);
    var note = pickText(d.examNoteEn, d.examNote);
    var slug = normalizeTerm(d.term).replace(/[^a-z0-9]+/g, "-");
    return {
      id: "guide-def-" + subject.id + "-" + item.unitId + "-" + slug,
      subjectId: subject.id,
      lecture: item.lectureNumber,
      front: en ? d.term : d.term + (d.ar ? " (" + d.ar + ")" : ""),
      back: mean + (note ? (en ? "\nExam Note: " : "\nملاحظة امتحان: ") + note : ""),
      sourceTitle: cardSubjectName(subject) + " — " + item.unitBadge,
      page: d.page ?? null,
    };
  }

  function buildFormulaCard(subject, item) {
    var f = item.formula;
    var useTxt = pickText(f.whenToUseEn, f.whenToUse);
    var varsTxt = pickText(f.variablesEn, f.variables);
    var slug = normalizeTerm(f.name).replace(/[^a-z0-9]+/g, "-");
    var suffix = slug || String(item.unitFormulaIdx != null ? item.unitFormulaIdx : 0);
    var backParts = [f.expression];
    if (varsTxt) backParts.push((isEn() ? "Variables: " : "المتغيرات: ") + varsTxt);
    if (useTxt) backParts.push(useTxt);
    return {
      id: "guide-formula-" + subject.id + "-" + item.unitId + "-" + suffix,
      subjectId: subject.id,
      lecture: item.lectureNumber,
      front: f.name,
      back: backParts.join("\n"),
      sourceTitle: cardSubjectName(subject) + " — " + item.unitBadge,
      page: f.page ?? null,
    };
  }

  function isCardSaved(card) {
    if (!card || !window.HubFlashcards || typeof window.HubFlashcards.hasCustomCard !== "function") {
      return false;
    }
    return window.HubFlashcards.hasCustomCard(card.id, card.front);
  }

  function toggleSingleGuideCard(card, exportType, subject, unitCount) {
    var en = isEn();
    if (!card || !window.HubFlashcards || typeof window.HubFlashcards.addCustomCards !== "function") {
      ui.statusMessage = en ? "Flashcards module is currently unavailable." : "نظام البطاقات غير متاح حالياً.";
      renderView();
      return;
    }
    if (isCardSaved(card) && typeof window.HubFlashcards.removeCustomCard === "function") {
      window.HubFlashcards.removeCustomCard(card.id, card.front);
      ui.statusMessage = en ? "Removed card from My Cards." : "تمت إزالة البطاقة من بطاقاتي.";
    } else {
      var res = window.HubFlashcards.addCustomCards([card]);
      window.HubAnalytics?.trackEvent?.("guide_export", {
        subject_id: subject.id,
        export_type: exportType,
        unit_count: unitCount,
        items_count: res.added,
      });
      ui.statusMessage =
        res.added > 0
          ? en
            ? "Added card to My Cards."
            : "تمت إضافة البطاقة إلى بطاقاتي."
          : en
            ? "Card is already in My Cards."
            : "البطاقة مضافة بالفعل في بطاقاتي.";
    }
    renderView();
  }

  function scrollToSectionCard(sectionId) {
    if (!sectionId) return;
    var targetElId = "guide-sec-" + sectionId;
    requestAnimationFrame(function () {
      if (!activeCtx || !activeCtx.container) return;
      var selector =
        typeof CSS !== "undefined" && typeof CSS.escape === "function"
          ? "#" + CSS.escape(targetElId)
          : '[id="' + targetElId.replace(/"/g, '\\"') + '"]';
      var el = activeCtx.container.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        el.classList.add("is-highlighted");
        setTimeout(function () {
          el.classList.remove("is-highlighted");
        }, 1600);
      }
    });
  }

  function renderSummaryTab(subject, units, merged, examStats) {
    if (activeCtx.guide.isVirtual) {
      return renderUnbuiltNotice(subject, units, merged);
    }

    var en = isEn();
    var query = normalizeTerm(ui.summarySearch);
    var examHotCount = merged.sections.filter(function (item) {
      return sectionExamStats(item.section, examStats).isExamHot;
    }).length;
    var filtered = merged.sections.filter(function (item) {
      var sec = item.section;
      var st = sectionExamStats(sec, examStats);
      if (ui.examOnly && !st.isExamHot) return false;
      if (!query) return true;
      var hay = normalizeTerm(
        [
          sec.heading,
          sec.headingAr,
          sec.summaryEn,
          sec.summaryAr,
          sec.examTrapEn,
          sec.examTrap,
          (sec.pointsEn || []).join(" "),
          (sec.points || []).join(" "),
        ].join(" "),
      );
      return hay.indexOf(query) !== -1;
    });

    var toolbar =
      '<div class="guide-filter-row">' +
      '<input type="search" class="guide-search-input" data-guide-input="summarySearch" value="' +
      esc(ui.summarySearch) +
      '" placeholder="' +
      (en ? "Search summary (e.g. OSI, Delay, Switch)…" : "ابحث جوه الملخص (مثلاً: OSI, Delay, Switch)…") +
      '" aria-label="' +
      (en ? "Search comprehensive summary" : "ابحث في الملخص الشامل") +
      '">' +
      '<button type="button" class="qchip is-exam-filter' +
      (ui.examOnly ? " is-active" : "") +
      '" data-guide-action="toggle-exam-only" aria-pressed="' +
      (ui.examOnly ? "true" : "false") +
      '">' +
      EXAM_CIRCLE_ICON +
      "<span>" +
      (en ? "Previously in Exams Only" : "في الامتحانات السابقة فقط") +
      '</span><span class="guide-exam-filter-count" dir="ltr">' +
      examHotCount +
      "/" +
      merged.sections.length +
      "</span></button>" +
      "</div>";

    if (!filtered.length) {
      var emptyMsg =
        ui.examOnly && !query
          ? en
            ? "No sections from past exams are recorded for this unit — tap the filter above to show all sections."
            : "لا توجد فقرات مسجلة من امتحانات سابقة في هذه الوحدة — اضغط على الزر بالأعلى لإظهار كل الفقرات."
          : en
            ? "No sections match the current filter."
            : "لا توجد فقرات مطابقة لفلتر البحث الحالي.";
      return toolbar + '<div class="guide-empty">' + emptyMsg + "</div>";
    }

    var tocStrip = "";
    if (filtered.length >= 2) {
      var showAllToc = filtered.length <= 8 || ui.tocExpanded;
      var visibleToc = showAllToc ? filtered : filtered.slice(0, 6);
      var hiddenCount = filtered.length - visibleToc.length;
      tocStrip =
        '<details class="guide-toc-details" data-guide-toc-details' +
        (ui.tocOpen ? " open" : "") +
        ">" +
        '<summary class="guide-toc-summary">' +
        (en ? "Sections index" : "فهرس الأقسام") +
        '<span class="ci-summary-chevron" aria-hidden="true">▾</span>' +
        "</summary>" +
        '<nav class="guide-toc-strip" aria-label="' +
        (en ? "Unit sections index" : "فهرس أقسام الوحدة") +
        '">' +
        visibleToc
          .map(function (item, idx) {
            var sec = item.section;
            return (
              '<button type="button" class="guide-toc-chip" data-guide-action="jump-sec" data-section-id="' +
              esc(sec.id) +
              '">' +
              '<span class="guide-toc-num">' +
              (idx + 1) +
              "</span>" +
              (units.length > 1 ? '<span class="guide-toc-unit">' + esc(item.unitBadge) + "</span>" : "") +
              "<span>" +
              esc(en ? sec.heading : sec.headingAr || sec.heading) +
              "</span></button>"
            );
          })
          .join("") +
        (filtered.length > 8
          ? '<button type="button" class="guide-toc-chip guide-toc-more" data-guide-action="toggle-toc-expand">' +
            (ui.tocExpanded
              ? en
                ? "Show less"
                : "عرض أقل"
              : (en ? "Show all sections (+" : "عرض كل الأقسام (+") + hiddenCount + ")") +
            "</button>"
          : "") +
        "</nav></details>";
    }

    var cards = filtered
      .map(function (item) {
        var sec = item.section;
        var st = sectionExamStats(sec, examStats);
        var examBadge = "";
        if (st.maxExamCount > 0) {
          examBadge =
            '<span class="guide-badge guide-badge-exam">' +
            (en
              ? EXAM_CIRCLE_ICON + " Appeared in " + st.maxExamCount + " past exams"
              : EXAM_CIRCLE_ICON + " جاء في " + st.maxExamCount + " امتحانات سابقة") +
            "</span>";
        } else if (st.linkedCount > 0) {
          examBadge =
            '<span class="guide-badge guide-badge-bank">' +
            (en
              ? "📌 " + st.linkedCount + " linked question" + (st.linkedCount === 1 ? "" : "s")
              : "📌 " + st.linkedCount + " سؤال مرتبط في البنك") +
            "</span>";
        }

        var pagePrefix = en ? "p. " : "ص ";
        var pagePill = sec.pages
          ? sec.sourceFileId
            ? '<button type="button" class="guide-page-pill" data-guide-open-file="' +
              esc(sec.sourceFileId) +
              '" title="' +
              (en ? "Open source file" : "فتح الملف المصدري") +
              '">' +
              pagePrefix +
              esc(sec.pages) +
              "</button>"
            : '<span class="guide-page-pill">' + pagePrefix + esc(sec.pages) + "</span>"
          : "";

        var activePoints =
          en && Array.isArray(sec.pointsEn) && sec.pointsEn.length ? sec.pointsEn : sec.points;
        var pointsHtml =
          Array.isArray(activePoints) && activePoints.length
            ? '<ul class="guide-points">' +
              activePoints
                .map(function (pt) {
                  return "<li>" + formatBidi(pt) + "</li>";
                })
                .join("") +
              "</ul>"
            : "";

        var trapText = pickText(sec.examTrapEn, sec.examTrap);
        var trapHtml = trapText
          ? '<div class="guide-trap"><strong>' +
            (en ? "⚠️ Exam Trap:" : "⚠️ فخ امتحان:") +
            "</strong> " +
            formatBidi(trapText) +
            "</div>"
          : "";

        var secCard = buildSectionCard(subject, item);
        var secSaved = isCardSaved(secCard);
        var saveCardBtn =
          '<button type="button" class="btn btn-sm guide-card-save-btn' +
          (secSaved ? " is-saved" : "") +
          '" data-guide-action="toggle-section-card" data-unit-id="' +
          esc(item.unitId) +
          '" data-section-id="' +
          esc(sec.id) +
          '" aria-pressed="' +
          (secSaved ? "true" : "false") +
          '">' +
          (secSaved ? (en ? "✓ In My Cards" : "✓ في بطاقاتي") : en ? "+ Add to My Cards" : "+ أضف لبطاقاتي") +
          "</button>";

        var footerHtml =
          '<div class="guide-card-foot">' +
          (st.linkedCount > 0
            ? '<button type="button" class="btn btn-sm" data-guide-action="show-section-qa" data-section-id="' +
              esc(sec.id) +
              '">' +
              (en ? "View Linked Questions (" : "عرض الأسئلة المرتبطة (") +
              st.linkedCount +
              ")</button>" +
              '<button type="button" class="btn btn-sm btn-primary" data-guide-action="quiz-section" data-section-id="' +
              esc(sec.id) +
              '">' +
              (en ? "Quiz Yourself Here" : "اختبر نفسك في الجزء ده") +
              "</button>"
            : "") +
          saveCardBtn +
          "</div>";

        var titleHtml = en
          ? "<h3>" + formatBidi(sec.heading || sec.headingAr) + "</h3>"
          : "<h3>" +
            formatBidi(sec.headingAr || sec.heading) +
            "</h3>" +
            (sec.heading && sec.heading !== sec.headingAr
              ? '<p class="guide-en-sub" dir="ltr">' + esc(sec.heading) + "</p>"
              : "");

        var summaryText = pickText(sec.summaryEn, sec.summaryAr);

        return (
          '<article class="guide-section-card" id="guide-sec-' +
          esc(sec.id) +
          '">' +
          '<header class="guide-section-head">' +
          '<div class="guide-section-titles">' +
          (units.length > 1 ? '<span class="guide-unit-badge">' + esc(item.unitBadge) + "</span>" : "") +
          titleHtml +
          "</div>" +
          '<div class="guide-section-badges">' +
          examBadge +
          pagePill +
          "</div>" +
          "</header>" +
          '<p class="guide-summary-text">' +
          formatBidi(summaryText) +
          "</p>" +
          pointsHtml +
          trapHtml +
          footerHtml +
          "</article>"
        );
      })
      .join("");

    return toolbar + tocStrip + '<div class="guide-sections-list">' + cards + "</div>";
  }

  function renderDefsTab(subject, units, merged) {
    if (activeCtx.guide.isVirtual) {
      return renderUnbuiltNotice(subject, units, merged);
    }

    var en = isEn();
    var query = normalizeTerm(ui.defsSearch);
    var defs = merged.definitions.filter(function (item) {
      if (ui.defsFilter === "formulas") return false;
      if (!query) return true;
      var d = item.def;
      return (
        normalizeTerm([d.term, d.ar, d.meaningEn, d.meaning, d.examNoteEn, d.examNote].join(" ")).indexOf(query) !== -1
      );
    });
    var formulas = merged.formulas.filter(function (item) {
      if (ui.defsFilter === "defs") return false;
      if (!query) return true;
      var f = item.formula;
      return (
        normalizeTerm([f.name, f.expression, f.variablesEn, f.variables, f.whenToUseEn, f.whenToUse].join(" ")).indexOf(query) !== -1
      );
    });

    var totalCardsAvailable = defs.length + formulas.length;
    var toolbar =
      '<div class="guide-filter-row">' +
      '<div class="qchips">' +
      '<button type="button" class="qchip' +
      (ui.defsFilter === "all" ? " is-active" : "") +
      '" data-guide-action="defs-filter" data-value="all">' +
      (en ? "All (" : "الكل (") +
      (merged.definitions.length + merged.formulas.length) +
      ")</button>" +
      '<button type="button" class="qchip' +
      (ui.defsFilter === "defs" ? " is-active" : "") +
      '" data-guide-action="defs-filter" data-value="defs">' +
      (en ? "Definitions (" : "التعريفات (") +
      merged.definitions.length +
      ")</button>" +
      '<button type="button" class="qchip' +
      (ui.defsFilter === "formulas" ? " is-active" : "") +
      '" data-guide-action="defs-filter" data-value="formulas">' +
      (en ? "Formulas & Steps (" : "القوانين والخطوات (") +
      merged.formulas.length +
      ")</button>" +
      "</div>" +
      '<input type="search" class="guide-search-input" data-guide-input="defsSearch" value="' +
      esc(ui.defsSearch) +
      '" placeholder="' +
      (en ? "Search term or formula…" : "ابحث عن مصطلح أو قانون…") +
      '" aria-label="' +
      (en ? "Search definitions and formulas" : "ابحث في التعريفات والقوانين") +
      '">' +
      (totalCardsAvailable > 0
        ? '<button type="button" class="btn btn-sm" data-guide-action="add-flashcards">' +
          (en ? "Add All (" : "أضف الكل (") +
          totalCardsAvailable +
          ")</button>"
        : "") +
      "</div>";

    var pagePrefix = en ? "p. " : "ص ";
    var defsHtml = "";
    if (defs.length) {
      defsHtml =
        '<div class="guide-defs-grid">' +
        defs
          .map(function (item) {
            var d = item.def;
            var meaningText = pickText(d.meaningEn, d.meaning);
            var noteText = pickText(d.examNoteEn, d.examNote);
            var defCard = buildDefCard(subject, item);
            var defSaved = isCardSaved(defCard);
            return (
              '<article class="guide-def-card">' +
              '<div class="guide-def-top">' +
              '<strong class="guide-def-term" dir="ltr">' +
              esc(d.term) +
              "</strong>" +
              (!en && d.ar ? '<span class="guide-def-ar">' + esc(d.ar) + "</span>" : "") +
              (units.length > 1 ? '<span class="guide-unit-badge">' + esc(item.unitBadge) + "</span>" : "") +
              (d.page != null ? '<span class="guide-page-pill">' + pagePrefix + esc(d.page) + "</span>" : "") +
              "</div>" +
              '<p class="guide-def-meaning">' +
              formatBidi(meaningText) +
              "</p>" +
              (noteText
                ? '<div class="guide-def-note">' + formatBidi(noteText) + "</div>"
                : "") +
              '<div class="guide-card-foot">' +
              '<button type="button" class="btn btn-sm guide-card-save-btn' +
              (defSaved ? " is-saved" : "") +
              '" data-guide-action="toggle-def-card" data-unit-id="' +
              esc(item.unitId) +
              '" data-term-key="' +
              esc(normalizeTerm(d.term)) +
              '" aria-pressed="' +
              (defSaved ? "true" : "false") +
              '">' +
              (defSaved ? (en ? "✓ In My Cards" : "✓ في بطاقاتي") : en ? "+ Add to My Cards" : "+ أضف لبطاقاتي") +
              "</button>" +
              "</div>" +
              "</article>"
            );
          })
          .join("") +
        "</div>";
    }

    var formulasHtml = "";
    if (formulas.length) {
      formulasHtml =
        '<div class="guide-formulas-list">' +
        formulas
          .map(function (item) {
            var f = item.formula;
            var varsText = pickText(f.variablesEn, f.variables);
            var useText = pickText(f.whenToUseEn, f.whenToUse);
            var fCard = buildFormulaCard(subject, item);
            var fSaved = isCardSaved(fCard);
            return (
              '<article class="guide-formula-card">' +
              '<div class="guide-formula-head">' +
              "<h4>" +
              formatBidi(f.name) +
              "</h4>" +
              '<div class="guide-section-badges">' +
              (units.length > 1 ? '<span class="guide-unit-badge">' + esc(item.unitBadge) + "</span>" : "") +
              (f.page != null ? '<span class="guide-page-pill">' + pagePrefix + esc(f.page) + "</span>" : "") +
              "</div>" +
              "</div>" +
              '<pre class="guide-formula-code" dir="ltr"><code>' +
              esc(f.expression) +
              "</code></pre>" +
              (varsText
                ? '<p class="guide-formula-vars"><strong>' +
                  (en ? "Variables:" : "المتغيرات:") +
                  "</strong> " +
                  formatBidi(varsText) +
                  "</p>"
                : "") +
              (useText
                ? '<p class="guide-formula-use"><strong>' +
                  (en ? "When to use:" : "إمتى تستخدمه؟") +
                  "</strong> " +
                  formatBidi(useText) +
                  "</p>"
                : "") +
              '<div class="guide-card-foot">' +
              '<button type="button" class="btn btn-sm guide-card-save-btn' +
              (fSaved ? " is-saved" : "") +
              '" data-guide-action="toggle-formula-card" data-unit-id="' +
              esc(item.unitId) +
              '" data-formula-idx="' +
              esc(item.unitFormulaIdx) +
              '" aria-pressed="' +
              (fSaved ? "true" : "false") +
              '">' +
              (fSaved ? (en ? "✓ In My Cards" : "✓ في بطاقاتي") : en ? "+ Add to My Cards" : "+ أضف لبطاقاتي") +
              "</button>" +
              "</div>" +
              "</article>"
            );
          })
          .join("") +
        "</div>";
    }

    var body =
      defs.length || formulas.length
        ? defsHtml + formulasHtml
        : '<div class="guide-empty">' +
          (en ? "No definitions or formulas match your search." : "لا توجد تعريفات أو قوانين مطابقة للبحث.") +
          "</div>";

    return toolbar + body;
  }

  function renderTablesTab(subject, units, merged) {
    if (activeCtx.guide.isVirtual) {
      return renderUnbuiltNotice(subject, units, merged);
    }
    var en = isEn();
    if (!merged.comparisons.length) {
      return (
        '<div class="guide-empty">' +
        (en ? "No comparison tables recorded in this scope." : "لا توجد جداول مقارنة مسجلة في هذا النطاق.") +
        "</div>"
      );
    }
    return (
      '<div class="guide-tables-list">' +
      merged.comparisons
        .map(function (item) {
          var cmp = item.comparison;
          var cols =
            en && Array.isArray(cmp.columnsEn) && cmp.columnsEn.length ? cmp.columnsEn : cmp.columns || [];
          var rows =
            en && Array.isArray(cmp.rowsEn) && cmp.rowsEn.length ? cmp.rowsEn : cmp.rows || [];
          var headCells = cols
            .map(function (col) {
              return '<th scope="col">' + formatBidi(col) + "</th>";
            })
            .join("");
          var bodyRows = rows
            .map(function (row) {
              return (
                "<tr>" +
                row
                  .map(function (cell, idx) {
                    return idx === 0
                      ? '<th scope="row">' + formatBidi(cell) + "</th>"
                      : "<td>" + formatBidi(cell) + "</td>";
                  })
                  .join("") +
                "</tr>"
              );
            })
            .join("");
          return (
            '<section class="guide-table-card">' +
            '<div class="guide-table-head">' +
            "<h3>" +
            formatBidi(cmp.title) +
            "</h3>" +
            (units.length > 1 ? '<span class="guide-unit-badge">' + esc(item.unitBadge) + "</span>" : "") +
            "</div>" +
            '<div class="guide-table-wrap" tabindex="0">' +
            "<table><thead><tr>" +
            headCells +
            "</tr></thead><tbody>" +
            bodyRows +
            "</tbody></table>" +
            "</div>" +
            "</section>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderQaTab(units, merged, examStats) {
    var en = isEn();
    var allUnitQuestions = merged.questions;
    var statsMap = (examStats && examStats.questions) || {};

    var sectionLookup = null;
    var sectionLabel = "";
    if (ui.qaSectionId) {
      for (var i = 0; i < merged.sections.length; i += 1) {
        if (merged.sections[i].section.id === ui.qaSectionId) {
          var sec = merged.sections[i].section;
          sectionLabel = en ? sec.heading : sec.headingAr || sec.heading;
          sectionLookup = {};
          (sec.linkedQuestionIds || []).forEach(function (id) {
            sectionLookup[id] = true;
          });
          break;
        }
      }
      if (!sectionLookup) ui.qaSectionId = null;
    }

    var basePool = sectionLookup
      ? allUnitQuestions.filter(function (q) {
          return sectionLookup[q.id];
        })
      : allUnitQuestions;

    var examCountInPool = basePool.filter(function (q) {
      var st = statsMap[q.id];
      return st && (Number(st.examCount) > 0 || Number(st.topicExamPct) >= 20);
    }).length;
    var hardCountInPool = basePool.filter(function (q) {
      return q.difficulty === "hard";
    }).length;

    var query = normalizeTerm(ui.qaSearch);
    var filtered = basePool.filter(function (q) {
      if (ui.qaFilter === "exam") {
        var st = statsMap[q.id];
        if (!st || !(Number(st.examCount) > 0 || Number(st.topicExamPct) >= 20)) return false;
      } else if (ui.qaFilter === "hard") {
        if (q.difficulty !== "hard") return false;
      }
      if (!query) return true;
      var hay = normalizeTerm([q.q, q.explanation, (q.options || []).join(" ")].join(" "));
      return hay.indexOf(query) !== -1;
    });

    var returnBar =
      sectionLookup && ui.qaSectionId
        ? '<div class="guide-qa-return-bar">' +
          '<button type="button" class="btn btn-sm btn-primary" data-guide-action="back-to-section" data-section-id="' +
          esc(ui.qaSectionId) +
          '">' +
          (en ? "← Back to Section Card" : "→ العودة لنفس البطاقة في الملخص") +
          "</button>" +
          '<span class="guide-qa-return-label">' +
          esc(sectionLabel) +
          "</span>" +
          "</div>"
        : "";

    var filterBar =
      '<div class="guide-qa-bar">' +
      '<div class="qchips">' +
      '<button type="button" class="qchip' +
      (ui.qaFilter === "all" ? " is-active" : "") +
      '" data-guide-action="qa-filter" data-value="all">' +
      (en ? "All (" : "الكل (") +
      basePool.length +
      ")</button>" +
      (examCountInPool > 0
        ? '<button type="button" class="qchip is-exam-filter' +
          (ui.qaFilter === "exam" ? " is-active" : "") +
          '" data-guide-action="qa-filter" data-value="exam">' +
          (en ? "Past Exams " : "امتحانات سابقة ") +
          EXAM_CIRCLE_ICON +
          " (" +
          examCountInPool +
          ")</button>"
        : "") +
      '<button type="button" class="qchip' +
      (ui.qaFilter === "hard" ? " is-active" : "") +
      '" data-guide-action="qa-filter" data-value="hard">' +
      (en ? "Hard (" : "صعب (") +
      hardCountInPool +
      ")</button>" +
      (ui.qaSectionId
        ? '<button type="button" class="qchip is-active" data-guide-action="clear-qa-section">' +
          (en ? "Section: " : "القسم: ") +
          esc(sectionLabel) +
          " ×</button>"
        : "") +
      "</div>" +
      '<div class="guide-qa-tools">' +
      '<input type="search" class="guide-search-input" data-guide-input="qaSearch" value="' +
      esc(ui.qaSearch) +
      '" placeholder="' +
      (en ? "Search questions…" : "ابحث في الأسئلة…") +
      '" aria-label="' +
      (en ? "Search questions and answers" : "ابحث في الأسئلة وإجاباتها") +
      '">' +
      '<button type="button" class="btn btn-sm" data-guide-action="toggle-reveal-all">' +
      (ui.qaRevealAll
        ? en
          ? "Hide All Answers"
          : "إخفاء الإجابات"
        : en
          ? "Show All Answers"
          : "إظهار كل الإجابات") +
      "</button>" +
      (filtered.length
        ? '<button type="button" class="btn btn-sm btn-primary" data-guide-action="quiz-filtered">' +
          (en ? "Quiz These Questions (" : "امتحن نفسك في الأسئلة دي (") +
          filtered.length +
          ")</button>"
        : "") +
      "</div>" +
      "</div>";

    if (!filtered.length) {
      return (
        returnBar +
        filterBar +
        '<div class="guide-empty">' +
        (en ? "No questions match this filter right now." : "لا توجد أسئلة مطابقة لهذا الفلتر حالياً.") +
        "</div>"
      );
    }

    var diffLabels = en
      ? { easy: "Easy", medium: "Medium", hard: "Hard" }
      : { easy: "سهل", medium: "متوسط", hard: "صعب" };
    var cards = filtered
      .map(function (q, index) {
        var revealed = ui.qaRevealAll || Boolean(ui.qaRevealedIds[q.id]);
        var st = statsMap[q.id];
        var examChip =
          st && Number(st.examCount) > 0
            ? '<span class="guide-badge guide-badge-exam">' +
              (en
                ? EXAM_CIRCLE_ICON + " Appeared " + st.examCount + "× in exams"
                : EXAM_CIRCLE_ICON + " ورد " + st.examCount + "× في امتحانات") +
              "</span>"
            : "";
        var optionsHtml = (q.options || [])
          .map(function (opt, optIdx) {
            var isCorrect = revealed && optIdx === q.answer;
            return (
              '<li class="guide-qa-option' +
              (isCorrect ? " is-correct" : "") +
              '">' +
              '<span class="guide-qa-letter">' +
              String.fromCharCode(65 + optIdx) +
              "</span>" +
              '<span dir="auto">' +
              esc(opt) +
              "</span>" +
              "</li>"
            );
          })
          .join("");

        var answerPanel = revealed
          ? '<div class="guide-qa-answer-box">' +
            '<div class="guide-qa-correct-line"><strong>' +
            (en ? "Correct Answer:" : "الإجابة الصحيحة:") +
            '</strong> <span dir="auto">' +
            esc(
              Array.isArray(q.options) && Number.isInteger(Number(q.answer))
                ? String.fromCharCode(65 + Number(q.answer)) + ") " + (q.options[q.answer] || "")
                : "",
            ) +
            "</span></div>" +
            (q.explanation
              ? '<div class="guide-qa-exp"><strong>' +
                (en ? "Explanation:" : "الشرح:") +
                '</strong> <span dir="auto">' +
                formatBidi(q.explanation) +
                "</span></div>"
              : "") +
            "</div>"
          : "";

        return (
          '<article class="guide-qa-card">' +
          '<header class="guide-qa-head">' +
          '<span class="guide-qa-num">' +
          (en ? "Q " : "س ") +
          (index + 1) +
          "</span>" +
          '<div class="guide-section-badges">' +
          (q.lecture != null
            ? '<span class="chip">' + (en ? "Lecture " : "محاضرة ") + esc(q.lecture) + "</span>"
            : "") +
          (q.difficulty
            ? '<span class="chip">' + esc(diffLabels[q.difficulty] || q.difficulty) + "</span>"
            : "") +
          examChip +
          "</div>" +
          "</header>" +
          '<p class="guide-qa-stem" dir="auto">' +
          formatBidi(q.q) +
          "</p>" +
          '<ul class="guide-qa-options">' +
          optionsHtml +
          "</ul>" +
          '<div class="guide-qa-foot">' +
          '<button type="button" class="btn btn-sm" data-guide-action="toggle-qa" data-qid="' +
          esc(q.id) +
          '" aria-expanded="' +
          (revealed ? "true" : "false") +
          '">' +
          (revealed
            ? en
              ? "Hide Answer & Explanation"
              : "إخفاء الإجابة والشرح"
            : en
              ? "Show Answer & Explanation"
              : "إظهار الإجابة والشرح") +
          "</button>" +
          "</div>" +
          answerPanel +
          "</article>"
        );
      })
      .join("");

    var returnFoot =
      sectionLookup && ui.qaSectionId && filtered.length >= 3
        ? '<div class="guide-qa-return-foot">' +
          '<button type="button" class="btn btn-sm btn-primary" data-guide-action="back-to-section" data-section-id="' +
          esc(ui.qaSectionId) +
          '">' +
          (en ? "← Back to Section Card" : "→ العودة لنفس البطاقة في الملخص") +
          "</button>" +
          "</div>"
        : "";

    return returnBar + filterBar + '<div class="guide-qa-list">' + cards + "</div>" + returnFoot;
  }

  function renderView() {
    if (!activeCtx || !activeCtx.container) return;
    var container = activeCtx.container;
    var subject = activeCtx.subject;
    var guide = activeCtx.guide;
    var subjects = activeCtx.subjects || [];
    var allQuestions = activeCtx.questions || [];
    var examStats = activeCtx.examStats || null;
    var fileMap = collectSubjectFileMap(subject);

    var en = isEn();
    var lectureUnits = unitsForCategory(guide, "lecture");
    var sectionUnits = unitsForCategory(guide, "section");
    var hasSections = sectionUnits.length > 0;
    if (ui.category === "section" && !hasSections) {
      ui.category = "lecture";
    }
    var categoryUnits =
      ui.category === "section" && hasSections
        ? sectionUnits
        : lectureUnits.length
          ? lectureUnits
          : guide.units;

    var tracks = distinctTracks(categoryUnits);
    var trackDisplayMap = {};
    categoryUnits.forEach(function (u) {
      if (u && u.track && !trackDisplayMap[u.track]) {
        trackDisplayMap[u.track] = unitTrackLabel(u);
      }
    });
    var visiblePool =
      tracks.length >= 2 && ui.track !== "all"
        ? categoryUnits.filter(function (u) {
            return u.track === ui.track;
          })
        : categoryUnits;
    if (!visiblePool.length) visiblePool = categoryUnits;

    var selectedUnits = activeUnitsForView(guide, tracks, categoryUnits);
    var merged = collectMergedData(selectedUnits, allQuestions, fileMap);

    // 1. Compact Top Control Bar + Language Switch (English default | العربية toggle)
    var subjectPills = subjects
      .map(function (s) {
        var active = s.id === subject.id;
        return (
          '<button type="button" class="guide-subject-pill' +
          (active ? " is-active" : "") +
          '" style="--accent:' +
          esc(s.accent || "#4e8d9c") +
          '" data-guide-action="select-subject" data-value="' +
          esc(s.id) +
          '" aria-pressed="' +
          (active ? "true" : "false") +
          '">' +
          '<span class="dot" style="background:' +
          esc(s.accent || "#4e8d9c") +
          '"></span><span>' +
          esc(en ? s.name || s.nameAr : s.nameAr || s.name) +
          "</span></button>"
        );
      })
      .join("");

    var langSwitchHtml =
      '<div class="guide-lang-switch" role="group" aria-label="' +
      (en ? "Summary language" : "لغة الملخصات") +
      '">' +
      '<button type="button" class="guide-lang-btn' +
      (en ? " is-active" : "") +
      '" data-guide-action="set-lang" data-value="en" aria-pressed="' +
      (en ? "true" : "false") +
      '">English</button>' +
      '<button type="button" class="guide-lang-btn' +
      (!en ? " is-active" : "") +
      '" data-guide-action="set-lang" data-value="ar" aria-pressed="' +
      (!en ? "true" : "false") +
      '">العربية</button>' +
      "</div>";

    var categorySwitchHtml = hasSections
      ? '<div class="guide-category-row">' +
        '<div class="guide-category-switch" role="tablist" aria-label="' +
        (en ? "Summary type" : "نوع الملخص") +
        '">' +
        '<button type="button" class="guide-category-btn' +
        (ui.category !== "section" ? " is-active" : "") +
        '" role="tab" aria-selected="' +
        (ui.category !== "section" ? "true" : "false") +
        '" tabindex="' +
        (ui.category !== "section" ? "0" : "-1") +
        '" data-guide-action="set-category" data-value="lecture">' +
        '<span>' +
        (en ? "Lectures" : "ملخص المحاضرات") +
        '</span><span class="guide-category-count">' +
        lectureUnits.length +
        "</span></button>" +
        '<button type="button" class="guide-category-btn' +
        (ui.category === "section" ? " is-active" : "") +
        '" role="tab" aria-selected="' +
        (ui.category === "section" ? "true" : "false") +
        '" tabindex="' +
        (ui.category === "section" ? "0" : "-1") +
        '" data-guide-action="set-category" data-value="section">' +
        '<span>' +
        (en ? "Sections & Labs" : "ملخص السكاشن") +
        '</span><span class="guide-category-count">' +
        sectionUnits.length +
        "</span></button>" +
        "</div></div>"
      : "";

    var currentSingleId = selectedUnits[0] ? selectedUnits[0].id : null;
    var currentIndex = categoryUnits.findIndex(function (u) {
      return u.id === currentSingleId;
    });
    var canPrev = ui.mode === "single" && currentIndex > 0;
    var canNext = ui.mode === "single" && currentIndex >= 0 && currentIndex < categoryUnits.length - 1;

    var formatUnitOption = function (u) {
      var shortLbl = shortUnitLabel(u);
      var lbl = en ? u.label || u.labelAr || u.id : u.labelAr || u.label || u.id;
      var text = shortLbl && lbl.indexOf(shortLbl) === -1 ? shortLbl + " — " + lbl : lbl;
      var isSelected = ui.mode === "single" && currentSingleId === u.id;
      return (
        '<option value="' +
        esc(u.id) +
        '"' +
        (isSelected ? " selected" : "") +
        ">" +
        esc(text) +
        "</option>"
      );
    };

    var unitOptionsHtml = "";
    if (tracks.length >= 2) {
      unitOptionsHtml = tracks
        .map(function (tr) {
          var groupUnits = categoryUnits.filter(function (u) {
            return u.track === tr;
          });
          return (
            '<optgroup label="' +
            esc(trackDisplayMap[tr] || tr) +
            '">' +
            groupUnits.map(formatUnitOption).join("") +
            "</optgroup>"
          );
        })
        .join("");
      var untracked = categoryUnits.filter(function (u) {
        return !u.track || !String(u.track).trim();
      });
      if (untracked.length) {
        unitOptionsHtml += untracked.map(formatUnitOption).join("");
      }
    } else {
      unitOptionsHtml = categoryUnits.map(formatUnitOption).join("");
    }

    var prevArrowPath = en ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6";
    var nextArrowPath = en ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6";

    var guideActionsHtml =
      '<div class="guide-unit-actions">' +
      '<button type="button" class="qchip guide-merge-toggle' +
      (ui.mode === "merge" || ui.mergeDrawerOpen ? " is-active" : "") +
      '" data-guide-action="toggle-merge-drawer" aria-expanded="' +
      (ui.mergeDrawerOpen ? "true" : "false") +
      '">' +
      (en
        ? ui.mode === "merge"
          ? "Custom (" + selectedUnits.length + ")"
          : "Custom Summary"
        : ui.mode === "merge"
          ? "ملخص خاص (" + selectedUnits.length + ")"
          : "ملخص خاص") +
      "</button>" +
      (!guide.isVirtual
        ? '<button type="button" class="btn btn-sm" data-guide-action="download-md">' +
          (en ? "Download Guide (.md)" : "تحميل الملخص (.md)") +
          "</button>"
        : "") +
      '<button type="button" class="btn btn-sm" data-guide-action="copy-prompt">' +
      (en ? "Copy AI Prompt" : "نسخ برومبت للـ AI") +
      "</button>" +
      "</div>";

    var focusToggleBtnHtml =
      '<button type="button" class="btn btn-sm guide-focus-toggle' +
      (ui.readingFocus ? " is-active" : "") +
      '" data-guide-action="toggle-reading-focus" aria-pressed="' +
      (ui.readingFocus ? "true" : "false") +
      '">' +
      (en ? (ui.readingFocus ? "Exit Focus" : "Focus Mode") : ui.readingFocus ? "خروج" : "وضع القراءة") +
      "</button>";

    var wrappedActionsHtml = isExamPeriodDom()
      ? focusToggleBtnHtml +
        '<details class="guide-tools-menu">' +
        '<summary class="btn btn-sm guide-tools-summary"><span>' +
        (en ? "Tools" : "أدوات") +
        '</span><span class="ci-summary-chevron" aria-hidden="true">▾</span></summary>' +
        '<div class="guide-tools-panel">' +
        guideActionsHtml +
        "</div></details>"
      : focusToggleBtnHtml + guideActionsHtml;

    var unitNavRowHtml =
      '<div class="guide-unit-nav-row">' +
      '<button type="button" class="icon-btn guide-step-btn" data-guide-action="prev-unit" aria-label="' +
      (en ? "Previous unit" : "الوحدة السابقة") +
      '" title="' +
      (en ? "Previous unit" : "الوحدة السابقة") +
      '"' +
      (canPrev ? "" : " disabled") +
      '><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="' +
      prevArrowPath +
      '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '<select class="guide-unit-select" data-guide-select="unit" aria-label="' +
      (en ? "Select unit or chapter" : "اختر الوحدة أو الفصل") +
      '">' +
      unitOptionsHtml +
      "</select>" +
      '<button type="button" class="icon-btn guide-step-btn" data-guide-action="next-unit" aria-label="' +
      (en ? "Next unit" : "الوحدة التالية") +
      '" title="' +
      (en ? "Next unit" : "الوحدة التالية") +
      '"' +
      (canNext ? "" : " disabled") +
      '><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="' +
      nextArrowPath +
      '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      wrappedActionsHtml +
      "</div>";

    var mergeDrawerHtml = "";
    if (ui.mergeDrawerOpen) {
      var selectedSet = {};
      ui.selectedUnitIds.forEach(function (id) {
        selectedSet[id] = true;
      });
      var categoryIdSet = {};
      categoryUnits.forEach(function (u) {
        categoryIdSet[u.id] = true;
      });
      var presetChips = (guide.presets || [])
        .filter(function (p) {
          if (p.category) {
            return p.category === "all" || p.category === ui.category;
          }
          return (p.unitIds || []).some(function (uid) {
            return Boolean(categoryIdSet[uid]);
          });
        })
        .map(function (p) {
          return (
            '<button type="button" class="qchip" data-guide-action="apply-preset" data-value="' +
            esc(p.id) +
            '">' +
            esc(pickText(p.labelEn, p.label)) +
            "</button>"
          );
        })
        .join("");
      var allUnitsPreset =
        '<button type="button" class="qchip" data-guide-action="apply-preset" data-value="__all__">' +
        (ui.category === "section"
          ? en
            ? "All Sections ("
            : "كل السكاشن ("
          : en
            ? "All Lectures ("
            : "كل الوحدات (") +
        categoryUnits.length +
        ")</button>";

      var checkboxes = categoryUnits
        .map(function (u) {
          var checked = Boolean(selectedSet[u.id]);
          var trLabel = unitTrackLabel(u);
          var trPrefix = tracks.length >= 2 && trLabel ? " · " + trLabel : "";
          var uLabel = en ? u.label || u.labelAr || u.id : u.labelAr || u.label || u.id;
          var shortLbl = shortUnitLabel(u);
          var checkText = shortLbl && uLabel.indexOf(shortLbl) === -1 ? shortLbl + " — " + uLabel : uLabel;
          return (
            '<label class="guide-merge-check' +
            (checked ? " is-checked" : "") +
            '">' +
            '<input type="checkbox" data-guide-merge-unit="' +
            esc(u.id) +
            '"' +
            (checked ? " checked" : "") +
            ">" +
            "<span>" +
            esc(checkText) +
            (trPrefix ? '<small class="guide-merge-track">' + esc(trPrefix) + "</small>" : "") +
            "</span></label>"
          );
        })
        .join("");

      mergeDrawerHtml =
        '<div class="guide-merge-drawer">' +
        '<div class="guide-preset-row"><span class="guide-bar-label">' +
        (en ? "Presets" : "حزم جاهزة") +
        '</span><div class="qchips">' +
        presetChips +
        allUnitsPreset +
        "</div></div>" +
        '<div class="guide-merge-grid">' +
        checkboxes +
        "</div>" +
        '<div class="guide-merge-drawer-foot">' +
        (ui.mode === "merge"
          ? '<button type="button" class="btn btn-sm" data-guide-action="exit-merge">' +
            (en ? "Back to Single Unit" : "العودة لوحدة واحدة") +
            "</button>"
          : "") +
        '<button type="button" class="btn btn-sm btn-primary" data-guide-action="close-merge-drawer">' +
        (en ? "Done" : "تم") +
        "</button>" +
        "</div></div>";
    }

    // 2. Header Meta Strip & Action Bar
    var headerTitlePrimary =
      selectedUnits.length === 1
        ? en
          ? selectedUnits[0].label || selectedUnits[0].labelAr
          : selectedUnits[0].labelAr || selectedUnits[0].label
        : en
          ? "Merged Review (" + selectedUnits.length + " units)"
          : "مراجعة مدمجة (" + selectedUnits.length + " وحدات)";
    var headerTitleSecondary =
      selectedUnits.length === 1
        ? en
          ? ""
          : selectedUnits[0].label
        : selectedUnits
            .map(function (u) {
              return shortUnitLabel(u);
            })
            .join(" + ");

    var activeTrackText = selectedUnits.length === 1 ? unitTrackLabel(selectedUnits[0]) : "";
    var trackChipHtml = activeTrackText
      ? '<div class="guide-provenance-row"><span class="chip">' + esc(activeTrackText) + "</span></div>"
      : "";

    var metaStripHtml =
      '<div class="guide-meta-strip" style="--accent:' +
      esc(subject.accent || "#4e8d9c") +
      '">' +
      '<div class="guide-meta-titles">' +
      "<h2>" +
      esc(headerTitlePrimary) +
      "</h2>" +
      (headerTitleSecondary ? '<p class="guide-meta-en" dir="ltr">' + esc(headerTitleSecondary) + "</p>" : "") +
      trackChipHtml +
      "</div>" +
      '<div class="guide-action-bar">' +
      (merged.questions.length
        ? '<button type="button" class="btn btn-primary btn-sm" data-guide-action="quiz-scope">' +
          (en ? "Quiz This Scope (" : "امتحن نفسك في النطاق ده (") +
          merged.questions.length +
          ")</button>"
        : "") +
      "</div>" +
      "</div>" +
      (ui.statusMessage ? '<div class="guide-status-toast" role="status">' + esc(ui.statusMessage) + "</div>" : "");

    // 3. 4 Inner Tabs
    var innerTabs = en
      ? [
          { id: "summary", label: "Summary", count: merged.sections.length },
          { id: "defs", label: "Definitions & Formulas", count: merged.definitions.length + merged.formulas.length },
          { id: "tables", label: "Comparison Tables", count: merged.comparisons.length },
          { id: "qa", label: "Q&A Bank", count: merged.questions.length },
        ]
      : [
          { id: "summary", label: "الملخص الشامل", count: merged.sections.length },
          { id: "defs", label: "التعريفات والقوانين", count: merged.definitions.length + merged.formulas.length },
          { id: "tables", label: "جداول مقارنة", count: merged.comparisons.length },
          { id: "qa", label: "الأسئلة وإجاباتها", count: merged.questions.length },
        ];
    var innerTabsHtml =
      '<div class="guide-sticky-tabs">' +
      '<div class="guide-inner-tabs" role="tablist" aria-label="' +
      (en ? "Guide sections" : "أقسام الملخص") +
      '">' +
      innerTabs
        .map(function (t) {
          var active = ui.tab === t.id;
          return (
            '<button type="button" class="guide-inner-tab' +
            (active ? " is-active" : "") +
            '" role="tab" aria-selected="' +
            (active ? "true" : "false") +
            '" tabindex="' +
            (active ? "0" : "-1") +
            '" data-guide-tab="' +
            t.id +
            '"><span>' +
            esc(t.label) +
            '</span><span class="guide-tab-count">' +
            t.count +
            "</span></button>"
          );
        })
        .join("") +
      "</div></div>";

    var panelHtml = "";
    if (ui.tab === "summary") panelHtml = renderSummaryTab(subject, selectedUnits, merged, examStats);
    else if (ui.tab === "defs") panelHtml = renderDefsTab(subject, selectedUnits, merged);
    else if (ui.tab === "tables") panelHtml = renderTablesTab(subject, selectedUnits, merged);
    else panelHtml = renderQaTab(selectedUnits, merged, examStats);

    activeCtx.lastRendered = {
      selectedUnits: selectedUnits,
      merged: merged,
    };

    syncReadingFocusClass();

    var focusBarHtml = ui.readingFocus
      ? '<div class="guide-focus-bar">' +
        '<button type="button" class="icon-btn guide-step-btn" data-guide-action="prev-unit" aria-label="' +
        (en ? "Previous unit" : "الوحدة السابقة") +
        '"' +
        (canPrev ? "" : " disabled") +
        '><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="' +
        prevArrowPath +
        '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<strong class="guide-focus-title">' +
        esc(headerTitlePrimary) +
        "</strong>" +
        '<button type="button" class="icon-btn guide-step-btn" data-guide-action="next-unit" aria-label="' +
        (en ? "Next unit" : "الوحدة التالية") +
        '"' +
        (canNext ? "" : " disabled") +
        '><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="' +
        nextArrowPath +
        '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '<button type="button" class="btn btn-sm guide-focus-lang" data-guide-action="set-lang" data-value="' +
        (en ? "ar" : "en") +
        '">' +
        (en ? "عربي" : "EN") +
        "</button>" +
        '<button type="button" class="btn btn-sm guide-focus-exit" data-guide-action="toggle-reading-focus">' +
        (en ? "Exit Focus" : "خروج من القراءة") +
        "</button>" +
        "</div>"
      : "";

    var nextArrowChar = en ? "→" : "←";
    var bottomNextHtml =
      ui.tab === "summary" && (merged.questions.length > 0 || canNext)
        ? '<div class="guide-bottom-next">' +
          (merged.questions.length > 0
            ? '<button type="button" class="btn btn-primary btn-sm" data-guide-action="quiz-scope">' +
              (en ? "Quiz This Unit (" : "امتحن نفسك في الوحدة دي (") +
              merged.questions.length +
              ")</button>"
            : "") +
          (canNext
            ? '<button type="button" class="btn btn-sm" data-guide-action="next-unit">' +
              (en ? "Next Unit " : "الوحدة التالية ") +
              nextArrowChar +
              "</button>"
            : "") +
          "</div>"
        : "";

    container.innerHTML =
      '<div class="feature-page guide-shell' +
      (en ? " is-ltr" : "") +
      (ui.readingFocus ? " is-focus" : "") +
      '" dir="' +
      (en ? "ltr" : "rtl") +
      '" lang="' +
      (en ? "en" : "ar") +
      '" style="--accent:' +
      esc(subject.accent || "#4e8d9c") +
      '">' +
      focusBarHtml +
      '<div class="guide-controls-card is-compact">' +
      '<div class="guide-controls-top">' +
      '<div class="guide-controls-head">' +
      '<span class="guide-controls-label" id="guide-subject-label">' +
      (en ? "Subject" : "المادة") +
      "</span>" +
      langSwitchHtml +
      "</div>" +
      '<div class="guide-subject-pills" role="group" aria-labelledby="guide-subject-label">' +
      subjectPills +
      "</div>" +
      "</div>" +
      categorySwitchHtml +
      unitNavRowHtml +
      mergeDrawerHtml +
      "</div>" +
      metaStripHtml +
      innerTabsHtml +
      '<div class="guide-panel" role="tabpanel">' +
      panelHtml +
      bottomNextHtml +
      "</div>" +
      "</div>";

    if (window.matchMedia && window.matchMedia("(max-width: 720px)").matches) {
      var activePill = container.querySelector(".guide-subject-pill.is-active");
      if (activePill && typeof activePill.scrollIntoView === "function") {
        requestAnimationFrame(function () {
          activePill.scrollIntoView({ behavior: "instant", block: "nearest", inline: "center" });
        });
      }
    }

    if (window.bindTablistKeys) {
      window.bindTablistKeys(container);
    }
  }

  function handleContainerClick(event) {
    if (!activeCtx) return;
    var subject = activeCtx.subject;
    var guide = activeCtx.guide;
    var categoryUnits =
      ui.category === "section" && unitsForCategory(guide, "section").length
        ? unitsForCategory(guide, "section")
        : unitsForCategory(guide, "lecture").length
          ? unitsForCategory(guide, "lecture")
          : guide.units;
    var tracks = distinctTracks(categoryUnits);
    var selectedUnits = activeUnitsForView(guide, tracks, categoryUnits);
    var last = activeCtx.lastRendered || {
      selectedUnits: selectedUnits,
      merged: collectMergedData(selectedUnits, activeCtx.questions || [], collectSubjectFileMap(subject)),
    };

    var tabBtn = event.target.closest("[data-guide-tab]");
    if (tabBtn) {
      var prevTab = ui.tab;
      var nextTab = tabBtn.dataset.guideTab || "summary";
      var returnSecId =
        prevTab === "qa" && nextTab === "summary" && ui.qaSectionId ? ui.qaSectionId : null;
      ui.tab = nextTab;
      if (returnSecId) ui.qaSectionId = null;
      ui.statusMessage = "";
      window.HubAnalytics?.trackEvent?.("guide_tab_switch", {
        subject_id: subject.id,
        tab: ui.tab,
        mode: ui.mode,
        unit_count: last.selectedUnits.length,
      });
      renderView();
      if (returnSecId) scrollToSectionCard(returnSecId);
      return;
    }

    var openFileBtn = event.target.closest("[data-guide-open-file]");
    if (openFileBtn) {
      if (activeCtx.onOpenFile) {
        activeCtx.onOpenFile(openFileBtn.dataset.guideOpenFile, subject.id);
      }
      return;
    }

    var actionBtn = event.target.closest("[data-guide-action]");
    if (!actionBtn) return;
    var action = actionBtn.dataset.guideAction;
    var value = actionBtn.dataset.value;

    if (action === "set-lang") {
      setLang(value);
      ui.statusMessage = "";
      renderView();
      return;
    }

    if (action === "select-subject") {
      if (value && value !== subject.id && activeCtx.onSelectSubject) {
        ui.statusMessage = "";
        activeCtx.onSelectSubject(value);
      }
      return;
    }

    if (action === "toggle-reading-focus") {
      ui.readingFocus = !ui.readingFocus;
      syncReadingFocusClass();
      renderView();
      return;
    }

    if (action === "set-category") {
      var nextCat = value === "section" ? "section" : "lecture";
      var nextPool = unitsForCategory(guide, nextCat);
      if (nextPool.length && ui.category !== nextCat) {
        ui.category = nextCat;
        ui.mode = "single";
        ui.mergeDrawerOpen = false;
        ui.track = "all";
        ui.tocExpanded = false;
        ui.qaSectionId = null;
        ui.statusMessage = "";
        ui.unitId = nextPool[0].id;
        ui.selectedUnitIds = [nextPool[0].id];
        if (!guide.isVirtual) saveLastUnit(subject.id, ui.unitId);
        window.HubAnalytics?.trackEvent?.("guide_category_switch", {
          subject_id: subject.id,
          category: nextCat,
          unit_id: ui.unitId,
        });
        if (activeCtx.onUnitChange) activeCtx.onUnitChange(ui.unitId);
        renderView();
      }
      return;
    }

    if (action === "select-track") {
      ui.track = value || "all";
      ui.qaSectionId = null;
      ui.statusMessage = "";
      if (ui.mode === "single") {
        var pool =
          ui.track === "all"
            ? guide.units
            : guide.units.filter(function (u) {
                return u.track === ui.track;
              });
        if (pool.length && (!ui.unitId || !pool.some(function (u) { return u.id === ui.unitId; }))) {
          ui.unitId = pool[0].id;
          if (activeCtx.onUnitChange) activeCtx.onUnitChange(ui.unitId);
        }
      }
      renderView();
      return;
    }

    if (action === "set-mode") {
      ui.mode = value === "merge" ? "merge" : "single";
      ui.qaSectionId = null;
      ui.statusMessage = "";
      if (ui.mode === "merge" && !ui.selectedUnitIds.length && ui.unitId) {
        ui.selectedUnitIds = [ui.unitId];
      }
      renderView();
      return;
    }

    if (action === "select-unit") {
      if (value && unitById(guide, value)) {
        ui.unitId = value;
        ui.qaSectionId = null;
        ui.statusMessage = "";
        if (!guide.isVirtual) saveLastUnit(subject.id, value);
        window.HubAnalytics?.trackEvent?.("guide_unit_select", {
          subject_id: subject.id,
          unit_id: value,
          nav_action: action,
        });
        if (activeCtx.onUnitChange) activeCtx.onUnitChange(value);
        renderView();
      }
      return;
    }

    if (action === "prev-unit" || action === "next-unit") {
      if (ui.mode !== "single") return;
      var curIdx = categoryUnits.findIndex(function (u) {
        return u.id === ui.unitId;
      });
      var delta = action === "next-unit" ? 1 : -1;
      var targetUnit = curIdx >= 0 ? categoryUnits[curIdx + delta] : null;
      if (targetUnit) {
        ui.unitId = targetUnit.id;
        ui.tocExpanded = false;
        ui.qaSectionId = null;
        ui.statusMessage = "";
        if (!guide.isVirtual) saveLastUnit(subject.id, targetUnit.id);
        window.HubAnalytics?.trackEvent?.("guide_unit_select", {
          subject_id: subject.id,
          unit_id: targetUnit.id,
          nav_action: action,
        });
        if (activeCtx.onUnitChange) activeCtx.onUnitChange(targetUnit.id);
        renderView();
        if (action === "next-unit" && typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }
      return;
    }

    if (action === "toggle-toc-expand") {
      ui.tocExpanded = !ui.tocExpanded;
      renderView();
      return;
    }

    if (action === "toggle-merge-drawer") {
      ui.mergeDrawerOpen = !ui.mergeDrawerOpen;
      if (ui.mergeDrawerOpen && !ui.selectedUnitIds.length && ui.unitId) {
        ui.selectedUnitIds = [ui.unitId];
      }
      renderView();
      return;
    }

    if (action === "close-merge-drawer") {
      ui.mergeDrawerOpen = false;
      renderView();
      return;
    }

    if (action === "exit-merge") {
      ui.mode = "single";
      ui.mergeDrawerOpen = false;
      ui.tocExpanded = false;
      ui.qaSectionId = null;
      ui.statusMessage = "";
      if (activeCtx.onUnitChange && ui.unitId) activeCtx.onUnitChange(ui.unitId);
      renderView();
      return;
    }

    if (action === "jump-sec") {
      scrollToSectionCard(actionBtn.dataset.sectionId);
      return;
    }

    if (action === "apply-preset") {
      ui.mode = "merge";
      ui.tocExpanded = false;
      ui.qaSectionId = null;
      ui.track = "all";
      if (value === "__all__") {
        ui.selectedUnitIds = categoryUnits.map(function (u) {
          return u.id;
        });
      } else {
        var preset = (guide.presets || []).find(function (p) {
          return p.id === value;
        });
        if (preset && Array.isArray(preset.unitIds)) {
          ui.selectedUnitIds = preset.unitIds.slice();
        }
      }
      window.HubAnalytics?.trackEvent?.("guide_preset_apply", {
        subject_id: subject.id,
        preset_id: value,
        unit_count: ui.selectedUnitIds.length,
      });
      renderView();
      return;
    }

    if (action === "toggle-exam-only") {
      ui.examOnly = !ui.examOnly;
      renderView();
      return;
    }

    if (action === "defs-filter") {
      ui.defsFilter = value || "all";
      renderView();
      return;
    }

    if (action === "qa-filter") {
      ui.qaFilter = value || "all";
      renderView();
      return;
    }

    if (action === "clear-qa-section") {
      ui.qaSectionId = null;
      renderView();
      return;
    }

    if (action === "show-section-qa") {
      ui.qaSectionId = actionBtn.dataset.sectionId || null;
      ui.qaFilter = "all";
      ui.tab = "qa";
      renderView();
      requestAnimationFrame(function () {
        if (!activeCtx || !activeCtx.container) return;
        var anchor =
          activeCtx.container.querySelector(".guide-sticky-tabs") ||
          activeCtx.container.querySelector(".guide-panel");
        if (anchor && anchor.getBoundingClientRect().top < 0) {
          anchor.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      return;
    }

    if (action === "back-to-section") {
      var backSecId = actionBtn.dataset.sectionId || ui.qaSectionId;
      ui.tab = "summary";
      ui.qaSectionId = null;
      renderView();
      scrollToSectionCard(backSecId);
      return;
    }

    if (action === "quiz-section") {
      var secId = actionBtn.dataset.sectionId;
      var found = last.merged.sections.find(function (s) {
        return s.section.id === secId;
      });
      if (found && activeCtx.onLaunchQuiz) {
        var subjLbl = isEn() ? subject.name || subject.nameAr : subject.nameAr || subject.name;
        var secLbl = isEn() ? found.section.heading : found.section.headingAr || found.section.heading;
        var secQIds = found.section.linkedQuestionIds || [];
        window.HubAnalytics?.trackEvent?.("guide_quiz_launch", {
          subject_id: subject.id,
          launch_source: action,
          question_count: secQIds.length,
        });
        activeCtx.onLaunchQuiz({
          subjectId: subject.id,
          questionIds: secQIds,
          title: (subjLbl || "") + " — " + secLbl,
          mode: "practice",
          revealMode: "instant",
          shuffle: true,
          returnTo: {
            subjectId: subject.id,
            unitId: found.unitId || ui.unitId || null,
            category: ui.category,
            mode: ui.mode,
            selectedUnitIds: ui.selectedUnitIds.slice(),
            tab: ui.tab,
            summarySearch: ui.summarySearch,
            examOnly: ui.examOnly,
            sectionId: secId,
          },
        });
      }
      return;
    }

    if (action === "quiz-scope") {
      if (activeCtx.onLaunchQuiz) {
        var enScope = isEn();
        var sName = enScope ? subject.name || subject.nameAr : subject.nameAr || subject.name;
        var scopeTitle =
          last.selectedUnits.length === 1
            ? sName + " — " + (enScope ? last.selectedUnits[0].label : last.selectedUnits[0].labelAr)
            : sName +
              (enScope
                ? " — Review (" + last.selectedUnits.length + " units)"
                : " — مراجعة (" + last.selectedUnits.length + " وحدات)");
        var scopeQIds = last.merged.questions.map(function (q) {
          return q.id;
        });
        window.HubAnalytics?.trackEvent?.("guide_quiz_launch", {
          subject_id: subject.id,
          launch_source: action,
          question_count: scopeQIds.length,
        });
        activeCtx.onLaunchQuiz({
          subjectId: subject.id,
          questionIds: scopeQIds,
          title: scopeTitle,
          mode: "practice",
          revealMode: "instant",
          shuffle: true,
          returnTo: {
            subjectId: subject.id,
            unitId: last.selectedUnits[0] ? last.selectedUnits[0].id : ui.unitId || null,
            category: ui.category,
            mode: ui.mode,
            selectedUnitIds: ui.selectedUnitIds.slice(),
            tab: ui.tab,
            summarySearch: ui.summarySearch,
            examOnly: ui.examOnly,
            sectionId: null,
          },
        });
      }
      return;
    }

    if (action === "quiz-filtered") {
      var statsMap = (activeCtx.examStats && activeCtx.examStats.questions) || {};
      var query = normalizeTerm(ui.qaSearch);
      var secFilter = null;
      if (ui.qaSectionId) {
        var foundSec = last.merged.sections.find(function (s) {
          return s.section.id === ui.qaSectionId;
        });
        if (foundSec) {
          secFilter = {};
          (foundSec.section.linkedQuestionIds || []).forEach(function (id) {
            secFilter[id] = true;
          });
        }
      }
      var ids = last.merged.questions
        .filter(function (q) {
          if (secFilter && !secFilter[q.id]) return false;
          if (ui.qaFilter === "exam") {
            var st = statsMap[q.id];
            if (!st || !(Number(st.examCount) > 0 || Number(st.topicExamPct) >= 20)) return false;
          } else if (ui.qaFilter === "hard" && q.difficulty !== "hard") {
            return false;
          }
          if (!query) return true;
          return (
            normalizeTerm([q.q, q.explanation, (q.options || []).join(" ")].join(" ")).indexOf(query) !==
            -1
          );
        })
        .map(function (q) {
          return q.id;
        });
      if (ids.length && activeCtx.onLaunchQuiz) {
        var enFilt = isEn();
        var fSubjName = enFilt ? subject.name || subject.nameAr : subject.nameAr || subject.name;
        window.HubAnalytics?.trackEvent?.("guide_quiz_launch", {
          subject_id: subject.id,
          launch_source: action,
          question_count: ids.length,
        });
        activeCtx.onLaunchQuiz({
          subjectId: subject.id,
          questionIds: ids,
          title: (fSubjName || "") + (enFilt ? " — Summary Quiz" : " — أسئلة الملخص"),
          mode: "practice",
          revealMode: "instant",
          shuffle: true,
          returnTo: {
            subjectId: subject.id,
            unitId: last.selectedUnits[0] ? last.selectedUnits[0].id : ui.unitId || null,
            category: ui.category,
            mode: ui.mode,
            selectedUnitIds: ui.selectedUnitIds.slice(),
            tab: ui.tab,
            qaSectionId: ui.qaSectionId || null,
            qaFilter: ui.qaFilter,
            qaSearch: ui.qaSearch,
            sectionId: null,
          },
        });
      }
      return;
    }

    if (action === "toggle-reveal-all") {
      ui.qaRevealAll = !ui.qaRevealAll;
      renderView();
      return;
    }

    if (action === "toggle-qa") {
      var qid = actionBtn.dataset.qid;
      if (qid) {
        ui.qaRevealedIds[qid] = !ui.qaRevealedIds[qid];
        renderView();
      }
      return;
    }

    if (action === "toggle-section-card") {
      var targetSecId = actionBtn.dataset.sectionId;
      var targetUnitId = actionBtn.dataset.unitId;
      var foundItem = last.merged.sections.find(function (s) {
        return s.section.id === targetSecId && (!targetUnitId || s.unitId === targetUnitId);
      });
      if (foundItem) {
        toggleSingleGuideCard(
          buildSectionCard(subject, foundItem),
          "add-section-card",
          subject,
          last.selectedUnits.length,
        );
      }
      return;
    }

    if (action === "toggle-def-card") {
      var targetTermKey = actionBtn.dataset.termKey;
      var defUnitId = actionBtn.dataset.unitId;
      var foundDef = last.merged.definitions.find(function (item) {
        return (
          normalizeTerm(item.def.term) === targetTermKey &&
          (!defUnitId || item.unitId === defUnitId)
        );
      });
      if (foundDef) {
        toggleSingleGuideCard(
          buildDefCard(subject, foundDef),
          "add-def-card",
          subject,
          last.selectedUnits.length,
        );
      }
      return;
    }

    if (action === "toggle-formula-card") {
      var fUnitId = actionBtn.dataset.unitId;
      var fIdx = Number(actionBtn.dataset.formulaIdx);
      var foundFormula = last.merged.formulas.find(function (item) {
        return item.unitFormulaIdx === fIdx && (!fUnitId || item.unitId === fUnitId);
      });
      if (foundFormula) {
        toggleSingleGuideCard(
          buildFormulaCard(subject, foundFormula),
          "add-formula-card",
          subject,
          last.selectedUnits.length,
        );
      }
      return;
    }

    if (action === "add-flashcards") {
      var enFc = isEn();
      if (!window.HubFlashcards || typeof window.HubFlashcards.addCustomCards !== "function") {
        ui.statusMessage = enFc ? "Flashcards module is currently unavailable." : "نظام البطاقات غير متاح حالياً.";
        renderView();
        return;
      }
      var queryDefs = normalizeTerm(ui.defsSearch);
      var cards = [];
      if (ui.defsFilter !== "formulas") {
        last.merged.definitions.forEach(function (item) {
          var d = item.def;
          if (
            queryDefs &&
            normalizeTerm([d.term, d.ar, d.meaningEn, d.meaning, d.examNoteEn, d.examNote].join(" ")).indexOf(queryDefs) === -1
          ) {
            return;
          }
          cards.push(buildDefCard(subject, item));
        });
      }
      if (ui.defsFilter !== "defs") {
        last.merged.formulas.forEach(function (item) {
          var f = item.formula;
          if (
            queryDefs &&
            normalizeTerm([f.name, f.expression, f.variablesEn, f.variables, f.whenToUseEn, f.whenToUse].join(" ")).indexOf(queryDefs) === -1
          ) {
            return;
          }
          cards.push(buildFormulaCard(subject, item));
        });
      }
      var res = window.HubFlashcards.addCustomCards(cards);
      window.HubAnalytics?.trackEvent?.("guide_export", {
        subject_id: subject.id,
        export_type: action,
        unit_count: last.selectedUnits.length,
        items_count: res.added,
      });
      ui.statusMessage =
        res.added > 0
          ? enFc
            ? "Added " + res.added + " new cards to Flashcards."
            : "تمت إضافة " + res.added + " بطاقة جديدة إلى تبويب «البطاقات»."
          : enFc
            ? "All selected cards are already in Flashcards."
            : "جميع البطاقات المختارة مضافة بالفعل في تبويب «البطاقات».";
      renderView();
      return;
    }

    if (action === "download-md") {
      var md = buildMarkdownExport(subject, last.selectedUnits, last.merged);
      var blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download =
        subject.id +
        "-" +
        (last.selectedUnits.length === 1 ? last.selectedUnits[0].id : "merged") +
        (isEn() ? "-en" : "") +
        ".md";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
      window.HubAnalytics?.trackEvent?.("guide_export", {
        subject_id: subject.id,
        export_type: action,
        unit_count: last.selectedUnits.length,
      });
      ui.statusMessage = isEn()
        ? "Downloaded study guide as Markdown."
        : "تم تنزيل ملف الملخص بصيغة Markdown.";
      renderView();
      return;
    }

    if (action === "copy-prompt") {
      var prompt = buildAiPrompt(subject, last.selectedUnits, last.merged);
      window.HubAnalytics?.trackEvent?.("guide_export", {
        subject_id: subject.id,
        export_type: action,
        unit_count: last.selectedUnits.length,
      });
      copyText(prompt).then(function (ok) {
        ui.statusMessage = isEn()
          ? ok
            ? "Study prompt copied to clipboard."
            : "Could not copy automatically — please allow clipboard access."
          : ok
            ? "تم نسخ برومبت المذاكرة للحافظة بنجاح."
            : "تعذّر النسخ التلقائي — جرب السماح بالوصول للحافظة.";
        renderView();
      });
    }
  }

  function handleContainerChange(event) {
    if (!activeCtx) return;
    var select = event.target.closest('[data-guide-select="unit"]');
    if (select) {
      var chosenId = select.value;
      if (chosenId && unitById(activeCtx.guide, chosenId)) {
        ui.mode = "single";
        ui.mergeDrawerOpen = false;
        ui.tocExpanded = false;
        ui.unitId = chosenId;
        ui.qaSectionId = null;
        ui.statusMessage = "";
        if (!activeCtx.guide.isVirtual) saveLastUnit(activeCtx.subject.id, chosenId);
        if (activeCtx.onUnitChange) activeCtx.onUnitChange(chosenId);
        renderView();
      }
      return;
    }
    var cb = event.target.closest("[data-guide-merge-unit]");
    if (!cb) return;
    var unitId = cb.dataset.guideMergeUnit;
    var next = ui.selectedUnitIds.slice();
    var idx = next.indexOf(unitId);
    if (cb.checked && idx === -1) next.push(unitId);
    else if (!cb.checked && idx !== -1) {
      if (next.length <= 1) {
        cb.checked = true;
        return;
      }
      next.splice(idx, 1);
    }
    ui.mode = "merge";
    ui.selectedUnitIds = next;
    renderView();

    if (restore && restore.sectionId) {
      scrollToSectionCard(restore.sectionId);
    }
  }

  function handleContainerInput(event) {
    if (!activeCtx) return;
    var input = event.target.closest("[data-guide-input]");
    if (!input) return;
    var field = input.dataset.guideInput;
    var selStart = input.selectionStart;
    var selEnd = input.selectionEnd;
    ui[field] = input.value;
    renderView();
    var nextInput = activeCtx.container.querySelector('[data-guide-input="' + field + '"]');
    if (nextInput) {
      nextInput.focus();
      try {
        if (selStart != null && selEnd != null) nextInput.setSelectionRange(selStart, selEnd);
      } catch {
        // Ignore non-text selection errors
      }
    }
  }

  function render(container, options) {
    if (!container) return;
    options = options || {};
    var subjects = Array.isArray(options.subjects) ? options.subjects : [];
    var subject =
      subjects.find(function (s) {
        return s.id === options.subjectId;
      }) || subjects[0];
    if (!subject) {
      container.innerHTML =
        '<div class="guide-empty">' +
        (isEn() ? "No subjects are available yet." : "لا توجد مواد متاحة حالياً.") +
        "</div>";
      return;
    }

    var questions = Array.isArray(options.questions) ? options.questions : [];
    var guide = normalizeGuide(options.guide, subject, questions);
    var subjectChanged = ui.subjectId !== subject.id;

    ui.subjectId = subject.id;
    var lectureUnits = unitsForCategory(guide, "lecture");
    var sectionUnits = unitsForCategory(guide, "section");
    if (subjectChanged) {
      ui.track = "all";
      ui.mode = "single";
      ui.mergeDrawerOpen = false;
      ui.tocExpanded = false;
      ui.summarySearch = "";
      ui.defsSearch = "";
      ui.qaSearch = "";
      ui.qaSectionId = null;
      ui.qaFilter = "all";
      ui.qaRevealAll = false;
      ui.qaRevealedIds = {};
      ui.statusMessage = "";
      if (ui.category === "section" && !sectionUnits.length) {
        ui.category = "lecture";
      }
      var initPool =
        ui.category === "section" && sectionUnits.length
          ? sectionUnits
          : lectureUnits.length
            ? lectureUnits
            : guide.units;
      ui.selectedUnitIds = initPool.length ? [initPool[0].id] : [];
      if (guide.isVirtual && ui.tab !== "qa") {
        ui.tab = "qa";
      } else if (!guide.isVirtual && ui.tab === "qa" && !options.keepTab) {
        ui.tab = "summary";
      }
    }

    var restore =
      options.restoreState &&
      (!options.restoreState.subjectId || options.restoreState.subjectId === subject.id)
        ? options.restoreState
        : null;

    if (restore) {
      if (restore.category === "section" && sectionUnits.length) {
        ui.category = "section";
      } else if (restore.category === "lecture" && lectureUnits.length) {
        ui.category = "lecture";
      }
      if (restore.mode === "merge" && Array.isArray(restore.selectedUnitIds)) {
        var validSelected = restore.selectedUnitIds.filter(function (id) {
          return Boolean(unitById(guide, id));
        });
        if (validSelected.length) {
          ui.mode = "merge";
          ui.selectedUnitIds = validSelected;
          if (restore.unitId && unitById(guide, restore.unitId)) {
            ui.unitId = restore.unitId;
          }
        }
      } else if (restore.unitId && unitById(guide, restore.unitId)) {
        ui.mode = "single";
        ui.unitId = restore.unitId;
      }
      if (["summary", "defs", "tables", "qa"].indexOf(restore.tab) !== -1) {
        ui.tab = restore.tab;
      }
      if (typeof restore.summarySearch === "string") ui.summarySearch = restore.summarySearch;
      if (typeof restore.examOnly === "boolean") ui.examOnly = restore.examOnly;
      if (restore.qaSectionId !== undefined) ui.qaSectionId = restore.qaSectionId || null;
      if (typeof restore.qaFilter === "string") ui.qaFilter = restore.qaFilter;
      if (typeof restore.qaSearch === "string") ui.qaSearch = restore.qaSearch;
    } else if (options.unitId === "sections" && sectionUnits.length) {
      ui.category = "section";
      ui.unitId = sectionUnits[0].id;
      ui.selectedUnitIds = [sectionUnits[0].id];
      ui.mode = "single";
      if (typeof options.onUnitChange === "function") {
        options.onUnitChange(ui.unitId);
      }
    } else if (options.unitId && unitById(guide, options.unitId)) {
      var matchedUnit = unitById(guide, options.unitId);
      ui.category = unitCategory(matchedUnit);
      ui.unitId = options.unitId;
      ui.mode = "single";
      if (!guide.isVirtual) saveLastUnit(subject.id, ui.unitId);
      if (matchedUnit && matchedUnit.track && ui.track !== "all" && ui.track !== matchedUnit.track) {
        ui.track = matchedUnit.track;
      }
    } else if (subjectChanged || !unitById(guide, ui.unitId)) {
      var savedUnitId = !guide.isVirtual ? loadLastUnit(subject.id) : null;
      var savedUnit = savedUnitId ? unitById(guide, savedUnitId) : null;
      if (savedUnit) {
        ui.category = unitCategory(savedUnit);
        ui.unitId = savedUnit.id;
        ui.mode = "single";
      } else {
        var defaultPool =
          ui.category === "section" && sectionUnits.length
            ? sectionUnits
            : lectureUnits.length
              ? lectureUnits
              : guide.units;
        ui.unitId = defaultPool[0] ? defaultPool[0].id : null;
      }
    }
    if (!options.unitId && !restore && ui.unitId && !guide.isVirtual && typeof options.onUnitChange === "function") {
      options.onUnitChange(ui.unitId);
    }

    if (boundContainer !== container) {
      container.addEventListener("click", handleContainerClick);
      container.addEventListener("change", handleContainerChange);
      container.addEventListener("input", handleContainerInput);
      container.addEventListener(
        "toggle",
        function (event) {
          var details = event.target;
          if (!details || !details.matches) return;
          if (details.matches("[data-guide-toc-details]")) ui.tocOpen = details.open;
        },
        true,
      );
      boundContainer = container;
    }

    if (!focusKeyBound) {
      focusKeyBound = true;
      document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape" || !ui.readingFocus) return;
        var modalEl = document.getElementById("modal");
        var uploadEl = document.getElementById("upload");
        if ((modalEl && !modalEl.hidden) || (uploadEl && !uploadEl.hidden)) return;
        exitFocus();
      });
    }

    activeCtx = {
      container: container,
      subject: subject,
      guide: guide,
      subjects: subjects,
      questions: questions,
      examStats: options.examStats || null,
      onSelectSubject: options.onSelectSubject,
      onUnitChange: options.onUnitChange,
      onLaunchQuiz: options.onLaunchQuiz,
      onOpenFile: options.onOpenFile,
      lastRendered: null,
    };

    renderView();

    if (restore && restore.sectionId) {
      scrollToSectionCard(restore.sectionId);
    }
  }

  function resolveUnitForFile(guide, file) {
    if (!guide || !Array.isArray(guide.units) || !file) return null;
    if (file.id) {
      var bySource = guide.units.find(function (u) {
        return Array.isArray(u.sources) && u.sources.some(function (s) {
          return s && s.fileId === file.id;
        });
      });
      if (bySource) return bySource.id;
    }
    if (Number.isInteger(file.lecture) && file.lecture > 0) {
      var byLec = guide.units.find(function (u) {
        return Array.isArray(u.lectureNumbers) && u.lectureNumbers.indexOf(file.lecture) !== -1;
      });
      if (byLec) return byLec.id;
    }
    return null;
  }

  window.HubGuides = {
    render: render,
    resolveUnitForFile: resolveUnitForFile,
    exitFocus: exitFocus,
  };
})();
