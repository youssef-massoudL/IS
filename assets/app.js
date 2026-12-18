const ICONS = {
  lan: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="3" y="15" width="18" height="5" rx="1.5" stroke="currentColor" stroke-width="1.6"/><path d="M8 9v6M16 9v6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  database: '<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="5.5" rx="7.5" ry="3" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="currentColor" stroke-width="1.6"/></svg>',
  insights: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 19V9m5 10V5m5 14v-7m5 7V8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  science: '<svg viewBox="0 0 24 24" fill="none"><path d="M9 3h6M10 3v5.5L5.4 17A2.4 2.4 0 0 0 7.5 21h9a2.4 2.4 0 0 0 2.1-4L14 8.5V3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M7.5 15h9" stroke="currentColor" stroke-width="1.6"/></svg>',
  schema: '<svg viewBox="0 0 24 24" fill="none"><rect x="8.5" y="2.5" width="7" height="5" rx="1.4" stroke="currentColor" stroke-width="1.6"/><rect x="2.5" y="16.5" width="7" height="5" rx="1.4" stroke="currentColor" stroke-width="1.6"/><rect x="14.5" y="16.5" width="7" height="5" rx="1.4" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5v4M6 16.5v-2.5h12v2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="none"><path d="M13 2 5 13.5h5.5L10 22l8-11.5h-5.5L13 2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.2A2.2 2.2 0 0 1 6.2 3H19a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6.2A2.2 2.2 0 0 1 4 16.8V5.2Z" stroke="currentColor" stroke-width="1.6"/><path d="M4 16.8A2.2 2.2 0 0 1 6.2 15H20" stroke="currentColor" stroke-width="1.6"/></svg>',
  lecture: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M7.5 9h9M7.5 12h5.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  slides: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4.5" width="18" height="11" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M12 15.5V20M9 20h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="m9.5 11 2-2.5 1.6 1.6 1.9-2.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  question: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.7.4-1.2 1-1.2 1.9v.3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="17" r="1" fill="currentColor"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none"><rect x="7.5" y="3.5" width="13" height="16" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 6.5v12.8a2.2 2.2 0 0 0 2.2 2.2h9.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M11 8.5h6M11 12h6M11 15.5h3.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  summary: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 2.5h8.5L19 7v14.5H6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 2.5V7h5M9 12h7M9 15.5h7M9 8.5h3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  revision: '<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3 8.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M3 4v4.5h4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 8v4.4l3 1.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  simple: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3.5 14.3 9l5.7.4-4.3 3.7 1.3 5.4-5-3.1-5 3.1 1.3-5.4L4 9.4 9.7 9 12 3.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  folder: '<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19.5H5a1.5 1.5 0 0 1-1.5-1.5v-10Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 4v10m0 0 3.5-3.5M12 14l-3.5-3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 18.5h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  folderDown: '<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 7.5A1.5 1.5 0 0 1 5 6h4l2 2.5h8A1.5 1.5 0 0 1 20.5 10v1" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 12.5v5m0 0 2.5-2.5M12 17.5 9.5 15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.5 18.5V21h-17v-2.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.6"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none"><path d="M9.5 7.6v8.8l7-4.4-7-4.4Z" fill="currentColor"/><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" stroke-width="1.7"/><path d="M10.2 9.2v5.6l5-2.8-5-2.8Z" fill="currentColor"/></svg>',
  external: '<svg viewBox="0 0 24 24" fill="none"><path d="M14 4h6v6M20 4l-8.5 8.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 14.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7.5A1.5 1.5 0 0 1 5 6h4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  file: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 2.5h8L19 7.5v14H6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 2.5v5h5" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.7"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="15.5" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M7.5 13h2M11 13h2M14.5 13h2M7.5 16.5h2M11 16.5h2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5V12l3 1.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  hourglass: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 3.5h11M6.5 20.5h11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M8 3.5v3.2c0 1.8 1.6 3.5 4 5.3 2.4-1.8 4-3.5 4-5.3V3.5" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 20.5v-3.2c0-1.8 1.6-3.5 4-5.3 2.4 1.8 4 3.5 4 5.3v3.2" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.7 7.2h4.6L12 9.7 9.7 7.2Z" fill="currentColor" opacity="0.45"/><path d="M9.6 19.2 12 16.5l2.4 2.7H9.6Z" fill="currentColor" opacity="0.85"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 21s6.2-5.4 6.2-10.2a6.2 6.2 0 1 0-12.4 0C5.8 15.6 12 21 12 21Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="10.6" r="2.2" stroke="currentColor" stroke-width="1.6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.4 4.4L19 7.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 10.5v5.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="7.5" r="1" fill="currentColor"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="7" height="7" rx="1.4" stroke="currentColor" stroke-width="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4" stroke="currentColor" stroke-width="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4" stroke="currentColor" stroke-width="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4" stroke="currentColor" stroke-width="1.6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 10.8 12 4l8.5 6.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.5 9.8V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9.8" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.8 20.5v-5.3a1.2 1.2 0 0 1 1.2-1.2h2a1.2 1.2 0 0 1 1.2 1.2v5.3" stroke="currentColor" stroke-width="1.6"/></svg>',
  crescent: '<svg viewBox="0 0 24 24" fill="none"><path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M16.5 4.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/></svg>',
};

const SECTION_ICONS = {
  lectures: "lecture",
  "original-pptx": "slides",
  books: "book",
  questions: "question",
  summaries: "summary",
  "simplified-explanations": "simple",
  sections: "science",
  labs: "science",
  general: "folder",
};

const state = {
  data: null,
  subjectId: null,
  query: "",
  lastSubject: null,
  section: "1",
  viewMode: "matrix",
  subjectTab: "lectures",
  feature: null,
  practiceSubject: null,
  practiceScope: "lectures",
  scheduleAll: false,
  schedule: null,
  questions: null,
  examStats: null,
  mistakesSubject: null,
  mistakesSort: null,
  flashcardsSubject: null,
  guidesSubject: null,
  guidesUnit: null,
  reviewSubject: null,
  examsSubject: "all",
  examsCategory: "all",
  facets: { subject: "all", lecture: "all", kind: "all" },
  searchIndex: null,
  questionIndex: null,
  renderedSubject: null,
  filtersOpen: false,
  searchOpen: false,
  tabsExpanded: false,
  notifOpen: false,
  sectionPicked: false,
  homeSectionDrawerOpen: false,
  homeLecturesExpanded: false,
  countdownExpanded: false,
  activeExamSubject: null,
  azkarTab: null,
};

let pendingMistakesSort = null;
let pendingCustomQuiz = null;
let pendingGuideReturn = null;
let pendingQuickPracticeSubject = null;
const loadedGuides = {};
const guidePromises = {};

const $ = (selector, root = document) => root.querySelector(selector);
const tabsEl = $("#tabs");
const viewEl = $("#view");
const searchEl = $("#search");
const modalEl = $("#modal");
const uploadEl = $("#upload");
const smartStripEl = $("#smart-strip");
const notifWrapEl = $("#notif-wrap");
const notifToggleEl = $("#notif-toggle");
const notifBadgeEl = $("#notif-badge");
const notifPanelEl = $("#notif-panel");
const sectionPickerEl = $("#section-picker");
const facetsEl = $("#search-facets");
const filterToggleEl = $("#filter-toggle");
const searchPanelEl = $("#search-panel");
const searchToggleEl = $("#search-toggle");
const tabsPrevEl = $("#tabs-prev");
const tabsNextEl = $("#tabs-next");
const modeSwitcherEl = $("#mode-switcher");
const tabsBarEl = $("#tabs-bar");
const midtermPinEl = $("#midterm-pin");
const examCountdownEl = $("#exam-countdown");
const topNoticeBarEl = $("#top-notice-bar");
const ecTopToggleEl = $("#ec-top-toggle");
const ecTopIconEl = $("#ec-top-icon");
const ecTopDaysEl = $("#ec-top-days");
const mobileToolsToggleEl = $("#mobile-tools-toggle");
const mobileToolsSecondaryEl = $("#mobile-tools-secondary");
const mobileToolsBackdropEl = $("#mobile-tools-backdrop");
const SECTION_PICKED_KEY = "hub:sectionPicked";
const ACTIVE_EXAM_SUBJECT_KEY = "hub:activeExamSubject";
const LAST_EXAM_TOOL_KEY = "hub:lastExamTool";
const EXAM_TOOL_IDS = new Set(["practice", "guides", "flashcards", "mistakes"]);
const DEFAULT_SITE_SUBTITLE = "ملازم ومحاضرات ومراجعات";
let pendingScheduleSection = null;
let lastCountdownSignature = "";

const AR_DAYS = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const WEEK_DAYS = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];

function getSectionValues() {
  if (window.HubData?.getSections) {
    return window.HubData.getSections(
      state.data || window.__SITE_DATA__,
      state.schedule || window.__SITE_SCHEDULE__,
    );
  }
  const schedule = state.schedule || window.__SITE_SCHEDULE__;
  if (Array.isArray(schedule?.sections) && schedule.sections.length) {
    return schedule.sections.map(String);
  }
  const count = Number(schedule?.sectionsCount || state.data?.sectionsCount || 11);
  const safeCount = Number.isInteger(count) && count >= 1 ? count : 11;
  return Array.from({ length: safeCount }, (_, index) => String(index + 1));
}

const store = {
  get(key, fallback = null) {
    if (window.HubStorage) return window.HubStorage.get(key, fallback);
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch (error) {
      return fallback;
    }
  },
  set(key, value) {
    if (window.HubStorage) {
      window.HubStorage.set(key, value);
      return;
    }
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      return;
    }
  },
  getJson(key, fallback) {
    if (window.HubStorage) return window.HubStorage.getJson(key, fallback);
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  },
  setJson(key, value) {
    if (window.HubStorage) {
      window.HubStorage.setJson(key, value);
      return;
    }
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      return;
    }
  },
};

const esc = (value) =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const AR_NORMALIZE_MAP = {
  "أ": "ا",
  "إ": "ا",
  "آ": "ا",
  "ٱ": "ا",
  "ة": "ه",
  "ى": "ي",
  "ؤ": "و",
  "ئ": "ي",
};

const KIND_LABELS = {
  lecture: "المحاضرة",
  summary: "الملخص",
  questions: "الأسئلة",
  solution: "الحل",
  review: "مراجعة شاملة",
  book: "كتاب شامل",
  section: "السكاشن والعملي",
};

const KIND_SYNONYMS = {
  "ملخص": ["summary"],
  "ملخصات": ["summary"],
  summary: ["summary"],
  summaries: ["summary"],
  "اسئله": ["questions", "review"],
  "اسئلة": ["questions", "review"],
  "امتحان": ["questions", "review"],
  "امتحانات": ["questions", "review"],
  questions: ["questions", "review"],
  exam: ["questions", "review"],
  exams: ["questions", "review"],
  "حل": ["solution"],
  "حلول": ["solution"],
  "اجابه": ["solution"],
  "اجابات": ["solution"],
  solution: ["solution"],
  solutions: ["solution"],
  "مراجعه": ["review"],
  "مراجعات": ["review"],
  review: ["review"],
  revision: ["review"],
  "محاضره": ["lecture"],
  "محاضرات": ["lecture"],
  lecture: ["lecture"],
  lectures: ["lecture"],
  "كتاب": ["book"],
  book: ["book"],
  books: ["book"],
  "سكشن": ["section"],
  "سكاشن": ["section"],
  "معمل": ["section"],
  "عملي": ["section"],
  section: ["section"],
  sections: ["section"],
  lab: ["section"],
  labs: ["section"],
};

function subjectSynonymsList() {
  return (state.data?.subjects || [])
    .map((subject) => {
      const list = Array.isArray(subject.synonyms) && subject.synonyms.length
        ? subject.synonyms
        : [subject.nameAr, subject.name].filter(Boolean);
      return [subject.id, list];
    })
    .filter((entry) => entry[0] && entry[1].length)
    .sort(
      (a, b) =>
        Math.max(...b[1].map((item) => normalizeAr(item).length)) -
        Math.max(...a[1].map((item) => normalizeAr(item).length)),
    );
}

const MAX_QUESTIONS_PER_SUBJECT = 12;

function normalizeDigits(value) {
  return String(value || "").replace(/[٠-٩۰-۹]/g, (digit) => {
    const code = digit.charCodeAt(0);
    return String(code >= 0x06f0 ? code - 0x06f0 : code - 0x0660);
  });
}

function normalizeChar(char) {
  if (/[\u064B-\u065F\u0670]/.test(char)) return "";
  if (/\s/.test(char)) return " ";
  const lower = char.toLowerCase();
  const mapped = AR_NORMALIZE_MAP[lower] || lower;
  if (/[٠-٩۰-۹]/.test(mapped)) return normalizeDigits(mapped);
  return /[\p{L}\p{N}]/u.test(mapped) ? mapped : " ";
}

function normalizeWithMap(value) {
  const source = String(value || "");
  let text = "";
  const map = [];
  for (let index = 0; index < source.length; index += 1) {
    const normalized = normalizeChar(source[index]);
    for (const piece of normalized) {
      if (piece === " " && (!text || text.endsWith(" "))) continue;
      text += piece;
      map.push(index);
    }
  }
  while (text.endsWith(" ")) {
    text = text.slice(0, -1);
    map.pop();
  }
  return { text, map };
}

function normalizeAr(value) {
  return normalizeWithMap(value).text;
}

function highlightText(value, tokens) {
  const source = String(value || "");
  const { text, map } = normalizeWithMap(source);
  if (!text || !tokens || !tokens.length) return esc(source);
  const ranges = [];
  for (const token of tokens) {
    if (!token) continue;
    let from = 0;
    while (from <= text.length - token.length) {
      const at = text.indexOf(token, from);
      if (at === -1) break;
      ranges.push([map[at], map[at + token.length - 1] + 1]);
      from = at + token.length;
    }
  }
  if (!ranges.length) return esc(source);
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
    else merged.push([range[0], range[1]]);
  }
  let html = "";
  let cursor = 0;
  for (const [start, end] of merged) {
    html += esc(source.slice(cursor, start));
    html += `<mark>${esc(source.slice(start, end))}</mark>`;
    cursor = end;
  }
  return html + esc(source.slice(cursor));
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function fileLectures(file) {
  const lectures = [];
  if (Number.isInteger(file.lecture)) lectures.push(file.lecture);
  if (Array.isArray(file.lectureSpan)) {
    for (const lecture of file.lectureSpan) {
      if (Number.isInteger(lecture)) lectures.push(lecture);
    }
  }
  return [...new Set(lectures)];
}

function isReviewFile(file) {
  return file.kind === "review" || file.kind === "book" || file.lecture === null;
}

function matchesKind(file, kind) {
  if (kind === "all") return true;
  if (kind === "review") return isReviewFile(file);
  return file.kind === kind;
}

function facetsActive() {
  return (
    state.facets.subject !== "all" ||
    state.facets.lecture !== "all" ||
    state.facets.kind !== "all"
  );
}

function searchActive() {
  return Boolean(state.query.trim()) || facetsActive();
}

function resetFacets() {
  state.facets = { subject: "all", lecture: "all", kind: "all" };
}

function updateSearchPanel() {
  if (!searchPanelEl) return;
  const open = Boolean(state.searchOpen || searchActive() || state.filtersOpen);
  searchPanelEl.hidden = !open;
  searchToggleEl?.setAttribute("aria-expanded", String(open));
  searchToggleEl?.classList.toggle("is-active", open);
}

function resetSearchUI() {
  state.query = "";
  state.filtersOpen = false;
  state.searchOpen = false;
  searchEl.value = "";
  resetFacets();
  searchEl.blur();
  render();
}

function openSearch() {
  state.searchOpen = true;
  updateSearchPanel();
  searchEl.focus();
}

function closeSearch() {
  if (searchActive() || state.filtersOpen) {
    resetSearchUI();
    return;
  }
  state.searchOpen = false;
  updateSearchPanel();
}

let mobileToolsOpen = false;

function setMobileToolsOpen(open) {
  mobileToolsOpen = Boolean(open);
  if (mobileToolsOpen && mobileToolsSecondaryEl && mobileToolsToggleEl) {
    if (state.notifOpen) setNotifOpen(false);
    const rect = mobileToolsToggleEl.getBoundingClientRect();
    mobileToolsSecondaryEl.style.setProperty("--tools-top", `${Math.round(rect.bottom + 8)}px`);
    mobileToolsSecondaryEl.style.setProperty("--tools-left", `${Math.max(12, Math.round(rect.left))}px`);
  }
  mobileToolsSecondaryEl?.classList.toggle("is-sheet-open", mobileToolsOpen);
  mobileToolsToggleEl?.setAttribute("aria-expanded", String(mobileToolsOpen));
  mobileToolsToggleEl?.classList.toggle("is-active", mobileToolsOpen);
  if (mobileToolsBackdropEl) mobileToolsBackdropEl.hidden = !mobileToolsOpen;
  document.body.classList.toggle("is-tools-sheet-open", mobileToolsOpen);
}

function closeMobileTools() {
  if (mobileToolsOpen) setMobileToolsOpen(false);
}

function parseQuery(raw) {
  const normalized = normalizeAr(raw);
  const parsed = {
    raw: String(raw || ""),
    normalized,
    tokens: [],
    lectures: new Set(),
    kinds: new Set(),
    subjects: new Set(),
    midterm: false,
  };
  if (!normalized) return parsed;

  let working = ` ${normalized} `;
  working = working.replace(
    /(?:^|\s)(?:محاضر(?:ه|ات)?|lec(?:ture)?s?)\s*(\d{1,2})(?=\s|$)/g,
    (match, lecture) => {
      parsed.lectures.add(Number(lecture));
      return " ";
    },
  );

  const subjects = subjectSynonymsList();
  for (const [subjectId, synonyms] of subjects) {
    for (const synonym of synonyms) {
      const phrase = normalizeAr(synonym);
      if (!phrase) continue;
      const pattern = new RegExp(`(^|\\s)${escapeRegExp(phrase)}(?=\\s|$)`, "g");
      if (pattern.test(working)) {
        parsed.subjects.add(subjectId);
        working = working.replace(pattern, " ");
      }
    }
  }

  const tokens = [];
  for (const token of working.split(/\s+/).filter(Boolean)) {
    if (token === "ميدترم" || token === "midterm") {
      parsed.midterm = true;
      continue;
    }
    const key = token.startsWith("ال") && token.length > 2 ? token.slice(2) : token;
    const kinds = KIND_SYNONYMS[key];
    if (kinds) {
      for (const kind of kinds) parsed.kinds.add(kind);
      continue;
    }
    tokens.push(token);
  }
  parsed.tokens = [
    ...new Set(tokens.filter((token) => token.length >= 2 || /^\d+$/.test(token))),
  ];
  return parsed;
}

function buildSearchIndex() {
  state.searchIndex = state.data.subjects.flatMap((subject) =>
    subject.sections.flatMap((section) =>
      section.files.map((file) => ({
        subject,
        section,
        file,
        hay: normalizeAr(
          [
            file.title,
            file.original,
            file.id,
            file.path,
            subject.name,
            subject.nameAr,
            subject.id,
            file.kind,
            KIND_LABELS[file.kind] || "",
            ...(Array.isArray(file.keywords) ? file.keywords : []),
            ...fileLectures(file),
          ]
            .filter((value) => value !== null && value !== undefined)
            .join(" "),
        ),
      })),
    ),
  );
  state.questionIndex = buildQuestionIndex();
}

function buildQuestionIndex() {
  const entries = [];
  const banks = state.questions || {};
  for (const [subjectKey, bank] of Object.entries(banks)) {
    const questions = Array.isArray(bank)
      ? bank
      : Array.isArray(bank?.questions)
        ? bank.questions
        : [];
    for (const question of questions) {
      if (!question || typeof question !== "object") continue;
      const subjectId = question.subjectId || subjectKey;
      const subject = subjectById(subjectId) || subjectById(subjectKey) || null;
      const options = Array.isArray(question.options) ? question.options : [];
      entries.push({
        question,
        subjectId,
        subject,
        lecture: Number.isInteger(question.lecture) ? question.lecture : null,
        lab: Number.isInteger(question.lab) && question.lab > 0 ? question.lab : null,
        hay: normalizeAr(
          [
            question.qAr,
            question.q,
            question.id,
            question.explanation,
            question.difficulty,
            question.type,
            ...options,
          ]
            .filter((value) => typeof value === "string")
            .join(" "),
        ),
      });
    }
  }
  return entries;
}

function fileMatchesFacetsAndQuery(entry, parsed) {
  const { file, subject, hay } = entry;
  if (state.facets.subject !== "all" && subject.id !== state.facets.subject) return false;
  if (parsed.subjects.size && !parsed.subjects.has(subject.id)) return false;

  const lectures = fileLectures(file);

  if (parsed.lectures.size) {
    const wanted = [...parsed.lectures];
    if (!wanted.some((lecture) => lectures.includes(lecture))) return false;
  }

  if (state.facets.lecture === "reviews") {
    if (!isReviewFile(file)) return false;
  } else if (state.facets.lecture !== "all") {
    if (!lectures.includes(Number(state.facets.lecture))) return false;
  }

  if (state.facets.kind !== "all" && !matchesKind(file, state.facets.kind)) return false;
  if (parsed.kinds.size && ![...parsed.kinds].some((kind) => matchesKind(file, kind))) {
    return false;
  }

  if (parsed.midterm && !isReviewFile(file)) return false;

  return parsed.tokens.every((token) => hay.includes(token));
}

function questionMatchesFacetsAndQuery(entry, parsed) {
  if (state.facets.subject !== "all" && entry.subjectId !== state.facets.subject) return false;
  if (parsed.subjects.size && !parsed.subjects.has(entry.subjectId)) return false;

  if (parsed.lectures.size) {
    if (entry.lecture === null || !parsed.lectures.has(entry.lecture)) return false;
  }

  if (state.facets.lecture === "reviews") return false;
  if (
    state.facets.lecture !== "all" &&
    entry.lecture !== Number(state.facets.lecture)
  ) {
    return false;
  }

  if (state.facets.kind !== "all" && state.facets.kind !== "questions") return false;
  if (parsed.kinds.size && !parsed.kinds.has("questions")) return false;

  return parsed.tokens.every((token) => entry.hay.includes(token));
}

function searchFileCard(entry, tokens) {
  const { file, subject, section } = entry;
  const lectures = fileLectures(file);
  const lectureLabel = file.lecture === null
    ? isReviewFile(file)
      ? "مراجعة شاملة"
      : "ملف عام"
    : lectures.length > 1
      ? `محاضرات ${lectures[0]}–${lectures[lectures.length - 1]}`
      : `محاضرة ${file.lecture}`;
  const kindLabel = KIND_LABELS[file.kind] || file.kind || "ملف";
  const meta = `${subject.nameAr} · ${lectureLabel} · ${kindLabel}`;
  const originalMatches =
    Boolean(file.original) &&
    tokens.some((token) => normalizeAr(file.original).includes(token)) &&
    !tokens.some((token) => normalizeAr(file.title).includes(token));
  return fileRow(file, subject, section?.id || "", "file-search", {
    tokens,
    meta,
    showOriginal: originalMatches,
  });
}

function searchQuestionCard(entry, tokens) {
  const { question, subjectId, subject, lecture, lab } = entry;
  const accent = subject?.accent || "#64748b";
  const subjectName = subject?.nameAr || subjectId;
  const primary = question.qAr || question.q || "";
  const secondary = question.qAr && question.q ? question.q : "";
  const badges = [];
  if (lab !== null) badges.push(`<span class="q-chip">سكشن ${lab}</span>`);
  else if (lecture !== null) badges.push(`<span class="q-chip">محاضرة ${lecture}</span>`);
  if (question.difficulty) {
    badges.push(`<span class="q-chip">${esc(question.difficulty)}</span>`);
  }
  const practiceHref = lab !== null ? `#practice/${esc(subjectId)}/labs` : `#practice/${esc(subjectId)}`;
  return `<article class="question-hit" style="--accent:${esc(accent)}">
    <div class="qh-head">
      <span class="qh-subject"><span class="dot" style="background:${esc(accent)}"></span>${esc(subjectName)}</span>
      ${badges.join("")}
      ${question.id ? `<span class="qh-id" dir="ltr">${esc(question.id)}</span>` : ""}
    </div>
    ${primary ? `<p class="qh-text">${highlightText(primary, tokens)}</p>` : ""}
    ${secondary ? `<p class="qh-text qh-secondary" dir="ltr">${highlightText(secondary, tokens)}</p>` : ""}
    <div class="qh-actions">
      <a class="btn btn-sm btn-primary" href="${practiceHref}">${ICONS.question}<span>افتح في الاختبار</span></a>
    </div>
  </article>`;
}

function renderFacets() {
  if (!facetsEl || !state.data) return;
  const open = state.filtersOpen || searchActive();
  facetsEl.hidden = !open;
  if (filterToggleEl) {
    filterToggleEl.setAttribute("aria-expanded", String(open));
    filterToggleEl.classList.toggle("is-active", open);
  }
  if (!open) {
    facetsEl.innerHTML = "";
    return;
  }

  const subjectRow = [
    { value: "all", label: "الكل" },
    ...state.data.subjects.map((subject) => ({
      value: subject.id,
      label: subject.nameAr,
      accent: subject.accent,
    })),
  ];
  const facetSubjects =
    state.facets.subject !== "all"
      ? [subjectById(state.facets.subject)].filter(Boolean)
      : state.data.subjects;
  const highestLecture = Math.max(
    7,
    ...facetSubjects.map((subject) => maxLecture(subject)),
  );
  const lectureRow = [
    { value: "all", label: "كل المحاضرات" },
    ...Array.from({ length: highestLecture }, (_, index) => ({
      value: String(index + 1),
      label: `محاضرة ${index + 1}`,
    })),
    { value: "reviews", label: "مراجعات شاملة" },
  ];
  const kindRow = [
    { value: "all", label: "الكل" },
    { value: "lecture", label: "المحاضرة" },
    { value: "summary", label: "الملخص" },
    { value: "questions", label: "الأسئلة" },
    { value: "solution", label: "الحل" },
    { value: "section", label: "السكاشن والعملي" },
    { value: "review", label: "مراجعات شاملة" },
  ];

  const row = (facet, label, items) => `<div class="facet-row">
    <span class="facet-label">${esc(label)}</span>
    <div class="facet-chips">${items
      .map(
        (item) => `<button class="facet-chip${state.facets[facet] === item.value ? " is-active" : ""}" type="button" data-facet="${facet}" data-value="${esc(item.value)}" aria-pressed="${state.facets[facet] === item.value}"${item.accent ? ` style="--chip-accent:${esc(item.accent)}"` : ""}>${item.accent ? '<span class="facet-dot"></span>' : ""}${esc(item.label)}</button>`,
      )
      .join("")}</div>
  </div>`;

  const actions = `<div class="facet-actions">
    ${searchActive() ? '<button class="facet-reset" type="button" data-facet="reset">مسح البحث والفلاتر</button>' : ""}
    <button class="facet-close" type="button" data-facet="close">إخفاء الفلاتر</button>
  </div>`;

  facetsEl.innerHTML = `${row("subject", "المادة", subjectRow)}${row("lecture", "المحاضرة", lectureRow)}${row("kind", "النوع", kindRow)}${actions}`;
}

const fmtSize = (bytes) => {  if (!bytes) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const subjectFiles = (subject) => subject.sections.flatMap((section) => section.files);
const OFFLINE_FILES_PREFIX = "hub-files-";
const offlineSupported = () =>
  "caches" in window && location.protocol !== "file:" && Boolean(navigator.serviceWorker);
const offlineCacheName = () => OFFLINE_FILES_PREFIX + (window.HubStorage?.getHubId?.() || "hub");

function offlineRequest(file) {
  return new Request(file.path, { cache: "no-store" });
}

async function cachedSubjectCount(subject, cache) {
  const files = subjectFiles(subject).filter((file) => file && file.path);
  let cached = 0;
  let bytes = 0;
  for (const file of files) {
    const hit = await cache.match(offlineRequest(file), { ignoreSearch: true });
    if (hit) {
      cached += 1;
      bytes += Number(file.size) || 0;
    }
  }
  return { files: files.length, cached, bytes };
}

function setOfflineButton(button, label, cached) {
  if (!button) return;
  const text = button.querySelector("[data-offline-cache-label]");
  if (text) text.textContent = label;
  button.classList.toggle("is-cached", Boolean(cached));
}

async function refreshOfflineButton(subject) {
  if (!offlineSupported() || !subject) return;
  const button = viewEl.querySelector(`[data-offline-cache="${subject.id}"]`);
  if (!button || button.dataset.busy === "1") return;
  try {
    const cache = await caches.open(offlineCacheName());
    const state = await cachedSubjectCount(subject, cache);
    if (!state.files) {
      setOfflineButton(button, "لا توجد ملفات", false);
    } else if (state.cached === state.files) {
      setOfflineButton(button, `محفوظ ${state.files} ملف · ${fmtSize(state.bytes)}`, true);
    } else if (state.cached) {
      setOfflineButton(button, `جزئي ${state.cached}/${state.files} · تحميل الباقي`, true);
    } else {
      setOfflineButton(button, "تحميل للعمل دون اتصال", false);
    }
  } catch {
    setOfflineButton(button, "تحميل للعمل دون اتصال", false);
  }
}

async function removeSubjectCache(subject, cache) {
  const targets = new Set(
    subjectFiles(subject)
      .filter((file) => file && file.path)
      .map((file) => new URL(file.path, location.href).pathname),
  );
  for (const key of await cache.keys()) {
    if (targets.has(new URL(key.url).pathname)) await cache.delete(key);
  }
}

async function handleOfflineCache(button) {
  const subject = subjectById(button.dataset.offlineCache);
  if (!subject) return;
  if (!offlineSupported()) {
    setOfflineButton(button, "العمل دون اتصال غير متاح هنا", false);
    return;
  }
  const files = subjectFiles(subject).filter((file) => file && file.path);
  if (!files.length) {
    setOfflineButton(button, "لا توجد ملفات", false);
    return;
  }
  button.dataset.busy = "1";
  button.disabled = true;
  try {
    const cache = await caches.open(offlineCacheName());
    const before = await cachedSubjectCount(subject, cache);
    if (before.files && before.cached === before.files) {
      if (window.confirm(`حذف ${before.files} ملف محفوظ لمادة «${subject.nameAr}» من التخزين دون اتصال؟`)) {
        await removeSubjectCache(subject, cache);
        setOfflineButton(button, "تحميل للعمل دون اتصال", false);
      } else {
        setOfflineButton(button, `محفوظ ${before.files} ملف · ${fmtSize(before.bytes)}`, true);
      }
      return;
    }
    let done = 0;
    let failed = 0;
    let bytes = 0;
    for (const file of files) {
      try {
        const response = await fetch(offlineRequest(file));
        if (!response.ok) throw new Error(String(response.status));
        await cache.put(new Request(file.path), response.clone());
        done += 1;
        bytes += Number(file.size) || 0;
      } catch {
        failed += 1;
      }
      setOfflineButton(
        button,
        `جارٍ الحفظ ${done + failed}/${files.length} · ${fmtSize(bytes)}`,
        done > 0,
      );
    }
    if (failed) {
      setOfflineButton(button, `حُفظ ${done}/${files.length} · تعذر ${failed}`, done > 0);
    } else {
      setOfflineButton(button, `محفوظ ${done} ملف · ${fmtSize(bytes)}`, true);
    }
    updateOfflineStatus();
  } catch {
    setOfflineButton(button, "تعذر حفظ الملفات", false);
  } finally {
    button.dataset.busy = "0";
    button.disabled = false;
  }
}

function updateOfflineStatus() {
  const pill = $("#offline-pill");
  if (!pill) return;
  pill.hidden = navigator.onLine !== false;
  pill.setAttribute("aria-hidden", pill.hidden ? "true" : "false");
}

const isReviewSection = (section) => Boolean(section && (section.isReview || section.kind === "review"));
const isSectionsSection = (section) =>
  Boolean(section && (section.isSections || section.id === "sections" || section.id === "labs"));
const isStudySubject = (subject) =>
  window.HubData?.isStudySubject
    ? window.HubData.isStudySubject(subject)
    : Boolean(subject && subject.id && !subject.isVirtual && !subject.excludeFromStudy);
const subjectUnits = (subject) => (window.HubData?.getSubjectUnits ? window.HubData.getSubjectUnits(subject) : []);
const trackedUnits = (subject) => (window.HubData?.getTrackedUnits ? window.HubData.getTrackedUnits(subject) : []);
const isUnitsSubject = (subject) => Boolean(subject && subject.layout === "units" && subjectUnits(subject).length);
const sectionIconKey = (section) =>
  (section?.icon && ICONS[section.icon] ? section.icon : null) ||
  (isReviewSection(section) ? "revision" : null) ||
  (isSectionsSection(section) ? "science" : null) ||
  SECTION_ICONS[section?.id] ||
  "folder";
const subjectById = (id) => state.data?.subjects?.find((subject) => subject.id === id) || null;

const EXAM_CATEGORIES = [
  { id: "finals", label: "امتحانات الفاينل", en: "Final Exams" },
  { id: "quizzes", label: "الكويزات والنماذج", en: "Quizzes & Models" },
  { id: "midterms", label: "الميدترم والشفوي", en: "Midterms & Oral" },
  { id: "collections", label: "تجميعات امتحانات سابقة", en: "Past Exam Compilations" },
];
const EXAM_CATEGORY_IDS = new Set(EXAM_CATEGORIES.map((c) => c.id));

function isExamRevisionFile(file) {
  return Boolean(file && (file.isPastExam === true || file.examCategory));
}

function resolveExamCategory(file) {
  if (file?.examCategory && EXAM_CATEGORY_IDS.has(file.examCategory)) {
    return file.examCategory;
  }
  const text = `${file?.id || ""} ${file?.title || ""} ${file?.path || ""}`.toLowerCase();
  if (/final|فاينل/.test(text)) return "finals";
  if (/quiz|كويز|نموذج/.test(text)) return "quizzes";
  if (/mid|ميد|oral|شفوي/.test(text)) return "midterms";
  return "collections";
}

function getSubjectExamFiles(subject) {
  const list = [];
  const seen = new Set();
  for (const section of subject?.sections || []) {
    for (const file of section.files || []) {
      if (!isExamRevisionFile(file) || !file?.path || seen.has(file.path)) continue;
      seen.add(file.path);
      list.push(file);
    }
  }
  return list;
}

function getSubjectReviewFiles(subject) {
  const reviewSec = subject?.sections?.find(isReviewSection);
  return dedupeFilesByPath(reviewSec?.files).filter((file) => !isExamRevisionFile(file));
}

function getAllExamRevisionCount() {
  let total = 0;
  for (const subject of state.data?.subjects || []) {
    total += getSubjectExamFiles(subject).length;
  }
  return total;
}

function docTagClass(tag) {
  const value = String(tag || "").trim();
  if (value === "مهم" || value.startsWith("مهم ") || value.startsWith("مهم-") || value.startsWith("مهم—")) {
    return "is-important";
  }
  if (value === "ملخص") return "is-summary";
  if (value === "نسخة عربية" || value === "عربي" || value === "مقرر") return "is-arabic";
  return "is-questions";
}

function formatDocTagLabel(tag) {
  const value = String(tag || "").trim();
  if (!value) return "";
  if (docTagClass(value) === "is-important" && !value.startsWith("★")) {
    return `★ ${value}`;
  }
  return value;
}

function themeInit() {
  const forced = new URLSearchParams(location.search).get("theme");
  if (forced === "light" || forced === "dark") {
    document.documentElement.dataset.theme = forced;
    applyThemeMeta();
    return;
  }
  const saved = store.get("theme");
  const dark = saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  applyThemeMeta();
}

function applyThemeMeta() {
  const dark = document.documentElement.dataset.theme === "dark";
  $('meta[name="theme-color"]').setAttribute("content", dark ? "#13111c" : "#f5f3ec");
}

$("#theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  store.set("theme", next);
  applyThemeMeta();
  void root.offsetHeight;
  requestAnimationFrame(() => root.classList.remove("theme-switching"));
});

$("#sync-toggle")?.addEventListener("click", () => {
  closeMobileTools();
  setNotifOpen(false);
  window.HubQuiz?.openSync?.();
});

function initSection() {
  const sections = getSectionValues();
  const fallbackSection = sections[0] || "1";
  const queryRaw = String(new URLSearchParams(location.search).get("sec") || "").trim();
  const querySection = queryRaw && sections.includes(queryRaw) ? queryRaw : null;
  const savedRaw = String(store.get("hub:mySection") || "").trim();
  const savedSection = savedRaw && sections.includes(savedRaw) ? savedRaw : null;
  state.section = querySection || savedSection || fallbackSection;
  state.sectionPicked =
    Boolean(querySection) || store.get(SECTION_PICKED_KEY) === "1";
  if (querySection) {
    store.set("hub:mySection", querySection);
    store.set(SECTION_PICKED_KEY, "1");
  } else if (!savedSection) store.set("hub:mySection", state.section);
  state.viewMode = store.get("hub:viewMode") === "classic" ? "classic" : "matrix";
}

function renderSectionPicker() {
  if (!sectionPickerEl) return;
  sectionPickerEl.innerHTML = getSectionValues()
    .map((value) => `<option value="${esc(value)}">سكشن ${esc(value)}</option>`)
    .join("");
  sectionPickerEl.value = state.section;
}

function sectionInstructors(subjectId) {
  const entries = (state.schedule?.sectionsTimetable?.[String(state.section)] || []).filter(
    (entry) => entry.subjectId === subjectId,
  );
  return [...new Set(entries.map((entry) => entry.instructor).filter(Boolean))].join("، ");
}

function periodById(id) {
  return state.schedule?.periods?.find((period) => period.id === Number(id)) || null;
}

function parseDateParts(value) {
  const [year, month, day] = String(value || "").split("-").map(Number);
  if (!year || !month || !day) return new Date(NaN);
  return new Date(year, month - 1, day);
}

function parseDateTime(dateStr, timeStr) {
  const date = parseDateParts(dateStr);
  const [hours, minutes] = String(timeStr || "00:00").split(":").map(Number);
  date.setHours(hours || 0, minutes || 0, 0, 0);
  return date;
}

function formatDate(value) {
  const date = value instanceof Date ? value : parseDateParts(value);
  if (Number.isNaN(date.getTime())) return String(value || "");
  try {
    return new Intl.DateTimeFormat("ar-EG", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch (error) {
    return date.toLocaleDateString("ar-EG");
  }
}

function formatDateShort(value) {
  const date = value instanceof Date ? value : parseDateParts(value);
  if (Number.isNaN(date.getTime())) return String(value || "");
  try {
    return new Intl.DateTimeFormat("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch (error) {
    return date.toLocaleDateString("ar-EG");
  }
}

function formatRange(start, end) {
  const from = formatDateShort(start);
  if (!end || end === start) return from;
  return `${from} — ${formatDateShort(end)}`;
}

/* ---------- exam countdown banner ---------- */

function getCountdownNow() {
  const mock = new URLSearchParams(location.search).get("mockDate");
  if (mock && /^\d{4}-\d{2}-\d{2}$/.test(mock)) {
    const [year, month, day] = mock.split("-").map(Number);
    const parsed = parseDateParts(mock);
    if (
      !Number.isNaN(parsed.getTime()) &&
      parsed.getFullYear() === year &&
      parsed.getMonth() === month - 1 &&
      parsed.getDate() === day
    ) {
      parsed.setHours(10, 0, 0, 0);
      return parsed;
    }
  }
  return new Date();
}

function formatCountdownDaysAr(days) {
  if (days <= 0) return "اليوم";
  if (days === 1) return "غداً";
  if (days === 2) return "باقي يومان";
  if (days <= 10) return `باقي ${days} أيام`;
  return `باقي ${days} يوم`;
}

function formatCountdownShortBadge(days) {
  if (days <= 0) return "اليوم";
  if (days === 1) return "غداً";
  return `${days} يوم`;
}

function daysBetweenDates(fromDate, toDate) {
  const fromMid = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate());
  const toMid = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate());
  return Math.round((toMid.getTime() - fromMid.getTime()) / 86400000);
}

function resolveExamCountdownPhase(now = getCountdownNow()) {
  const calendar = state.schedule?.calendar || [];
  const practical = calendar.find((item) => item.id === "practical-oral");
  const finals = calendar.find((item) => item.id === "final-exams");
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const isDone = (item) => {
    if (!item || item.status === "done") return true;
    const end = parseDateParts(item.endDate || item.startDate);
    if (Number.isNaN(end.getTime())) return false;
    return todayMid > end;
  };

  if (practical && !isDone(practical)) {
    const pStart = parseDateParts(practical.startDate);
    const pEnd = parseDateParts(practical.endDate || practical.startDate);
    if (todayMid < pStart) {
      const days = daysBetweenDates(todayMid, pStart);
      const finalsDays = finals ? daysBetweenDates(todayMid, parseDateParts(finals.startDate)) : null;
      return {
        key: "practical-upcoming",
        tone: "practical",
        badge: "المرحلة القادمة",
        shortTitle: "العملي والشفوي",
        shortPill: formatCountdownShortBadge(days),
        title: "الامتحانات العملية والشفوية",
        pill: formatCountdownDaysAr(days),
        meta: formatRange(practical.startDate, practical.endDate),
        sub:
          finalsDays && finalsDays > 0
            ? `تليها امتحانات نص السنة (${formatCountdownDaysAr(finalsDays)})`
            : "",
      };
    }
    if (todayMid >= pStart && todayMid <= pEnd) {
      const finalsDays =
        finals && !isDone(finals) ? daysBetweenDates(todayMid, parseDateParts(finals.startDate)) : null;
      return {
        key: "practical-active",
        tone: "live",
        badge: "جارية الآن",
        shortTitle: "العملي والشفوي",
        shortPill: finalsDays && finalsDays > 0 ? formatCountdownShortBadge(finalsDays) : "الآن",
        title: "الامتحانات العملية والشفوية",
        pill: finalsDays && finalsDays > 0 ? `نص السنة: ${formatCountdownDaysAr(finalsDays)}` : "بالتوفيق!",
        meta: `حتى ${formatDateShort(practical.endDate)}`,
        sub: finals ? `بداية الفاينل: ${formatDateShort(finals.startDate)}` : "",
      };
    }
  }

  if (finals && !isDone(finals)) {
    const fStart = parseDateParts(finals.startDate);
    const fEnd = parseDateParts(finals.endDate || finals.startDate);
    if (todayMid < fStart) {
      const days = daysBetweenDates(todayMid, fStart);
      return {
        key: "finals-upcoming",
        tone: "finals",
        badge: "امتحانات نص السنة",
        shortTitle: "امتحانات الفاينل",
        shortPill: formatCountdownShortBadge(days),
        title: "امتحانات نهاية الفصل الدراسي الأول (النظري)",
        pill: formatCountdownDaysAr(days),
        meta: formatRange(finals.startDate, finals.endDate),
        sub: "استعد بمراجعة المحاضرات وبنك الأسئلة",
      };
    }
    if (todayMid >= fStart && todayMid <= fEnd) {
      const daysLeft = Math.max(0, daysBetweenDates(todayMid, fEnd));
      return {
        key: "finals-active",
        tone: "finals-live",
        badge: "جارية الآن",
        shortTitle: "امتحانات الفاينل",
        shortPill: daysLeft === 0 ? "اليوم" : formatCountdownShortBadge(daysLeft),
        title: "امتحانات نص السنة — بالتوفيق!",
        pill:
          daysLeft === 0
            ? "آخر يوم امتحانات!"
            : `متبقي ${daysLeft} ${daysLeft === 1 ? "يوم" : daysLeft === 2 ? "يومان" : daysLeft <= 10 ? "أيام" : "يوم"}`,
        meta: `حتى ${formatDateShort(finals.endDate)}`,
        sub: "",
      };
    }
  }

  return null;
}

function renderExamCountdown() {
  const phase = state.schedule ? resolveExamCountdownPhase() : null;
  const expanded = Boolean(phase && state.countdownExpanded);

  if (ecTopToggleEl) {
    if (!phase) {
      ecTopToggleEl.hidden = true;
    } else {
      const iconHtml = phase.tone.includes("live")
        ? '<span class="ec-pulse" aria-hidden="true"></span>'
        : ICONS.hourglass;
      ecTopToggleEl.hidden = false;
      ecTopToggleEl.dataset.tone = phase.tone;
      ecTopToggleEl.classList.toggle("is-active", expanded);
      ecTopToggleEl.setAttribute("aria-expanded", String(expanded));
      const label = `${phase.shortTitle || phase.title} · ${phase.pill}`;
      ecTopToggleEl.title = label;
      ecTopToggleEl.setAttribute("aria-label", label);
      if (ecTopIconEl) ecTopIconEl.innerHTML = iconHtml;
      if (ecTopDaysEl) {
        const badgeText = phase.shortPill || phase.pill || "";
        ecTopDaysEl.textContent = badgeText;
        ecTopDaysEl.hidden = !badgeText;
        ecTopToggleEl.classList.toggle("has-badge", Boolean(badgeText));
      }
    }
  }

  if (!examCountdownEl) return;
  if (!phase || !expanded) {
    examCountdownEl.hidden = true;
    lastCountdownSignature = "";
    return;
  }

  const signature = `${phase.key}|${phase.pill}|${phase.sub}`;
  if (signature === lastCountdownSignature && !examCountdownEl.hidden) return;

  lastCountdownSignature = signature;
  examCountdownEl.dataset.tone = phase.tone;
  examCountdownEl.hidden = false;

  const indicatorHtml = phase.tone.includes("live")
    ? '<span class="ec-pulse" aria-hidden="true"></span>'
    : ICONS.hourglass;
  const isFinalsPhase = phase.key === "finals-upcoming" || phase.key === "finals-active";
  const hasFinalExams = Array.isArray(state.schedule?.finalExams) && state.schedule.finalExams.length > 0;
  const ecTarget = isFinalsPhase && hasFinalExams ? "sec-final-exams" : "sec-calendar";
  const ecLinkLabel = isFinalsPhase && hasFinalExams ? "جدول الفاينل" : "الخريطة الزمنية";

  examCountdownEl.innerHTML = `<div class="ec-inner">
    <div class="ec-main">
      <span class="ec-badge">
        ${indicatorHtml}
        <span>${esc(phase.badge)}</span>
      </span>
      <div class="ec-copy">
        <strong class="ec-title">${esc(phase.title)}</strong>
        <span class="ec-meta">${esc(phase.meta)}${
          phase.sub ? `<span class="ec-sub"> · ${esc(phase.sub)}</span>` : ""
        }</span>
      </div>
    </div>
    <div class="ec-end">
      <span class="ec-pill">${esc(phase.pill)}</span>
      <button class="ec-link" type="button" data-ec-calendar="1" data-ec-target="${esc(ecTarget)}">${ICONS.calendar}<span>${ecLinkLabel}</span></button>
      <button class="ec-close" type="button" data-ec-toggle="1" aria-expanded="true" aria-label="إغلاق الشريط" title="تصغير">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m18 15-6-6-6 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </div>
  </div>`;
}

ecTopToggleEl?.addEventListener("click", () => {
  state.countdownExpanded = !state.countdownExpanded;
  lastCountdownSignature = "";
  renderExamCountdown();
});

examCountdownEl?.addEventListener("click", (event) => {
  if (event.target.closest("[data-ec-toggle]")) {
    state.countdownExpanded = false;
    lastCountdownSignature = "";
    renderExamCountdown();
    return;
  }

  const calBtn = event.target.closest("[data-ec-calendar]");
  if (calBtn) {
    state.countdownExpanded = false;
    pendingScheduleSection = calBtn.dataset.ecTarget || "sec-calendar";
    navigate("schedule");
  }
});

function withLtrYears(value) {
  return esc(String(value || "")).replace(
    /(\d{4})\s*[-–]\s*(\d{4})/g,
    '<bdi dir="ltr">$1-$2</bdi>',
  );
}

function eventPeriodRange(entry) {
  const periods = Array.isArray(entry.periods) ? entry.periods : [];
  const start = periodById(periods[0]);
  const end = periodById(periods[periods.length - 1]);
  return {
    start,
    end,
    label: start && end ? `${start.start} – ${end.end}` : "غير محدد",
  };
}

function getDayEntries(day, section) {
  if (!state.schedule) return [];
  const sectionNumber = Number(section);
  const shared = (state.schedule.sharedLectures || [])
    .filter((entry) => (entry.sections || []).map(Number).includes(sectionNumber))
    .map((entry) => ({ ...entry, shared: true }));
  const own = (state.schedule.sectionsTimetable?.[String(section)] || []).map((entry) => ({
    ...entry,
    shared: false,
  }));
  return [...shared, ...own]
    .filter((entry) => entry.day === day)
    .sort((a, b) => (a.periods?.[0] || 0) - (b.periods?.[0] || 0));
}

function resolveToday() {
  const now = new Date();
  const todayName = AR_DAYS[now.getDay()];
  const todayEntries = getDayEntries(todayName, state.section);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const lastEntry = todayEntries[todayEntries.length - 1];
  const lastPeriodId = lastEntry?.periods?.length ? lastEntry.periods[lastEntry.periods.length - 1] : null;
  const lastPeriod = periodById(lastPeriodId);
  let lastEnd = 0;
  if (lastPeriod) {
    const [hours, minutes] = lastPeriod.end.split(":").map(Number);
    lastEnd = hours * 60 + minutes;
  }
  const done = todayEntries.length > 0 && nowMinutes > lastEnd;
  if (todayEntries.length && !done) {
    return { label: "اليوم", dayName: todayName, entries: todayEntries, date: now };
  }
  for (let offset = 1; offset <= 7; offset += 1) {
    const date = new Date(now);
    date.setDate(date.getDate() + offset);
    const dayName = AR_DAYS[date.getDay()];
    const entries = getDayEntries(dayName, state.section);
    if (entries.length) {
      return { label: offset === 1 ? "غداً" : `يوم ${dayName}`, dayName, entries, date };
    }
  }
  return { label: "قريباً", dayName: "", entries: [], date: now };
}

function isExamPeriodActive(now = getCountdownNow()) {
  if (!state.schedule) return false;
  const phase = resolveExamCountdownPhase(now);
  return phase?.key === "finals-upcoming" || phase?.key === "finals-active";
}

function syncExamPeriodUi(now = getCountdownNow()) {
  const active = isExamPeriodActive(now);
  if (typeof document !== "undefined" && document.documentElement) {
    if (active) document.documentElement.dataset.examPeriod = "1";
    else delete document.documentElement.dataset.examPeriod;
  }
  const subtitleEl = document.getElementById("site-subtitle");
  if (subtitleEl) {
    subtitleEl.textContent = active ? "فترة امتحانات الفاينل" : DEFAULT_SITE_SUBTITLE;
  }
  return active;
}

function getExamOrderedSubjects(list = state.data?.subjects || [], now = getCountdownNow()) {
  const arr = Array.isArray(list) ? list.slice() : [];
  if (!isExamPeriodActive(now)) return arr;
  const rows = getFinalExamRows(state.schedule, now);
  if (!rows.length) return arr;
  const rowMap = new Map();
  rows.forEach((row, index) => {
    rowMap.set(row.subjectId, { index, isPast: Boolean(row.isPast) });
  });
  const origIndex = new Map(arr.map((s, idx) => [s.id, idx]));
  return arr.sort((a, b) => {
    const ra = rowMap.get(a.id);
    const rb = rowMap.get(b.id);
    if (ra && rb) {
      if (ra.isPast !== rb.isPast) return ra.isPast ? 1 : -1;
      return ra.index - rb.index;
    }
    if (ra) return -1;
    if (rb) return 1;
    return (origIndex.get(a.id) ?? 0) - (origIndex.get(b.id) ?? 0);
  });
}

function defaultSubjectId() {
  if (isExamPeriodActive()) {
    const rows = getFinalExamRows();
    const nextRow = rows.find((row) => !row.isPast && row.subject && isStudySubject(row.subject));
    if (nextRow?.subject) return nextRow.subject.id;
    const ordered = getExamOrderedSubjects(state.data?.subjects || []).find(isStudySubject);
    if (ordered) return ordered.id;
  }
  return subjectById("system-analysis")?.id || state.data?.subjects?.[0]?.id || null;
}

function syncExamSubtabLinks(subjectId) {
  const sid =
    subjectId && subjectId !== "all" && isStudySubject(subjectById(subjectId))
      ? subjectId
      : resolveActiveExamSubject();
  const suffix = sid ? `/${sid}` : "";
  for (const tool of EXAM_TOOL_IDS) {
    const link = document.querySelector(`.exam-subtab[data-exam-subtab="${tool}"]`);
    if (link) link.setAttribute("href", `#${tool}${suffix}`);
  }
}

function setActiveExamSubject(subjectId) {
  const subj = subjectId ? subjectById(subjectId) : null;
  if (!subj || !isStudySubject(subj)) return null;
  state.activeExamSubject = subj.id;
  store.set(ACTIVE_EXAM_SUBJECT_KEY, subj.id);
  syncExamSubtabLinks(subj.id);
  return subj.id;
}

function resolveActiveExamSubject(now = getCountdownNow()) {
  const isValid = (id) => {
    const s = id ? subjectById(id) : null;
    return Boolean(s && isStudySubject(s));
  };
  if (isValid(state.activeExamSubject)) {
    return state.activeExamSubject;
  }
  const examActive = isExamPeriodActive(now);
  const examRows = examActive ? getFinalExamRows(state.schedule, now) : [];
  const hasUpcoming = examRows.some((row) => !row.isPast);
  const isPastStoredExam = (id) => {
    if (!examActive || !hasUpcoming) return false;
    const row = examRows.find((r) => r.subjectId === id);
    return Boolean(row && row.isPast);
  };
  const storedCandidates = [store.get(ACTIVE_EXAM_SUBJECT_KEY, null), state.lastSubject];
  for (const candidate of storedCandidates) {
    if (isValid(candidate) && !isPastStoredExam(candidate)) {
      state.activeExamSubject = candidate;
      return candidate;
    }
  }
  const fallback = defaultSubjectId();
  if (isValid(fallback)) {
    state.activeExamSubject = fallback;
    return fallback;
  }
  return getExamOrderedSubjects(state.data?.subjects || [], now).find(isStudySubject)?.id || null;
}

function rememberExamTool(tool) {
  if (EXAM_TOOL_IDS.has(tool)) {
    store.set(LAST_EXAM_TOOL_KEY, tool);
  }
}

function getLastExamTool() {
  const saved = store.get(LAST_EXAM_TOOL_KEY, "practice");
  return EXAM_TOOL_IDS.has(saved) ? saved : "practice";
}

function countdownLabel(date) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const days = Math.round((target - today) / 86400000);
  if (days < 0) {
    if (days === -1) return "منذ يوم";
    if (days === -2) return "منذ يومين";
    return Math.abs(days) >= -10 ? `متأخر ${Math.abs(days)} أيام` : `متأخر ${Math.abs(days)} يوم`;
  }
  if (days === 0) return "اليوم";
  if (days === 1) return "غداً";
  if (days === 2) return "بعد يومين";
  if (days <= 10) return `بعد ${days} أيام`;
  return `بعد ${days} يوم`;
}

const TASKS_DONE_KEY = "hub:tasksDone";
const TASK_KIND_META = {
  assignment: { label: "تسليم", tone: "warn" },
  quiz: { label: "كويز", tone: "danger" },
  presentation: { label: "عرض", tone: "info" },
  project: { label: "مشروع", tone: "accent" },
  news: { label: "خبر", tone: "neutral" },
};
const TASK_ROLE_LABELS = { doctor: "دكتور", ta: "معيد", admin: "إدارة" };

function getTasksDone() {
  const value = store.getJson(TASKS_DONE_KEY, {});
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function toggleTaskDone(taskId) {
  if (!taskId) return false;
  const done = getTasksDone();
  const next = !done[taskId];
  if (next) done[taskId] = true;
  else delete done[taskId];
  store.setJson(TASKS_DONE_KEY, done);
  return next;
}

function taskMatchesSection(task, section) {
  if (!task.sections || task.sections === "all") return true;
  if (!Array.isArray(task.sections)) return false;
  return task.sections.map(Number).includes(Number(section));
}

function isTaskActive(task, todayMid) {
  const today = new Date(
    todayMid.getFullYear(),
    todayMid.getMonth(),
    todayMid.getDate(),
  );
  if (task.expiresAt) {
    const expires = parseDateParts(task.expiresAt);
    return Number.isNaN(expires.getTime()) ? true : today <= expires;
  }
  if (task.dueDate) {
    const due = parseDateParts(task.dueDate);
    if (Number.isNaN(due.getTime())) return true;
    const cutoff = new Date(due);
    cutoff.setDate(cutoff.getDate() + 2);
    return today <= cutoff;
  }
  if (task.createdAt) {
    const created = Date.parse(task.createdAt);
    if (!Number.isNaN(created) && Date.now() - created > 14 * 86400000) return false;
  }
  return true;
}

function getActiveWeeklyTasks({ section = state.section, subjectIds = null } = {}) {
  const done = getTasksDone();
  const subjectSet = subjectIds
    ? subjectIds instanceof Set
      ? subjectIds
      : new Set(subjectIds)
    : null;
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tasks = (state.schedule?.weeklyTasks || []).filter(
    (task) =>
      taskMatchesSection(task, section) &&
      isTaskActive(task, todayMid) &&
      (!subjectSet || subjectSet.has(task.subjectId)),
  );
  const dueTime = (task) => {
    if (!task.dueDate) return Number.POSITIVE_INFINITY;
    const due = parseDateParts(task.dueDate);
    return Number.isNaN(due.getTime()) ? Number.POSITIVE_INFINITY : due.getTime();
  };
  const createdTime = (task) => {
    const created = Date.parse(task.createdAt || "");
    return Number.isNaN(created) ? 0 : created;
  };
  return tasks.sort((a, b) => {
    const doneA = done[a.id] ? 1 : 0;
    const doneB = done[b.id] ? 1 : 0;
    if (doneA !== doneB) return doneA - doneB;
    const dueA = dueTime(a);
    const dueB = dueTime(b);
    if (dueA !== dueB) return dueA - dueB;
    return createdTime(b) - createdTime(a);
  });
}

function formatTaskDueBadge(task) {
  if (!task.dueDate) return null;
  const due = parseDateParts(task.dueDate);
  if (Number.isNaN(due.getTime())) return null;
  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.round((due - todayMid) / 86400000);
  return { label: countdownLabel(due), urgent: days <= 1 };
}

function renderWeeklyTaskItem(task, doneMap, highlightSubjectIds = null) {
  const meta = TASK_KIND_META[task.kind] || TASK_KIND_META.news;
  const subject =
    task.subjectId && task.subjectId !== "general" ? subjectById(task.subjectId) : null;
  const accent = task.accent || subject?.accent || "#4e8d9c";
  const subjectLabel = subject ? subject.nameAr : "عام — القسم";
  const subjectHtml = subject
    ? `<a class="task-subject" href="#${esc(subject.id)}">${esc(subjectLabel)}</a>`
    : `<span class="task-subject">${esc(subjectLabel)}</span>`;
  const due = formatTaskDueBadge(task);
  const dueHtml = due
    ? `<span class="task-due${due.urgent ? " is-urgent" : ""}">${esc(due.label)}</span>`
    : "";
  const scopeHtml = Array.isArray(task.sections)
    ? `<span class="task-scope">سكشنك</span>`
    : "";
  const focus =
    task.subjectId &&
    task.subjectId !== "general" &&
    highlightSubjectIds?.has(task.subjectId);
  const focusHtml = focus ? `<span class="task-focus">مادة قريبة</span>` : "";
  const isNews = task.kind === "news";
  const done = !isNews && Boolean(doneMap[task.id]);
  const checkHtml = isNews
    ? ""
    : `<label class="task-check"><input type="checkbox" data-task-done="${esc(task.id)}"${done ? " checked" : ""}><span>تم</span></label>`;
  const authorLabel = TASK_ROLE_LABELS[task.authorRole];
  const authorHtml =
    task.authorName && authorLabel
      ? `<span class="task-author">${esc(authorLabel)}: ${esc(task.authorName)}</span>`
      : task.authorName
        ? `<span class="task-author">${esc(task.authorName)}</span>`
        : "";
  return `<div class="task-item${isNews ? " is-news" : ""}${done ? " is-done" : ""}${due?.urgent ? " is-urgent" : ""}${focus ? " is-focus" : ""}" data-task-id="${esc(task.id)}" style="--task-accent:${esc(accent)}">
    <div class="task-head">
      <div class="task-meta">
        <span class="task-dot" style="background:${esc(accent)}"></span>
        ${subjectHtml}
        <span class="task-kind is-${esc(meta.tone)}">${esc(meta.label)}</span>
        ${dueHtml}
        ${scopeHtml}
        ${focusHtml}
      </div>
      ${checkHtml}
    </div>
    <strong class="task-title">${esc(task.title)}</strong>
    ${task.details ? `<p class="task-details">${esc(task.details)}</p>` : ""}
    ${authorHtml ? `<div class="task-foot">${authorHtml}</div>` : ""}
  </div>`;
}

function formatNewsCountLabel(count) {
  if (count <= 0) return "";
  if (count === 1) return "خبر واحد";
  if (count === 2) return "خبران";
  if (count <= 10) return `${count} أخبار`;
  return `${count} خبر`;
}

function renderWeeklyTasksCard({
  section = state.section,
  subjectIds = null,
  kicker = "أخبار ومطلوب الأسبوع",
  heading = null,
  newsHeading = null,
  mixedHeading = null,
  highlightSubjectIds = null,
  className = "",
} = {}) {
  const doneMap = getTasksDone();
  const tasks = getActiveWeeklyTasks({ section, subjectIds });
  const actionable = tasks.filter((task) => task.kind !== "news");
  const newsCount = tasks.length - actionable.length;
  const remaining = actionable.filter((task) => !doneMap[task.id]).length;
  const countLabel = remaining
    ? `${remaining} مطلوب`
    : newsCount
      ? formatNewsCountLabel(newsCount)
      : "لا توجد متطلبات";
  const resolvedHeading =
    tasks.length && !actionable.length
      ? newsHeading || heading
      : actionable.length && newsCount
        ? mixedHeading || heading
        : heading;
  const resolvedKicker = tasks.length && !actionable.length ? "أخبار الأسبوع" : kicker;
  const body = tasks.length
    ? `<div class="tasks-list">${tasks
        .map((task) => renderWeeklyTaskItem(task, doneMap, highlightSubjectIds))
        .join("")}</div>`
    : `<div class="tasks-empty">
        <strong>لا توجد تسليمات أو متطلبات مسجلة لسكشن ${esc(section)} هذا الأسبوع.</strong>
        <span>أي كويز أو تسليم أو تنبيه جديد من الدكاترة والمعيدين سيظهر هنا تلقائيًا.</span>
      </div>`;
  return `<div class="smart-card tasks-card${className ? ` ${className}` : ""}" data-tasks-card>
    <div class="smart-head">
      <div>
        <span class="smart-kicker">${esc(resolvedKicker)}</span>
        ${resolvedHeading ? `<strong class="smart-day tasks-heading">${esc(resolvedHeading)}</strong>` : ""}
      </div>
      <span class="tasks-count${remaining ? " is-active" : ""}">${esc(countLabel)}</span>
    </div>
    ${body}
  </div>`;
}

function handleTaskDoneChange(event) {
  const checkbox = event.target.closest("[data-task-done]");
  if (!checkbox) return;
  toggleTaskDone(checkbox.dataset.taskDone);
  if (state.feature === "home" && viewEl.contains(checkbox)) {
    refreshHomeTasksSlot();
    renderNotifications();
    return;
  }
  const item = checkbox.closest(".task-item");
  if (item) item.classList.toggle("is-done", checkbox.checked);
  if (smartStripEl?.contains(checkbox)) renderSmartStrip();
  renderNotifications();
}

const RECENT_FILE_WINDOW_MS = 24 * 60 * 60 * 1000;
const NOTIF_FILE_WINDOW_MS = RECENT_FILE_WINDOW_MS;
const NOTIF_MAX_AGE_MS = 7 * 86400000;
const NOTIF_SEEN_KEY = "hub:notif:seen";
const NOTIF_FIRST_SEEN_KEY = "hub:notif:firstSeen";
const NOTIF_BROWSER_KEY = "hub:notif:browser";
const TOP_NOTICE_SEEN_KEY = "hub:top-notice:seen";
let activeTopNoticeId = null;
let topNoticeDismissed = false;

function isRecentFile(file) {
  if (!file?.addedAt) return false;
  const addedMs = Date.parse(file.addedAt);
  if (Number.isNaN(addedMs)) return false;
  const diff = Date.now() - addedMs;
  return diff >= -60000 && diff <= RECENT_FILE_WINDOW_MS;
}

function formatRelativeTimeAr(isoString) {
  const ms = Date.parse(isoString);
  if (Number.isNaN(ms)) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return "الآن";
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `منذ ${mins} دقيقة`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return hours === 1 ? "منذ ساعة" : `منذ ${hours} ساعة`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "أمس";
  return `منذ ${days} أيام`;
}

function getSeenNotifIds() {
  return new Set(store.getJson(NOTIF_SEEN_KEY, []));
}

function markNotifSeen(id) {
  if (!id) return;
  const seen = getSeenNotifIds();
  if (!seen.has(id)) {
    seen.add(id);
    store.setJson(NOTIF_SEEN_KEY, Array.from(seen).slice(-120));
  }
}

function markAllNotifsSeen(items) {
  const seen = getSeenNotifIds();
  for (const item of items) seen.add(item.id);
  store.setJson(NOTIF_SEEN_KEY, Array.from(seen).slice(-120));
}

function isNotificationActive(item, keyId = item?.id, now = new Date()) {
  if (!item) return false;
  const nowMs = now.getTime();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (item.startsAt) {
    if (String(item.startsAt).includes("T")) {
      const startMs = Date.parse(item.startsAt);
      if (!Number.isNaN(startMs) && nowMs < startMs) return false;
    } else {
      const startDate = parseDateParts(item.startsAt);
      if (!Number.isNaN(startDate.getTime()) && todayMid < startDate) return false;
    }
  }

  if (item.expiresAt) {
    if (String(item.expiresAt).includes("T")) {
      const expMs = Date.parse(item.expiresAt);
      if (!Number.isNaN(expMs) && nowMs > expMs) return false;
    } else {
      const expires = parseDateParts(item.expiresAt);
      if (!Number.isNaN(expires.getTime()) && todayMid > expires) return false;
    }
  }

  if (item.createdAt) {
    const createdMs = Date.parse(item.createdAt);
    if (!Number.isNaN(createdMs) && nowMs < createdMs) return false;
    if (!Number.isNaN(createdMs) && nowMs - createdMs > NOTIF_MAX_AGE_MS) return false;
    return true;
  }

  const id = String(keyId || "").trim();
  if (!id) return true;
  const firstSeen = store.getJson(NOTIF_FIRST_SEEN_KEY, {});
  const recorded = Number(firstSeen[id]);
  if (Number.isFinite(recorded) && recorded > 0) {
    return nowMs - recorded <= NOTIF_MAX_AGE_MS;
  }
  firstSeen[id] = nowMs;
  const entries = Object.entries(firstSeen).slice(-120);
  store.setJson(NOTIF_FIRST_SEEN_KEY, Object.fromEntries(entries));
  return true;
}

function buildNotifications() {
  const items = [];
  for (const note of state.schedule?.announcements || []) {
    if (!note || !note.id || !note.title) continue;
    if (!isNotificationActive(note, note.id)) continue;
    const subj = note.subjectId ? subjectById(note.subjectId) : null;
    items.push({
      id: note.id,
      kind: note.kind || "announcement",
      tag: note.tag || null,
      hideTag: Boolean(note.hideTag),
      priority: 0,
      title: note.title,
      meta: note.meta || "",
      href: note.href || (subj ? `#${subj.id}` : "#home"),
      ctaLabel: note.ctaLabel || "فتح",
      secondaryHref: note.secondaryHref || "",
      secondaryLabel: note.secondaryLabel || "",
      topBarOnce: Boolean(note.topBarOnce),
      push: Boolean(note.push),
      accent: subj?.accent || note.accent || "#4e8d9c",
    });
  }

  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const doneMap = getTasksDone();
  for (const task of getActiveWeeklyTasks({ section: state.section })) {
    if (task.skipNotif || (task.kind !== "news" && doneMap[task.id])) continue;
    if (!isNotificationActive(task, `weekly-task:${task.id}`, now)) continue;
    const due = task.dueDate ? parseDateParts(task.dueDate) : null;
    const days = due && !Number.isNaN(due.getTime())
      ? Math.round((due - todayMid) / 86400000)
      : null;
    const created = task.createdAt ? Date.parse(task.createdAt) : NaN;
    const isRecent = !Number.isNaN(created) && Date.now() - created <= 48 * 3600000;
    const dueSoon = days !== null && days <= 3;
    if (!dueSoon && !isRecent) continue;
    const subject =
      task.subjectId && task.subjectId !== "general" ? subjectById(task.subjectId) : null;
    const kindMeta = TASK_KIND_META[task.kind] || TASK_KIND_META.news;
    items.push({
      id: `weekly-task:${task.id}`,
      kind: task.kind === "news" ? "news" : "task",
      priority: days !== null && days <= 1 ? 2 : 3,
      title: task.title,
      meta: `${subject?.nameAr || "عام — القسم"} · ${kindMeta.label}${
        task.dueDate ? ` · ${formatDateShort(task.dueDate)}` : ""
      }`,
      href: task.href || "#schedule",
      ctaLabel: "التفاصيل",
      accent: task.accent || subject?.accent || "#4e8d9c",
    });
  }

  return items.sort((a, b) => a.priority - b.priority);
}

function setNotifOpen(open) {
  state.notifOpen = Boolean(open);
  if (notifToggleEl) notifToggleEl.setAttribute("aria-expanded", state.notifOpen ? "true" : "false");
  if (notifPanelEl) notifPanelEl.hidden = !state.notifOpen;
  if (state.notifOpen) {
    const rect = notifToggleEl?.getBoundingClientRect();
    if (rect) notifPanelEl?.style.setProperty("--notif-top", `${Math.round(rect.bottom + 8)}px`);
    renderNotifications();
  }
}

function renderNotifications() {
  const items = buildNotifications();
  const seen = getSeenNotifIds();
  const unreadCount = items.filter((item) => !seen.has(item.id)).length;

  if (notifBadgeEl) {
    notifBadgeEl.hidden = unreadCount === 0;
    notifBadgeEl.textContent = unreadCount > 9 ? "9+" : String(unreadCount);
  }

  if (!notifPanelEl) return;
  const canBrowserNotif = "Notification" in window && Notification.permission !== "granted";
  const browserBtn = canBrowserNotif
    ? `<button class="notif-action-link" type="button" data-notif-browser="1">تفعيل إشعارات المتصفح</button>`
    : "";

  const listHtml = items.length
    ? items
        .map((item) => {
          const unread = !seen.has(item.id);
          const badge = item.hideTag
            ? ""
            : item.tag
              ? `<span class="notif-tag${item.tag !== "خبر" && (item.kind === "announcement" || item.kind === "task") ? " is-soon" : ""}">${esc(item.tag)}</span>`
              : item.kind === "announcement"
                ? `<span class="notif-tag is-soon">تحديث</span>`
                : item.kind === "news"
                  ? `<span class="notif-tag">خبر</span>`
                  : item.kind === "task"
                    ? `<span class="notif-tag is-soon">مطلوب</span>`
                    : `<span class="notif-tag">ملف جديد</span>`;
          return `<a class="notif-item${unread ? " is-unread" : ""}" href="${esc(item.href)}" data-notif-id="${esc(item.id)}">
            <span class="notif-dot" style="background:${esc(item.accent)}"></span>
            <div class="notif-item-body">
              <div class="notif-item-top">
                <strong class="notif-item-title">${esc(item.title)}</strong>
                ${badge}
              </div>
              ${item.meta ? `<span class="notif-item-meta">${esc(item.meta)}</span>` : ""}
            </div>
            <span class="notif-item-cta">${esc(item.ctaLabel)}</span>
          </a>`;
        })
        .join("")
    : `<div class="notif-empty">لا توجد إشعارات جديدة حالياً.</div>`;

  notifPanelEl.innerHTML = `<div class="notif-panel-head">
      <strong>الإشعارات</strong>
      <div class="notif-panel-actions">
        ${browserBtn}
        ${items.length ? `<button class="notif-action-link" type="button" data-notif-read-all="1">تحديد الكل كمقروء</button>` : ""}
      </div>
    </div>
    <div class="notif-list">${listHtml}</div>`;
}

function maybeSendBrowserNotifications() {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  if (store.get(NOTIF_BROWSER_KEY) !== "1") return;
  const items = buildNotifications();
  const browserSentKey = "hub:notif:browser-sent";
  const sent = new Set(store.getJson(browserSentKey, []));
  for (const item of items) {
    if (item.kind !== "task" && item.kind !== "news" && !item.push) continue;
    if (sent.has(item.id)) continue;
    sent.add(item.id);
    try {
      const n = new Notification(item.title, { body: item.meta, icon: "assets/logo.png" });
      n.onclick = () => {
        window.focus();
        location.hash = item.href;
        n.close();
      };
    } catch {
      // Ignore browser notification errors
    }
  }
  store.setJson(browserSentKey, Array.from(sent).slice(-60));
}

function renderTopNoticeBar() {
  if (!topNoticeBarEl) return;
  if (topNoticeDismissed) {
    topNoticeBarEl.hidden = true;
    return;
  }

  const notes = (state.schedule?.announcements || []).filter(
    (item) => item && item.id && item.title && item.topBarOnce && isNotificationActive(item, item.id),
  );
  if (!notes.length) {
    topNoticeBarEl.hidden = true;
    topNoticeBarEl.innerHTML = "";
    topNoticeBarEl.dataset.noticeIds = "";
    return;
  }

  const seen = new Set(store.getJson(TOP_NOTICE_SEEN_KEY, []));
  const currentIds = new Set(
    String(topNoticeBarEl.dataset.noticeIds || "")
      .split(",")
      .filter(Boolean),
  );
  const hasUnseen = notes.some((note) => !seen.has(note.id));
  const isAlreadyShowing = notes.some((note) => currentIds.has(note.id));
  if (!hasUnseen && !isAlreadyShowing) {
    topNoticeBarEl.hidden = true;
    return;
  }

  let changedSeen = false;
  for (const note of notes) {
    if (!seen.has(note.id)) {
      seen.add(note.id);
      changedSeen = true;
    }
  }
  if (changedSeen) {
    store.setJson(TOP_NOTICE_SEEN_KEY, Array.from(seen).slice(-40));
  }
  activeTopNoticeId = notes[0].id;

  const primaryAccent = notes[0].accent || "#2b90a3";
  topNoticeBarEl.style.setProperty("--notice-accent", primaryAccent);
  topNoticeBarEl.dataset.noticeId = notes[0].id;
  topNoticeBarEl.dataset.noticeIds = notes.map((n) => n.id).join(",");
  topNoticeBarEl.hidden = false;

  const itemsHtml = notes
    .map((note) => {
      const accent = note.accent || "#2b90a3";
      const primaryBtn = note.href
        ? `<a class="top-notice-btn" href="${esc(note.href)}" data-top-notice-link="1" data-notice-id="${esc(note.id)}">${esc(note.ctaLabel || "فتح")}</a>`
        : "";
      const secondaryBtn = note.secondaryHref
        ? `<a class="top-notice-btn" href="${esc(note.secondaryHref)}" data-top-notice-link="1" data-notice-id="${esc(note.id)}">${esc(note.secondaryLabel || "عرض")}</a>`
        : "";
      const leadHtml = note.hideTag
        ? `<span class="notif-dot" style="background:${esc(accent)}" aria-hidden="true"></span>`
        : `<span class="top-notice-badge">
            <span class="ec-pulse" aria-hidden="true"></span>
            <span>${esc(note.tag || "تحديث")}</span>
          </span>`;
      return `<div class="top-notice-item" style="--notice-accent:${esc(accent)}">
        <div class="top-notice-main">
          ${leadHtml}
          <strong class="top-notice-title">${esc(note.title)}</strong>
        </div>
        <div class="top-notice-actions">
          ${primaryBtn}
          ${secondaryBtn}
        </div>
      </div>`;
    })
    .join("");

  topNoticeBarEl.innerHTML = `<div class="top-notice-inner${notes.length > 1 ? " is-multi" : ""}">
    <div class="top-notice-items">${itemsHtml}</div>
    <button class="top-notice-close" type="button" data-top-notice-close="1" aria-label="إغلاق الإشعار" title="إغلاق">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
    </button>
  </div>`;
}

topNoticeBarEl?.addEventListener("click", (event) => {
  const closeBtn = event.target.closest("[data-top-notice-close]");
  const linkBtn = event.target.closest("[data-top-notice-link]");
  if (!closeBtn && !linkBtn) return;
  const ids = String(topNoticeBarEl.dataset.noticeIds || activeTopNoticeId || "")
    .split(",")
    .filter(Boolean);
  topNoticeDismissed = true;
  topNoticeBarEl.hidden = true;
  if (ids.length) {
    ids.forEach((id) => markNotifSeen(id));
    renderNotifications();
  }
});

function renderSmartStrip() {
  if (!smartStripEl) return;
  if (!state.schedule || state.feature !== "schedule" || searchActive() || state.filtersOpen || isExamPeriodActive()) {
    smartStripEl.hidden = true;
    smartStripEl.innerHTML = "";
    return;
  }
  smartStripEl.hidden = false;
  const today = resolveToday();
  const events = today.entries.length
    ? today.entries
        .map((entry) => {
          const range = eventPeriodRange(entry);
          const subject = subjectById(entry.subjectId);
          return `<div class="today-event">
            <span class="today-dot" style="background:${esc(subject?.accent || "#4e8d9c")}"></span>
            <span class="today-time" dir="ltr">${esc(range.label)}</span>
            <div class="today-main">
              <span class="today-title">${esc(entry.title)}</span>
              <span class="today-meta">${esc(entry.room || "")}${entry.instructor ? ` · ${esc(entry.instructor)}` : ""}</span>
            </div>
            <span class="mini-badge${entry.type === "section" ? " section" : ""}">${entry.type === "section" ? "سكشن" : "محاضرة"}</span>
          </div>`;
        })
        .join("")
    : `<p class="smart-empty">لا توجد محاضرات أو سكاشن ${today.label === "اليوم" ? "اليوم" : today.label} لسكشن ${esc(state.section)}.</p>`;
  const tasksCard = renderWeeklyTasksCard({
    section: state.section,
    kicker: "أخبار ومطلوب الأسبوع",
    heading: `متطلبات الدكاترة والمعيدين · سكشن ${state.section}`,
    newsHeading: `أخبار وتنبيهات الأسبوع · سكشن ${state.section}`,
    mixedHeading: `أخبار ومتطلبات الأسبوع · سكشن ${state.section}`,
  });
  smartStripEl.innerHTML = `<div class="smart-card today-card">
      <div class="smart-head">
        <div>
          <span class="smart-kicker">جدولك ${today.label === "اليوم" ? "اليوم" : "القادم"}</span>
          <strong class="smart-day">${esc(today.dayName || today.label)} · سكشن ${esc(state.section)}</strong>
        </div>
        <span class="smart-date">${esc(formatDateShort(today.date))}</span>
      </div>
      ${events}
    </div>
    ${tasksCard}`;
}

function syncTabSubjectProgress(subjectId) {
  if (!tabsEl || !subjectId) return;
  const subject = subjectById(subjectId);
  if (!subject) return;
  const pill = tabsEl.querySelector(`[data-tab-progress="${CSS.escape(subjectId)}"]`);
  if (!pill) return;
  const { studied, total } = getSubjectStudyRatio(subject);
  pill.textContent = total && studied === total ? "✓" : `${studied}/${total}`;
  pill.classList.toggle("is-done", total > 0 && studied === total);
}

function setMobileTabsOpen(open) {
  state.tabsExpanded = Boolean(open);
  tabsBarEl?.classList.toggle("is-picker-open", state.tabsExpanded);
  const toggleBtn = midtermPinEl?.querySelector("[data-mobile-subjects-toggle]");
  if (toggleBtn) toggleBtn.setAttribute("aria-expanded", String(state.tabsExpanded));
}

function renderTabs() {
  const searching = searchActive();
  const featureActive = Boolean(state.feature) && !searching;
  const examActive = isExamPeriodActive();
  const regularSubjects = getExamOrderedSubjects(state.data.subjects);
  const examsCount = getAllExamRevisionCount();
  const examRowsById = examActive
    ? new Map(getFinalExamRows().map((row) => [row.subjectId, row]))
    : null;
  const mountKey = examActive ? "exam" : "term";

  if (tabsEl.dataset.mounted !== mountKey) {
    const examsTab = `<button class="tab tab-exams" type="button" data-route="exams" style="--tab-accent:var(--palette-flower, #c85f6b)">
      <span class="tab-exams-icon" aria-hidden="true">${ICONS.revision}</span>
      <span>مراجعة الامتحانات</span>
      <span class="tab-progress" data-tab-exams-count>${examsCount}</span>
    </button>`;
    const subjectTabs = regularSubjects
      .map((subject) => {
        const examRow = examRowsById?.get(subject.id) || null;
        const { studied, total } = getSubjectStudyRatio(subject);
        const progressHtml = examRow
          ? `<span class="tab-exam-date${examRow.isPast ? " is-past" : ""}">${esc(examRow.isPast ? "✓ انتهى" : examRow.dateLabel)}</span>`
          : total
            ? `<span class="tab-progress${studied === total ? " is-done" : ""}" data-tab-progress="${esc(subject.id)}">${studied === total ? "✓" : `${studied}/${total}`}</span>`
            : "";
        return `<button class="tab${examRow?.isPast ? " is-past-exam" : ""}" type="button"
          data-subject="${subject.id}" style="--tab-accent:${subject.accent}">
          <span class="dot" aria-hidden="true"></span>
          <span>${esc(subject.nameAr)}</span>
          ${progressHtml}
        </button>`;
      })
      .join("");
    tabsEl.innerHTML = examsTab + subjectTabs;
    tabsEl.dataset.mounted = mountKey;
  }

  if (midtermPinEl) {
    const isExams = !searching && state.feature === "exams";
    const activeSubject =
      subjectById(state.subjectId) ||
      subjectById(state.lastSubject) ||
      subjectById(defaultSubjectId());
    const activeExamRow = !isExams && activeSubject ? examRowsById?.get(activeSubject.id) || null : null;
    const activeAccent = isExams
      ? "var(--palette-flower, #c85f6b)"
      : activeSubject?.accent || "#4e8d9c";
    const activeKicker = isExams
      ? "القسم الحالي"
      : activeExamRow
        ? `امتحان ${activeExamRow.day} ${activeExamRow.dateLabel} · ${activeExamRow.statusLabel}`
        : "المادة الحالية";
    const activeLabel = isExams
      ? "مراجعة الامتحانات"
      : activeSubject?.nameAr || "اختر المادة";
    let triggerCountHtml = "";
    if (isExams) {
      triggerCountHtml = `<span class="tab-progress">${examsCount}</span>`;
    } else if (!examActive && activeSubject) {
      const { studied, total } = getSubjectStudyRatio(activeSubject);
      if (total) {
        triggerCountHtml = `<span class="tab-progress${studied === total ? " is-done" : ""}">${studied === total ? "✓" : `${studied}/${total}`}</span>`;
      }
    }
    const triggerLeadHtml = isExams
      ? `<span class="tab-exams-icon" aria-hidden="true">${ICONS.revision}</span>`
      : `<span class="dot" aria-hidden="true"></span>`;

    midtermPinEl.innerHTML = `<div class="mobile-subject-bar">
      <button class="mobile-subject-trigger" type="button" data-mobile-subjects-toggle aria-expanded="${Boolean(state.tabsExpanded)}" aria-controls="tabs" style="--tab-accent:${esc(activeAccent)}">
        ${triggerLeadHtml}
        <span class="mobile-subject-text">
          <span class="mobile-subject-kicker">${activeKicker}</span>
          <strong class="mobile-subject-name">${esc(activeLabel)}</strong>
        </span>
        ${triggerCountHtml}
        <span class="mobile-subject-cue">
          <span>تغيير</span>
          <svg class="mobile-subject-chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>
      <button class="mobile-exams-quick${isExams ? " is-active" : ""}" type="button" data-route="exams" aria-current="${isExams ? "page" : "false"}">
        <span class="tab-exams-icon" aria-hidden="true">${ICONS.revision}</span>
        <span>الامتحانات</span>
        <span class="tab-progress">${examsCount}</span>
      </button>
    </div>`;
  }

  tabsBarEl?.classList.toggle("is-picker-open", Boolean(state.tabsExpanded));

  const examsBtn = tabsEl.querySelector('.tab[data-route="exams"]');
  if (examsBtn) {
    const examsActive = !searching && state.feature === "exams";
    examsBtn.classList.toggle("is-active", examsActive);
    if (examsActive) examsBtn.setAttribute("aria-current", "page");
    else examsBtn.removeAttribute("aria-current");
    const countEl = examsBtn.querySelector("[data-tab-exams-count]");
    if (countEl) countEl.textContent = String(examsCount);
  }

  tabsEl.querySelectorAll(".tab[data-subject]").forEach((btn) => {
    const active = !featureActive && !searching && btn.dataset.subject === state.subjectId;
    btn.classList.toggle("is-active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
    syncTabSubjectProgress(btn.dataset.subject);
  });

  tabsEl.classList.remove("is-collapsed", "is-no-anim");
  requestAnimationFrame(updateTabsScrollButtons);
}

function updateTabsScrollButtons() {
  if (!tabsEl || !tabsPrevEl || !tabsNextEl) return;
  const canScroll = tabsEl.scrollWidth > tabsEl.clientWidth + 4;
  tabsEl.classList.toggle("is-scrollable", canScroll);
  tabsPrevEl.hidden = !canScroll;
  tabsNextEl.hidden = !canScroll;
}

function fileRow(file, subject, sectionId, variant = "", options = {}) {
  const tokens = Array.isArray(options.tokens) ? options.tokens : [];
  const meta = options.meta || "";
  const badge = esc(file.ext || "file");
  const yt = file.youtube
    ? `<a class="act yt" href="${esc(file.youtube)}" target="_blank" rel="noopener" title="مشاهدة الشرح" aria-label="مشاهدة الشرح">${ICONS.play}</a>`
    : "";
  const run =
    (file.ext || "").toLowerCase() === "html"
      ? `<a class="act run" href="${esc(file.path)}" target="_blank" rel="noopener" title="تشغيل الملف التفاعلي" aria-label="تشغيل">${ICONS.play}</a>`
      : "";
  const infoBtn = file.info
    ? `<button class="act info-btn" type="button" data-file-info="${esc(file.info)}" data-file-title="${esc(file.title)}" title="معلومات عن الملف" aria-label="معلومات عن الملف">${ICONS.info}</button>`
    : "";
  const bookmarked = isBookmarked(file.path);
  const bookmarkLabel = bookmarked ? "إزالة من المحفوظات" : "حفظ في المفضلة";
  const className = `file${variant ? ` ${variant}` : ""}${options.studyChecked ? " is-studied" : ""}`;
  const fileName = esc(file.path.split("/").pop());
  return `<div class="${className}" data-file="${esc(file.path)}" data-subject="${subject.id}" data-section="${esc(sectionId)}">
    <div class="file-lead">
      <button class="file-primary" type="button" data-file-primary title="معاينة الملف">
        <span class="file-badge ${badge}">${badge}</span>
        <span class="file-main">
          <span class="file-title" title="${esc(file.original || file.title)}">${highlightText(file.title, tokens)}</span>
          ${file.docTag ? `<span class="doc-tag ${docTagClass(file.docTag)}">${esc(formatDocTagLabel(file.docTag))}</span>` : ""}
          ${options.showOriginal && file.original ? `<span class="file-original" dir="ltr">${highlightText(file.original, tokens)}</span>` : ""}
          <span class="file-sub">
            ${meta ? `<span class="file-meta">${esc(meta)}</span><span class="sep">·</span>` : ""}
            <span dir="ltr">${fmtSize(file.size)}</span>
            <span class="sep">·</span>
            <span dir="ltr">${badge.toUpperCase()}</span>
            <span class="sep hint-sep">·</span>
            <span class="file-hint">معاينة</span>
          </span>
        </span>
      </button>
      ${options.studyKey ? `<label class="study-check file-study"><input type="checkbox" data-study="${esc(options.studyKey)}"${options.studyChecked ? " checked" : ""}><span>تمت المذاكرة</span></label>` : ""}
    </div>
    <div class="file-actions">
      ${infoBtn}
      <button class="act bookmark${bookmarked ? " is-bookmarked" : ""}" type="button" data-bookmark-toggle="${esc(file.path)}" aria-pressed="${bookmarked ? "true" : "false"}" title="${bookmarkLabel}" aria-label="${bookmarkLabel}">★</button>
      ${yt}
      ${run}
      <button class="act preview" type="button" title="معاينة داخل الموقع" aria-label="معاينة">${ICONS.eye}</button>
      <a class="dl-pill" href="${esc(file.path)}" download="${fileName}" aria-label="تحميل ${esc(file.title)}">${ICONS.download}<span>تحميل</span></a>
    </div>
  </div>`;
}

function sectionIdOf(subject, file) {
  const section = subject.sections.find((entry) =>
    entry.files.some((item) => item.path === file.path),
  );
  return section ? section.id : "";
}

function maxLecture(subject) {
  let max = 0;
  for (const file of subjectFiles(subject)) {
    if (Number.isInteger(file.lecture)) max = Math.max(max, file.lecture);
    if (Array.isArray(file.lectureSpan)) {
      for (const lecture of file.lectureSpan) {
        if (Number.isInteger(lecture)) max = Math.max(max, lecture);
      }
    }
  }
  return max;
}

function lectureTotal(subject) {
  return maxLecture(subject);
}

function lectureNoun(count) {
  return count >= 3 && count <= 10 ? "محاضرات" : "محاضرة";
}

function fileAppliesToLecture(file, lecture) {
  return file.lecture === lecture || (Array.isArray(file.lectureSpan) && file.lectureSpan.includes(lecture));
}

function getStudied() {
  const value = store.getJson("hub:studied", {});
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function pomodoroStudyItems(subjectId) {
  const subject = subjectById(subjectId);
  if (!subject) return [];
  const studied = getStudied();
  if (isUnitsSubject(subject)) {
    return trackedUnits(subject).map((unit) => {
      const key = `${subject.id}:${unit.id}`;
      return { key, label: unit.studyLabel || unit.title, studied: Boolean(studied[key]) };
    });
  }
  const total = lectureTotal(subject);
  return Array.from({ length: total }, (_, index) => {
    const lecture = index + 1;
    const key = `${subject.id}:${lecture}`;
    return { key, label: `محاضرة ${lecture}`, studied: Boolean(studied[key]) };
  });
}

function handlePomodoroStudyChanged(subjectId) {
  syncTabSubjectProgress(subjectId);
  refreshReadiness();
  if (state.feature || searchActive() || state.subjectId !== subjectId) return;
  const studied = getStudied();
  viewEl.querySelectorAll(`[data-study^="${CSS.escape(subjectId)}:"]`).forEach((box) => {
    const isStudied = Boolean(studied[box.dataset.study]);
    box.checked = isStudied;
    box
      .closest(".lec-card, .matrix-row, .file")
      ?.classList.toggle("is-studied", isStudied);
  });
  updateStudyProgress(subjectId);
}

const LEC_OPEN_KEY = "hub:lecOpen";

function getLecOpenMap() {
  const value = store.getJson(LEC_OPEN_KEY, {});
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function saveLecOpenMap(map) {
  store.setJson(LEC_OPEN_KEY, map);
}

function resolveInitialLecOpen(subjectId, cardKeys, studiedMap, defaultKeys = cardKeys) {
  const openMap = getLecOpenMap();
  const hasSaved = cardKeys.some((key) =>
    Object.prototype.hasOwnProperty.call(openMap, key),
  );
  if (hasSaved) {
    return new Set(cardKeys.filter((key) => openMap[key] === true));
  }
  const candidates = defaultKeys.length ? defaultKeys : cardKeys;
  const defaultKey =
    candidates.find((key) => !studiedMap[key]) || candidates[candidates.length - 1];
  return new Set(defaultKey ? [defaultKey] : []);
}

function setLecCardOpen(cardEl, open, { persist = true } = {}) {
  if (!cardEl) return;
  cardEl.dataset.open = String(open);
  cardEl.querySelectorAll("[data-lec-toggle]").forEach((btn) => {
    btn.setAttribute("aria-expanded", String(open));
  });
  const bodyEl = cardEl.querySelector(".lec-card-body");
  if (bodyEl) bodyEl.hidden = !open;
  if (persist && cardEl.dataset.lecCard) {
    const openMap = getLecOpenMap();
    openMap[cardEl.dataset.lecCard] = Boolean(open);
    saveLecOpenMap(openMap);
  }
}

function syncBulkLecturesButton() {
  const btn = viewEl.querySelector("[data-lectures-toggle-all]");
  if (!btn) return;
  const cards = [...viewEl.querySelectorAll(".lec-card")];
  if (!cards.length) {
    btn.hidden = true;
    return;
  }
  btn.hidden = false;
  const allOpen = cards.every((card) => card.dataset.open === "true");
  btn.dataset.allOpen = String(allOpen);
  btn.setAttribute("aria-pressed", String(allOpen));
  const label = btn.querySelector("span");
  if (label) label.textContent = allOpen ? "طي كل المحاضرات" : "فتح كل المحاضرات";
}

const BOOKMARKS_KEY = "hub:bookmarks";

function getBookmarks() {
  const value = store.getJson(BOOKMARKS_KEY, {});
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function isBookmarked(filePath) {
  return Boolean(getBookmarks()[filePath]);
}

function toggleBookmark(filePath) {
  if (!filePath) return false;
  const bookmarks = getBookmarks();
  const bookmarked = !bookmarks[filePath];
  if (bookmarked) bookmarks[filePath] = true;
  else delete bookmarks[filePath];
  store.setJson(BOOKMARKS_KEY, bookmarks);
  window.dispatchEvent(
    new CustomEvent("hub:bookmarks-updated", {
      detail: { source: "ui", path: filePath, bookmarked },
    }),
  );
  return bookmarked;
}

function bookmarkedFiles(subject) {
  const bookmarks = getBookmarks();
  const seen = new Set();
  return subjectFiles(subject).filter((file) => {
    if (!bookmarks[file.path] || seen.has(file.path)) return false;
    seen.add(file.path);
    return true;
  });
}

function sectionNameOf(subject, file) {
  const section = subject.sections.find((entry) =>
    entry.files.some((item) => item.path === file.path),
  );
  return section ? section.name : "";
}

function updateStudyProgress(subjectId) {
  syncTabSubjectProgress(subjectId);
  const subject = subjectById(subjectId);
  if (!subject) return;
  const boxes = viewEl.querySelectorAll(`[data-study^="${CSS.escape(subjectId)}:"]`);
  const lectureCount =
    isUnitsSubject(subject) && boxes.length ? boxes.length : lectureTotal(subject);
  let studied = 0;
  boxes.forEach((box) => {
    if (box.checked) studied += 1;
  });
  const percent = lectureCount ? Math.round((studied / lectureCount) * 100) : 0;
  const progress = viewEl.querySelector(`[data-progress="${CSS.escape(subjectId)}"]`);
  if (!progress) return;
  const label = progress.querySelector(".progress-head span");
  const value = progress.querySelector(".progress-head strong");
  const bar = progress.querySelector(".progress span");
  const unitLabel = isUnitsSubject(subject) ? subject.unitNoun || "فصل" : lectureNoun(lectureCount);
  if (label) label.textContent = `تمت مذاكرة ${studied} من ${lectureCount} ${unitLabel}`;
  if (value) value.textContent = `${percent}%`;
  if (bar) bar.style.width = `${percent}%`;
  refreshReadiness();
}

function studyProgressMarkup(subject, studiedCount, totalOverride = null) {
  const lectureCount = totalOverride ?? lectureTotal(subject);
  const percent = lectureCount ? Math.round((studiedCount / lectureCount) * 100) : 0;
  const unitLabel = isUnitsSubject(subject) ? subject.unitNoun || "فصل" : lectureNoun(lectureCount);
  return `<div class="matrix-toolbar" data-progress="${esc(subject.id)}">
      <div class="progress-head"><span>تمت مذاكرة ${studiedCount} من ${lectureCount} ${unitLabel}</span><strong>${percent}%</strong></div>
      <div class="progress"><span style="width:${percent}%"></span></div>
    </div>`;
}

function bookmarkStripMarkup(subject, files) {
  const open = store.get("section:__bookmarks") !== "closed";
  return `<section class="section bookmarks-section" data-section="__bookmarks" data-open="${open}">
    <button class="section-head" type="button" aria-expanded="${open}">
      <span class="section-icon">${ICONS.simple}</span>
      <span class="section-titles">
        <h3>المحفوظات السريعة (${files.length})</h3>
        <span class="en">Quick Bookmarks</span>
      </span>
      <span class="section-badge">${files.length}</span>
      <svg class="chevron" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="section-body">
      ${files
        .map((file) =>
          fileRow(file, subject, sectionIdOf(subject, file), "file-compact", {
            meta: sectionNameOf(subject, file),
          }),
        )
        .join("")}
    </div>
  </section>`;
}

function bookmarksSlotMarkup(subject) {
  const files = bookmarkedFiles(subject);
  return `<div class="bookmarks-slot" data-bookmarks-slot${files.length ? "" : " hidden"}>${
    files.length ? bookmarkStripMarkup(subject, files) : ""
  }</div>`;
}

function refreshBookmarkUI(filePath) {
  const bookmarked = isBookmarked(filePath);
  const label = bookmarked ? "إزالة من المحفوظات" : "حفظ في المفضلة";
  viewEl.querySelectorAll("[data-bookmark-toggle]").forEach((button) => {
    if (button.dataset.bookmarkToggle !== filePath) return;
    button.classList.toggle("is-bookmarked", bookmarked);
    button.setAttribute("aria-pressed", bookmarked ? "true" : "false");
    button.title = label;
    button.setAttribute("aria-label", label);
  });
  const slot = viewEl.querySelector("[data-bookmarks-slot]");
  const subject = subjectById(state.subjectId);
  if (slot && subject) {
    const files = bookmarkedFiles(subject);
    slot.hidden = files.length === 0;
    slot.innerHTML = files.length ? bookmarkStripMarkup(subject, files) : "";
  }
}

function parseYouTubeTime(value) {
  const text = String(value ?? "").trim().toLowerCase();
  if (!text) return 0;
  if (/^\d+$/.test(text)) return Number(text);
  const match = text.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
  if (!match) return 0;
  return Number(match[1] || 0) * 3600 + Number(match[2] || 0) * 60 + Number(match[3] || 0);
}

function formatYouTubeTimestamp(value) {
  const seconds = parseYouTubeTime(value);
  if (!seconds) return "0:00";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = String(seconds % 60).padStart(2, "0");
  return hours
    ? `${hours}:${String(minutes).padStart(2, "0")}:${rest}`
    : `${minutes}:${rest}`;
}

function parseYouTubeUrl(url) {
  const raw = String(url || "").trim();
  if (!raw) return null;
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    return null;
  }
  const host = parsed.hostname.replace(/^www\./i, "").toLowerCase();
  let videoId = "";
  if (host === "youtu.be") {
    videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
  } else if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "music.youtube.com"
  ) {
    if (parsed.pathname === "/watch") videoId = parsed.searchParams.get("v") || "";
    else if (parsed.pathname.startsWith("/shorts/")) videoId = parsed.pathname.split("/")[2] || "";
    else if (parsed.pathname.startsWith("/embed/")) videoId = parsed.pathname.split("/")[2] || "";
  }
  if (!videoId) return null;
  return {
    videoId,
    startSeconds: parseYouTubeTime(parsed.searchParams.get("t") || ""),
  };
}

function buildYouTubeTimestampUrl(baseUrl, t) {
  const raw = String(baseUrl || "");
  const seconds = parseYouTubeTime(t);
  try {
    const parsed = new URL(raw);
    if (seconds > 0) parsed.searchParams.set("t", `${seconds}s`);
    else parsed.searchParams.delete("t");
    return parsed.toString();
  } catch {
    return raw;
  }
}

function buildYouTubeEmbedUrl(videoId, startSeconds = 0) {
  const params = new URLSearchParams({ autoplay: "1", rel: "0" });
  if (startSeconds > 0) params.set("start", String(startSeconds));
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
}

function collectYouTubeLinks(meta, subject) {
  const links = [];
  const push = (url, title, chapters, group) => {
    const clean = String(url || "").trim();
    if (!clean) return;
    links.push({
      url: clean,
      title: String(title || "").trim() || "شرح المادة",
      group: group === "sections" ? "sections" : "lectures",
      chapters: Array.isArray(chapters)
        ? chapters.filter((chapter) => chapter && chapter.label && chapter.t)
        : [],
    });
  };
  if (Array.isArray(meta?.youtubeLinks)) {
    for (const link of meta.youtubeLinks) push(link?.url, link?.title, link?.chapters, link?.group);
  }
  if (meta?.youtube) push(meta.youtube, meta.youtubeTitle, null, meta.youtubeGroup);
  else if (!links.length && subject?.youtube) push(subject.youtube, null, null, "lectures");
  return links;
}

function renderLinkCircleCard(subject, { ytItems = [], extItems = [], triggerLabel, triggerIcon, isYtOrb = false, inlineClass = "" }) {
  const totalCount = ytItems.length + extItems.length;
  if (!totalCount) return "";

  const ytHtml = ytItems
    .map((link) => {
      const parsed = parseYouTubeUrl(link.url);
      const chapters = link.chapters
        .map(
          (chapter) =>
            `<a class="yt-chapter-chip" href="${esc(buildYouTubeTimestampUrl(link.url, chapter.t))}" target="_blank" rel="noopener">▶ ${esc(formatYouTubeTimestamp(chapter.t))} · ${esc(chapter.label)}</a>`,
        )
        .join("");
      return `<div class="slb-pill">
        <span class="slb-title">${esc(link.title)}</span>
        <div class="slb-btns">
          <a class="circle-icon-btn yt-circle" href="${esc(link.url)}" target="_blank" rel="noopener" title="مشاهدة على يوتيوب — ${esc(link.title)}" aria-label="مشاهدة على يوتيوب">${ICONS.youtube}</a>
          ${
            parsed
              ? `<button class="circle-icon-btn play-circle" type="button" data-yt-embed="${esc(parsed.videoId)}" data-yt-start="${parsed.startSeconds}" data-yt-title="${esc(link.title)}" title="تشغيل هنا — ${esc(link.title)}" aria-label="تشغيل هنا">${ICONS.play}</button>`
              : ""
          }
        </div>
        ${chapters ? `<div class="yt-chapters">${chapters}</div>` : ""}
      </div>`;
    })
    .join("");

  const extHtml = extItems
    .map((link) => {
      const title = String(link.title || "").trim() || "فتح الرابط";
      const url = String(link.url).trim();
      return `<div class="slb-pill">
        <span class="slb-title">${esc(title)}</span>
        <div class="slb-btns">
          <a class="circle-icon-btn ext-circle" href="${esc(url)}" target="_blank" rel="noopener" title="${esc(title)}" aria-label="${esc(title)}">${ICONS.external}</a>
        </div>
      </div>`;
    })
    .join("");

  return `<details class="links-circle-card${inlineClass ? ` ${inlineClass}` : ""}" style="--accent:${subject.accent}">
    <summary class="links-circle-trigger" title="${esc(triggerLabel)}" aria-label="${esc(triggerLabel)}">
      <span class="links-circle-orb${isYtOrb ? " is-yt" : ""}">
        ${triggerIcon}
        ${totalCount > 1 ? `<span class="links-circle-count">${totalCount}</span>` : ""}
      </span>
      <span class="links-circle-label">${esc(triggerLabel)}</span>
      <span class="ci-summary-chevron" aria-hidden="true">▾</span>
    </summary>
    <div class="links-circle-tray">
      ${extHtml}
      ${ytHtml}
    </div>
  </details>`;
}

function renderSubjectLinksBox(subject) {
  const meta = state.schedule?.coursesMeta?.[subject.id];
  const ytLinks = collectYouTubeLinks(meta, subject);
  const extLinks = Array.isArray(meta?.links)
    ? meta.links.filter((l) => l && /^https?:\/\//i.test(String(l.url || "").trim()))
    : [];
  if (!ytLinks.length && !extLinks.length) return "";

  const lecYt = ytLinks.filter((l) => l.group !== "sections");
  const lecExt = extLinks.filter((l) => l.group !== "sections");
  const secYt = ytLinks.filter((l) => l.group === "sections");
  const secExt = extLinks.filter((l) => l.group === "sections");

  if (secYt.length || secExt.length) {
    const lecturesCard = renderLinkCircleCard(subject, {
      ytItems: lecYt,
      extItems: lecExt,
      triggerLabel: "شرح المادة (محاضرات)",
      triggerIcon: lecYt.length ? ICONS.youtube : ICONS.external,
      isYtOrb: lecYt.length > 0,
    });
    const sectionsCard = renderLinkCircleCard(subject, {
      ytItems: secYt,
      extItems: secExt,
      triggerLabel: "شرح المادة (سكاشن)",
      triggerIcon: secYt.length ? ICONS.youtube : ICONS.science,
      isYtOrb: secYt.length > 0,
    });
    return `<div class="ci-links-split">${lecturesCard}${sectionsCard}</div>`;
  }

  return renderLinkCircleCard(subject, {
    ytItems: ytLinks,
    extItems: extLinks,
    triggerLabel: ytLinks.length ? "شرح المادة" : "روابط المادة",
    triggerIcon: ytLinks.length ? ICONS.youtube : ICONS.external,
    isYtOrb: ytLinks.length > 0,
    inlineClass: "ci-links-inline",
  });
}

function getFinalExamRows(schedule = state.schedule, now = getCountdownNow()) {
  const exams = Array.isArray(schedule?.finalExams) ? schedule.finalExams : [];
  if (!exams.length) return [];
  const meta = schedule?.finalExamsMeta || {};
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const sorted = [...exams].sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));

  let foundNext = false;
  return sorted.map((exam) => {
    const subject = subjectById(exam.subjectId);
    const courseMeta = schedule?.coursesMeta?.[exam.subjectId] || null;
    const examDate = parseDateParts(exam.date);
    const validDate = !Number.isNaN(examDate.getTime());
    const days = validDate ? daysBetweenDates(todayMid, examDate) : null;
    const isPast = days !== null && days < 0;
    const isToday = days === 0;
    let isNext = false;
    if (!isPast && !foundNext) {
      isNext = true;
      foundNext = true;
    }

    let statusClass = "is-upcoming";
    let statusLabel = "قادم";
    if (isPast) {
      statusClass = "is-past";
      statusLabel = "انتهى";
    } else if (isToday) {
      statusClass = "is-today";
      statusLabel = "اليوم";
    } else if (days !== null) {
      statusClass = isNext ? "is-next" : "is-upcoming";
      statusLabel = formatCountdownDaysAr(days);
    }

    return {
      ...exam,
      subject,
      accent: subject?.accent || "#4e8d9c",
      code: courseMeta?.code || "",
      title: exam.subjectName || subject?.nameAr || exam.subjectId,
      dateLabel: validDate ? formatDateShort(exam.date) : String(exam.date || ""),
      timeLabel: exam.timeLabel || meta.timeLabel || "2:30 – 4:30 م",
      locationLabel: exam.location || meta.location || "مراكز الاختبارات الإلكترونية",
      days,
      isPast,
      isToday,
      isNext,
      statusClass,
      statusLabel,
    };
  });
}

function renderCourseInfo(subject) {
  const meta = state.schedule?.coursesMeta?.[subject.id];
  if (!meta) return "";
  const instructors = sectionInstructors(subject.id);
  const examRow = getFinalExamRows().find((row) => row.subjectId === subject.id) || null;
  const examSummaryBadge = examRow
    ? `<span class="ci-summary-exam">${esc(examRow.day ? `${examRow.day} · ` : "")}${esc(examRow.dateLabel)}</span>`
    : "";
  const examInfoItem = examRow
    ? `<div class="ci-item ci-item-exam">
        <span class="ci-label">امتحان الفاينل</span>
        <strong>${esc(examRow.day ? `${examRow.day} ` : "")}${esc(examRow.dateLabel)} · <bdi dir="ltr">${esc(examRow.timeLabel)}</bdi></strong>
        <span class="ci-exam-sub">${esc(examRow.locationLabel)} · <span class="ci-exam-status ${esc(examRow.statusClass)}">${esc(examRow.statusLabel)}</span></span>
      </div>`
    : meta.examDate
      ? `<div class="ci-item ci-item-exam">
          <span class="ci-label">امتحان الفاينل</span>
          <strong>${esc(meta.examDay ? `${meta.examDay} ` : "")}${esc(formatDateShort(meta.examDate))}${meta.examTime ? ` · <bdi dir="ltr">${esc(meta.examTime)}</bdi>` : ""}</strong>
          ${meta.examLocation ? `<span class="ci-exam-sub">${esc(meta.examLocation)}</span>` : ""}
        </div>`
      : "";
  return `<details class="course-info-card" id="sec-course-info" data-spy-section="course-info" data-spy-label="معلومات المادة | فيديوهات شرح" style="--accent:${subject.accent}">
    <summary class="course-info-summary">
      <span class="ci-summary-title">معلومات المادة | فيديوهات شرح</span>
      ${examSummaryBadge}
      <span class="ci-summary-chevron" aria-hidden="true">▾</span>
    </summary>
    <div class="course-info">
      <div class="ci-item"><span class="ci-label">الدكتور</span><strong>${esc((meta.doctors || []).join("، ") || "غير محدد")}</strong></div>
      <div class="ci-item"><span class="ci-label">معيد سكشنك (${esc(state.section)})</span><strong>${esc(instructors || "غير محدد")}</strong></div>
      ${examInfoItem}
      ${renderSubjectLinksBox(subject)}
    </div>
  </details>`;
}

function renderFinalBlueprint(subject) {
  const blueprint = state.schedule?.coursesMeta?.[subject.id]?.finalBlueprint;
  const chapters = Array.isArray(blueprint?.chapters) ? blueprint.chapters : [];
  if (!chapters.length) return "";

  const savedBlueprint = store.get(`blueprint:${subject.id}`);
  const isOpen =
    savedBlueprint === "open"
      ? true
      : savedBlueprint === "closed"
        ? false
        : typeof window !== "undefined"
          ? window.innerWidth > 720
          : true;
  const mcqOnlyCount = chapters.filter((ch) => ch.format === "mcq").length;
  const essayCount = chapters.filter((ch) => ch.format === "mcq-essay").length;
  const lawsCount = chapters.filter((ch) => ch.format === "laws").length;

  const statsPills = [
    mcqOnlyCount ? `<span class="exam-format-pill is-mcq">${mcqOnlyCount} فصول MCQ</span>` : "",
    lawsCount ? `<span class="exam-format-pill is-laws">${lawsCount} قوانين</span>` : "",
    essayCount ? `<span class="exam-format-pill is-mcq-essay">${essayCount} MCQ + مقالي</span>` : "",
  ]
    .filter(Boolean)
    .join("");

  const itemsHtml = chapters
    .map((ch) => {
      const format = ch.format || "mcq";
      const topics = Array.isArray(ch.topics) ? ch.topics.filter(Boolean) : [];
      const topicsHtml = topics.length
        ? `<div class="fb-topics" dir="ltr">${topics
            .map((topic) => `<span class="fb-topic-chip">${esc(topic)}</span>`)
            .join("")}</div>`
        : "";
      const lecLinkHtml = Number.isInteger(ch.lecture)
        ? `<a class="fb-lec-link" href="#${esc(subject.id)}/lec-${ch.lecture}">محاضرة ${ch.lecture}</a>`
        : "";

      return `<div class="fb-item is-${esc(format)}">
        <div class="fb-item-top">
          <span class="fb-ch-badge" dir="ltr">Ch ${esc(ch.chapter)}</span>
          <span class="exam-format-pill is-${esc(format)}">${esc(ch.badge || "")}</span>
          ${lecLinkHtml}
        </div>
        ${ch.summary ? `<p class="fb-summary">${esc(ch.summary)}</p>` : ""}
        ${topicsHtml}
      </div>`;
    })
    .join("");

  return `<details class="final-blueprint-card" id="sec-final-blueprint" data-section="final-blueprint" data-blueprint-subject="${esc(subject.id)}" data-spy-section="final-blueprint" data-spy-label="توزيع الفاينل" style="--accent:${subject.accent}"${isOpen ? " open" : ""}>
    <summary class="final-blueprint-summary">
      <span class="fb-summary-icon">${ICONS.bolt}</span>
      <span class="fb-summary-text">
        <strong>${esc(blueprint.title || "شكل وتوزيع امتحان الفاينل")}</strong>
        ${blueprint.source ? `<span class="fb-summary-sub">${esc(blueprint.source)}</span>` : ""}
      </span>
      <span class="fb-summary-stats">${statsPills}</span>
      <span class="ci-summary-chevron" aria-hidden="true">▾</span>
    </summary>
    <div class="final-blueprint-body">
      <div class="fb-grid">${itemsHtml}</div>
    </div>
  </details>`;
}

function renderReviewBlock(subject, files, { forceOpen = false } = {}) {
  const practiceHref = `#practice/${esc(subject.id)}`;
  const reviewSection = subject.sections?.find(isReviewSection);
  const open = forceOpen || store.get("section:review") !== "closed";
  const examCount = getSubjectExamFiles(subject).length;
  const examsBannerHtml = examCount
    ? `<div class="review-exams-banner">
        <span class="review-exams-banner-copy">${ICONS.revision}<span>امتحانات ${esc(subject.nameAr)} السابقة (${examCount} ملف) في تبويب مراجعة الامتحانات بدون تكرار</span></span>
        <a class="btn btn-sm btn-primary" href="#exams/${esc(subject.id)}">فتح امتحانات المادة</a>
      </div>`
    : "";
  return `<section class="section review-block" id="sec-review" data-section="review" data-open="${open}" data-spy-section="review" data-spy-label="المراجعات والملفات الشاملة">
    <div class="section-head review-head">
      <button class="review-head-toggle" type="button" aria-expanded="${open}">
        <span class="section-icon">${ICONS.revision}</span>
        <span class="section-titles">
          <h3>المراجعات والملفات الشاملة</h3>
          <span class="en">${reviewSection?.nameEn ? `${esc(reviewSection.nameEn)} · ` : ""}${files.length} ملف</span>
        </span>
        <svg class="chevron" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <a class="btn btn-sm" href="${practiceHref}">${ICONS.question}<span>اختبر نفسك</span></a>
    </div>
    <div class="section-body review-body">
      ${examsBannerHtml}
      ${
        files.length
          ? `<div class="review-grid">${files
              .map((file) => fileRow(file, subject, sectionIdOf(subject, file)))
              .join("")}</div>`
          : `<p class="review-empty">لا توجد ملفات مراجعة لهذه المادة بعد.</p>`
      }
    </div>
  </section>`;
}

function countSectionLinks(section) {
  const links = Array.isArray(section?.links) ? section.links : [];
  let total = 0;
  for (const link of links) {
    if (!link || !/^https?:\/\//i.test(String(link.url || "").trim())) continue;
    total += 1;
    const complements = Array.isArray(link.complements) ? link.complements : [];
    for (const item of complements) {
      if (item && /^https?:\/\//i.test(String(item.url || "").trim())) total += 1;
    }
  }
  return total;
}

function renderSectionLinksMarkup(links, subject) {
  const validLinks = Array.isArray(links)
    ? links.filter((link) => link && /^https?:\/\//i.test(String(link.url || "").trim()))
    : [];
  if (!validLinks.length) return "";

  const bundlesHtml = validLinks
    .map((link) => {
      const url = String(link.url).trim();
      const title = String(link.title || "").trim() || "رابط السكاشن";
      const subtitle = String(link.subtitle || "").trim();
      const isDrive = link.kind === "drive" || /drive\.google\.com/i.test(url);
      const badgeLabel = isDrive ? "Google Drive" : "رابط خارجي";
      const iconHtml = isDrive ? ICONS.folder : ICONS.external;
      const openLabel = isDrive ? "فتح Drive" : "فتح الرابط";
      const complements = Array.isArray(link.complements)
        ? link.complements.filter((item) => item && /^https?:\/\//i.test(String(item.url || "").trim()))
        : [];

      const videosHtml = complements.length
        ? `<div class="section-resource-videos">
            <div class="section-resource-videos-head">
              ${ICONS.youtube}
              <span>شروحات فيديو مكملة لملفات السكاشن</span>
            </div>
            <div class="section-resource-video-list">
              ${complements
                .map((video) => {
                  const vUrl = String(video.url).trim();
                  const vTitle = String(video.title || "").trim() || "فيديو شرح";
                  const vDesc = String(video.description || "").trim();
                  const parsed = parseYouTubeUrl(vUrl);
                  return `<div class="section-resource-video-row">
                    <div class="section-resource-video-info">
                      <span class="section-resource-video-badge">YouTube</span>
                      <div class="section-resource-video-text">
                        <strong class="section-resource-video-title">${esc(vTitle)}</strong>
                        ${vDesc ? `<span class="section-resource-video-desc">${esc(vDesc)}</span>` : ""}
                      </div>
                    </div>
                    <div class="section-resource-video-actions">
                      ${
                        parsed
                          ? `<button class="circle-icon-btn play-circle" type="button" data-yt-embed="${esc(parsed.videoId)}" data-yt-start="${parsed.startSeconds}" data-yt-title="${esc(vTitle)}" title="تشغيل هنا — ${esc(vTitle)}" aria-label="تشغيل هنا — ${esc(vTitle)}">${ICONS.play}</button>`
                          : ""
                      }
                      <a class="circle-icon-btn yt-circle" href="${esc(vUrl)}" target="_blank" rel="noopener" title="مشاهدة على يوتيوب — ${esc(vTitle)}" aria-label="مشاهدة على يوتيوب — ${esc(vTitle)}">${ICONS.youtube}</a>
                    </div>
                  </div>`;
                })
                .join("")}
            </div>
          </div>`
        : "";

      return `<div class="section-resource-bundle" style="--accent:${subject.accent}">
        <div class="section-resource-primary">
          <div class="section-resource-lead">
            <span class="section-resource-icon${isDrive ? " is-drive" : ""}">${iconHtml}</span>
            <div class="section-resource-meta">
              <div class="section-resource-title-row">
                <strong class="section-resource-title">${esc(title)}</strong>
                <span class="section-resource-badge" dir="ltr">${esc(badgeLabel)}</span>
              </div>
              ${subtitle ? `<span class="section-resource-subtitle">${esc(subtitle)}</span>` : ""}
            </div>
          </div>
          <a class="btn btn-sm section-resource-open" href="${esc(url)}" target="_blank" rel="noopener">
            ${ICONS.external}
            <span>${esc(openLabel)}</span>
          </a>
        </div>
        ${videosHtml}
      </div>`;
    })
    .join("");

  return `<div class="section-links-group">${bundlesHtml}</div>`;
}

function renderSectionsBlock(subject, files, { forceOpen = false, showEmpty = false } = {}) {
  const sectionsSection = subject.sections?.find(isSectionsSection);
  const sectionLinks = Array.isArray(sectionsSection?.links) ? sectionsSection.links : [];
  const linksCount = countSectionLinks(sectionsSection);
  const fileList = Array.isArray(files) ? files : [];
  if (!fileList.length && !linksCount) {
    if (!showEmpty) return "";
    return `<div class="empty">${ICONS.science}<strong>لا توجد ملفات سكاشن لهذه المادة حالياً</strong><span>ستظهر ملفات السكاشن والعملي هنا فور إضافتها.</span></div>`;
  }
  const open = forceOpen || store.get("section:sections") !== "closed";
  const countParts = [];
  if (fileList.length) countParts.push(`${fileList.length} ملف`);
  if (linksCount) countParts.push(`${linksCount} روابط`);
  const totalCount = fileList.length + linksCount;
  const linksHtml = renderSectionLinksMarkup(sectionLinks, subject);
  const guideBannerHtml = fileList.length
    ? `<div class="sections-guide-bar">
        <span class="sections-guide-copy">${ICONS.summary}<span>ملخصات السكاشن والعملي بالتعريفات والأكواد وجداول المقارنة</span></span>
        <a class="btn btn-sm btn-primary sections-guide-cta" href="#guides/${esc(subject.id)}/sections">افتح ملخص السكاشن</a>
      </div>`
    : "";
  const filesHtml = fileList.length
    ? `<div class="review-grid">${fileList
        .map((file) => fileRow(file, subject, sectionIdOf(subject, file)))
        .join("")}</div>`
    : "";
  return `<section class="section sections-block" id="sec-sections" data-section="sections" data-open="${open}" data-spy-section="sections" data-spy-label="السكاشن والعملي">
    <button class="section-head" type="button" aria-expanded="${open}">
      <span class="section-icon">${ICONS.science}</span>
      <span class="section-titles">
        <h3>السكاشن والعملي</h3>
        <span class="en">${sectionsSection?.nameEn ? `${esc(sectionsSection.nameEn)} · ` : ""}${esc(countParts.join(" · "))}</span>
      </span>
      <span class="section-badge">${totalCount}</span>
      <svg class="chevron" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <div class="section-body">
      ${guideBannerHtml}
      ${linksHtml}
      ${filesHtml}
    </div>
  </section>`;
}

function renderMatrixSlot(files, subject) {
  if (!files.length) return `<span class="cell-empty">غير متاح حالياً</span>`;
  return `<div class="cell-files">${files
    .map((file) => fileRow(file, subject, sectionIdOf(subject, file), "file-compact"))
    .join("")}</div>`;
}

function renderLectureCard({
  cardKey,
  domId,
  badge,
  title,
  sub = "",
  doctor = "",
  studied = false,
  studyHtml = "",
  open = false,
  columns,
  subject,
  dataAttrs = "",
}) {
  const pills =
    columns
      .filter((col) => col.files.length)
      .map(
        (col) =>
          `<span class="lec-slot-pill" data-slot-kind="${esc(col.key)}">${esc(col.label)} <b>${col.files.length}</b></span>`,
      )
      .join("") || `<span class="lec-slot-pill is-empty">لا توجد ملفات بعد</span>`;

  const slots = columns
    .map(
      (col) => `<div class="lec-slot${col.files.length ? "" : " is-empty"}" data-slot="${esc(col.key)}">
        <div class="lec-slot-head">${col.icon}<span>${esc(col.label)}</span>${col.files.length ? `<span class="lec-slot-count">${col.files.length}</span>` : ""}</div>
        ${renderMatrixSlot(col.files, subject)}
      </div>`,
    )
    .join("");

  return `<div class="lec-card${studied ? " is-studied" : ""}" data-lec-card="${esc(cardKey)}" ${dataAttrs} data-open="${open}" style="--accent:${subject.accent}">
    <div class="lec-card-head">
      <button class="lec-card-toggle" type="button" data-lec-toggle aria-expanded="${open}" aria-controls="${esc(domId)}" aria-label="${esc(title)}">
        <span class="lec-number">${esc(badge)}</span>
        <span class="lec-head-main">
          <span class="lec-title">${esc(title)}</span>
          ${doctor ? `<span class="lec-doctor-badge">${esc(doctor)}</span>` : ""}
          ${sub ? `<span class="lec-sub" dir="ltr">${esc(sub)}</span>` : ""}
          <span class="lec-slot-pills">${pills}</span>
        </span>
      </button>
      <div class="lec-head-end">
        ${studyHtml}
        <button class="lec-chevron-btn" type="button" data-lec-toggle aria-expanded="${open}" aria-controls="${esc(domId)}" aria-label="فتح أو طي المحاضرة">
          <svg class="lec-chevron" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
    </div>
    <div class="lec-card-body" id="${esc(domId)}"${open ? "" : " hidden"}>
      <div class="lec-slots lec-slots-${columns.length}">${slots}</div>
    </div>
  </div>`;
}

function renderMatrix(subject, activeTab = "lectures") {
  const files = subjectFiles(subject);
  const lectureCount = lectureTotal(subject);
  const reviewSection = subject.sections.find(isReviewSection);
  const allReviewPaths = (reviewSection?.files || []).map((file) => file.path);
  const reviewFiles = getSubjectReviewFiles(subject);
  const reviewSet = new Set(allReviewPaths);
  const sectionsSection = subject.sections.find(isSectionsSection);
  const sectionsFiles = [];
  const seenSections = new Set();
  for (const file of sectionsSection?.files || []) {
    if (seenSections.has(file.path)) continue;
    seenSections.add(file.path);
    sectionsFiles.push(file);
  }
  if (activeTab === "sections") {
    return renderSectionsBlock(subject, sectionsFiles, { forceOpen: true, showEmpty: true });
  }
  if (activeTab === "review") {
    return renderReviewBlock(subject, reviewFiles, { forceOpen: true });
  }
  const sectionsSet = new Set(sectionsFiles.map((file) => file.path));
  const extraFiles = files.filter(
    (file) =>
      !reviewSet.has(file.path) &&
      !sectionsSet.has(file.path) &&
      !isExamRevisionFile(file) &&
      !Number.isInteger(file.lecture) &&
      !(Array.isArray(file.lectureSpan) && file.lectureSpan.length),
  );
  const studiedMap = getStudied();
  let studiedCount = 0;
  const cardKeys = Array.from({ length: lectureCount }, (_, index) => `${subject.id}:${index + 1}`);
  const openSet = resolveInitialLecOpen(subject.id, cardKeys, studiedMap);
  const columns = [
    { key: "lecture", label: "المحاضرة", icon: ICONS.lecture },
    { key: "summary", label: "الملخص", icon: ICONS.summary },
    { key: "questions", label: "الأسئلة", icon: ICONS.question },
    { key: "solution", label: "الحل", icon: ICONS.check },
  ];
  const cards = [];

  for (let lecture = 1; lecture <= lectureCount; lecture += 1) {
    const lectureFiles = files.filter((file) => fileAppliesToLecture(file, lecture));
    const key = `${subject.id}:${lecture}`;
    const studied = Boolean(studiedMap[key]);
    if (studied) studiedCount += 1;
    const slots = {
      lecture: lectureFiles.filter((file) => file.kind === "lecture"),
      summary: lectureFiles.filter((file) => file.kind === "summary"),
      questions: lectureFiles.filter((file) => file.kind === "questions"),
      solution: lectureFiles.filter((file) => file.kind === "solution"),
    };
    cards.push(
      renderLectureCard({
        cardKey: key,
        domId: `lec-card-${subject.id}-${lecture}`,
        badge: String(lecture),
        title: `محاضرة ${lecture}`,
        studied,
        studyHtml: `<label class="study-check"><input type="checkbox" data-study="${esc(key)}"${studied ? " checked" : ""}><span>تمت المذاكرة</span></label>`,
        open: openSet.has(key),
        columns: columns.map((col) => ({ ...col, files: slots[col.key] })),
        subject,
        dataAttrs: `data-lecture="${lecture}"`,
      }),
    );
  }

  const table = lectureCount
    ? `<div class="lec-list" id="sec-matrix" data-spy-section="matrix" data-spy-label="جدول المحاضرات">
        ${cards.join("")}
      </div>`
    : `<div class="empty">${ICONS.lecture}<strong>لا توجد محاضرات مفهرسة</strong><span>لم يتم العثور على ملفات محاضرات مرقمة لهذه المادة.</span></div>`;
  const extraOpen = store.get("section:extra") !== "closed";
  const extraSection = extraFiles.length
    ? `<section class="section matrix-extra" id="sec-extra" data-section="extra" data-spy-section="extra" data-spy-label="مراجع وملفات إضافية" data-open="${extraOpen}">
        <button class="section-head" type="button" aria-expanded="${extraOpen}">
          <span class="section-icon">${ICONS.file}</span>
          <span class="section-titles"><h3>مراجع وملفات إضافية</h3><span class="en">Reference Files</span></span>
          <span class="section-badge">${extraFiles.length}</span>
          <svg class="chevron" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="section-body">${extraFiles
          .map((file) => fileRow(file, subject, sectionIdOf(subject, file)))
          .join("")}</div>
      </section>`
    : "";

  return `${studyProgressMarkup(subject, studiedCount)}
    ${table}
    ${extraSection}`;
}

function sectionMarkup(section, rows, open, countOverride = null) {
  const badgeCount = (countOverride !== null ? countOverride : (section.files?.length || 0)) + countSectionLinks(section);
  return `<section class="section" data-section="${section.id}" data-open="${open}">
        <button class="section-head" type="button" aria-expanded="${open}">
          <span class="section-icon">${ICONS[sectionIconKey(section)]}</span>
          <span class="section-titles">
            <h3>${esc(section.name)}${section.important ? ' <span class="important-badge">★ مهمة</span>' : ""}</h3>
            <span class="en">${esc(section.nameEn)}</span>
          </span>
          <span class="section-badge">${badgeCount}</span>
          <svg class="chevron" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="section-body">
          ${rows}
        </div>
      </section>`;
}

function renderClassicSections(subject) {
  const studiedMap = getStudied();
  const seenLectures = new Set();
  let studiedCount = 0;
  const examCount = getSubjectExamFiles(subject).length;
  const sections = subject.sections
    .filter((section) => {
      if (isReviewSection(section)) {
        const nonExam = (section.files || []).filter((file) => !isExamRevisionFile(file));
        return nonExam.length > 0 || examCount > 0 || countSectionLinks(section) > 0;
      }
      return section.files?.length || countSectionLinks(section) > 0;
    })
    .map((section) => {
      const open = store.get(`section:${section.id}`) !== "closed";
      const linksHtml = renderSectionLinksMarkup(section.links, subject);
      const sectionFilesList = isReviewSection(section)
        ? (section.files || []).filter((file) => !isExamRevisionFile(file))
        : (section.files || []);
      const examsBannerHtml =
        isReviewSection(section) && examCount > 0
          ? `<div class="review-exams-banner">
              <span class="review-exams-banner-copy">${ICONS.revision}<span>امتحانات ${esc(subject.nameAr)} السابقة (${examCount} ملف) في تبويب مراجعة الامتحانات بدون تكرار</span></span>
              <a class="btn btn-sm btn-primary" href="#exams/${esc(subject.id)}">فتح امتحانات المادة</a>
            </div>`
          : "";
      const rows = sectionFilesList
        .map((file) => {
          const options = {};
          if (Number.isInteger(file.lecture) && !seenLectures.has(file.lecture)) {
            seenLectures.add(file.lecture);
            const key = `${subject.id}:${file.lecture}`;
            const checked = Boolean(studiedMap[key]);
            if (checked) studiedCount += 1;
            options.studyKey = key;
            options.studyChecked = checked;
          }
          return fileRow(file, subject, section.id, "", options);
        })
        .join("");
      return sectionMarkup(section, `${examsBannerHtml}${linksHtml}${rows}`, open, sectionFilesList.length);
    })
    .join("");
  return `${studyProgressMarkup(subject, studiedCount)}${sections}`;
}

function renderNetworksUnitTable(subject, section, units, colLabels, studiedMap, onStudied, openSet) {
  if (!section) return "";
  const columns = [
    { key: "book", label: colLabels[1], icon: ICONS.book },
    { key: "summary", label: colLabels[2], icon: ICONS.summary },
    { key: "qa", label: colLabels[3], icon: ICONS.question },
  ];
  const cards = units
    .map((unit) => {
      const unitFiles = section.files.filter((file) => file.unit === unit.id);
      if (!unitFiles.length) return "";
      const slots = {
        book: unitFiles.filter((f) => f.slot === "book"),
        summary: unitFiles.filter((f) => f.slot === "summary"),
        qa: unitFiles.filter((f) => f.slot === "qa"),
      };
      const key = `${subject.id}:${unit.id}`;
      const studied = Boolean(studiedMap[key]);
      if (studied && unit.trackStudy) onStudied();
      const studyHtml = unit.trackStudy
        ? `<label class="study-check"><input type="checkbox" data-study="${esc(key)}"${studied ? " checked" : ""}><span>تمت المذاكرة</span></label>`
        : "";
      return renderLectureCard({
        cardKey: key,
        domId: `lec-card-${subject.id}-${unit.id}`,
        badge: unit.badge,
        title: unit.title,
        sub: unit.sub,
        doctor: unit.doctor || "",
        studied: unit.trackStudy && studied,
        studyHtml,
        open: Boolean(openSet?.has(key)),
        columns: columns.map((col) => ({ ...col, files: slots[col.key] })),
        subject,
        dataAttrs: `data-unit="${esc(unit.id)}"`,
      });
    })
    .filter(Boolean)
    .join("");

  if (!cards) return "";
  return `<div class="lec-list net-lec-list">${cards}</div>`;
}

function renderUnitsHub(subject, activeTab = "lectures") {
  const byId = new Map((subject.sections || []).map((sec) => [sec.id, sec]));
  const tracks = Array.isArray(subject.tracks) ? subject.tracks : [];
  const reviewFiles = getSubjectReviewFiles(subject);
  const sectionsSec = subject.sections?.find(isSectionsSection);
  const sectionsFiles = sectionsSec?.files || [];
  if (activeTab === "sections") {
    return renderSectionsBlock(subject, sectionsFiles, { forceOpen: true, showEmpty: true });
  }
  if (activeTab === "review") {
    return renderReviewBlock(subject, reviewFiles, { forceOpen: true });
  }

  const studiedMap = getStudied();
  let studiedCount = 0;
  const countStudied = () => {
    studiedCount += 1;
  };

  const allUnits = tracks.flatMap((track) => (Array.isArray(track.units) ? track.units : []));
  const allUnitKeys = allUnits.map((unit) => `${subject.id}:${unit.id}`);
  const trackedUnitKeys = allUnits
    .filter((unit) => unit.trackStudy)
    .map((unit) => `${subject.id}:${unit.id}`);
  const openSet = resolveInitialLecOpen(subject.id, allUnitKeys, studiedMap, trackedUnitKeys);

  const tracksHtml = tracks
    .map((track) => {
      const trackSection = byId.get(track.sectionId);
      const bookSection = track.bookSectionId ? byId.get(track.bookSectionId) : null;
      const units = Array.isArray(track.units) ? track.units : [];
      const colLabels = Array.isArray(track.colLabels) && track.colLabels.length >= 4
        ? track.colLabels
        : ["الوحدة", "المرجع", "الملخص", "الأسئلة والحل"];
      const tableHtml = renderNetworksUnitTable(
        subject,
        trackSection,
        units,
        colLabels,
        studiedMap,
        countStudied,
        openSet,
      );
      const savedTrack = store.get(`section:${track.id}`);
      const trackOpen = savedTrack !== null ? savedTrack !== "closed" : !track.defaultCollapsed;
      const iconHtml = ICONS[track.icon] || ICONS.lecture;
      return `<section class="section net-track" id="sec-${esc(track.spyId || track.id)}" data-section="${esc(track.id)}" data-open="${trackOpen}" data-spy-section="${esc(track.spyId || track.id)}" data-spy-label="${esc(track.spyLabel || track.title)}">
        <button class="section-head" type="button" aria-expanded="${trackOpen}">
          <span class="section-icon">${iconHtml}</span>
          <span class="section-titles">
            <h3>${esc(track.title)}</h3>
            ${track.sub ? `<span class="en">${esc(track.sub)}</span>` : ""}
          </span>
          <svg class="chevron" viewBox="0 0 24 24" fill="none"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
        <div class="section-body net-track-body">
          ${
            bookSection?.files?.length
              ? `<div class="net-book-strip">${bookSection.files
                  .map((f) => fileRow(f, subject, bookSection.id, "file-compact"))
                  .join("")}</div>`
              : ""
          }
          ${tableHtml}
        </div>
      </section>`;
    })
    .join("");

  return `${studyProgressMarkup(subject, studiedCount, trackedUnitKeys.length)}
    ${tracksHtml}`;
}

function readinessCardMarkup() {
  return "";
}

function dedupeFilesByPath(files) {
  const list = [];
  const seen = new Set();
  for (const file of files || []) {
    if (!file || seen.has(file.path)) continue;
    seen.add(file.path);
    list.push(file);
  }
  return list;
}

function renderSubject(subject) {
  const useMatrix = state.viewMode !== "classic";
  const activeTab = ["lectures", "sections", "review"].includes(state.subjectTab)
    ? state.subjectTab
    : "lectures";
  const lecturesCount = isUnitsSubject(subject) ? trackedUnits(subject).length : lectureTotal(subject);
  const sectionsSec = subject.sections?.find(isSectionsSection);
  const sectionsCount = dedupeFilesByPath(sectionsSec?.files).length + countSectionLinks(sectionsSec);
  const reviewCount = getSubjectReviewFiles(subject).length;
  const subtabs = [
    { id: "lectures", label: "المحاضرات", icon: ICONS.lecture, count: lecturesCount },
    { id: "sections", label: "السكاشن", icon: ICONS.science, count: sectionsCount },
    { id: "review", label: "المراجعات", icon: ICONS.revision, count: reviewCount },
  ];
  const subtabsHtml = `<div class="subject-subtabs" role="tablist" aria-label="أقسام المادة">
    ${subtabs
      .map(
        (tab) => `<button class="subject-subtab${activeTab === tab.id ? " is-active" : ""}" type="button" role="tab" aria-selected="${activeTab === tab.id}" data-subject-tab="${tab.id}">
          ${tab.icon}
          <span>${tab.label}</span>
          <span class="subject-subtab-count">${tab.count}</span>
        </button>`,
      )
      .join("")}
  </div>`;
  const viewToggleBtn =
    activeTab === "lectures"
      ? `<button class="btn btn-sm" type="button" data-view-toggle="1">
          ${useMatrix ? ICONS.folder : ICONS.grid}
          <span>${useMatrix ? "عرض كأقسام كلاسيكية (القديم)" : "عرض كجدول محاضرات (الجديد)"}</span>
        </button>`
      : "";
  const subjectMoreOpen = typeof window !== "undefined" && !isExamPeriodActive() && window.innerWidth > 720;
  const subjectMore = `<details class="hub-more-menu subject-more-menu" data-subject-more${subjectMoreOpen ? " open" : ""}>
        <summary class="hub-more-summary" aria-label="خيارات إضافية">
          <span>المزيد</span>
          <span class="hub-more-dots" aria-hidden="true">⋯</span>
        </summary>
        <div class="hub-more-panel">
          ${viewToggleBtn ? `<div class="hub-more-row">${viewToggleBtn}</div>` : ""}
          <button class="btn offline-cache-btn" type="button" data-offline-cache="${esc(subject.id)}">
            ${ICONS.download}<span data-offline-cache-label>تحميل للعمل دون اتصال</span>
          </button>
          <a class="btn" href="downloads/${subject.id}.zip" download>${ICONS.download}<span>تحميل المادة</span></a>
        </div>
      </details>`;
  const toggle = `<div class="subject-toolbar">
        ${subtabsHtml}
      </div>`;
  const body =
    activeTab === "sections" || activeTab === "review"
      ? isUnitsSubject(subject)
        ? renderUnitsHub(subject, activeTab)
        : renderMatrix(subject, activeTab)
      : useMatrix
        ? isUnitsSubject(subject)
          ? renderUnitsHub(subject, "lectures")
          : renderMatrix(subject, "lectures")
        : renderClassicSections(subject);

  const examActive = isExamPeriodActive();
  const examRow = examActive ? getFinalExamRows().find((row) => row.subjectId === subject.id) || null : null;
  const subjectExamCount = getSubjectExamFiles(subject).length;
  const examStripHtml = examRow
    ? `<div class="subject-exam-strip" style="--accent:${esc(subject.accent)}">
        <div class="subject-exam-info">
          <span class="subject-exam-date">${esc(examRow.day)} ${esc(examRow.dateLabel)} · <bdi dir="ltr">${esc(examRow.timeLabel)}</bdi></span>
          <span class="exam-tt-status-pill ${esc(examRow.statusClass)}">${esc(examRow.statusLabel)}</span>
        </div>
        <div class="subject-exam-actions">
          <a class="btn btn-sm btn-primary" href="#practice/${esc(subject.id)}">${ICONS.question}<span>امتحني</span></a>
          <a class="btn btn-sm" href="#guides/${esc(subject.id)}">${ICONS.summary}<span>الملخصات</span></a>
          ${subjectExamCount > 0 ? `<a class="btn btn-sm" href="#exams/${esc(subject.id)}">${ICONS.revision}<span>امتحانات سابقة</span></a>` : ""}
        </div>
      </div>`
    : "";

  viewEl.innerHTML = `<div class="subject-wrap" style="--accent:${subject.accent}">
    <div class="subject-head">
      <div class="subject-titles">
        <span class="eyebrow"><span class="dot" style="width:8px;height:8px;border-radius:50%;background:${subject.accent};display:inline-block"></span>${esc(subject.name)}</span>
        <h2>${esc(subject.nameAr)}</h2>
      </div>
      <div class="subject-actions">
        ${
          examStripHtml
            ? ""
            : `<button class="btn btn-summarize-highlight" type="button" data-summarize-subject="${esc(subject.id)}">
          ${ICONS.summary}
          <span>ملخص مخصص</span>
        </button>`
        }
        ${subjectMore}
      </div>
    </div>
    ${examStripHtml}
    ${renderCourseInfo(subject)}
    ${renderFinalBlueprint(subject)}
    ${toggle}
    ${bookmarksSlotMarkup(subject)}
    ${body}
  </div>`;

  syncBulkLecturesButton();
  refreshOfflineButton(subject);
}

function renderSearch(query) {
  const parsed = parseQuery(query);
  const fileEntries = (state.searchIndex || []).filter((entry) =>
    fileMatchesFacetsAndQuery(entry, parsed),
  );
  const questionEntries = parsed.tokens.length
    ? (state.questionIndex || []).filter((entry) =>
        questionMatchesFacetsAndQuery(entry, parsed),
      )
    : [];

  const subjectOrder = new Map(
    state.data.subjects.map((subject, index) => [subject.id, index]),
  );
  fileEntries.sort(
    (a, b) =>
      (subjectOrder.get(a.subject.id) ?? 99) - (subjectOrder.get(b.subject.id) ?? 99) ||
      (a.file.lecture ?? 99) - (b.file.lecture ?? 99) ||
      String(a.file.title).localeCompare(String(b.file.title), "ar"),
  );

  const fileGroups = [];
  const fileGroupMap = new Map();
  for (const entry of fileEntries) {
    let group = fileGroupMap.get(entry.subject.id);
    if (!group) {
      group = { subject: entry.subject, entries: [] };
      fileGroupMap.set(entry.subject.id, group);
      fileGroups.push(group);
    }
    group.entries.push(entry);
  }

  const questionGroups = [];
  const questionGroupMap = new Map();
  for (const entry of questionEntries) {
    const key = entry.subjectId;
    let group = questionGroupMap.get(key);
    if (!group) {
      group = {
        subject:
          entry.subject || { id: key, nameAr: key, accent: "#64748b" },
        entries: [],
      };
      questionGroupMap.set(key, group);
      questionGroups.push(group);
    }
    group.entries.push(entry);
  }

  const fileCount = fileEntries.length;
  const questionCount = questionEntries.length;
  const label = parsed.raw.trim() ? `«${esc(parsed.raw.trim())}»` : "كل الملفات";
  const head = `<div class="search-head">
    <h2>نتائج البحث</h2>
    <span class="muted">${fileCount} ملف · ${questionCount} سؤال · ${label}</span>
  </div>`;

  const questionSectionLoading =
    parsed.tokens.length && !allQuestionsAttempted
      ? `<div class="search-section"><p class="muted">جاري تحميل بنوك الأسئلة للبحث…</p></div>`
      : "";

  if (!fileCount && !questionCount) {
    viewEl.innerHTML = `<div class="search-results">
      ${head}
      ${
        questionSectionLoading ||
        `<div class="empty">
          ${ICONS.search}
          <strong>لا توجد نتائج</strong>
          <span>جرّب كلمة أخرى مثل «محاضرة 3» أو «Database» أو «DFD»، أو امسح الفلاتر.</span>
          ${searchActive() ? '<button class="btn btn-sm" type="button" data-facet="reset" style="margin-top:12px">مسح البحث والفلاتر</button>' : ""}
        </div>`
      }
    </div>`;
    if (parsed.tokens.length && !allQuestionsAttempted) {
      ensureQuestionsLoaded().then(() => {
        if (searchActive()) renderSearch(state.query);
      });
    }
    return;
  }

  const filesHtml = fileGroups
    .map(
      ({ subject, entries }) => `<div class="result-group" style="--accent:${subject.accent}">
        <div class="result-subject">
          <span class="dot" style="background:${subject.accent}"></span>
          <span>${esc(subject.nameAr)}</span>
          <span class="muted">${entries.length}</span>
        </div>
        <section class="section" data-open="true"><div class="section-body">
          ${entries.map((entry) => searchFileCard(entry, parsed.tokens)).join("")}
        </div></section>
      </div>`,
    )
    .join("");

  const questionsHtml = questionGroups
    .map(({ subject, entries }) => {
      const shown = entries.slice(0, MAX_QUESTIONS_PER_SUBJECT);
      const hidden = entries.length - shown.length;
      return `<div class="result-group" style="--accent:${subject.accent}">
        <div class="result-subject">
          <span class="dot" style="background:${subject.accent}"></span>
          <span>${esc(subject.nameAr)} — أسئلة</span>
          <span class="muted">${entries.length}</span>
        </div>
        <div class="question-list">
          ${shown.map((entry) => searchQuestionCard(entry, parsed.tokens)).join("")}
        </div>
        ${hidden > 0 ? `<p class="q-more">+${hidden} سؤال آخر مطابق — ضيّق البحث أو استخدم الفلاتر.</p>` : ""}
      </div>`;
    })
    .join("");

  const questionsSection = questionsHtml
    ? `<div class="search-section">
        <h3 class="search-section-title">${ICONS.question}<span>الأسئلة المطابقة من بنك الامتحانات</span><span class="muted">${questionCount}</span></h3>
        ${questionsHtml}
      </div>`
    : questionSectionLoading;

  viewEl.innerHTML = `<div class="search-results">
    ${head}
    ${filesHtml}
    ${questionsSection}
  </div>`;
  if (parsed.tokens.length && !allQuestionsAttempted) {
    ensureQuestionsLoaded().then(() => {
      if (searchActive()) renderSearch(state.query);
    });
  }
}

function scheduleEventCard(entry, showSectionLabel) {
  const subject = subjectById(entry.subjectId);
  const range = eventPeriodRange(entry);
  const typeLabel = entry.type === "section" ? "سكشن" : "محاضرة";
  const badges = [];
  badges.push(`<span class="tt-badge">${typeLabel}</span>`);
  if (entry.sectionBadge === "مشترك") badges.push('<span class="tt-badge shared">مشترك</span>');
  else if (showSectionLabel && entry.sectionBadge)
    badges.push(`<span class="tt-badge">${esc(entry.sectionBadge)}</span>`);
  return `<div class="tt-event" style="--accent:${esc(subject?.accent || "#4e8d9c")}">
    <span class="tt-time" dir="ltr">${esc(range.label)}</span>
    <span class="tt-title">${esc(entry.title)}</span>
    <span class="tt-meta">${esc(entry.room || "")}${entry.instructor ? ` · ${esc(entry.instructor)}` : ""}</span>
    <span class="tt-badges">${badges.join("")}</span>
  </div>`;
}

function isPracticalWeekActive(now = getCountdownNow()) {
  const practical = (state.schedule?.calendar || []).find((item) => item.id === "practical-oral");
  const start = parseDateParts(practical?.startDate || "2026-12-12");
  const end = parseDateParts(practical?.endDate || "2026-12-17");
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (Number.isNaN(start.getTime())) return false;
  if (Number.isNaN(end.getTime())) return todayMid >= start;
  return todayMid >= start && todayMid <= end;
}

function renderFinalExamsSection(schedule, now = getCountdownNow()) {
  const rows = getFinalExamRows(schedule, now);
  if (!rows.length) return "";
  const meta = schedule?.finalExamsMeta || {};
  const firstDate = rows[0]?.date;
  const lastDate = rows[rows.length - 1]?.date;
  const rangeLabel = firstDate ? formatRange(firstDate, lastDate) : "";

  const rowsHtml = rows
    .map((exam, idx) => {
      let gapHtml = "";
      if (idx > 0 && !exam.isPast) {
        const prevDate = parseDateParts(rows[idx - 1].date);
        const currDate = parseDateParts(exam.date);
        if (!Number.isNaN(prevDate.getTime()) && !Number.isNaN(currDate.getTime())) {
          const gapDays = Math.max(0, daysBetweenDates(prevDate, currDate) - 1);
          const gapText =
            gapDays === 0
              ? "مباشرة بعد السابق"
              : gapDays === 1
                ? "يوم واحد للمراجعة"
                : gapDays === 2
                  ? "يومان للمراجعة"
                  : gapDays <= 10
                    ? `${gapDays} أيام للمراجعة`
                    : `${gapDays} يوم للمراجعة`;
          gapHtml = `<span class="exam-tt-gap-pill">${esc(gapText)}</span>`;
        }
      }
      const subjectHref = exam.subject ? `#${esc(exam.subject.id)}` : "";
      const titleHtml = subjectHref
        ? `<a class="exam-tt-subject-link" href="${subjectHref}">
            <span class="exam-tt-dot" style="background:${esc(exam.accent)}"></span>
            <span class="exam-tt-subject-name">${esc(exam.title)}</span>
          </a>`
        : `<span class="exam-tt-subject-link">
            <span class="exam-tt-dot" style="background:${esc(exam.accent)}"></span>
            <span class="exam-tt-subject-name">${esc(exam.title)}</span>
          </span>`;
      const reviewLinkHtml = exam.subject
        ? `<a class="exam-tt-review-link" href="#guides/${esc(exam.subject.id)}">ابدأ المراجعة</a>`
        : "";
      return `<div class="exam-tt-row ${esc(exam.statusClass)}" role="row" style="--accent:${esc(exam.accent)}">
        <div class="exam-tt-cell exam-tt-date" role="cell">
          <strong>${esc(exam.day)}</strong>
          <span>${esc(exam.dateLabel)}</span>
          ${gapHtml}
        </div>
        <div class="exam-tt-cell exam-tt-subject" role="cell">
          ${titleHtml}
          ${exam.code ? `<span class="exam-tt-code" dir="ltr">${esc(exam.code)}</span>` : ""}
        </div>
        <div class="exam-tt-cell exam-tt-time" role="cell">
          <span class="exam-tt-mobile-label">الوقت:</span>
          <span dir="ltr">${esc(exam.timeLabel)}</span>
        </div>
        <div class="exam-tt-cell exam-tt-loc" role="cell">
          <span class="exam-tt-mobile-label">المكان:</span>
          <span>${esc(exam.locationLabel)}</span>
        </div>
        <div class="exam-tt-cell exam-tt-count" role="cell">
          ${exam.studentsCount ? `<span class="exam-tt-count-pill">${esc(exam.studentsCount)} طالب</span>` : "—"}
        </div>
        <div class="exam-tt-cell exam-tt-status" role="cell">
          <span class="exam-tt-status-pill ${esc(exam.statusClass)}">${esc(exam.statusLabel)}</span>
          ${reviewLinkHtml}
        </div>
      </div>`;
    })
    .join("");

  return `<section class="schedule-block schedule-block-exams" id="sec-final-exams" data-spy-section="final-exams" data-spy-label="جدول الفاينل">
    <div class="exam-tt-head">
      <div class="exam-tt-head-copy">
        <span class="smart-kicker">${esc(meta.regulation || "نظام عام — لائحة 2007")} · ${esc(meta.department || "الفرقة الثالثة — قسم نظم المعلومات")}</span>
        <h2>${esc(meta.title || "جدول امتحانات نهاية الفصل الدراسي الأول (نظري)")}</h2>
        ${meta.location ? `<p class="exam-tt-sub">${esc(meta.location)}</p>` : ""}
      </div>
      <div class="exam-tt-pills">
        ${meta.timeLabel ? `<span class="exam-tt-chip" dir="ltr">${ICONS.clock}<span>${esc(meta.timeLabel)}</span></span>` : ""}
        ${rangeLabel ? `<span class="exam-tt-chip">${ICONS.calendar}<span>${esc(rangeLabel)}</span></span>` : ""}
      </div>
    </div>
    <div class="exam-tt-table" role="table" aria-label="جدول امتحانات الفاينل">
      <div class="exam-tt-row exam-tt-header" role="row">
        <div class="exam-tt-cell" role="columnheader">اليوم والتاريخ</div>
        <div class="exam-tt-cell" role="columnheader">المادة</div>
        <div class="exam-tt-cell" role="columnheader">وقت الامتحان</div>
        <div class="exam-tt-cell" role="columnheader">مكان الامتحان</div>
        <div class="exam-tt-cell" role="columnheader">العدد</div>
        <div class="exam-tt-cell" role="columnheader">الحالة</div>
      </div>
      ${rowsHtml}
    </div>
  </section>`;
}

function renderSchedule() {
  const schedule = state.schedule;
  if (!schedule) {
    viewEl.innerHTML = `<div class="empty">${ICONS.calendar}<strong>الجدول غير متاح</strong><span>لم يتم تحميل بيانات الجدول.</span></div>`;
    return;
  }
  const all = state.scheduleAll;
  const now = getCountdownNow();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const practicalWeek = isPracticalWeekActive(now);
  const weekHeading = practicalWeek ? "أسبوع العملي" : "جدول الأسبوع";
  const finalExamsHtml = renderFinalExamsSection(schedule, now);
  const entriesByDay = new Map(WEEK_DAYS.map((day) => [day, []]));
  const addEntry = (entry, sectionBadge) => {
    if (!entriesByDay.has(entry.day)) return;
    entriesByDay.get(entry.day).push({ ...entry, sectionBadge });
  };

  if (all) {
    for (const entry of schedule.sharedLectures || []) addEntry(entry, "مشترك");
    for (const [sectionNumber, entries] of Object.entries(schedule.sectionsTimetable || {})) {
      for (const entry of entries) addEntry(entry, `سكشن ${sectionNumber}`);
    }
  } else {
    for (const entry of schedule.sharedLectures || []) {
      if ((entry.sections || []).map(Number).includes(Number(state.section))) {
        addEntry(entry, "مشترك");
      }
    }
    for (const entry of schedule.sectionsTimetable?.[String(state.section)] || []) {
      addEntry(entry, "");
    }
  }

  for (const entries of entriesByDay.values()) {
    entries.sort(
      (a, b) =>
        (a.periods?.[0] || 0) - (b.periods?.[0] || 0) ||
        String(a.subjectId).localeCompare(String(b.subjectId)),
    );
  }

  const week = WEEK_DAYS.map((day) => {
    const entries = entriesByDay.get(day);
    return `<div class="day-col">
      <div class="day-col-head"><strong>${day}</strong><span>${entries.length} حدث</span></div>
      <div class="day-events">${
        entries.length
          ? entries.map((entry) => scheduleEventCard(entry, all)).join("")
          : '<span class="day-empty">لا توجد محاضرات</span>'
      }</div>
    </div>`;
  }).join("");

  const calendar = (schedule.calendar || [])
    .map((item) => {
      const start = parseDateParts(item.startDate);
      const end = parseDateParts(item.endDate || item.startDate);
      let statusClass = "is-upcoming";
      let statusLabel = "قادم";
      if (item.status === "done" || (!Number.isNaN(end.getTime()) && end < todayMid)) {
        statusClass = "is-past";
        statusLabel = "انتهى";
      } else if (
        item.status === "current" ||
        (!Number.isNaN(start.getTime()) &&
          !Number.isNaN(end.getTime()) &&
          start <= todayMid &&
          todayMid <= end)
      ) {
        statusClass = "is-current";
        statusLabel = "الآن";
      }
      return `<div class="cal-card ${statusClass}">
        <div class="cal-card-top">
          <strong>${esc(item.title)}</strong>
          <span class="cal-status">${statusLabel}</span>
        </div>
        <span class="cal-dates">${esc(formatRange(item.startDate, item.endDate))}</span>
        ${item.note ? `<span class="cal-note">${esc(item.note)}</span>` : ""}
      </div>`;
    })
    .join("");

  const periods = (schedule.periods || [])
    .map(
      (period) => `<div class="period-card">
        <span class="period-num">${period.id}</span>
        <div>
          <strong>${esc(period.label)}</strong>
          <span class="period-time" dir="ltr">${esc(period.start)} – ${esc(period.end)}</span>
        </div>
      </div>`,
    )
    .join("");

  const weekSectionHtml = `<div class="schedule-toolbar">
      <div class="segment">
        <button class="btn btn-sm${!all ? " is-active" : ""}" type="button" data-schedule-all="0">سكشنك فقط</button>
        <button class="btn btn-sm${all ? " is-active" : ""}" type="button" data-schedule-all="1">كل السكاشن</button>
      </div>
      <span class="muted">${all ? "كل السكاشن مع تمييز رقم كل سكشن" : `عرض محاضرات وسكاشن سكشن ${esc(state.section)}`}</span>
    </div>
    <section class="schedule-block${practicalWeek ? " schedule-block-week" : ""}" id="sec-week" data-spy-section="week" data-spy-label="${weekHeading}">
      <h2>${weekHeading}</h2>
      <p>المحاضرات المشتركة تظهر تلقائيًا حسب السكشن المختار.</p>
      <div class="week-grid">${week}</div>
    </section>`;
  const calendarSectionHtml = `<section class="schedule-block" id="sec-calendar" data-spy-section="calendar" data-spy-label="الخريطة الزمنية">
      <h2>الخريطة الزمنية للترم</h2>
      <div class="calendar-grid">${calendar}</div>
    </section>`;
  const periodsSectionHtml = `<section class="schedule-block" id="sec-periods" data-spy-section="periods" data-spy-label="مواعيد الفترات">
      <h2>مواعيد الفترات</h2>
      <p>${withLtrYears(schedule.term)}</p>
      <div class="period-grid">${periods}</div>
    </section>`;

  if (isExamPeriodActive(now)) {
    viewEl.innerHTML = `<div class="feature-page schedule-page">
      ${finalExamsHtml}
      ${calendarSectionHtml}
      <details class="schedule-archive">
        <summary>
          <span>الجدول الدراسي ومواعيد الفترات (انتهى الترم)</span>
          <span class="ci-summary-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="schedule-archive-body">
          ${weekSectionHtml}
          ${periodsSectionHtml}
        </div>
      </details>
    </div>`;
    return;
  }

  viewEl.innerHTML = `<div class="feature-page schedule-page">
    ${finalExamsHtml}
    ${weekSectionHtml}
    ${calendarSectionHtml}
    ${periodsSectionHtml}
  </div>`;
}

function renderAzkar() {
  if (window.HubAzkar?.render) {
    window.HubAzkar.render(viewEl, state.azkarTab);
    return;
  }
  viewEl.innerHTML = `<div class="empty">${ICONS.info}<strong>الأذكار غير متاحة</strong><span>تعذّر تحميل وحدة الأذكار والأدعية.</span></div>`;
}

function flashcardsDueCount() {
  return window.HubFlashcards?.getDueCount?.() || 0;
}

function examSubtabsHtml(activeTab) {
  const mistakesObj = store.getJson("hub:mistakes", {});
  const mistakesCount =
    mistakesObj && typeof mistakesObj === "object" ? Object.keys(mistakesObj).length : 0;
  const dueCards = flashcardsDueCount();
  const subId = resolveActiveExamSubject();
  const suffix = subId ? `/${esc(subId)}` : "";
  return `<div class="exam-subtabs" role="tablist" aria-label="أقسام المذاكرة والامتحانات">
    <a class="exam-subtab${activeTab === "practice" ? " is-active" : ""}" data-exam-subtab="practice" href="#practice${suffix}" role="tab" aria-selected="${activeTab === "practice"}" tabindex="${activeTab === "practice" ? "0" : "-1"}">
      ${ICONS.question}<span>امتحني</span>
    </a>
    <a class="exam-subtab${activeTab === "guides" ? " is-active" : ""}" data-exam-subtab="guides" href="#guides${suffix}" role="tab" aria-selected="${activeTab === "guides"}" tabindex="${activeTab === "guides" ? "0" : "-1"}">
      ${ICONS.summary}<span>الملخصات</span>
    </a>
    <a class="exam-subtab${activeTab === "flashcards" ? " is-active" : ""}" data-exam-subtab="flashcards" href="#flashcards${suffix}" role="tab" aria-selected="${activeTab === "flashcards"}" tabindex="${activeTab === "flashcards" ? "0" : "-1"}">
      ${ICONS.cards}<span>البطاقات</span>${dueCards > 0 ? `<span class="exam-subtab-badge" data-flashcards-badge>${dueCards}</span>` : ""}
    </a>
    <a class="exam-subtab${activeTab === "mistakes" ? " is-active" : ""}" data-exam-subtab="mistakes" href="#mistakes${suffix}" role="tab" aria-selected="${activeTab === "mistakes"}" tabindex="${activeTab === "mistakes" ? "0" : "-1"}">
      ${ICONS.bolt}<span>أخطائي</span>${mistakesCount > 0 ? `<span class="exam-subtab-badge">${mistakesCount}</span>` : ""}
    </a>
  </div><div id="quiz-mount"></div>`;
}

function syncMistakesBadge() {
  const mistakesObj = store.getJson("hub:mistakes", {});
  const count =
    mistakesObj && typeof mistakesObj === "object" ? Object.keys(mistakesObj).length : 0;
  const link = document.querySelector('.exam-subtab[data-exam-subtab="mistakes"]');
  if (!link) return;
  let badge = link.querySelector(".exam-subtab-badge");
  if (!count) {
    badge?.remove();
    return;
  }
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "exam-subtab-badge";
    link.appendChild(badge);
  }
  badge.textContent = String(count);
}

function syncFlashcardsBadge() {
  const count = flashcardsDueCount();
  const link = document.querySelector('.exam-subtab[data-exam-subtab="flashcards"]');
  if (!link) return;
  let badge = link.querySelector("[data-flashcards-badge]");
  if (!count) {
    badge?.remove();
    return;
  }
  if (!badge) {
    badge = document.createElement("span");
    badge.className = "exam-subtab-badge";
    badge.dataset.flashcardsBadge = "";
    link.appendChild(badge);
  }
  badge.textContent = String(count);
}

function renderQuizLoadingMount(activeTab, title, subtitle) {
  viewEl.innerHTML = examSubtabsHtml(activeTab);
  const mount = $("#quiz-mount", viewEl);
  if (mount) {
    mount.innerHTML = `<div class="feature-page"><div class="empty">${ICONS.question}<strong>${esc(title)}</strong><span>${esc(subtitle)}</span></div></div>`;
  }
}

function renderPractice() {
  const explicitSubject =
    state.practiceSubject && subjectById(state.practiceSubject) ? state.practiceSubject : null;
  const targetSubject =
    explicitSubject || (isExamPeriodActive() ? resolveActiveExamSubject() : null);
  const needsLoad = targetSubject
    ? !attemptedQuestionSubjects.has(targetSubject) && !state.questions?.[targetSubject]
    : !allQuestionsAttempted;
  if (needsLoad) {
    renderQuizLoadingMount("practice", "جاري تحميل بنك الأسئلة…", "يتم تجهيز الأسئلة الآن.");
    ensureQuestionsLoaded(targetSubject).then(() => {
      if (state.feature === "practice" && !searchActive()) renderPractice();
    });
    return;
  }
  if (window.HubQuiz) {
    viewEl.innerHTML = examSubtabsHtml("practice");
    window.HubQuiz.renderPractice($("#quiz-mount", viewEl), {
      subjectId: targetSubject || "all",
      scope: state.practiceScope || "lectures",
    });
    if (pendingQuickPracticeSubject && window.HubQuiz.startQuickPractice) {
      const quickSubjectId = pendingQuickPracticeSubject;
      pendingQuickPracticeSubject = null;
      window.HubQuiz.startQuickPractice(quickSubjectId);
    } else if (pendingCustomQuiz && window.HubQuiz.startCustomQuiz) {
      const req = pendingCustomQuiz;
      pendingCustomQuiz = null;
      window.HubQuiz.startCustomQuiz(req);
    }
    return;
  }
  const subject = state.practiceSubject ? subjectById(state.practiceSubject) : null;
  const title = subject ? subject.nameAr : "كل المواد";
  const backId = subject ? subject.id : state.subjectId || defaultSubjectId();
  const chips = state.data.subjects
    .filter(isStudySubject)
    .map(
      (entry) =>
        `<a class="chip" href="#practice/${entry.id}" style="--accent:${entry.accent}"><span class="dot" style="background:${entry.accent}"></span>${esc(entry.nameAr)}</a>`,
    )
    .join("");
  viewEl.innerHTML = `<div class="feature-page">
    <div class="feature-hero" style="--accent:${subject?.accent || "#4e8d9c"}">
      <span class="eyebrow">${ICONS.question} بنك الأسئلة والامتحانات التفاعلية</span>
      <h2>اختبر نفسك — ${esc(title)}</h2>
      <p class="feature-sub">محرك الامتحانات التفاعلي قيد التجهيز. سيتم تفعيل وضع التدريب الفوري ومحاكاة الميدترم وبنك الأخطاء قريبًا.</p>
      <div class="feature-actions">
        <a class="btn btn-primary" href="#${esc(backId)}">${ICONS.lecture}<span>العودة للمادة</span></a>
      </div>
      <div class="feature-chips">${chips}</div>
    </div>
    <div class="empty">${ICONS.question}<strong>بنك الأسئلة قيد التجهيز</strong><span>هذه الصفحة ستحتوي على الأسئلة التفاعلية لكل مادة.</span></div>
  </div>`;
}

function renderMistakes() {
  if (!allQuestionsAttempted) {
    renderQuizLoadingMount("mistakes", "جاري تحميل بنك الأخطاء…", "يتم تجهيز الأسئلة والمراجعات الآن.");
    ensureQuestionsLoaded(null).then(() => {
      if (state.feature === "mistakes" && !searchActive()) renderMistakes();
    });
    return;
  }
  if (window.HubQuiz) {
    const defaultMistakesSubj = isExamPeriodActive() ? resolveActiveExamSubject() || "all" : "all";
    viewEl.innerHTML = examSubtabsHtml("mistakes");
    window.HubQuiz.renderMistakes($("#quiz-mount", viewEl), {
      subjectId: state.mistakesSubject || defaultMistakesSubj,
      sort: state.mistakesSort || "recent",
    });
    return;
  }
  viewEl.innerHTML = `<div class="feature-page">
    <div class="feature-hero" style="--accent:#c85f6b">
      <span class="eyebrow">${ICONS.question} بنك أخطائي</span>
      <h2>امتحن في أخطائك فقط</h2>
      <p class="feature-sub">سيتم تسجيل كل سؤال تخطئ فيه هنا مع تكرار الخطأ، ثم يُستبعد بعد الإجابة الصحيحة مرتين.</p>
    </div>
    <div class="empty">${ICONS.bolt}<strong>بنك الأخطاء قيد التجهيز</strong><span>سيتوفر مع محرك الامتحانات التفاعلي.</span></div>
  </div>`;
}

function renderFlashcards() {
  const explicitSubject =
    state.flashcardsSubject && subjectById(state.flashcardsSubject) ? state.flashcardsSubject : null;
  const targetSubject =
    explicitSubject || (isExamPeriodActive() ? resolveActiveExamSubject() : null);
  const needsLoad = targetSubject
    ? !attemptedQuestionSubjects.has(targetSubject) && !state.questions?.[targetSubject]
    : !allQuestionsAttempted;
  if (needsLoad) {
    renderQuizLoadingMount("flashcards", "جاري تحميل بطاقات المراجعة…", "يتم تجهيز البطاقات الآن.");
    ensureQuestionsLoaded(targetSubject).then(() => {
      if (state.feature === "flashcards" && !searchActive()) renderFlashcards();
    });
    return;
  }
  if (window.HubFlashcards) {
    viewEl.innerHTML = examSubtabsHtml("flashcards");
    window.HubFlashcards.render($("#quiz-mount", viewEl), {
      subjectId: targetSubject || "all",
    });
    return;
  }
  viewEl.innerHTML = `<div class="feature-page">
    <div class="feature-hero" style="--accent:#4e8d9c">
      <span class="eyebrow">${ICONS.cards} المراجعة المتباعدة</span>
      <h2>بطاقات المراجعة</h2>
      <p class="feature-sub">وضع البطاقات قيد التجهيز.</p>
    </div>
  </div>`;
}

async function ensureGuideLoaded(subjectId) {
  if (!subjectId) return null;
  if (Object.prototype.hasOwnProperty.call(loadedGuides, subjectId)) {
    return loadedGuides[subjectId];
  }
  if (guidePromises[subjectId]) return guidePromises[subjectId];
  guidePromises[subjectId] = (async () => {
    try {
      const doc = window.HubData?.loadSubjectGuide
        ? await window.HubData.loadSubjectGuide(undefined, subjectId)
        : (window.__SITE_GUIDES__?.[subjectId] || null);
      loadedGuides[subjectId] = doc || null;
      if (!doc || !Array.isArray(doc.units) || !doc.units.length) {
        window.HubAnalytics?.trackError?.({
          error_code: doc ? "empty_guide" : "guide_load_failed",
          context: "ensureGuideLoaded",
          subject_id: subjectId,
          message: doc ? "Guide loaded with 0 units" : "Guide returned null",
          fatal: false,
        });
      }
      return loadedGuides[subjectId];
    } catch (error) {
      window.HubAnalytics?.trackError?.({
        error_code: "guide_load_failed",
        context: "ensureGuideLoaded",
        subject_id: subjectId,
        message: error?.message || "Failed to load guide",
        fatal: false,
      });
      loadedGuides[subjectId] = null;
      return null;
    } finally {
      delete guidePromises[subjectId];
    }
  })();
  return guidePromises[subjectId];
}

function renderGuides() {
  const studySubjects = getExamOrderedSubjects(state.data?.subjects || []).filter(isStudySubject);
  const storedSubject = store.get("hub:lastGuideSubject", null);
  const validId = (id) => id && studySubjects.some((s) => s.id === id);
  const targetSubject = validId(state.guidesSubject)
    ? state.guidesSubject
    : isExamPeriodActive()
      ? resolveActiveExamSubject()
      : validId(storedSubject)
        ? storedSubject
        : validId(state.lastSubject)
          ? state.lastSubject
          : studySubjects[0]?.id || null;

  const subject = targetSubject ? subjectById(targetSubject) : null;
  document.title = subject
    ? `الملخصات — ${subject.nameAr} — ${state.data.title}`
    : `الملخصات — ${state.data.title}`;

  if (!targetSubject) {
    viewEl.innerHTML = examSubtabsHtml("guides");
    const mount = $("#quiz-mount", viewEl);
    if (mount) {
      mount.innerHTML = `<div class="feature-page"><div class="empty">${ICONS.summary}<strong>لا توجد مواد دراسية متاحة</strong><span>سيتم عرض الملخصات فور إضافة المواد.</span></div></div>`;
    }
    return;
  }

  state.guidesSubject = targetSubject;
  store.set("hub:lastGuideSubject", targetSubject);

  const needsQuestions =
    !attemptedQuestionSubjects.has(targetSubject) && !state.questions?.[targetSubject];
  const needsGuide = !Object.prototype.hasOwnProperty.call(loadedGuides, targetSubject);
  if (needsQuestions || needsGuide) {
    renderQuizLoadingMount("guides", "جاري تحميل الملخص…", "يتم تجهيز الملخص وبنك الأسئلة الآن.");
    Promise.all([ensureQuestionsLoaded(targetSubject), ensureGuideLoaded(targetSubject)]).then(() => {
      if (state.feature === "guides" && !searchActive()) renderGuides();
    });
    return;
  }

  viewEl.innerHTML = examSubtabsHtml("guides");
  if (window.HubGuides) {
    const rawRestore = pendingGuideReturn || history.state?.guideReturn || null;
    const restoreState =
      rawRestore && (!rawRestore.subjectId || rawRestore.subjectId === targetSubject)
        ? rawRestore
        : null;
    pendingGuideReturn = null;
    if (history.state?.guideReturn) {
      const nextHistState = { ...(history.state || {}) };
      delete nextHistState.guideReturn;
      history.replaceState(
        Object.keys(nextHistState).length ? nextHistState : null,
        "",
        location.pathname + location.search + location.hash,
      );
    }
    window.HubGuides.render($("#quiz-mount", viewEl), {
      subjectId: targetSubject,
      unitId: state.guidesUnit,
      restoreState,
      guide: loadedGuides[targetSubject],
      subjects: studySubjects,
      questions: state.questions?.[targetSubject] || [],
      examStats: state.examStats,
      onSelectSubject: (nextSubjectId) => {
        setActiveExamSubject(nextSubjectId);
        state.guidesSubject = nextSubjectId;
        state.guidesUnit = null;
        navigate(`guides/${nextSubjectId}`);
      },
      onUnitChange: (nextUnitId) => {
        state.guidesUnit = nextUnitId || null;
        const nextHash = `#guides/${targetSubject}${nextUnitId ? `/${nextUnitId}` : ""}`;
        if (location.hash !== nextHash) {
          history.replaceState(null, "", location.pathname + location.search + nextHash);
          lastConfirmedHash = nextHash;
        }
        trackCurrentRouteView();
      },
      onLaunchQuiz: (req) => {
        pendingCustomQuiz = req;
        if (req?.returnTo) {
          history.replaceState(
            { ...(history.state || {}), guideReturn: req.returnTo },
            "",
            location.pathname + location.search + location.hash,
          );
        }
        const nextHash = `practice/${req?.subjectId || "all"}`;
        if (location.hash === `#${nextHash}`) route();
        else navigate(nextHash);
      },
      onOpenFile: (fileId, sid) => {
        const subj = subjectById(sid || targetSubject);
        const matches = subj ? subjectFiles(subj).filter((entry) => entry.id === fileId) : [];
        const file =
          matches.find((entry) => {
            const ext = String(entry.ext || "").toLowerCase();
            return ext === "pdf" || ext === "md";
          }) || matches[0];
        if (file) openPreview(file, { subject: subj });
      },
    });
  }
}

function renderExamRevision() {
  const subjects = (state.data?.subjects || []).filter((subject) => getSubjectExamFiles(subject).length > 0);
  const activeSubject = subjects.some((s) => s.id === state.examsSubject) ? state.examsSubject : "all";
  const activeCategory = EXAM_CATEGORY_IDS.has(state.examsCategory) ? state.examsCategory : "all";
  state.examsSubject = activeSubject;
  state.examsCategory = activeCategory;

  const subjectExamData = subjects.map((subject) => {
    const files = getSubjectExamFiles(subject);
    return { subject, files };
  });

  const totalAllExams = subjectExamData.reduce((sum, entry) => sum + entry.files.length, 0);

  // Category chip counts scoped to activeSubject
  const catScopeFiles = subjectExamData
    .filter((entry) => activeSubject === "all" || entry.subject.id === activeSubject)
    .flatMap((entry) => entry.files);
  const catCounts = new Map(EXAM_CATEGORIES.map((c) => [c.id, 0]));
  for (const file of catScopeFiles) {
    const catId = resolveExamCategory(file);
    catCounts.set(catId, (catCounts.get(catId) || 0) + 1);
  }

  // Subject chip counts scoped to activeCategory
  const subjectCounts = new Map();
  let allForCategoryCount = 0;
  for (const { subject, files } of subjectExamData) {
    const matching = activeCategory === "all"
      ? files
      : files.filter((file) => resolveExamCategory(file) === activeCategory);
    subjectCounts.set(subject.id, matching.length);
    allForCategoryCount += matching.length;
  }

  const categoryChipsHtml = [
    `<button class="exam-rev-chip${activeCategory === "all" ? " is-active" : ""}" type="button" data-exams-category="all" aria-pressed="${activeCategory === "all"}">
      <span>الكل</span>
      <span class="exam-rev-chip-count">${catScopeFiles.length}</span>
    </button>`,
    ...EXAM_CATEGORIES.map((cat) => {
      const count = catCounts.get(cat.id) || 0;
      const active = activeCategory === cat.id;
      return `<button class="exam-rev-chip${active ? " is-active" : ""}" type="button" data-exams-category="${cat.id}" aria-pressed="${active}">
        <span>${esc(cat.label)}</span>
        <span class="exam-rev-chip-count">${count}</span>
      </button>`;
    }),
  ].join("");

  const subjectChipsHtml = [
    `<button class="exam-rev-chip${activeSubject === "all" ? " is-active" : ""}" type="button" data-exams-subject="all" aria-pressed="${activeSubject === "all"}">
      <span>كل المواد</span>
      <span class="exam-rev-chip-count">${allForCategoryCount}</span>
    </button>`,
    ...subjectExamData.map(({ subject }) => {
      const count = subjectCounts.get(subject.id) || 0;
      const active = activeSubject === subject.id;
      return `<button class="exam-rev-chip${active ? " is-active" : ""}" type="button" data-exams-subject="${esc(subject.id)}" aria-pressed="${active}" style="--accent:${esc(subject.accent)}">
        <span class="dot" aria-hidden="true"></span>
        <span>${esc(subject.nameAr)}</span>
        <span class="exam-rev-chip-count">${count}</span>
      </button>`;
    }),
  ].join("");

  const groups = [];
  for (const { subject, files } of subjectExamData) {
    if (activeSubject !== "all" && subject.id !== activeSubject) continue;
    const filtered = activeCategory === "all"
      ? files
      : files.filter((file) => resolveExamCategory(file) === activeCategory);
    if (!filtered.length) continue;

    let bodyHtml = "";
    if (activeCategory === "all") {
      bodyHtml = EXAM_CATEGORIES.map((cat) => {
        const catFiles = filtered.filter((file) => resolveExamCategory(file) === cat.id);
        if (!catFiles.length) return "";
        return `<div class="exam-rev-cat">
          <h4 class="exam-rev-cat-head">
            <span>${esc(cat.label)}</span>
            <span class="exam-rev-cat-en" dir="ltr">${esc(cat.en)}</span>
            <span class="exam-rev-cat-count">${catFiles.length}</span>
          </h4>
          <div class="review-grid">
            ${catFiles.map((file) => fileRow(file, subject, sectionIdOf(subject, file))).join("")}
          </div>
        </div>`;
      })
        .filter(Boolean)
        .join("");
    } else {
      bodyHtml = `<div class="review-grid">
        ${filtered.map((file) => fileRow(file, subject, sectionIdOf(subject, file))).join("")}
      </div>`;
    }

    groups.push(`<section class="section exam-rev-subject" data-section="exams-${esc(subject.id)}" data-open="true" style="--accent:${esc(subject.accent)}">
      <div class="section-head exam-rev-subject-head">
        <span class="exam-rev-subject-dot" aria-hidden="true"></span>
        <span class="section-titles">
          <h3>${esc(subject.nameAr)}</h3>
          <span class="en">${esc(subject.name)} · ${filtered.length} ملف</span>
        </span>
        <div class="exam-rev-subject-actions">
          <a class="btn btn-sm" href="#${esc(subject.id)}">ملفات المادة</a>
          <a class="btn btn-sm" href="#practice/${esc(subject.id)}">${ICONS.question}<span>امتحن</span></a>
        </div>
      </div>
      <div class="section-body exam-rev-subject-body">
        ${bodyHtml}
      </div>
    </section>`);
  }

  const practiceTarget = activeSubject !== "all" ? `practice/${esc(activeSubject)}` : "practice";
  const bodyContent = groups.length
    ? `<div class="exam-rev-groups">${groups.join("")}</div>`
    : `<div class="empty">
        ${ICONS.revision}
        <strong>لا توجد امتحانات مطابقة لهذا التصنيف</strong>
        <span>جرّب اختيار «الكل» لعرض جميع الامتحانات والنماذج.</span>
        <button class="btn btn-sm" type="button" data-exams-reset="1" style="margin-top:12px">عرض كل الامتحانات</button>
      </div>`;

  viewEl.innerHTML = `<div class="exam-rev-page" style="--accent:var(--palette-flower, #c85f6b)">
    <div class="subject-head exam-rev-head">
      <div class="subject-titles">
        <span class="eyebrow"><span class="dot" style="width:8px;height:8px;border-radius:50%;background:var(--palette-flower, #c85f6b);display:inline-block"></span>EXAM REVISION · ${totalAllExams} ملف</span>
        <h2>مراجعة الامتحانات السابقة</h2>
      </div>
      <div class="subject-actions">
        <a class="btn btn-primary" href="#${practiceTarget}">
          ${ICONS.question}
          <span>بنك الأسئلة التفاعلي</span>
        </a>
      </div>
    </div>

    <div class="exam-rev-filters" aria-label="تصفية الامتحانات">
      <div class="exam-rev-filter-row" role="group" aria-label="التصنيف">
        <span class="exam-rev-filter-label">التصنيف</span>
        <div class="exam-rev-chips">${categoryChipsHtml}</div>
      </div>
      <div class="exam-rev-filter-row" role="group" aria-label="المادة">
        <span class="exam-rev-filter-label">المادة</span>
        <div class="exam-rev-chips">${subjectChipsHtml}</div>
      </div>
    </div>

    ${bodyContent}
  </div>`;
}

function renderReview() {
  const studySubjects = getExamOrderedSubjects(state.data?.subjects || []).filter(isStudySubject);
  const validId = (id) => id && studySubjects.some((subject) => subject.id === id);
  const storedReview = store.get("hub:lastReviewSubject", null);
  const storedGuide = store.get("hub:lastGuideSubject", null);
  const selectedId = validId(state.reviewSubject)
    ? state.reviewSubject
    : validId(storedReview)
      ? storedReview
      : validId(state.lastSubject)
        ? state.lastSubject
        : validId(storedGuide)
          ? storedGuide
          : studySubjects[0]?.id || null;

  const selected = selectedId ? subjectById(selectedId) : null;
  if (selected) {
    state.reviewSubject = selected.id;
    store.set("hub:lastReviewSubject", selected.id);
  }

  if (!selected) {
    viewEl.innerHTML = `<div class="review-page"><div class="review-card"><div class="empty">${ICONS.summary}<strong>لا توجد مواد دراسية متاحة</strong><span>ستظهر المواد هنا فور إضافتها.</span></div></div></div>`;
    return;
  }

  const mistakesObj = store.getJson("hub:mistakes", {});
  const mistakesCount =
    mistakesObj && typeof mistakesObj === "object" ? Object.keys(mistakesObj).length : 0;
  const dueCards = flashcardsDueCount();

  const subjectTiles = studySubjects
    .map((subject) => {
      const active = subject.id === selected.id;
      const accent = subject.accent || "#4e8d9c";
      return `<button class="review-subject-btn${active ? " is-active" : ""}" type="button" data-review-subject="${esc(subject.id)}" aria-pressed="${active ? "true" : "false"}" style="--accent:${esc(accent)}">
        <span class="review-subject-dot" aria-hidden="true"></span>
        <span>${esc(subject.nameAr)}</span>
      </button>`;
    })
    .join("");

  viewEl.innerHTML = `<div class="review-page" style="--accent:${esc(selected.accent || "#4e8d9c")}">
    <div class="review-topbar">
      <a class="review-back" href="#home">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m9 6 6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>الرئيسية</span>
      </a>
    </div>
    <section class="review-card" aria-label="ابدأ المراجعة">
      <header class="review-head">
        <h2>ابدأ المراجعة</h2>
        <p>اختر المادة، ثم ابدأ بالطريقة التي تناسبك.</p>
      </header>

      <div class="review-step">
        <span class="review-step-label">1. المادة</span>
        <div class="review-subjects" role="group" aria-label="اختر المادة">${subjectTiles}</div>
      </div>

      <div class="review-step">
        <span class="review-step-label">2. ابدأ بـ — ${esc(selected.nameAr)}</span>
        <div class="review-actions">
          <button class="review-action-card is-primary is-practice" type="button" data-review-quick="${esc(selected.id)}">
            <span class="review-action-icon" aria-hidden="true">${ICONS.question}</span>
            <span class="review-action-text">
              <strong>تدريب سريع</strong>
              <span>10 أسئلة بتصحيح فوري</span>
            </span>
          </button>
          <a class="review-action-card is-guides" href="#guides/${esc(selected.id)}">
            <span class="review-action-icon" aria-hidden="true">${ICONS.summary}</span>
            <span class="review-action-text">
              <strong>ملخص المادة</strong>
              <span>أهم النقاط والتعريفات</span>
            </span>
          </a>
          <a class="review-action-card is-flashcards" href="#flashcards/${esc(selected.id)}">
            <span class="review-action-icon" aria-hidden="true">${ICONS.cards}</span>
            <span class="review-action-text">
              <strong>البطاقات</strong>
              <span>${dueCards > 0 ? `${dueCards} بطاقة مستحقة` : "مراجعة سريعة للمفاهيم"}</span>
            </span>
          </a>
          <a class="review-action-card is-mistakes" href="#mistakes/${esc(selected.id)}">
            <span class="review-action-icon" aria-hidden="true">${ICONS.bolt}</span>
            <span class="review-action-text">
              <strong>بنك أخطائي</strong>
              <span>${mistakesCount > 0 ? `${mistakesCount} سؤال للمراجعة` : "لا أخطاء مسجلة بعد"}</span>
            </span>
          </a>
        </div>
      </div>

      <nav class="review-foot-links" aria-label="خيارات إضافية">
        <a href="#practice/${esc(selected.id)}">امتحان مخصص</a>
        <span aria-hidden="true">·</span>
        <a href="#mistakes/${esc(selected.id)}">بنك أخطائي</a>
        <span aria-hidden="true">·</span>
        <a href="#${esc(selected.id)}">ملفات المادة</a>
      </nav>
    </section>
  </div>`;
}

function activeTopMode() {
  const searching = searchActive() || state.filtersOpen;
  if (searching) return null;
  if (state.feature === "home") return "home";
  if (state.feature === "schedule") return "schedule";
  if (state.feature === "azkar") return "azkar";
  if (
    state.feature === "review" ||
    state.feature === "practice" ||
    state.feature === "guides" ||
    state.feature === "mistakes" ||
    state.feature === "flashcards"
  )
    return "exam";
  return "lectures";
}

function renderModeSwitcher() {
  const mode = activeTopMode();
  if (tabsBarEl) tabsBarEl.hidden = mode !== "lectures";
  if (!modeSwitcherEl) return;
  modeSwitcherEl.querySelectorAll("[data-mode]").forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("is-active", active);
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
}

/* ---------- revamp 06: personalized home ---------- */

const HOME_RECENT_WINDOW_MS = 7 * 24 * 60 * 60 * 1000;
const HOME_MAX_LECTURES = 6;

function homeTimeMinutes(time) {
  const [hours, minutes] = String(time || "00:00").split(":").map(Number);
  return (hours || 0) * 60 + (minutes || 0);
}

function getTimeGreeting(now = getCountdownNow()) {
  const hour = now.getHours();
  return hour >= 5 && hour < 12 ? "صباح الخير" : "مساء الخير";
}

function resolveHomeSchedule(section, now = getCountdownNow()) {
  const todayDate = new Date(now.getTime());
  const todayName = AR_DAYS[todayDate.getDay()];
  const todayEntries = getDayEntries(todayName, section);

  const tomorrowDate = new Date(todayDate);
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowName = AR_DAYS[tomorrowDate.getDay()];
  const tomorrowEntries = getDayEntries(tomorrowName, section);

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const annotatedToday = todayEntries.map((entry) => {
    const range = eventPeriodRange(entry);
    const start = range.start ? homeTimeMinutes(range.start.start) : null;
    const end = range.end ? homeTimeMinutes(range.end.end) : null;
    let status = "";
    if (start !== null && end !== null) {
      if (nowMinutes >= start && nowMinutes <= end) status = "now";
      else if (nowMinutes > end) status = "done";
    }
    return { ...entry, status };
  });

  const next = annotatedToday.find((entry) => {
    const range = eventPeriodRange(entry);
    return range.start && homeTimeMinutes(range.start.start) > nowMinutes;
  });
  if (next) next.status = "next";

  let nextDay = null;
  if (!todayEntries.length && !tomorrowEntries.length) {
    for (let offset = 2; offset <= 7; offset += 1) {
      const date = new Date(todayDate);
      date.setDate(date.getDate() + offset);
      const dayName = AR_DAYS[date.getDay()];
      const entries = getDayEntries(dayName, section);
      if (entries.length) {
        nextDay = { dayName, date, entries };
        break;
      }
    }
  }

  const focusEntries = [...todayEntries, ...tomorrowEntries];
  const focusSource = focusEntries.length ? focusEntries : nextDay?.entries || [];
  const focusSubjectIds = [
    ...new Set(focusSource.map((entry) => entry.subjectId).filter(Boolean)),
  ];

  return {
    today: { dayName: todayName, date: todayDate, entries: annotatedToday },
    tomorrow: { dayName: tomorrowName, date: tomorrowDate, entries: tomorrowEntries },
    nextDay,
    focusSubjectIds,
  };
}

function getSubjectStudyRatio(subject) {
  const studiedMap = getStudied();
  if (isUnitsSubject(subject)) {
    const units = trackedUnits(subject);
    const total = units.length;
    const studied = units.filter((unit) => Boolean(studiedMap[`${subject.id}:${unit.id}`])).length;
    return { studied, total };
  }
  const total = lectureTotal(subject);
  let studied = 0;
  for (let lec = 1; lec <= total; lec += 1) {
    if (studiedMap[`${subject.id}:${lec}`]) studied += 1;
  }
  return { studied, total };
}

function getSemesterStudySummary() {
  const studiedMap = getStudied();
  let studied = 0;
  let total = 0;
  for (const subject of state.data?.subjects || []) {
    if (!isStudySubject(subject)) continue;
    if (isUnitsSubject(subject)) {
      const units = trackedUnits(subject);
      total += units.length;
      for (const unit of units) {
        if (studiedMap[`${subject.id}:${unit.id}`]) studied += 1;
      }
      continue;
    }
    const count = lectureTotal(subject);
    total += count;
    for (let lecture = 1; lecture <= count; lecture += 1) {
      if (studiedMap[`${subject.id}:${lecture}`]) studied += 1;
    }
  }
  return {
    studied,
    total,
    percent: total ? Math.round((studied / total) * 100) : 0,
  };
}

function homeFileHref(subject, file) {
  if (file.unit) return `#${subject.id}/unit-${file.unit}`;
  if (Number.isInteger(file.lecture)) return `#${subject.id}/lec-${file.lecture}`;
  const sectionId = sectionIdOf(subject, file);
  return sectionId ? `#${subject.id}/${sectionId}` : `#${subject.id}`;
}

function homeStudiedKey(subject, file) {
  if (file.unit) return `${subject.id}:${file.unit}`;
  if (Number.isInteger(file.lecture)) return `${subject.id}:${file.lecture}`;
  return null;
}

const HOME_LECTURE_KIND_RANK = {
  lecture: 0,
  summary: 1,
  questions: 2,
  solution: 3,
};
const HOME_VISIBLE_LECTURES = 4;

function pickPrimaryHomeRecent(entries) {
  return [...entries].sort((a, b) => {
    const lecA = Number.isInteger(a.file.lecture) ? a.file.lecture : -1;
    const lecB = Number.isInteger(b.file.lecture) ? b.file.lecture : -1;
    if (lecB !== lecA) return lecB - lecA;
    const rankA = HOME_LECTURE_KIND_RANK[a.file.kind] ?? 4;
    const rankB = HOME_LECTURE_KIND_RANK[b.file.kind] ?? 4;
    if (rankA !== rankB) return rankA - rankB;
    return b.added - a.added;
  })[0];
}

function collectHomeLectures(focusSubjectIds, now = getCountdownNow()) {
  const focusList = [...new Set(focusSubjectIds || [])];
  const studiedMap = getStudied();
  const nowMs = now.getTime();
  const recentBySubject = new Map();

  for (const subject of state.data?.subjects || []) {
    for (const section of subject.sections || []) {
      if (isReviewSection(section)) continue;
      for (const file of section.files || []) {
        if (!file.addedAt) continue;
        if (file.kind === "review" || file.kind === "book" || file.slot === "book") continue;
        const added = Date.parse(file.addedAt);
        if (Number.isNaN(added)) continue;
        const diff = nowMs - added;
        if (diff < -60000 || diff > HOME_RECENT_WINDOW_MS) continue;
        if (!recentBySubject.has(subject.id)) recentBySubject.set(subject.id, []);
        recentBySubject.get(subject.id).push({ subject, file, added });
      }
    }
  }

  const items = [];
  const seenSubjects = new Set();
  const buildRecentItem = (subjectId) => {
    const entries = recentBySubject.get(subjectId);
    if (!entries?.length) return null;
    const primary = pickPrimaryHomeRecent(entries);
    if (!primary?.file?.path) return null;
    const { subject, file } = primary;
    const studiedKey = homeStudiedKey(subject, file);
    const latestAdded = Math.max(...entries.map((entry) => entry.added));
    return {
      kind: "new",
      subject,
      file,
      label: Number.isInteger(file.lecture) ? `محاضرة ${file.lecture} · جديد` : "جديد",
      extraCount: Math.max(0, entries.length - 1),
      timeLabel: formatRelativeTimeAr(new Date(latestAdded).toISOString()),
      href: homeFileHref(subject, file),
      studied: Boolean(studiedKey && studiedMap[studiedKey]),
    };
  };

  const buildLatestItem = (subjectId) => {
    const subject = subjectById(subjectId);
    if (!subject) return null;
    if (isUnitsSubject(subject)) {
      const unitsReversed = [...trackedUnits(subject)].reverse();
      const unit = unitsReversed.find((entry) =>
        subjectFiles(subject).some((file) => file.unit === entry.id),
      );
      if (!unit) return null;
      const files = subjectFiles(subject).filter((file) => file.unit === unit.id);
      const file = files.find((entry) => entry.slot === "book") || files[0];
      if (!file) return null;
      return {
        kind: "latest",
        subject,
        file,
        label: unit.shortLabel || unit.badge || "آخر فصل",
        extraCount: 0,
        timeLabel: "",
        href: `#${subject.id}/unit-${unit.id}`,
        studied: Boolean(studiedMap[`${subject.id}:${unit.id}`]),
      };
    }

    const latest = maxLecture(subject);
    if (!latest) return null;
    const lectureFiles = subjectFiles(subject).filter((file) =>
      fileAppliesToLecture(file, latest),
    );
    const file =
      lectureFiles.find((entry) => entry.kind === "lecture") ||
      lectureFiles.find((entry) => entry.kind === "summary") ||
      lectureFiles[0];
    if (!file) return null;
    return {
      kind: "latest",
      subject,
      file,
      label: `محاضرة ${latest}`,
      extraCount: 0,
      timeLabel: "",
      href: `#${subject.id}/lec-${latest}`,
      studied: Boolean(studiedMap[`${subject.id}:${latest}`]),
    };
  };

  // 1. Today & Tomorrow subjects first (in schedule order; prefer new uploads this week)
  const targetIds = focusList.length
    ? focusList
    : (state.data?.subjects || []).map((subject) => subject.id);

  for (const subjectId of targetIds) {
    if (seenSubjects.has(subjectId)) continue;
    const item = buildRecentItem(subjectId) || buildLatestItem(subjectId);
    if (!item) continue;
    seenSubjects.add(subjectId);
    items.push(item);
  }

  // 2. Remaining subjects that received actual new uploads this week (newest first)
  const otherRecent = [...recentBySubject.entries()]
    .filter(([subjectId]) => !seenSubjects.has(subjectId))
    .map(([subjectId, entries]) => ({
      subjectId,
      latestAdded: Math.max(...entries.map((entry) => entry.added)),
    }))
    .sort((a, b) => b.latestAdded - a.latestAdded);

  for (const { subjectId } of otherRecent) {
    const item = buildRecentItem(subjectId);
    if (!item) continue;
    seenSubjects.add(subjectId);
    items.push(item);
  }

  return items;
}

function renderSectionOnboarding() {
  return `<div class="home-page home-page-onboard">
    <section class="home-onboard">
      <div class="home-onboard-mark">
        <img src="assets/logo.png" alt="" width="46" height="46">
      </div>
      <span class="home-onboard-kicker">الرئيسية</span>
      <h2>اختر سكشنك لتخصيص صفحتك</h2>
      <p>ستحفظ الصفحة الرئيسية سكشنك وتعرض لك جدول اليوم وغدًا، وأحدث المحاضرات، ومتطلبات الأسبوع تلقائيًا.</p>
      <div class="onboard-grid">
        ${getSectionValues()
          .map(
            (value) =>
              `<button class="onboard-sec-btn" type="button" data-pick-section="${esc(value)}">سكشن ${esc(value)}</button>`,
          )
          .join("")}
      </div>
      <button class="onboard-skip" type="button" data-pick-section="${esc(getSectionValues()[0] || "1")}">متابعة مؤقتاً بسكشن ${esc(getSectionValues()[0] || "1")}</button>
    </section>
  </div>`;
}

function renderHomeEvent(entry, withStatus = false) {
  const subject = subjectById(entry.subjectId);
  const range = eventPeriodRange(entry);
  const status = entry.status || "";
  const statusLabel =
    status === "now" ? "الآن" : status === "next" ? "التالي" : status === "done" ? "انتهى" : "";
  const statusHtml = statusLabel
    ? `<span class="home-event-status is-${status}">${statusLabel}</span>`
    : "";
  const typeLabel = entry.type === "section" ? "سكشن" : "محاضرة";
  return `<a class="home-event${withStatus && status ? ` is-${status}` : ""}" href="#${esc(entry.subjectId)}" style="--home-accent:${esc(subject?.accent || "#4e8d9c")}">
    <span class="home-event-dot"></span>
    <span class="home-event-time" dir="ltr">${esc(range.label)}</span>
    <span class="home-event-main">
      <strong>${esc(entry.title || subject?.nameAr || "محاضرة")}</strong>
      <span>${esc(entry.room || "")}${entry.instructor ? ` · ${esc(entry.instructor)}` : ""}</span>
    </span>
    <span class="home-event-end">
      ${statusHtml}
      <span class="home-event-type">${typeLabel}</span>
    </span>
  </a>`;
}

function renderHomeDayGroup(label, date, entries, withStatus = false) {
  return `<div class="home-day-group">
    <div class="home-day-label">
      <strong>${esc(label)}</strong>
      <span>${esc(formatDateShort(date))}</span>
    </div>
    ${
      entries.length
        ? `<div class="home-day-events">${entries
            .map((entry) => renderHomeEvent(entry, withStatus))
            .join("")}</div>`
        : `<span class="home-day-empty">لا توجد محاضرات</span>`
    }
  </div>`;
}

function renderHomeScheduleCard(sched) {
  const bothEmpty = !sched.today.entries.length && !sched.tomorrow.entries.length;
  const fallback = bothEmpty && sched.nextDay;
  const examRows = getFinalExamRows();
  const nextExam = examRows.find((row) => !row.isPast) || examRows[0] || null;
  const examStripHtml = nextExam
    ? `<a class="home-exam-strip" href="#schedule/final-exams" style="--accent:${esc(nextExam.accent)}">
        <div class="home-exam-strip-main">
          <span class="home-exam-kicker">${nextExam.isPast ? "امتحانات الفاينل" : "الفاينل القادم"}</span>
          <span class="home-exam-dot" aria-hidden="true"></span>
          <strong class="home-exam-title">${esc(nextExam.title)}</strong>
          <span class="home-exam-meta">${esc(nextExam.day)} ${esc(nextExam.dateLabel)} · <bdi dir="ltr">${esc(nextExam.timeLabel)}</bdi></span>
        </div>
        <div class="home-exam-strip-end">
          <span class="home-exam-pill ${esc(nextExam.statusClass)}">${esc(nextExam.statusLabel)}</span>
          <span class="home-exam-cta">جدول الفاينل</span>
        </div>
      </a>`
    : "";
  return `<section class="home-card home-schedule-card${isPracticalWeekActive() ? " is-practical-week" : ""}" id="sec-home-schedule" data-spy-section="home-schedule" data-spy-label="جدول اليوم وغدًا">
    <div class="home-card-head">
      <div>
        <span class="smart-kicker">جدولك الدراسي</span>
        <h3>اليوم وغدًا · سكشن ${esc(state.section)}</h3>
      </div>
      <a class="home-card-link" href="#schedule">الجدول الكامل</a>
    </div>
    ${
      fallback
        ? `<p class="home-free-note">اليوم وغدًا إجازة — أقرب يوم دراسي: ${esc(sched.nextDay.dayName)}</p>
           ${renderHomeDayGroup(`أقرب يوم دراسي · ${sched.nextDay.dayName}`, sched.nextDay.date, sched.nextDay.entries)}`
        : `<div class="home-days-grid">${renderHomeDayGroup(`اليوم · ${sched.today.dayName}`, sched.today.date, sched.today.entries, true)}
           ${renderHomeDayGroup(`غدًا · ${sched.tomorrow.dayName}`, sched.tomorrow.date, sched.tomorrow.entries)}</div>`
    }
    ${examStripHtml}
  </section>`;
}

function homeTasksMarkup(focusSubjectIds) {
  return renderWeeklyTasksCard({
    section: state.section,
    kicker: "أخبار ومطلوب الأسبوع",
    heading: "متطلبات الدكاترة والمعيدين",
    newsHeading: "أخبار وتنبيهات الإدارة والدكاترة",
    mixedHeading: "أخبار ومتطلبات الدكاترة والمعيدين",
    highlightSubjectIds: new Set(focusSubjectIds || []),
    className: "home-card",
  });
}

function renderHomeTasksSlot(focusSubjectIds) {
  return `<div class="home-tasks-slot" data-home-tasks-slot id="sec-home-tasks" data-spy-section="home-tasks" data-spy-label="أخبار ومطلوب الأسبوع">${homeTasksMarkup(focusSubjectIds)}</div>`;
}

function formatExtraFilesBadge(count) {
  if (count <= 0) return "";
  if (count === 1) return "+ملف آخر";
  if (count === 2) return "+ملفان";
  return count <= 10 ? `+${count} ملفات` : `+${count} ملف`;
}

function renderHomeLecturesCard(items, focusSubjectIds) {
  const heading = focusSubjectIds.length
    ? "أحدث المحاضرات لمواد اليوم وغدًا"
    : "أحدث المحاضرات المتاحة";
  const hasMore = items.length > HOME_VISIBLE_LECTURES;
  const visibleItems =
    hasMore && !state.homeLecturesExpanded ? items.slice(0, HOME_VISIBLE_LECTURES) : items;
  const hiddenCount = Math.max(0, items.length - visibleItems.length);
  const body = visibleItems.length
    ? `<div class="home-lec-list">${visibleItems
        .map((item) => {
          const subject = item.subject;
          const file = item.file;
          const meta =
            item.kind === "new" && item.timeLabel
              ? `${item.timeLabel} · ${fmtSize(file.size)}`
              : fmtSize(file.size);
          const extraLabel = formatExtraFilesBadge(item.extraCount || 0);
          return `<div class="home-lec-item" style="--home-accent:${esc(subject.accent)}">
            <div class="home-lec-body">
              <div class="home-lec-top">
                <span class="home-lec-dot"></span>
                <a class="home-lec-subject" href="#${esc(subject.id)}">${esc(subject.nameAr)}</a>
                <span class="home-new-badge${item.kind === "new" ? " is-new" : ""}">${esc(item.label)}</span>
                ${extraLabel ? `<span class="home-extra-badge">${esc(extraLabel)}</span>` : ""}
                ${item.studied ? `<span class="home-studied-badge" title="تمت المذاكرة">✓</span>` : ""}
              </div>
              <div class="home-lec-sub">
                <span class="home-lec-title" title="${esc(file.title)}">${esc(file.title)}</span>
                <span class="home-lec-meta" dir="ltr">${esc(meta)}</span>
              </div>
            </div>
            <div class="home-lec-actions">
              <button class="home-mini-btn" type="button" data-home-preview data-subject="${esc(subject.id)}" data-file="${esc(file.path)}">معاينة</button>
              <a class="home-mini-btn is-solid" href="${esc(item.href)}">فتح</a>
            </div>
          </div>`;
        })
        .join("")}</div>${
        hasMore
          ? `<button class="home-lec-more-btn" type="button" data-home-lectures-toggle="1" aria-expanded="${state.homeLecturesExpanded ? "true" : "false"}">${
              state.homeLecturesExpanded
                ? "عرض أقل"
                : `عرض باقي المواد (+${hiddenCount})`
            }</button>`
          : ""
      }`
    : `<div class="home-empty">${ICONS.lecture}<strong>لا توجد محاضرات متاحة حالياً</strong><span>ستظهر أحدث المحاضرات هنا فور إضافتها.</span></div>`;

  return `<section class="home-card home-lectures-card" id="sec-home-lectures" data-spy-section="home-lectures" data-spy-label="آخر المحاضرات">
    <div class="home-card-head">
      <div>
        <span class="smart-kicker">محاضرات الأسبوع</span>
        <h3>${esc(heading)}</h3>
      </div>
      <span class="home-card-count">${items.length}</span>
    </div>
    ${body}
  </section>`;
}

function homeQuizContent() {
  const summary = window.HubQuiz?.getSummary?.() || null;
  const engaged = Boolean(
    summary &&
      (summary.attempts > 0 ||
        summary.activeMistakes > 0 ||
        summary.masteredMistakes > 0 ||
        summary.hasInProgress),
  );

  if (!engaged) {
    return `<section class="home-card home-quiz-card">
      <div class="home-card-head">
        <div>
          <span class="smart-kicker">امتحني</span>
          <h3>ملخص أدائك في امتحني</h3>
        </div>
      </div>
      <div class="home-quiz-empty">
        ${ICONS.question}
        <strong>لا توجد محاولات بعد</strong>
        <span>ابدأ اختبارًا سريعًا لمتابعة متوسط درجاتك والأخطاء التي تحتاج إلى مراجعة.</span>
        <a class="home-mini-btn is-solid" href="#practice">اختبار سريع</a>
      </div>
    </section>`;
  }

  const avg = summary.avgScore === null ? "—" : `${summary.avgScore}%`;
  const resume = summary.hasInProgress
    ? `<a class="home-quiz-resume" href="#practice${summary.hasInProgress.subjectId !== "all" ? `/${esc(summary.hasInProgress.subjectId)}` : ""}">
        <span class="home-quiz-resume-dot"></span>
        <span>
          <strong>لديك اختبار غير مكتمل: ${esc(summary.hasInProgress.subjectName)}</strong>
          <span>${summary.hasInProgress.answered} من ${summary.hasInProgress.total} سؤال · استكمل من حيث توقفت</span>
        </span>
        <span class="home-quiz-resume-cta">استكمال</span>
      </a>`
    : "";
  const last = summary.lastAttempt
    ? `<p class="home-quiz-note">آخر محاولة: ${esc(summary.lastAttempt.subjectName)} · ${summary.lastAttempt.correct}/${summary.lastAttempt.answered} (${summary.lastAttempt.percent}%)</p>`
    : "";
  const weakest = summary.weakestSubject
    ? summary.weakestSubject.mistakes > 0
      ? `ركز على ${esc(summary.weakestSubject.subjectName)} — عندك ${summary.weakestSubject.mistakes} سؤال محتاج مراجعة.`
      : `أقرب مادة للمراجعة: ${esc(summary.weakestSubject.subjectName)}${
          summary.weakestSubject.avgScore !== null
            ? ` (متوسط ${summary.weakestSubject.avgScore}%)`
            : ""
        }.`
    : "أداؤك متوازن — استمر في التدريب للحفاظ على مستواك.";

  return `<section class="home-card home-quiz-card">
    <div class="home-card-head">
      <div>
        <span class="smart-kicker">امتحني</span>
        <h3>ملخص أدائك في امتحني</h3>
      </div>
      <a class="home-card-link" href="#mistakes">أخطائي</a>
    </div>
    <div class="home-quiz-stats">
      <div class="home-quiz-stat"><span>متوسط الدرجات</span><strong>${esc(avg)}</strong></div>
      <div class="home-quiz-stat"><span>اختبارات مكتملة</span><strong>${summary.attempts}</strong></div>
      <div class="home-quiz-stat"><span>أخطاء للمراجعة</span><strong>${summary.activeMistakes}</strong></div>
    </div>
    ${resume}
    ${last}
    <p class="home-quiz-tip">${weakest}</p>
    <div class="home-quiz-actions">
      <a class="home-mini-btn" href="#mistakes">راجع أخطائك</a>
      <a class="home-mini-btn is-solid" href="#practice">اختبار سريع</a>
    </div>
  </section>`;
}

function renderHomeQuizSlot() {
  return `<div class="home-quiz-slot" data-home-quiz-slot id="sec-home-quiz" data-spy-section="home-quiz" data-spy-label="ملخص أدائك في امتحني">${homeQuizContent()}</div>`;
}

function refreshHomeTasksSlot() {
  const slot = viewEl.querySelector("[data-home-tasks-slot]");
  if (!slot) return;
  const focusSubjectIds = resolveHomeSchedule(state.section).focusSubjectIds;
  slot.innerHTML = homeTasksMarkup(focusSubjectIds);
}

function refreshHomeQuizSlot() {
  const slot = viewEl.querySelector("[data-home-quiz-slot]");
  if (!slot) return;
  slot.innerHTML = homeQuizContent();
}

function refreshHomeFocusSlot() {
  const slot = viewEl.querySelector("[data-home-focus-slot]");
  if (!slot) return;
  slot.innerHTML = homeFocusCardMarkup();
}

function formatFocusDurationAr(minutes) {
  const mins = Math.max(0, Math.round(Number(minutes) || 0));
  if (mins < 60) return `${mins} د`;
  const hours = Math.floor(mins / 60);
  const rem = mins % 60;
  return rem ? `${hours} س ${rem} د` : `${hours} س`;
}

function homeFocusGoalMarkup(today) {
  let goal = 60;
  try {
    goal = Number(window.HubPomodoro?.getFocusGoal?.()) || 60;
  } catch {
    goal = 60;
  }
  const pct = Math.min(100, Math.round((Math.max(0, Number(today) || 0) / goal) * 100));
  return `<div class="home-focus-goal${pct >= 100 ? " is-complete" : ""}">
    <div class="home-focus-goal-head">
      <span>هدف التركيز اليومي</span>
      <strong dir="ltr">${esc(formatFocusDurationAr(today))} / ${esc(formatFocusDurationAr(goal))}</strong>
    </div>
    <span class="home-focus-goal-bar" aria-hidden="true"><span style="width:${pct}%"></span></span>
    <div class="home-focus-goal-presets" role="group" aria-label="تعديل هدف التركيز اليومي">
      ${[30, 60, 90, 120, 180]
        .map(
          (minutes) =>
            `<button class="home-focus-goal-preset${goal === minutes ? " is-active" : ""}" type="button" data-focus-goal="${minutes}" aria-pressed="${goal === minutes}">${minutes} د</button>`,
        )
        .join("")}
    </div>
  </div>`;
}

function homeFocusCardMarkup() {
  let summary = null;
  try {
    summary = window.HubPomodoro?.getSummary() || null;
  } catch {
    summary = null;
  }
  const total = Number(summary?.totalMinutes) || 0;
  const today = Number(summary?.todayMinutes) || 0;
  const sessions = Number(summary?.sessionsCount) || 0;
  const bySubject = summary?.bySubject || {};
  const subjects = (state.data?.subjects || []).filter(isStudySubject);

  if (isExamPeriodActive()) {
    let goal = 60;
    try {
      goal = Number(window.HubPomodoro?.getFocusGoal?.()) || 60;
    } catch {
      goal = 60;
    }
    const pct = Math.min(100, Math.round((Math.max(0, today) / goal) * 100));
    const activeSubj = resolveActiveExamSubject();
    return `<section class="home-card exam-focus-bar${pct >= 100 ? " is-complete" : ""}">
      <button class="exam-focus-meta" type="button" data-open-pomodoro-tracker aria-label="عرض سجل التركيز وتعديل الهدف اليومي">
        <div class="exam-focus-copy">
          <span class="exam-focus-label">تركيز اليوم</span>
          <strong dir="ltr">${esc(formatFocusDurationAr(today))} / ${esc(formatFocusDurationAr(goal))}</strong>
        </div>
        <span class="home-focus-goal-bar" aria-hidden="true"><span style="width:${pct}%"></span></span>
      </button>
      <div class="exam-focus-actions">
        <button class="btn btn-sm exam-focus-start" type="button" data-open-pomodoro-subject="${esc(activeSubj || "")}">
          ${ICONS.clock}<span>ابدأ 25 د</span>
        </button>
        <a class="btn btn-sm exam-focus-azkar" href="#azkar">
          ${ICONS.crescent}<span>الأذكار</span>
        </a>
      </div>
    </section>`;
  }

  if (!total) {
    return `<section class="home-card home-focus-card">
      <div class="home-card-head">
        <div>
          <span class="smart-kicker">سجل التركيز</span>
          <h3>وقت مذاكرتك حسب المادة</h3>
        </div>
        <div class="home-focus-head-actions">
          <a class="home-card-link" href="#azkar">الأذكار</a>
          <button class="home-card-link home-link-btn" type="button" data-open-wrapped>ملخص إنجازي</button>
          <button class="home-card-link home-link-btn" type="button" data-open-pomodoro-tracker>السجل الكامل</button>
        </div>
      </div>
      ${homeFocusGoalMarkup(today)}
      <div class="home-focus-empty">
        <p>ابدأ جلسة تركيز لأي مادة وهيتحسب وقت كل مادة هنا بشكل منفصل تلقائياً.</p>
        <button class="home-mini-btn is-solid" type="button" data-open-pomodoro>ابدأ أول جلسة</button>
      </div>
    </section>`;
  }

  const SUBJECT_BAR_BASE_MIN = 240;
  const rows = subjects
    .map((subj, idx) => ({
      subject: subj,
      minutes: Math.max(0, Number(bySubject[subj.id]) || 0),
      idx,
    }))
    .sort((a, b) => b.minutes - a.minutes || a.idx - b.idx);
  const scaleMins = Math.max(SUBJECT_BAR_BASE_MIN, ...rows.map((r) => r.minutes));

  const listHtml = rows
    .map(({ subject, minutes }) => {
      const width = minutes ? Math.min(100, Math.max(4, Math.round((minutes / scaleMins) * 100))) : 0;
      return `<div class="home-track-row${minutes ? " has-time" : ""}" style="--track-accent:${esc(subject.accent || "#4e8d9c")}">
        <div class="home-track-top">
          <span class="home-track-name">
            <span class="home-track-dot" aria-hidden="true"></span>
            <a href="#${esc(subject.id)}">${esc(subject.nameAr)}</a>
          </span>
          <span class="home-track-meta">
            <strong>${esc(formatFocusDurationAr(minutes))}</strong>
          </span>
        </div>
        <span class="home-track-bar" aria-hidden="true"><span style="width:${width}%"></span></span>
      </div>`;
    })
    .join("");

  return `<section class="home-card home-focus-card">
    <div class="home-card-head">
      <div>
        <span class="smart-kicker">سجل التركيز</span>
        <h3>وقت مذاكرتك حسب المادة</h3>
      </div>
      <div class="home-focus-head-actions">
        <a class="home-card-link" href="#azkar">الأذكار</a>
        <button class="home-card-link home-link-btn" type="button" data-open-wrapped>ملخص إنجازي</button>
        <button class="home-card-link home-link-btn" type="button" data-open-pomodoro-tracker>السجل الكامل</button>
      </div>
    </div>
    <div class="home-focus-kpis">
      <div class="home-focus-kpi"><span>اليوم</span><strong>${esc(formatFocusDurationAr(today))}</strong></div>
      <div class="home-focus-kpi"><span>الإجمالي</span><strong>${esc(formatFocusDurationAr(total))}</strong></div>
      <div class="home-focus-kpi"><span>الجلسات</span><strong>${sessions}</strong></div>
    </div>
    ${homeFocusGoalMarkup(today)}
    <div class="home-track-list">${listHtml}</div>
  </section>`;
}

function renderHomeFocusSlot() {
  return `<div class="home-focus-slot" data-home-focus-slot id="sec-home-focus" data-spy-section="home-focus" data-spy-label="وقت المذاكرة">${homeFocusCardMarkup()}</div>`;
}

function homeFocusActionMarkup() {
  let summary = null;
  try {
    summary = window.HubPomodoro?.getSummary() || null;
  } catch {
    summary = null;
  }
  const active = summary?.status === "running" || summary?.status === "paused";
  const completed = summary?.status === "completed";
  const isStopwatch = summary?.mode === "stopwatch";
  const label = completed
    ? "تأكيد التركيز"
    : active
      ? isStopwatch
        ? "ساعة الإيقاف تعمل"
        : "المؤقت يعمل"
      : "25 دقيقة";
  const aria = completed
    ? "استكمال جلسة التركيز"
    : active
      ? "افتح مؤقت التركيز"
      : "ابدأ مؤقت التركيز — 25 دقيقة";
  return `<button class="home-focus-btn${active ? " is-live" : ""}${completed ? " is-completed" : ""}" type="button" data-open-pomodoro aria-label="${esc(aria)}" title="${esc(aria)}">
    <span class="home-focus-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none"><path d="M12 7.8c-1.8-1-4.8-.9-6.6 1-1.9 2-2.2 5.4-1.3 8.1.9 2.6 3.1 4.1 6.2 4.1h3.4c3.1 0 5.3-1.5 6.2-4.1.9-2.7.6-6.1-1.3-8.1-1.8-1.9-4.8-2-6.6-1Z" stroke="var(--palette-flower, #c85f6b)" stroke-width="1.75" stroke-linejoin="round"/><path d="M12 7.8c0-1.7.4-3.1 1.2-4.1M8.2 6.1c1.3.3 2.7 1 3.8 1.7 1.1-.7 2.5-1.4 3.8-1.7" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 11.2v3.2l2.3 1.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </span>
    <span class="home-focus-text"><strong>${esc(label)}</strong></span>
  </button>`;
}

function renderHomeHero(now) {
  return `<section class="home-hero">
    <div class="home-hero-main">
      <h2>${esc(getTimeGreeting(now))}</h2>
      <span class="home-hero-sep" aria-hidden="true">·</span>
      <span class="home-date">${esc(formatDate(now))}</span>
    </div>
    <div class="home-hero-actions">
      <button class="btn-summarize-highlight home-summ-btn" type="button" data-open-summarizer="">
        ${ICONS.summary}
        <span>ملخص مخصص</span>
      </button>
      <span data-home-focus-action>${homeFocusActionMarkup()}</span>
    </div>
  </section>`;
}

function renderHomeSummarizerSpot() {
  const subjects = (state.data?.subjects || []).filter(isStudySubject);
  const chips = subjects
    .map(
      (subject) =>
        `<button class="home-summarizer-chip" type="button" data-summarize-subject="${esc(subject.id)}" style="--accent:${esc(subject.accent || "#4e8d9c")}"><span class="dot" style="background:${esc(subject.accent || "#4e8d9c")}"></span><span>${esc(subject.nameAr)}</span></button>`,
    )
    .join("");
  return `<section class="home-summarizer-spot" id="home-summarizer-spot" aria-label="مركز راجع و امتحن">
    <div class="home-summarizer-spot-copy">
      <span class="home-summarizer-kicker">جديد · مركز المذاكرة والامتحانات</span>
      <h2>راجع و امتحن</h2>
      <p class="home-summarizer-lead">مكان واحد يجمع لك كل أدوات المذاكرة:</p>
      <ul class="home-summarizer-bullets">
        <li>ملخصات شاملة لكل محاضرة وسكشن بالتعريفات والقوانين وجداول المقارنة</li>
        <li>بنك أسئلة تفاعلي للامتحانات والمراجعة</li>
        <li>بطاقات مراجعة سريعة ومتابعة لأخطائك</li>
      </ul>
      <div class="home-hub-pillars" role="navigation" aria-label="أقسام راجع و امتحن">
        <a class="home-hub-pillar" href="#guides">${ICONS.summary}<span>الملخصات</span></a>
        <a class="home-hub-pillar" href="#practice">${ICONS.question}<span>امتحني</span></a>
        <a class="home-hub-pillar" href="#flashcards">${ICONS.cards}<span>البطاقات</span></a>
        <a class="home-hub-pillar" href="#mistakes">${ICONS.bolt}<span>أخطائي</span></a>
      </div>
      ${chips ? `<div class="home-summarizer-chips">${chips}</div>` : ""}
    </div>
    <div class="home-summarizer-spot-actions">
      <button class="btn btn-win7 home-summarizer-spot-cta" type="button" data-open-summarizer="">
        ${ICONS.summary}
        <span>ابدأ المراجعة الآن</span>
      </button>
      <a class="btn btn-sm home-summarizer-spot-secondary" href="#practice">${ICONS.question}<span>امتحن نفسك</span></a>
    </div>
  </section>`;
}

function getSubjectInProgressQuiz(subjectId) {
  if (!subjectId) return null;
  for (const scope of ["lectures", "labs"]) {
    const key = scope === "labs" ? `hub:examState:${subjectId}:labs` : `hub:examState:${subjectId}`;
    const session = store.getJson(key, null);
    if (session && !session.finished && Array.isArray(session.ids) && session.ids.length) {
      const answered = session.answers && typeof session.answers === "object" ? Object.keys(session.answers).length : 0;
      return {
        subjectId,
        scope,
        answered,
        total: session.ids.length,
      };
    }
  }
  return null;
}

function getSubjectMistakesCount(subjectId) {
  if (!subjectId) return 0;
  const mistakesObj = store.getJson("hub:mistakes", {});
  if (!mistakesObj || typeof mistakesObj !== "object") return 0;
  let count = 0;
  for (const entry of Object.values(mistakesObj)) {
    if (entry && entry.subjectId === subjectId) count += 1;
  }
  return count;
}

function renderExamHome(now = getCountdownNow()) {
  const allRows = getFinalExamRows(state.schedule, now);
  const orderedRows = [...allRows.filter((row) => !row.isPast), ...allRows.filter((row) => row.isPast)];
  const studySubjects = getExamOrderedSubjects(state.data?.subjects || [], now).filter(isStudySubject);
  const resolvedId = resolveActiveExamSubject(now);
  const activeRow =
    orderedRows.find((row) => row.subjectId === resolvedId) ||
    orderedRows[0] ||
    null;
  const selectedId = activeRow?.subjectId || resolvedId || studySubjects[0]?.id || null;
  if (selectedId && selectedId !== state.activeExamSubject) {
    state.activeExamSubject = selectedId;
  }

  const activeSubject = selectedId ? subjectById(selectedId) : null;
  if (!activeSubject) {
    viewEl.innerHTML = `<div class="home-page exam-home"><div class="empty">${ICONS.calendar}<strong>لا توجد امتحانات مسجلة</strong></div></div>`;
    return;
  }

  if (
    selectedId &&
    !attemptedQuestionSubjects.has(selectedId) &&
    !state.questions?.[selectedId]
  ) {
    ensureQuestionsLoaded(selectedId).then(() => {
      if (
        state.feature === "home" &&
        !searchActive() &&
        isExamPeriodActive() &&
        resolveActiveExamSubject() === selectedId
      ) {
        renderHome();
      }
    });
  }

  const railHtml = orderedRows.length
    ? `<details class="exam-rail-picker" data-exam-rail-picker>
        <summary class="exam-rail-summary">
          <span class="exam-rail-summary-lead">
            <span class="exam-rail-dots" aria-hidden="true">
              ${orderedRows.map((row) => `<span class="exam-rail-dot${row.subjectId === selectedId ? " is-active" : ""}" style="background:${esc(row.accent)}"></span>`).join("")}
            </span>
            <strong>تبديل المادة</strong>
            <span class="exam-rail-summary-count">${orderedRows.length} امتحانات</span>
          </span>
          <span class="exam-rail-summary-cue">
            <span>تغيير</span>
            <svg class="mobile-subject-chevron" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </summary>
        <nav class="exam-home-rail" aria-label="الامتحانات القادمة">
          ${orderedRows
            .map((row) => {
              const active = row.subjectId === selectedId;
              return `<button class="exam-rail-pill${active ? " is-active" : ""}${row.isPast ? " is-past" : ""}" type="button" data-home-exam-subject="${esc(row.subjectId)}" aria-pressed="${active}" style="--accent:${esc(row.accent)}">
                <span class="exam-rail-top">
                  <span class="exam-rail-dot" aria-hidden="true"></span>
                  <strong class="exam-rail-name">${esc(row.title)}</strong>
                </span>
                <span class="exam-rail-meta">
                  <span>${esc(row.dateLabel)}</span>
                  <span class="exam-rail-status ${esc(row.statusClass)}">${esc(row.isPast ? "✓ انتهى" : row.statusLabel)}</span>
                </span>
              </button>`;
            })
            .join("")}
        </nav>
      </details>`
    : "";

  const inProgress = getSubjectInProgressQuiz(selectedId);
  const bankLoaded = Boolean(attemptedQuestionSubjects.has(selectedId) || state.questions?.[selectedId]);
  const quizSummaryMistakes = bankLoaded
    ? window.HubQuiz?.getSummary?.()?.bySubject?.[selectedId]?.activeMistakes
    : null;
  const mistakesCount =
    typeof quizSummaryMistakes === "number" ? quizSummaryMistakes : getSubjectMistakesCount(selectedId);
  const dueCount = bankLoaded ? window.HubFlashcards?.getDueCount?.(selectedId) || 0 : 0;

  const pendingItems = [];
  if (inProgress) {
    pendingItems.push({
      kind: "resume",
      label: `استكمل الاختبار (${inProgress.answered} من ${inProgress.total})`,
      whisper: `استكمل الاختبار (${inProgress.answered} من ${inProgress.total})`,
      href: `#practice/${selectedId}${inProgress.scope === "labs" ? "/labs" : ""}`,
    });
  }
  if (mistakesCount > 0) {
    pendingItems.push({
      kind: "mistakes",
      label: `راجع أخطائك (${mistakesCount} سؤال)`,
      whisper: `راجع ${mistakesCount} خطأ في المادة`,
      href: `#mistakes/${selectedId}`,
    });
  }
  if (dueCount > 0) {
    pendingItems.push({
      kind: "flashcards",
      label: `راجع البطاقات المستحقة (${dueCount})`,
      whisper: `${dueCount} بطاقة مستحقة اليوم`,
      href: `#flashcards/${selectedId}`,
    });
  }

  const primaryCtaHtml = pendingItems.length
    ? `<a class="btn btn-primary exam-hero-primary" href="${esc(pendingItems[0].href)}">${ICONS.play}<span>${esc(pendingItems[0].label)}</span></a>`
    : `<button class="btn btn-primary exam-hero-primary" type="button" data-review-quick="${esc(selectedId)}">${ICONS.play}<span>ابدأ تدريب سريع — 10 أسئلة</span></button>`;

  const whisperHtml =
    pendingItems.length > 1
      ? `<a class="exam-next-whisper" href="${esc(pendingItems[1].href)}"><span>وبعدها: ${esc(pendingItems[1].whisper)}</span><span aria-hidden="true">←</span></a>`
      : "";

  const blueprint = state.schedule?.coursesMeta?.[selectedId]?.finalBlueprint;
  const chapters = Array.isArray(blueprint?.chapters) ? blueprint.chapters : [];
  const blueprintHtml = chapters.length
    ? `<details class="exam-hero-blueprint">
        <summary>
          <span>${esc(blueprint.title || "توزيع امتحان الفاينل")} (${chapters.length} أجزاء)</span>
          <span class="ci-summary-chevron" aria-hidden="true">▾</span>
        </summary>
        <div class="exam-hero-blueprint-list">
          ${chapters
            .map(
              (ch) => `<div class="exam-hero-bp-row">
                <span class="fb-ch-badge" dir="ltr">Ch ${esc(ch.chapter)}</span>
                <span class="exam-hero-bp-badge">${esc(ch.badge || "")}</span>
                ${ch.summary ? `<span class="exam-hero-bp-text">${esc(ch.summary)}</span>` : ""}
              </div>`,
            )
            .join("")}
        </div>
      </details>`
    : "";

  const phaseLabel = activeRow
    ? activeRow.isNext
      ? "الامتحان القادم"
      : activeRow.isToday
        ? "امتحان اليوم"
        : activeRow.isPast
          ? "امتحان منتهي"
          : "امتحان الفاينل"
    : "المادة النشطة";
  const examMetaLine = activeRow
    ? `${phaseLabel} · ${activeRow.day} ${activeRow.dateLabel} · <bdi dir="ltr">${esc(activeRow.timeLabel)}</bdi>`
    : "";

  const guidesSub = "مراجعة للمادة كاملة";
  const cardsSub = !bankLoaded
    ? "مراجعة المفاهيم"
    : dueCount > 0
      ? `${dueCount} مستحقة اليوم`
      : "لا بطاقات مستحقة";
  const mistakesSub = mistakesCount > 0 ? `${mistakesCount} سؤال للمراجعة` : "لا أخطاء مسجلة";
  const examFilesCount = getSubjectExamFiles(activeSubject).length;

  viewEl.innerHTML = `<div class="home-page exam-home">
    ${railHtml}
    <section class="home-card exam-hero-card" style="--accent:${esc(activeSubject.accent || "#4e8d9c")}">
      <div class="exam-hero-head">
        <div class="exam-hero-titles">
          ${examMetaLine ? `<span class="exam-hero-eyebrow">${examMetaLine}</span>` : ""}
          <h2>${esc(activeSubject.nameAr)}</h2>
        </div>
        ${activeRow ? `<span class="exam-hero-badge ${esc(activeRow.statusClass)}">${esc(activeRow.isPast ? "✓ انتهى" : activeRow.statusLabel)}</span>` : ""}
      </div>
      ${blueprintHtml}
      ${primaryCtaHtml}
      ${whisperHtml}
      <div class="exam-launcher-grid" role="navigation" aria-label="أدوات المراجعة للمادة">
        <a class="exam-tile is-guides" href="#guides/${esc(selectedId)}">
          <span class="exam-tile-icon" aria-hidden="true">${ICONS.summary}</span>
          <span class="exam-tile-copy"><strong>الملخصات</strong><span>${esc(guidesSub)}</span></span>
        </a>
        <a class="exam-tile is-practice" href="#practice/${esc(selectedId)}">
          <span class="exam-tile-icon" aria-hidden="true">${ICONS.question}</span>
          <span class="exam-tile-copy"><strong>امتحني</strong><span>تدريب أو محاكاة مخصصة</span></span>
        </a>
        <a class="exam-tile is-flashcards" href="#flashcards/${esc(selectedId)}">
          <span class="exam-tile-icon" aria-hidden="true">${ICONS.cards}</span>
          <span class="exam-tile-copy"><strong>البطاقات</strong><span>${esc(cardsSub)}</span></span>
        </a>
        <a class="exam-tile is-mistakes" href="#mistakes/${esc(selectedId)}">
          <span class="exam-tile-icon" aria-hidden="true">${ICONS.bolt}</span>
          <span class="exam-tile-copy"><strong>أخطائي</strong><span>${esc(mistakesSub)}</span></span>
        </a>
      </div>
      <div class="exam-hero-links">
        ${examFilesCount > 0 ? `<a href="#exams/${esc(selectedId)}">امتحانات سابقة (${examFilesCount})</a>` : ""}
        <a href="#${esc(selectedId)}">ملفات المادة</a>
      </div>
    </section>
    ${renderHomeFocusSlot()}
  </div>`;
}

function renderHome() {
  const now = getCountdownNow();
  if (isExamPeriodActive(now)) {
    renderExamHome(now);
    return;
  }
  if (!state.sectionPicked) {
    viewEl.innerHTML = renderSectionOnboarding();
    return;
  }
  const sched = resolveHomeSchedule(state.section, now);
  viewEl.innerHTML = `<div class="home-page">
    <div class="home-grid">
      ${renderHomeSummarizerSpot()}
      ${renderHomeQuizSlot()}
      ${renderHomeFocusSlot()}
      ${renderHomeScheduleCard(sched)}
    </div>
  </div>`;
}

function homeReadinessMarkup() {
  return "";
}

function refreshReadiness() {}

function trackCurrentRouteView() {
  if (!window.HubAnalytics || typeof window.HubAnalytics.trackPageView !== "function") return;
  if (searchActive()) return;

  if (state.feature === "home") {
    window.HubAnalytics.trackPageView({
      page_path: "/home",
      hub_section: "home",
      feature: "home",
    });
    return;
  }
  if (state.feature === "schedule") {
    window.HubAnalytics.trackPageView({
      page_path: "/schedule",
      hub_section: "schedule",
      feature: "schedule",
    });
    return;
  }
  if (state.feature === "azkar") {
    const tab = state.azkarTab || "morning";
    window.HubAnalytics.trackPageView({
      page_path: `/azkar/${tab}`,
      hub_section: "azkar",
      feature: "azkar",
    });
    return;
  }
  if (state.feature === "exams") {
    const sid = state.examsSubject && state.examsSubject !== "all" ? state.examsSubject : null;
    window.HubAnalytics.trackPageView({
      page_path: sid ? `/exams/${sid}` : "/exams",
      hub_section: "materials",
      feature: "exams",
      subject_id: sid || "all",
    });
    return;
  }
  if (state.feature === "review") {
    const sid = state.reviewSubject || null;
    window.HubAnalytics.trackPageView({
      page_path: sid ? `/review/${sid}` : "/review",
      hub_section: "exam_review",
      feature: "review",
      subject_id: sid || undefined,
    });
    return;
  }
  if (state.feature === "practice") {
    const sid = state.practiceSubject && subjectById(state.practiceSubject) ? state.practiceSubject : null;
    window.HubAnalytics.trackPageView({
      page_path: sid ? `/exam/practice/${sid}` : "/exam/practice",
      hub_section: "exam_review",
      feature: "practice",
      subject_id: sid || "all",
    });
    return;
  }
  if (state.feature === "guides") {
    const sid = state.guidesSubject || null;
    if (sid && !Object.prototype.hasOwnProperty.call(loadedGuides, sid)) return;
    const uid = state.guidesUnit || null;
    const pathParts = ["/exam/guides", sid, uid].filter(Boolean).join("/");
    window.HubAnalytics.trackPageView({
      page_path: pathParts,
      hub_section: "exam_review",
      feature: "guides",
      subject_id: sid || undefined,
      unit_id: uid || undefined,
    });
    return;
  }
  if (state.feature === "flashcards") {
    const sid = state.flashcardsSubject || null;
    window.HubAnalytics.trackPageView({
      page_path: sid ? `/exam/flashcards/${sid}` : "/exam/flashcards",
      hub_section: "exam_review",
      feature: "flashcards",
      subject_id: sid || "all",
    });
    return;
  }
  if (state.feature === "mistakes") {
    const sid = state.mistakesSubject || null;
    window.HubAnalytics.trackPageView({
      page_path: sid ? `/exam/mistakes/${sid}` : "/exam/mistakes",
      hub_section: "exam_review",
      feature: "mistakes",
      subject_id: sid || "all",
    });
    return;
  }
  if (state.subjectId) {
    window.HubAnalytics.trackPageView({
      page_path: `/materials/${state.subjectId}`,
      hub_section: "materials",
      feature: "materials",
      subject_id: state.subjectId,
    });
  }
}

function render() {
  syncExamPeriodUi();
  renderModeSwitcher();
  renderExamCountdown();
  renderNotifications();
  renderSmartStrip();
  renderFacets();
  updateSearchPanel();
  if (searchActive()) {
    renderTabs();
    renderSearch(state.query);
    document.title = `نتائج البحث — ${state.data.title}`;
    return;
  }
  if (state.feature === "home") {
    renderTabs();
    renderHome();
    scheduleLazyExamStats();
    document.title = `الرئيسية — ${state.data.title}`;
    trackCurrentRouteView();
    return;
  }
  if (state.feature === "schedule") {
    renderTabs();
    renderSchedule();
    document.title = `الجدول الدراسي — ${state.data.title}`;
    if (pendingScheduleSection) {
      const targetId = pendingScheduleSection;
      pendingScheduleSection = null;
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    trackCurrentRouteView();
    return;
  }
  if (state.feature === "azkar") {
    renderTabs();
    renderAzkar();
    document.title = `الأذكار والأدعية — ${state.data.title}`;
    trackCurrentRouteView();
    return;
  }
  if (state.feature === "practice") {
    renderTabs();
    renderPractice();
    document.title = `امتحني — ${state.data.title}`;
    trackCurrentRouteView();
    return;
  }
  if (state.feature === "exams") {
    renderTabs();
    renderExamRevision();
    document.title = `مراجعة الامتحانات — ${state.data.title}`;
    trackCurrentRouteView();
    return;
  }
  if (state.feature === "review") {
    renderTabs();
    renderReview();
    document.title = `ابدأ المراجعة — ${state.data.title}`;
    trackCurrentRouteView();
    return;
  }
  if (state.feature === "guides") {
    renderTabs();
    renderGuides();
    trackCurrentRouteView();
    return;
  }
  if (state.feature === "mistakes") {
    renderTabs();
    renderMistakes();
    document.title = `بنك أخطائي — ${state.data.title}`;
    trackCurrentRouteView();
    return;
  }
  if (state.feature === "flashcards") {
    renderTabs();
    renderFlashcards();
    document.title = `بطاقات المراجعة — ${state.data.title}`;
    trackCurrentRouteView();
    return;
  }

  const subject = subjectById(state.subjectId) || subjectById(defaultSubjectId());
  if (!subject) return;
  state.subjectId = subject.id;
  renderTabs();

  if (state.renderedSubject !== subject.id) {
    state.renderedSubject = subject.id;
    tabsEl
      .querySelector(".tab.is-active")
      ?.scrollIntoView({ block: "nearest", inline: "center" });
  }

  renderSubject(subject);
  document.title = `${subject.nameAr} — ${state.data.title}`;
  trackCurrentRouteView();
}

function parseHash() {
  const rawHash = location.hash.replace(/^#/, "");
  let raw = rawHash;
  try {
    raw = decodeURIComponent(rawHash);
  } catch (error) {
    raw = rawHash;
  }
  if (!raw) return null;
  const [subjectId, sectionId, fileId] = raw.split("/");
  return { subjectId, sectionId, fileId, raw };
}

function clearSearch() {
  resetFacets();
  if (state.query || searchEl.value) {
    searchEl.value = "";
    state.query = "";
  }
}

let lastConfirmedHash = location.hash || "";

function routeTargetIdentity(parsed) {
  if (!parsed) return { feature: "home", subjectId: null };
  if (parsed.subjectId === "home") return { feature: "home", subjectId: null };
  if (parsed.subjectId === "schedule") return { feature: "schedule", subjectId: null };
  if (parsed.subjectId === "azkar") return { feature: "azkar", subjectId: null };
  if (parsed.subjectId === "exams" || parsed.subjectId === "exam-revision") {
    const valid = (state.data?.subjects || []).some((s) => s.id === parsed.sectionId);
    return { feature: "exams", subjectId: valid ? parsed.sectionId : null };
  }
  if (parsed.subjectId === "review") {
    const valid = (state.data?.subjects || []).some((s) => s.id === parsed.sectionId);
    return { feature: "review", subjectId: valid ? parsed.sectionId : null };
  }
  if (parsed.subjectId === "practice") {
    return { feature: "practice", subjectId: parsed.sectionId || null };
  }
  if (parsed.subjectId === "guides") {
    const valid = (state.data?.subjects || []).some((s) => s.id === parsed.sectionId);
    return { feature: "guides", subjectId: valid ? parsed.sectionId : null };
  }
  if (parsed.subjectId === "mistakes") {
    const valid = (state.data?.subjects || []).some((s) => s.id === parsed.sectionId);
    return { feature: "mistakes", subjectId: valid ? parsed.sectionId : null };
  }
  if (parsed.subjectId === "flashcards") {
    const valid = (state.data?.subjects || []).some((s) => s.id === parsed.sectionId);
    return { feature: "flashcards", subjectId: valid ? parsed.sectionId : null };
  }
  return { feature: null, subjectId: parsed.subjectId || null };
}

function shouldConfirmQuizLeave(parsed) {
  if (!window.HubQuiz?.hasActiveSession?.()) return false;
  if (parsed && (parsed.raw === "upload" || parsed.raw.indexOf("sync=") === 0)) return false;
  const target = routeTargetIdentity(parsed);
  if (target.feature !== state.feature) return true;
  if (target.feature === "practice" && target.subjectId !== (state.practiceSubject || null)) {
    return true;
  }
  if (target.feature === "mistakes" && target.subjectId !== (state.mistakesSubject || null)) {
    return true;
  }
  return false;
}

function route() {
  window.HubQuiz?.closeSync?.();
  const parsed = parseHash();
  if (parsed?.subjectId !== "guides") {
    if (window.HubGuides?.exitFocus) window.HubGuides.exitFocus();
    else document.body?.classList?.remove("is-guide-focus");
  }
  if (shouldConfirmQuizLeave(parsed)) {
    const ok = window.confirm(
      "لديك اختبار قيد التقدم. هل تريد مغادرته وفقدان الإجابات غير المحفوظة؟",
    );
    if (!ok) {
      history.replaceState(null, "", location.pathname + location.search + (lastConfirmedHash || "#practice"));
      renderModeSwitcher();
      renderTabs();
      return;
    }
    window.HubAnalytics?.trackEvent?.("quiz_abandon", {
      subject_id: state.practiceSubject || state.mistakesSubject || "all",
      reason: "navigation",
    });
  }
  const commitHash = () => {
    lastConfirmedHash = location.hash || "";
  };
  if (!parsed) {
    state.feature = "home";
    state.tabsExpanded = false;
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    commitHash();
    return;
  }

  if (parsed.raw.indexOf("sync=") === 0) {
    const payload = parsed.raw.slice(5);
    history.replaceState(null, "", location.pathname + location.search + "#mistakes");
    state.feature = "mistakes";
    state.mistakesSubject = null;
    state.mistakesSort = null;
    window.HubQuiz?.reset();
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.HubQuiz?.openSyncImport(payload);
    return;
  }

  if (parsed.raw === "upload") {
    openUpload();
    return;
  }

  if (parsed.subjectId === "home") {
    state.feature = "home";
    state.tabsExpanded = false;
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  if (parsed.subjectId === "schedule") {
    state.feature = "schedule";
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    if (!pendingScheduleSection && parsed.sectionId) {
      pendingScheduleSection = parsed.sectionId.startsWith("sec-")
        ? parsed.sectionId
        : `sec-${parsed.sectionId}`;
    }
    const scrollToSection = Boolean(pendingScheduleSection);
    render();
    if (!scrollToSection) window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  if (parsed.subjectId === "azkar") {
    state.feature = "azkar";
    state.azkarTab = ["morning", "evening", "duas"].includes(parsed.sectionId)
      ? parsed.sectionId
      : null;
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  if (parsed.subjectId === "practice") {
    state.feature = "practice";
    rememberExamTool("practice");
    if (parsed.sectionId && subjectById(parsed.sectionId) && isStudySubject(subjectById(parsed.sectionId))) {
      setActiveExamSubject(parsed.sectionId);
    }
    state.practiceSubject = parsed.sectionId || null;
    state.practiceScope = parsed.fileId === "labs" ? "labs" : "lectures";
    window.HubQuiz?.reset();
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  pendingQuickPracticeSubject = null;

  if (parsed.subjectId === "exams" || parsed.subjectId === "exam-revision") {
    state.feature = "exams";
    state.tabsExpanded = false;
    const reqSubject = parsed.sectionId;
    const reqCat = parsed.fileId;
    const validSubject =
      reqSubject && (state.data?.subjects || []).some((subject) => subject.id === reqSubject);
    state.examsSubject = validSubject ? reqSubject : "all";
    if (reqCat && EXAM_CATEGORY_IDS.has(reqCat)) {
      state.examsCategory = reqCat;
    } else if (!validSubject && reqSubject && EXAM_CATEGORY_IDS.has(reqSubject)) {
      state.examsCategory = reqSubject;
    } else {
      state.examsCategory = "all";
    }
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  if (parsed.subjectId === "review") {
    state.feature = "review";
    const requested = parsed.sectionId;
    const valid =
      requested &&
      (state.data?.subjects || []).some((subject) => subject.id === requested && isStudySubject(subject));
    state.reviewSubject = valid ? requested : null;
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  if (parsed.subjectId === "guides") {
    state.feature = "guides";
    rememberExamTool("guides");
    const requested = parsed.sectionId;
    const valid =
      requested &&
      (state.data?.subjects || []).some((subject) => subject.id === requested && isStudySubject(subject));
    if (valid) setActiveExamSubject(requested);
    state.guidesSubject = valid ? requested : null;
    state.guidesUnit = parsed.fileId || null;
    const hasReturn = Boolean(pendingGuideReturn || history.state?.guideReturn);
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    if (!hasReturn) window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  if (parsed.subjectId === "flashcards") {
    state.feature = "flashcards";
    rememberExamTool("flashcards");
    const requested = parsed.sectionId;
    const valid = requested && (state.data?.subjects || []).some((subject) => subject.id === requested);
    if (valid && isStudySubject(subjectById(requested))) setActiveExamSubject(requested);
    state.flashcardsSubject = valid ? requested : null;
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  if (parsed.subjectId === "mistakes") {
    state.feature = "mistakes";
    rememberExamTool("mistakes");
    const requested = parsed.sectionId;
    const valid = requested && (state.data?.subjects || []).some((subject) => subject.id === requested);
    if (valid && isStudySubject(subjectById(requested))) setActiveExamSubject(requested);
    state.mistakesSubject = valid ? requested : null;
    state.mistakesSort = pendingMistakesSort;
    pendingMistakesSort = null;
    window.HubQuiz?.reset();
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    lastConfirmedHash = location.hash || "";
    return;
  }

  const subject = state.data.subjects.find((entry) => entry.id === parsed.subjectId);
  if (!subject) {
    state.feature = "home";
    state.tabsExpanded = false;
    clearSearch();
    if (!modalEl.hidden) closePreview(false);
    render();
    lastConfirmedHash = location.hash || "";
    return;
  }

  clearSearch();
  const prevSubjectId = state.subjectId;
  state.feature = null;
  state.subjectId = subject.id;
  state.lastSubject = subject.id;
  if (isStudySubject(subject)) setActiveExamSubject(subject.id);
  state.tabsExpanded = false;
  if (prevSubjectId !== subject.id) state.subjectTab = "lectures";
  if (parsed.sectionId) {
    if (parsed.sectionId === "sections" || parsed.sectionId === "labs") {
      state.subjectTab = "sections";
    } else if (
      parsed.sectionId === "midterm-revision" ||
      parsed.sectionId === "review" ||
      subject.sections?.some((s) => isReviewSection(s) && s.id === parsed.sectionId)
    ) {
      state.subjectTab = "review";
    } else if (/^(?:lec-\d+|unit-.+)$/.test(parsed.sectionId)) {
      state.subjectTab = "lectures";
    }
  }
  render();
  scheduleLazyExamStats();
  lastConfirmedHash = location.hash || "";

  if (!parsed.fileId && !modalEl.hidden) closePreview(false);

  if (parsed.sectionId) {
    const lecMatch = /^lec-(\d+)$/.exec(parsed.sectionId);
    const unitMatch = /^unit-(.+)$/.exec(parsed.sectionId);
    if (lecMatch) {
      const card = viewEl.querySelector(`.lec-card[data-lecture="${lecMatch[1]}"]`);
      if (card) {
        setLecCardOpen(card, true, { persist: false });
        syncBulkLecturesButton();
        if (!parsed.fileId) card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    if (unitMatch) {
      const card = viewEl.querySelector(
        `.lec-card[data-unit="${CSS.escape(unitMatch[1])}"]`,
      );
      if (card) {
        const track = card.closest(".section.net-track");
        if (track) {
          track.dataset.open = "true";
          track.querySelector(".section-head")?.setAttribute("aria-expanded", "true");
        }
        setLecCardOpen(card, true, { persist: false });
        syncBulkLecturesButton();
        if (!parsed.fileId) card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }
    const sectionEl = viewEl.querySelector(
      `.section[data-section="${CSS.escape(parsed.sectionId)}"]`,
    );
    if (sectionEl) {
      sectionEl.dataset.open = "true";
      sectionEl.querySelector(".review-head-toggle, .section-head")?.setAttribute("aria-expanded", "true");
      if (!parsed.fileId) sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (!parsed.fileId) {
      const fallback =
        parsed.sectionId === "sec-final-blueprint" || parsed.sectionId === "final-blueprint"
          ? viewEl.querySelector("#sec-final-blueprint")
          : subject.sections?.some((s) => isReviewSection(s) && s.id === parsed.sectionId)
            ? viewEl.querySelector(".review-block")
            : parsed.sectionId === "lectures"
              ? viewEl.querySelector("#sec-matrix, .lec-list, .matrix-wrap")
              : null;
      if (fallback?.tagName === "DETAILS") fallback.open = true;
      fallback?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  if (parsed.fileId) {
    const file = subjectFiles(subject).find(
      (entry) => entry.id === parsed.fileId || entry.path.endsWith(`/${parsed.fileId}`),
    );
    if (file) openPreview(file, { fromDeepLink: true });
  }
}

function navigate(hash) {
  closeMobileTools();
  const next = `#${hash}`;
  if (location.hash === next) route();
  else location.hash = next;
}

tabsBarEl.addEventListener("click", (event) => {
  const toggleBtn = event.target.closest("[data-mobile-subjects-toggle]");
  if (toggleBtn) {
    setMobileTabsOpen(!state.tabsExpanded);
    return;
  }
  const quickRoute = event.target.closest(".mobile-exams-quick[data-route]");
  if (quickRoute) {
    setMobileTabsOpen(false);
    state.filtersOpen = false;
    clearSearch();
    navigate(quickRoute.dataset.route);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const tab = event.target.closest(".tab");
  if (!tab) return;
  setMobileTabsOpen(false);
  state.filtersOpen = false;
  clearSearch();
  if (tab.dataset.route) navigate(tab.dataset.route);
  else navigate(tab.dataset.subject);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function closeFileInfoBubble() {
  const existing = document.getElementById("file-info-bubble");
  if (existing) existing.remove();
  document.querySelectorAll(".act.info-btn.is-open").forEach((btn) => {
    btn.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
  });
}

function toggleFileInfoPanel(infoBtn) {
  const existing = document.getElementById("file-info-bubble");
  const isSame = existing && infoBtn.classList.contains("is-open");
  closeFileInfoBubble();
  if (isSame) return;

  const title = infoBtn.dataset.fileTitle || "معلومات عن الملف";
  const infoText = infoBtn.dataset.fileInfo || "";

  const bubble = document.createElement("div");
  bubble.id = "file-info-bubble";
  bubble.className = "file-info-bubble";
  bubble.setAttribute("role", "dialog");
  bubble.setAttribute("aria-label", title);
  bubble.innerHTML = `<div class="file-info-head">
    <span class="file-info-icon">${ICONS.info}</span>
    <strong class="file-info-title">${esc(title)}</strong>
    <button type="button" class="file-info-close" aria-label="إغلاق">×</button>
  </div>
  <p class="file-info-body">${esc(infoText).replace(/\n/g, "<br>")}</p>
  <span class="file-info-arrow" aria-hidden="true"></span>`;

  document.body.appendChild(bubble);
  infoBtn.classList.add("is-open");
  infoBtn.setAttribute("aria-expanded", "true");

  const rect = infoBtn.getBoundingClientRect();
  const bRect = bubble.getBoundingClientRect();
  const gap = 10;
  const pad = 12;

  let top = rect.top - bRect.height - gap;
  let placedBelow = false;
  if (top < pad) {
    top = rect.bottom + gap;
    placedBelow = true;
  }

  let left = rect.left + rect.width / 2 - bRect.width / 2;
  left = Math.max(pad, Math.min(left, window.innerWidth - bRect.width - pad));

  const arrowLeft = Math.max(14, Math.min(rect.left + rect.width / 2 - left, bRect.width - 14));
  const arrowEl = bubble.querySelector(".file-info-arrow");
  arrowEl.style.left = `${arrowLeft}px`;
  if (placedBelow) bubble.classList.add("is-below");

  bubble.style.top = `${Math.round(top)}px`;
  bubble.style.left = `${Math.round(left)}px`;

  const onDocClick = (e) => {
    if (bubble.contains(e.target) && !e.target.closest(".file-info-close")) return;
    if (e.target.closest("[data-file-info]") === infoBtn) return;
    cleanup();
  };
  const onKey = (e) => {
    if (e.key === "Escape") cleanup();
  };
  const onScrollOrResize = () => cleanup();

  const cleanup = () => {
    closeFileInfoBubble();
    document.removeEventListener("click", onDocClick);
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("scroll", onScrollOrResize, true);
    window.removeEventListener("resize", onScrollOrResize);
  };

  setTimeout(() => {
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
  }, 0);
}

viewEl.addEventListener("click", (event) => {
  if (event.target.closest("[data-open-summarizer]")) {
    navigate("review");
    return;
  }

  const examsCatBtn = event.target.closest("[data-exams-category]");
  if (examsCatBtn) {
    const nextCat = examsCatBtn.dataset.examsCategory;
    if (nextCat === "all" || EXAM_CATEGORY_IDS.has(nextCat)) {
      state.examsCategory = nextCat;
      const parts = ["exams"];
      if (state.examsSubject !== "all") parts.push(state.examsSubject);
      else if (nextCat !== "all") parts.push("all");
      if (nextCat !== "all") parts.push(nextCat);
      const nextHash = `#${parts.join("/")}`;
      if (location.hash !== nextHash) {
        history.replaceState(null, "", location.pathname + location.search + nextHash);
        lastConfirmedHash = nextHash;
      }
      renderExamRevision();
    }
    return;
  }

  const examsSubBtn = event.target.closest("[data-exams-subject]");
  if (examsSubBtn) {
    const nextSub = examsSubBtn.dataset.examsSubject;
    const valid = nextSub === "all" || (state.data?.subjects || []).some((s) => s.id === nextSub);
    if (valid) {
      state.examsSubject = nextSub;
      const parts = ["exams"];
      if (nextSub !== "all") parts.push(nextSub);
      else if (state.examsCategory !== "all") parts.push("all");
      if (state.examsCategory !== "all") parts.push(state.examsCategory);
      const nextHash = `#${parts.join("/")}`;
      if (location.hash !== nextHash) {
        history.replaceState(null, "", location.pathname + location.search + nextHash);
        lastConfirmedHash = nextHash;
      }
      renderExamRevision();
    }
    return;
  }

  if (event.target.closest("[data-exams-reset]")) {
    state.examsSubject = "all";
    state.examsCategory = "all";
    const nextHash = "#exams";
    if (location.hash !== nextHash) {
      history.replaceState(null, "", location.pathname + location.search + nextHash);
      lastConfirmedHash = nextHash;
    }
    renderExamRevision();
    return;
  }

  const reviewSubjectBtn = event.target.closest("[data-review-subject]");
  if (reviewSubjectBtn) {
    const sid = reviewSubjectBtn.dataset.reviewSubject;
    const valid = (state.data?.subjects || []).some((subject) => subject.id === sid && isStudySubject(subject));
    if (valid) {
      state.reviewSubject = sid;
      store.set("hub:lastReviewSubject", sid);
      const nextHash = `#review/${sid}`;
      if (location.hash !== nextHash) {
        history.replaceState(null, "", location.pathname + location.search + nextHash);
        lastConfirmedHash = nextHash;
      }
      renderReview();
      trackCurrentRouteView();
    }
    return;
  }

  const reviewQuickBtn = event.target.closest("[data-review-quick]");
  if (reviewQuickBtn) {
    const sid = reviewQuickBtn.dataset.reviewQuick;
    if (sid && subjectById(sid)) {
      pendingQuickPracticeSubject = sid;
      navigate(`practice/${sid}`);
    }
    return;
  }

  if (event.target.closest("[data-open-wrapped]")) {
    window.HubWrapped?.open?.("week");
    return;
  }

  const offlineBtn = event.target.closest("[data-offline-cache]");
  if (offlineBtn) {
    event.preventDefault();
    handleOfflineCache(offlineBtn);
    return;
  }

  const focusGoalBtn = event.target.closest("[data-focus-goal]");
  if (focusGoalBtn) {
    window.HubPomodoro?.setFocusGoal?.(focusGoalBtn.dataset.focusGoal);
    refreshHomeFocusSlot();
    refreshReadiness();
    return;
  }

  if (event.target.closest("[data-open-pomodoro-tracker]")) {
    window.HubPomodoro?.open({ tab: "tracker" });
    return;
  }

  if (event.target.closest("[data-open-pomodoro]")) {
    window.HubPomodoro?.open({ tab: "timer" });
    return;
  }

  const pomoSubjBtn = event.target.closest("[data-open-pomodoro-subject]");
  if (pomoSubjBtn) {
    const sid = pomoSubjBtn.dataset.openPomodoroSubject;
    if (sid && window.HubPomodoro?.openForSubject) {
      window.HubPomodoro.openForSubject(sid, { durationMin: 25, autoStart: false });
    } else {
      window.HubPomodoro?.open?.({ tab: "timer" });
    }
    return;
  }

  const examRailBtn = event.target.closest("[data-home-exam-subject]");
  if (examRailBtn) {
    const sid = examRailBtn.dataset.homeExamSubject;
    if (sid && subjectById(sid)) {
      setActiveExamSubject(sid);
      renderHome();
    }
    return;
  }

  const sectionBtn = event.target.closest("[data-pick-section]");
  if (sectionBtn) {
    const value = String(sectionBtn.dataset.pickSection);
    if (!getSectionValues().includes(value)) return;
    state.section = value;
    state.sectionPicked = true;
    state.homeSectionDrawerOpen = false;
    store.set("hub:mySection", value);
    store.set(SECTION_PICKED_KEY, "1");
    if (sectionPickerEl) sectionPickerEl.value = value;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (event.target.closest("[data-home-change-section]")) {
    state.homeSectionDrawerOpen = !state.homeSectionDrawerOpen;
    renderHome();
    return;
  }

  if (event.target.closest("[data-home-lectures-toggle]")) {
    state.homeLecturesExpanded = !state.homeLecturesExpanded;
    renderHome();
    return;
  }

  const homePreview = event.target.closest("[data-home-preview]");
  if (homePreview) {
    const subject = state.data.subjects.find(
      (entry) => entry.id === homePreview.dataset.subject,
    );
    const file =
      subject && subjectFiles(subject).find((entry) => entry.path === homePreview.dataset.file);
    if (file) openPreview(file);
    return;
  }

  const infoBtn = event.target.closest("[data-file-info]");
  if (infoBtn) {
    event.preventDefault();
    event.stopPropagation();
    toggleFileInfoPanel(infoBtn);
    return;
  }

  const bookmarkBtn = event.target.closest("[data-bookmark-toggle]");
  if (bookmarkBtn) {
    event.preventDefault();
    event.stopPropagation();
    const filePath = bookmarkBtn.dataset.bookmarkToggle;
    toggleBookmark(filePath);
    refreshBookmarkUI(filePath);
    return;
  }

  if (event.target.closest(".study-check, [data-study]")) {
    event.stopPropagation();
    return;
  }

  const resetButton = event.target.closest('[data-facet="reset"]');
  if (resetButton) {
    resetSearchUI();
    return;
  }

  const summarizeBtn = event.target.closest("[data-summarize-subject]");
  if (summarizeBtn) {
    const subject = subjectById(summarizeBtn.dataset.summarizeSubject);
    if (subject) navigate(`guides/${subject.id}`);
    return;
  }

  const subjectTabBtn = event.target.closest("[data-subject-tab]");
  if (subjectTabBtn) {
    const nextTab = subjectTabBtn.dataset.subjectTab;
    if (["lectures", "sections", "review"].includes(nextTab) && state.subjectTab !== nextTab) {
      state.subjectTab = nextTab;
      window.HubAnalytics?.trackEvent?.("material_tab_switch", {
        subject_id: state.subjectId || undefined,
        tab: nextTab,
      });
      render();
    }
    return;
  }

  const viewToggle = event.target.closest("[data-view-toggle]");
  if (viewToggle) {
    state.viewMode = state.viewMode === "matrix" ? "classic" : "matrix";
    store.set("hub:viewMode", state.viewMode);
    render();
    return;
  }

  const lecToggle = event.target.closest("[data-lec-toggle]");
  if (lecToggle) {
    const card = lecToggle.closest(".lec-card");
    if (card) {
      const nextOpen = card.dataset.open !== "true";
      setLecCardOpen(card, nextOpen, { persist: true });
      syncBulkLecturesButton();
      window.HubAnalytics?.trackEvent?.("material_section_toggle", {
        subject_id: state.subjectId || undefined,
        section_id: card.dataset.unit || (card.dataset.lecture ? `lec-${card.dataset.lecture}` : card.dataset.lecCard),
        is_open: nextOpen,
      });
    }
    return;
  }

  const lecturesToggleAll = event.target.closest("[data-lectures-toggle-all]");
  if (lecturesToggleAll) {
    const openNext = lecturesToggleAll.dataset.allOpen !== "true";
    if (openNext && isUnitsSubject(subjectById(state.subjectId))) {
      viewEl.querySelectorAll(".section.net-track").forEach((track) => {
        track.dataset.open = "true";
        track.querySelector(".section-head")?.setAttribute("aria-expanded", "true");
        store.set(`section:${track.dataset.section}`, "open");
      });
    }
    const cards = [...viewEl.querySelectorAll(".lec-card")];
    const openMap = getLecOpenMap();
    for (const card of cards) {
      setLecCardOpen(card, openNext, { persist: false });
      if (card.dataset.lecCard) openMap[card.dataset.lecCard] = openNext;
    }
    saveLecOpenMap(openMap);
    syncBulkLecturesButton();
    return;
  }

  const scheduleToggle = event.target.closest("[data-schedule-all]");
  if (scheduleToggle) {
    state.scheduleAll = scheduleToggle.dataset.scheduleAll === "1";
    render();
    return;
  }

  const reviewToggle = event.target.closest(".review-head-toggle");
  const head = reviewToggle ? reviewToggle.closest(".section-head") : event.target.closest(".section-head");
  if (head && (!head.classList.contains("review-head") || reviewToggle)) {
    const section = head.closest(".section");
    const open = section.dataset.open !== "true";
    section.dataset.open = String(open);
    (reviewToggle || head).setAttribute("aria-expanded", String(open));
    store.set(`section:${section.dataset.section}`, open ? "open" : "closed");
    window.HubAnalytics?.trackEvent?.("material_section_toggle", {
      subject_id: state.subjectId || undefined,
      section_id: section.dataset.section,
      is_open: open,
    });
    return;
  }

  const previewBtn = event.target.closest(".preview");
  if (previewBtn) {
    const row = previewBtn.closest(".file");
    const subject = state.data.subjects.find((entry) => entry.id === row.dataset.subject);
    const file = subject && subjectFiles(subject).find((entry) => entry.path === row.dataset.file);
    if (file) openPreview(file);
    return;
  }

  const dlLink = event.target.closest(".dl-pill");
  if (dlLink) {
    const row = dlLink.closest(".file");
    if (row) {
      row.classList.add("is-downloading");
      setTimeout(() => row.classList.remove("is-downloading"), 800);
      const subject = state.data.subjects.find((entry) => entry.id === row.dataset.subject);
      const file = subject && subjectFiles(subject).find((entry) => entry.path === row.dataset.file);
      if (file) {
        window.HubAnalytics?.trackEvent?.("file_download", {
          subject_id: subject.id,
          file_id: file.id,
          file_name: file.title,
          file_ext: (file.ext || "").toLowerCase(),
          file_kind: file.kind,
          lecture: file.lecture ?? undefined,
          download_type: "single",
        });
      }
    }
    return;
  }

  const zipLink = event.target.closest('a[href^="downloads/"][download]');
  if (zipLink) {
    const href = zipLink.getAttribute("href") || "";
    const fileName = href.split("/").pop() || "subject.zip";
    window.HubAnalytics?.trackEvent?.("file_download", {
      subject_id: state.subjectId || fileName.replace(/\.zip$/i, ""),
      file_name: fileName,
      file_ext: "zip",
      download_type: "subject_zip",
    });
    return;
  }

  const primaryBtn = event.target.closest("[data-file-primary]");
  if (primaryBtn) {
    const row = primaryBtn.closest(".file");
    if (!row) return;
    const subject = state.data.subjects.find((entry) => entry.id === row.dataset.subject);
    const file =
      subject && subjectFiles(subject).find((entry) => entry.path === row.dataset.file);
    if (file) openPreview(file);
  }
});

viewEl.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-study]");
  if (!checkbox) return;
  const key = checkbox.dataset.study;
  const subjectId = key.split(":")[0];
  const studied = getStudied();
  if (checkbox.checked) studied[key] = true;
  else delete studied[key];
  store.setJson("hub:studied", studied);
  const row = checkbox.closest(".lec-card, .matrix-row, .file");
  if (row) row.classList.toggle("is-studied", checkbox.checked);
  updateStudyProgress(subjectId);
  window.HubAnalytics?.trackEvent?.("lecture_studied_toggle", {
    subject_id: subjectId,
    study_key: key,
    studied: Boolean(checkbox.checked),
  });
});

smartStripEl?.addEventListener("change", handleTaskDoneChange);
viewEl.addEventListener("change", handleTaskDoneChange);

viewEl.addEventListener(
  "toggle",
  (event) => {
    const details = event.target;
    if (!(details instanceof HTMLDetailsElement)) return;
    const subjectId = details.dataset.blueprintSubject;
    if (subjectId) store.set(`blueprint:${subjectId}`, details.open ? "open" : "closed");
  },
  true,
);

let searchTimer;
let searchAnalyticsTimer;
searchEl.addEventListener("input", () => {
  clearTimeout(searchTimer);
  clearTimeout(searchAnalyticsTimer);
  searchTimer = setTimeout(() => {
    state.query = searchEl.value;
    render();
  }, 90);
  searchAnalyticsTimer = setTimeout(() => {
    const trimmed = String(searchEl.value || "").trim();
    if (!trimmed) return;
    window.HubAnalytics?.trackEvent?.("materials_search", {
      search_term: trimmed.slice(0, 80),
      facet_subject: state.facets.subject,
      facet_lecture: state.facets.lecture,
      facet_kind: state.facets.kind,
    });
  }, 700);
});

searchEl.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    resetSearchUI();
  }
});

facetsEl?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-facet]");
  if (!button) return;
  if (button.dataset.facet === "reset") {
    resetSearchUI();
    return;
  }
  if (button.dataset.facet === "close") {
    state.filtersOpen = false;
    render();
    return;
  }
  state.facets[button.dataset.facet] = button.dataset.value;
  if (
    button.dataset.facet === "subject" &&
    state.facets.lecture !== "all" &&
    state.facets.lecture !== "reviews" &&
    state.facets.subject !== "all"
  ) {
    const nextSubject = subjectById(state.facets.subject);
    if (nextSubject && Number(state.facets.lecture) > maxLecture(nextSubject)) {
      state.facets.lecture = "all";
    }
  }
  render();
});

searchToggleEl?.addEventListener("click", () => {
  if (!searchPanelEl?.hidden) {
    state.searchOpen = false;
    closeSearch();
    return;
  }
  openSearch();
});

filterToggleEl?.addEventListener("click", () => {
  state.filtersOpen = !state.filtersOpen;
  state.searchOpen = true;
  render();
});

modeSwitcherEl?.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-mode]");
  if (!btn) return;
  const mode = btn.dataset.mode;
  state.filtersOpen = false;
  clearSearch();
  if (mode === "home") {
    navigate("home");
  } else if (mode === "lectures") {
    const targetSubj =
      state.lastSubject || (isExamPeriodActive() ? resolveActiveExamSubject() : defaultSubjectId());
    navigate(targetSubj);
  } else if (mode === "schedule") {
    navigate("schedule");
  } else if (mode === "azkar") {
    navigate("azkar");
  } else if (mode === "exam") {
    const targetTool = getLastExamTool();
    const targetSubj = resolveActiveExamSubject();
    navigate(targetSubj ? `${targetTool}/${targetSubj}` : targetTool);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
});

mobileToolsToggleEl?.addEventListener("click", () => {
  setMobileToolsOpen(!mobileToolsOpen);
});

mobileToolsBackdropEl?.addEventListener("click", closeMobileTools);

window.addEventListener("hashchange", closeMobileTools);

document.addEventListener("click", (event) => {
  if (!mobileToolsOpen) return;
  if (event.target.closest("#mobile-tools-secondary, #mobile-tools-toggle")) return;
  closeMobileTools();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMobileTools();
});

tabsPrevEl?.addEventListener("click", () => {
  tabsEl?.scrollBy({ left: 220, behavior: "smooth" });
});

tabsNextEl?.addEventListener("click", () => {
  tabsEl?.scrollBy({ left: -220, behavior: "smooth" });
});

window.addEventListener("resize", updateTabsScrollButtons);

sectionPickerEl?.addEventListener("change", (event) => {
  const value = String(event.target.value);
  if (!getSectionValues().includes(value)) return;
  state.section = value;
  state.sectionPicked = true;
  state.homeSectionDrawerOpen = false;
  store.set("hub:mySection", value);
  store.set(SECTION_PICKED_KEY, "1");
  closeMobileTools();
  render();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && window.HubPomodoro?.isPanelOpen()) {
    window.HubPomodoro.close();
    return;
  }
  const typing = /^(input|textarea)$/i.test(document.activeElement?.tagName || "");
  if (event.key === "/" && !typing) {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Escape" && state.tabsExpanded) {
    setMobileTabsOpen(false);
  }
  if (event.key === "Escape" && !modalEl.hidden) closePreview();
  if (event.key === "Escape" && !uploadEl.hidden) closeUpload();
  if (
    event.key === "Escape" &&
    modalEl.hidden &&
    uploadEl.hidden &&
    (state.searchOpen || searchActive() || state.filtersOpen)
  ) {
    closeSearch();
  }
});

document.addEventListener("click", (event) => {
  if (state.tabsExpanded && !event.target.closest("#tabs-bar")) {
    setMobileTabsOpen(false);
  }
});

document.addEventListener("click", (event) => {
  if (!state.searchOpen || searchActive() || state.filtersOpen) return;
  if (event.target.closest(".search-panel, #search-toggle")) return;
  state.searchOpen = false;
  updateSearchPanel();
});

function isMobileView() {
  return (
    window.matchMedia("(max-width: 860px)").matches ||
    window.matchMedia("(hover: none)").matches
  );
}

const PDFJS_MODULE_URL = new URL("assets/pdfjs/pdf.min.js", document.baseURI).href;
const PDFJS_WORKER_URL = new URL("assets/pdfjs/pdf.worker.min.js", document.baseURI).href;
const PDF_ZOOM_MIN = 0.5;
const PDF_ZOOM_MAX = 4;
const PDF_ZOOM_STEP = 1.25;
const PDF_LAZY_MARGIN = 600;

let pdfjsPromise = null;
let pdfViewer = null;

function loadPdfJs() {
  if (!pdfjsPromise) {
    pdfjsPromise = import(PDFJS_MODULE_URL).then((pdfjs) => {
      pdfjs.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
      return pdfjs;
    });
    pdfjsPromise.catch(() => {
      pdfjsPromise = null;
    });
  }
  return pdfjsPromise;
}

window.HubPdf = { loadPdfJs };

function shouldUsePdfJsViewer() {
  return isMobileView() || navigator.pdfViewerEnabled === false;
}

function pdfViewerMarkup() {
  return `<div class="pdf-viewer" data-pdf-viewer>
    <div class="pdf-toolbar">
      <div class="pdf-zoom-group" role="group" aria-label="تكبير وتصغير">
        <button class="pdf-tool-btn" type="button" data-pdf-zoom="out" aria-label="تصغير">−</button>
        <button class="pdf-zoom-label" type="button" data-pdf-zoom="fit" aria-label="ملاءمة العرض">ملاءمة العرض</button>
        <button class="pdf-tool-btn" type="button" data-pdf-zoom="in" aria-label="تكبير">+</button>
      </div>
      <span class="pdf-page-indicator" data-pdf-page>صفحة 1 / 1</span>
      <span class="pdf-loading" data-pdf-loading>جارٍ تحميل الملف…</span>
    </div>
    <div class="pdf-scroll" data-pdf-scroll>
      <div class="pdf-pages" data-pdf-pages></div>
    </div>
  </div>`;
}

function pdfFallbackMarkup(file, message) {
  return `<div class="pdf-fallback">
    <span class="pdf-fallback-badge">PDF</span>
    <strong>${esc(file.title)}</strong>
    <span>${esc(message)}</span>
    <div class="pdf-fallback-actions">
      <a class="btn btn-primary" href="${esc(file.path)}" target="_blank" rel="noopener">فتح في تبويب جديد</a>
      <a class="btn" href="${esc(file.path)}" download>تحميل الملف</a>
    </div>
  </div>`;
}

function teardownPdfViewer() {
  if (!pdfViewer) return;
  const viewer = pdfViewer;
  pdfViewer = null;
  try {
    viewer.observer?.disconnect();
  } catch (error) {
    void error;
  }
  try {
    viewer.resizeObserver?.disconnect();
  } catch (error) {
    void error;
  }
  for (const task of viewer.renderTasks || []) {
    try {
      task.cancel();
    } catch (error) {
      void error;
    }
  }
  viewer.renderTasks?.clear();
  try {
    viewer.task?.destroy();
  } catch (error) {
    void error;
  }
  try {
    viewer.doc?.destroy();
  } catch (error) {
    void error;
  }
  window.clearTimeout(viewer.resizeTimer);
  window.cancelAnimationFrame(viewer.scrollFrame);
}

function pdfFitScale(session, index) {
  const available = Math.max(120, session.scrollEl.clientWidth - 28);
  const width = session.dims[index]?.width || 612;
  return available / width;
}

function pdfScaleKey(session, index) {
  return (pdfFitScale(session, index) * session.zoom).toFixed(4);
}

function updatePdfZoomLabel(session) {
  if (!session.zoomLabelEl) return;
  session.zoomLabelEl.textContent =
    session.zoom === 1 ? "ملاءمة العرض" : `${Math.round(session.zoom * 100)}%`;
}

function layoutPdfPages(session) {
  session.slots.forEach((slot, index) => {
    const dim = session.dims[index];
    slot.style.width = `${Math.round(dim.width * pdfFitScale(session, index) * session.zoom)}px`;
    slot.style.height = `${Math.round(dim.height * pdfFitScale(session, index) * session.zoom)}px`;
  });
  updatePdfZoomLabel(session);
}

function clearPdfCanvases(session) {
  for (const task of session.renderTasks) {
    try {
      task.cancel();
    } catch (error) {
      void error;
    }
  }
  session.renderTasks.clear();
  for (const slot of session.slots) {
    slot.querySelector("canvas")?.remove();
    slot.dataset.renderedScale = "";
    slot.dataset.rendering = "";
    slot.classList.remove("is-rendered", "is-error");
  }
}

function pdfAnchor(session) {
  const rootTop = session.scrollEl.getBoundingClientRect().top;
  for (let index = 0; index < session.slots.length; index += 1) {
    const rect = session.slots[index].getBoundingClientRect();
    if (rect.bottom > rootTop + 1) {
      const ratio = Math.min(1, Math.max(0, (rootTop - rect.top) / Math.max(1, rect.height)));
      return { index, ratio };
    }
  }
  return { index: 0, ratio: 0 };
}

function restorePdfAnchor(session, anchor) {
  const slot = session.slots[anchor.index];
  if (!slot) return;
  const rootTop = session.scrollEl.getBoundingClientRect().top;
  const slotTop = slot.getBoundingClientRect().top;
  session.scrollEl.scrollTop += slotTop - rootTop + anchor.ratio * slot.offsetHeight;
}

function relayoutPdfPages(session) {
  if (!session.slots.length) return;
  const anchor = pdfAnchor(session);
  clearPdfCanvases(session);
  layoutPdfPages(session);
  renderPdfVisible(session);
  restorePdfAnchor(session, anchor);
  updatePdfPageIndicator(session);
}

function changePdfZoom(session, action) {
  let next = session.zoom;
  if (action === "in") next *= PDF_ZOOM_STEP;
  else if (action === "out") next /= PDF_ZOOM_STEP;
  else next = 1;
  next = Math.min(PDF_ZOOM_MAX, Math.max(PDF_ZOOM_MIN, Math.round(next * 100) / 100));
  if (next === session.zoom) return;
  session.zoom = next;
  relayoutPdfPages(session);
}

async function renderPdfPage(session, index) {
  if (pdfViewer !== session) return;
  const slot = session.slots[index];
  if (!slot || slot.dataset.rendering === "1") return;
  const scaleKey = pdfScaleKey(session, index);
  if (slot.dataset.renderedScale === scaleKey) return;
  slot.dataset.rendering = "1";
  try {
    const page = await session.doc.getPage(index + 1);
    if (pdfViewer !== session) return;
    const scale = pdfFitScale(session, index) * session.zoom;
    const viewport = page.getViewport({ scale });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.floor(viewport.width * dpr));
    canvas.height = Math.max(1, Math.floor(viewport.height * dpr));
    canvas.setAttribute("aria-label", `صفحة ${index + 1}`);
    const context = canvas.getContext("2d", { alpha: false });
    const renderTask = page.render({
      canvasContext: context,
      viewport,
      transform: dpr === 1 ? null : [dpr, 0, 0, dpr, 0, 0],
    });
    session.renderTasks.add(renderTask);
    try {
      await renderTask.promise;
    } finally {
      session.renderTasks.delete(renderTask);
    }
    if (pdfViewer !== session) return;
    if (scaleKey !== pdfScaleKey(session, index)) return;
    slot.querySelector("canvas")?.remove();
    slot.replaceChildren(canvas);
    slot.dataset.renderedScale = scaleKey;
    slot.classList.add("is-rendered");
    slot.classList.remove("is-error");
  } catch (error) {
    if (error?.name !== "RenderingCancelledException" && pdfViewer === session) {
      slot.classList.add("is-error");
    }
  } finally {
    slot.dataset.rendering = "";
  }
}

function renderPdfVisible(session) {
  const rootRect = session.scrollEl.getBoundingClientRect();
  session.slots.forEach((slot, index) => {
    const rect = slot.getBoundingClientRect();
    if (rect.bottom >= rootRect.top - PDF_LAZY_MARGIN && rect.top <= rootRect.bottom + PDF_LAZY_MARGIN) {
      renderPdfPage(session, index);
    }
  });
}

function buildPdfPages(session) {
  const fragment = document.createDocumentFragment();
  session.slots = session.dims.map((dim, index) => {
    const slot = document.createElement("div");
    slot.className = "pdf-page-slot";
    slot.dataset.pageIndex = String(index);
    slot.dataset.pageLabel = `صفحة ${index + 1}`;
    slot.setAttribute("aria-label", `صفحة ${index + 1}`);
    slot.style.setProperty("--pdf-aspect", `${dim.width} / ${dim.height}`);
    fragment.appendChild(slot);
    return slot;
  });
  session.pagesEl.replaceChildren(fragment);
  layoutPdfPages(session);
}

function updatePdfPageIndicator(session) {
  if (!session.pageEl || !session.slots.length) return;
  const rootRect = session.scrollEl.getBoundingClientRect();
  const target = rootRect.top + rootRect.height * 0.35;
  let current = 0;
  for (let index = 0; index < session.slots.length; index += 1) {
    const rect = session.slots[index].getBoundingClientRect();
    if (rect.bottom >= target) {
      current = index;
      break;
    }
    current = index;
  }
  session.pageEl.textContent = `صفحة ${current + 1} / ${session.slots.length}`;
}

function observePdfPages(session) {
  session.observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        renderPdfPage(session, Number(entry.target.dataset.pageIndex));
      }
    },
    { root: session.scrollEl, rootMargin: `${PDF_LAZY_MARGIN}px 0px`, threshold: 0.01 },
  );
  session.slots.forEach((slot) => session.observer.observe(slot));
  session.scrollEl.addEventListener(
    "scroll",
    () => {
      if (session.scrollFrame) return;
      session.scrollFrame = window.requestAnimationFrame(() => {
        session.scrollFrame = 0;
        updatePdfPageIndicator(session);
      });
    },
    { passive: true },
  );
  if ("ResizeObserver" in window) {
    session.resizeObserver = new ResizeObserver(() => {
      window.clearTimeout(session.resizeTimer);
      session.resizeTimer = window.setTimeout(() => {
        if (pdfViewer === session) relayoutPdfPages(session);
      }, 180);
    });
    session.resizeObserver.observe(session.scrollEl);
  }
}

async function openPdfViewer(file, body) {
  const session = {
    token: Symbol("pdf-viewer"),
    task: null,
    doc: null,
    observer: null,
    resizeObserver: null,
    renderTasks: new Set(),
    scrollEl: body.querySelector("[data-pdf-scroll]"),
    pagesEl: body.querySelector("[data-pdf-pages]"),
    pageEl: body.querySelector("[data-pdf-page]"),
    loadingEl: body.querySelector("[data-pdf-loading]"),
    zoomLabelEl: body.querySelector("[data-pdf-zoom='fit']"),
    zoom: 1,
    dims: [],
    slots: [],
    scrollFrame: 0,
    resizeTimer: 0,
  };
  if (!session.scrollEl || !session.pagesEl) return;
  pdfViewer = session;

  body.querySelector("[data-pdf-viewer]")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-pdf-zoom]");
    if (!button || pdfViewer !== session) return;
    changePdfZoom(session, button.dataset.pdfZoom);
  });

  const fail = (message) => {
    if (pdfViewer !== session) return;
    teardownPdfViewer();
    body.innerHTML = pdfFallbackMarkup(file, message);
    window.HubAnalytics?.trackError?.({
      error_code: "pdf_preview_failed",
      context: "openPdfViewer",
      subject_id: subjectForFile(file)?.id || state.subjectId || undefined,
      message: `${file?.id || file?.path || "pdf"}: ${message || "load failed"}`,
      fatal: false,
    });
  };

  try {
    const pdfjs = await loadPdfJs();
    if (pdfViewer !== session) return;
    const loadingTask = pdfjs.getDocument({ url: file.path });
    session.task = loadingTask;
    const doc = await loadingTask.promise;
    if (pdfViewer !== session) {
      doc.destroy();
      return;
    }
    session.doc = doc;

    const dims = [];
    for (let index = 0; index < doc.numPages; index += 1) {
      const page = await doc.getPage(index + 1);
      if (pdfViewer !== session) return;
      const viewport = page.getViewport({ scale: 1 });
      dims.push({ width: viewport.width, height: viewport.height });
    }
    if (pdfViewer !== session) return;
    session.dims = dims;
    buildPdfPages(session);
    if (session.loadingEl) session.loadingEl.hidden = true;
    observePdfPages(session);
    renderPdfVisible(session);
    updatePdfPageIndicator(session);
  } catch (error) {
    if (error?.name === "AbortException" || error?.name === "RenderingCancelledException") return;
    console.warn("PDF.js viewer failed", error);
    fail("تعذّر عرض الملف داخل الموقع. يمكنك فتحه في تبويب جديد أو تحميله.");
  }
}

function renderMarkdownInline(text) {
  let out = esc(text);
  const codeSpans = [];
  out = out.replace(/`([^`]+)`/g, (_, code) => {
    const idx = codeSpans.length;
    codeSpans.push(`<code>${code}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)] || "");
  return out;
}

function renderMarkdownToHtml(source) {
  const lines = String(source || "").replace(/\r\n?/g, "\n").split("\n");
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(esc(lines[i]));
        i += 1;
      }
      i += 1;
      out.push(`<pre class="md-code"><code>${codeLines.join("\n")}</code></pre>`);
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      out.push("<hr>");
      i += 1;
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      out.push(`<h${level}>${renderMarkdownInline(heading[2])}</h${level}>`);
      i += 1;
      continue;
    }

    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?\s*[-:]+/.test(lines[i + 1])) {
      const parseRow = (row) =>
        row
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((cell) => cell.trim());
      const headers = parseRow(line);
      i += 2;
      const bodyRows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim() !== "") {
        bodyRows.push(parseRow(lines[i]));
        i += 1;
      }
      out.push(
        `<div class="md-table-wrap"><table><thead><tr>${headers
          .map((h) => `<th>${renderMarkdownInline(h)}</th>`)
          .join("")}</tr></thead><tbody>${bodyRows
          .map(
            (r) =>
              `<tr>${r.map((c) => `<td>${renderMarkdownInline(c)}</td>`).join("")}</tr>`,
          )
          .join("")}</tbody></table></div>`,
      );
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(`<li>${renderMarkdownInline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`);
        i += 1;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${renderMarkdownInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`);
        i += 1;
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    if (line.trim().startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(renderMarkdownInline(lines[i].replace(/^\s*>\s?/, "")));
        i += 1;
      }
      out.push(`<blockquote>${quoteLines.join("<br>")}</blockquote>`);
      continue;
    }

    if (line.trim() === "") {
      i += 1;
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^(#{1,4}\s|---+|\s*[-*]\s|\s*\d+\.\s|\s*>|```)/.test(lines[i])
    ) {
      para.push(renderMarkdownInline(lines[i]));
      i += 1;
    }
    out.push(`<p>${para.join(" ")}</p>`);
  }

  return out.join("\n");
}

function subjectForFile(file) {
  if (!file || !state.data?.subjects) return null;
  const path = String(file.path || "");
  return (
    state.data.subjects.find((subject) =>
      (subject.sections || []).some((section) =>
        (section.files || []).some((entry) => entry.path === path),
      ),
    ) || null
  );
}

function openPreview(file, options = {}) {
  const ext = (file.ext || "").toLowerCase();
  teardownPdfViewer();

  const summarizeBtn = $("#modal-summarize");
  const previewSubject = options.subject || subjectForFile(file) || subjectById(state.subjectId);
  if (summarizeBtn) {
    summarizeBtn.hidden = ext !== "pdf";
    summarizeBtn.textContent = file.kind === "section" ? "لخّص السكشن" : "لخّص المحاضرة";
    summarizeBtn.onclick = () => {
      if (ext !== "pdf") return;
      closePreview(false);
      window.HubSummarizer?.openForFile?.(file, previewSubject);
    };
  }

  $("#modal-title").textContent = file.title;
  $("#modal-badge").textContent = (file.ext || "file").toUpperCase();
  $("#modal-badge").className = `file-badge ${file.ext || ""}`;
  $("#modal-download").href = file.path;
  $("#modal-download").setAttribute("download", "");
  $("#modal-download").hidden = false;
  $("#modal-download").onclick = () => {
    window.HubAnalytics?.trackEvent?.("file_download", {
      subject_id: previewSubject?.id || undefined,
      file_id: file.id,
      file_name: file.title,
      file_ext: ext,
      file_kind: file.kind,
      lecture: file.lecture ?? undefined,
      download_type: "modal",
    });
  };
  $("#modal-open").href = file.path;
  $("#modal-open").hidden = false;

  const previewSectionId = previewSubject ? sectionIdOf(previewSubject, file) : "";
  window.HubAnalytics?.trackEvent?.("file_preview", {
    subject_id: previewSubject?.id || undefined,
    file_id: file.id,
    file_name: file.title,
    file_ext: ext,
    file_kind: file.kind,
    lecture: file.lecture ?? undefined,
    section_id: previewSectionId || undefined,
    preview_source: options.subject ? "guide" : searchActive() ? "search" : "materials",
  });

  const body = $("#modal-body");
  const usePdfJs = ext === "pdf" && shouldUsePdfJsViewer();

  if (ext === "pdf") {
    body.innerHTML = usePdfJs
      ? pdfViewerMarkup()
      : `<iframe src="${esc(file.path)}#view=FitH" title="${esc(file.title)}"></iframe>`;
  } else if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) {
    body.innerHTML = `<img src="${esc(file.path)}" alt="${esc(file.title)}" style="height:100%;width:100%;object-fit:contain">`;
  } else if (ext === "md") {
    body.innerHTML = `<div class="md-preview-wrap"><p>جارٍ التحميل…</p></div>`;
    fetch(file.path)
      .then((response) => {
        if (!response.ok) throw new Error("fetch failed");
        return response.text();
      })
      .then((text) => {
        body.innerHTML = `<div class="md-preview-wrap"><article class="md-preview" dir="ltr">${renderMarkdownToHtml(text)}</article></div>`;
      })
      .catch(() => {
        body.innerHTML = note("تعذّر قراءة الملف", "يمكنك تحميله بدلًا من ذلك.", "file");
        window.HubAnalytics?.trackError?.({
          error_code: "file_preview_failed",
          context: "openPreview.md",
          subject_id: previewSubject?.id || undefined,
          message: `Failed to preview ${file.path}`,
          fatal: false,
        });
      });
  } else if (ext === "sql") {
    body.innerHTML = `<pre class="sql-preview" dir="ltr">جارٍ التحميل…</pre>`;
    fetch(file.path)
      .then((response) => {
        if (!response.ok) throw new Error("fetch failed");
        return response.text();
      })
      .then((text) => {
        body.innerHTML = `<pre class="sql-preview" dir="ltr"><code>${esc(text)}</code></pre>`;
      })
      .catch(() => {
        body.innerHTML = note("تعذّر قراءة الملف", "يمكنك تحميله بدلًا من ذلك.", "file");
        window.HubAnalytics?.trackError?.({
          error_code: "file_preview_failed",
          context: "openPreview.sql",
          subject_id: previewSubject?.id || undefined,
          message: `Failed to preview ${file.path}`,
          fatal: false,
        });
      });
  } else if (ext === "txt") {
    body.innerHTML = `<pre>جارٍ التحميل…</pre>`;
    fetch(file.path)
      .then((response) => response.text())
      .then((text) => {
        body.innerHTML = `<pre>${esc(text)}</pre>`;
      })
      .catch(() => {
        body.innerHTML = note("تعذّر قراءة الملف", "يمكنك تحميله بدلًا من ذلك.", "file");
        window.HubAnalytics?.trackError?.({
          error_code: "file_preview_failed",
          context: "openPreview.txt",
          subject_id: previewSubject?.id || undefined,
          message: `Failed to preview ${file.path}`,
          fatal: false,
        });
      });
  } else {
    body.innerHTML = note(
      "لا تتوفّر معاينة لهذا النوع",
      "نزّل الملف لفتحه في Office أو أي تطبيق مناسب.",
      "file",
    );
  }

  modalEl.hidden = false;
  document.documentElement.style.overflow = "hidden";
  window.HubDialog?.open(modalEl.querySelector(".modal-card"), {
    initialFocusEl: modalEl.querySelector("[data-close]"),
  });
  if (usePdfJs) openPdfViewer(file, body);
}

function openYouTubeEmbed(videoId, startSeconds = 0, title = "") {
  if (!videoId) return;
  teardownPdfViewer();
  const summarizeBtn = $("#modal-summarize");
  if (summarizeBtn) summarizeBtn.hidden = true;
  $("#modal-title").textContent = title || "مشاهدة الشرح";
  $("#modal-badge").textContent = "YouTube";
  $("#modal-badge").className = "file-badge";
  $("#modal-download").hidden = true;
  const openLink = $("#modal-open");
  openLink.hidden = false;
  openLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
  const body = $("#modal-body");
  body.innerHTML = `<div class="yt-embed-frame"><iframe src="${esc(buildYouTubeEmbedUrl(videoId, startSeconds))}" title="${esc(title || "YouTube")}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>`;
  modalEl.hidden = false;
  document.documentElement.style.overflow = "hidden";
  window.HubDialog?.open(modalEl.querySelector(".modal-card"), {
    initialFocusEl: modalEl.querySelector("[data-close]"),
  });
}

viewEl.addEventListener("click", (event) => {
  const ytBtn = event.target.closest("[data-yt-embed]");
  if (!ytBtn) return;
  openYouTubeEmbed(
    ytBtn.dataset.ytEmbed,
    Number(ytBtn.dataset.ytStart || 0),
    ytBtn.dataset.ytTitle || "",
  );
});

viewEl.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-readiness-start]");
  if (!btn) return;
  const subjectId = btn.dataset.readinessStart;
  const action = btn.dataset.readinessAction;
  window.HubPomodoro?.openForSubject?.(subjectId, { durationMin: 25, autoStart: false });
  if (action === "mistakes") {
    pendingMistakesSort = btn.dataset.readinessSort || "recent";
    navigate(`mistakes/${subjectId}`);
    return;
  }
  if (action === "lecture") {
    const lecture = btn.dataset.readinessLecture;
    const unit = btn.dataset.readinessUnit;
    navigate(unit ? `${subjectId}/unit-${unit}` : lecture ? `${subjectId}/lec-${lecture}` : subjectId);
    return;
  }
  navigate(`practice/${subjectId}`);
});

function note(title, message, icon) {
  return `<div class="modal-note">${ICONS[icon] || ICONS.file}<strong>${esc(title)}</strong><span>${esc(message)}</span></div>`;
}

function closePreview(navigateBack = true) {
  teardownPdfViewer();
  modalEl.hidden = true;
  $("#modal-body").innerHTML = "";
  document.documentElement.style.overflow = "";
  window.HubDialog?.close(modalEl.querySelector(".modal-card"));
  if (navigateBack && parseHash()?.fileId) navigate(state.subjectId || defaultSubjectId());
}

modalEl.addEventListener("click", (event) => {
  if (event.target.closest("[data-close]")) closePreview();
});

function openUpload() {
  uploadEl.hidden = false;
  document.documentElement.style.overflow = "hidden";
  window.HubDialog?.open(uploadEl.querySelector(".modal-card"), {
    initialFocusEl: uploadEl.querySelector("[data-close-upload]"),
  });
}

function closeUpload() {
  uploadEl.hidden = true;
  document.documentElement.style.overflow = "";
  window.HubDialog?.close(uploadEl.querySelector(".modal-card"));
  if (location.hash === "#upload") navigate(state.subjectId || defaultSubjectId());
}

uploadEl.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-upload]")) closeUpload();
});

function communityLinkIcon(kind) {
  if (kind === "telegram") {
    return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m4 11.5 15.5-7-3 15-5-4-2.5 2.5-.5-4.5L4 11.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m8.5 14 8-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  }
  if (kind === "whatsapp") {
    return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.2a8.5 8.5 0 1 1 15.5-4.6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8.8c.3 2.5 2 4.2 4.5 4.5l1-1 1.8 1c-.3.9-1.3 1.4-2.3 1.2-3.1-.5-5.6-3-6.1-6.1-.2-1 .3-2 1.2-2.3l1 1.8-1.1.9Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  }
  return ICONS.external;
}

function setFooter() {
  $("#site-title").textContent = state.data.title;
  $("#site-subtitle").textContent = state.data.subtitle;
  const footerEl = $("#site-footer");
  if (!footerEl) return;
  const updated = state.data.updated ? formatDateShort(state.data.updated) : "";
  const links = Array.isArray(state.data.communityLinks) ? state.data.communityLinks : [];
  const socialHtml = links
    .filter((link) => link && link.url && link.label)
    .map((link) => {
      const kindClass = link.kind ? ` ${esc(link.kind)}` : "";
      return `<a class="social-link${kindClass}" href="${esc(link.url)}" target="_blank" rel="noopener">
          ${communityLinkIcon(link.kind)}
          <span>${esc(link.label)}</span>
        </a>`;
    })
    .join("");
  footerEl.innerHTML = `
    <div class="footer-meta">
      <strong>${esc(state.data.title)}</strong>
      ${updated ? `<span class="footer-sep" aria-hidden="true">·</span><span>آخر تحديث: ${esc(updated)}</span>` : ""}
    </div>
    <div class="footer-side">
      ${socialHtml ? `<div class="footer-social" aria-label="روابط الدفعة">${socialHtml}</div>` : ""}
      <div class="footer-links">
        <a class="social-link" href="#upload">إضافة ملفات</a>
      </div>
    </div>`;
}

window.addEventListener("hub:mistakes-updated", () => {
  syncMistakesBadge();
  refreshReadiness();
  if (state.feature === "home") refreshHomeQuizSlot();
});
window.addEventListener("hub:quiz-updated", () => {
  syncMistakesBadge();
  refreshReadiness();
  if (state.feature === "home") refreshHomeQuizSlot();
});
window.addEventListener("hub:focus-updated", () => {
  refreshReadiness();
  if (state.feature === "home" && !searchActive()) {
    refreshHomeFocusSlot();
  }
});
window.addEventListener("hub:focus-goal-updated", () => {
  refreshReadiness();
  if (state.feature === "home" && !searchActive()) {
    refreshHomeFocusSlot();
  }
});
window.addEventListener("hub:open-file", (event) => {
  const file = event?.detail?.file;
  if (file) openPreview(file);
});
window.addEventListener("hub:section-updated", (event) => {
  const next = String(event?.detail?.section || store.get("hub:mySection") || "");
  if (!getSectionValues().includes(next)) return;
  state.section = next;
  state.sectionPicked = true;
  state.homeSectionDrawerOpen = false;
  renderSectionPicker();
  render();
});
window.addEventListener("hub:flashcards-updated", (event) => {
  syncFlashcardsBadge();
  const source = event.detail?.source;
  if (state.feature === "flashcards" && (source === "custom" || source === "import" || source === "sync")) {
    renderFlashcards();
  }
});
window.addEventListener("hub:pomodoro-changed", () => {
  if (state.feature !== "home" || searchActive()) return;
  const slot = viewEl.querySelector("[data-home-focus-action]");
  if (slot) slot.innerHTML = homeFocusActionMarkup();
});
window.addEventListener("hub:bookmarks-updated", (event) => {
  if (event.detail?.source === "ui") return;
  render();
});
window.addEventListener("hashchange", route);

notifToggleEl?.addEventListener("click", (event) => {
  event.stopPropagation();
  setNotifOpen(!state.notifOpen);
});

notifPanelEl?.addEventListener("click", async (event) => {
  const readAllBtn = event.target.closest("[data-notif-read-all]");
  if (readAllBtn) {
    markAllNotifsSeen(buildNotifications());
    renderNotifications();
    return;
  }

  const browserBtn = event.target.closest("[data-notif-browser]");
  if (browserBtn && "Notification" in window) {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      store.set(NOTIF_BROWSER_KEY, "1");
      maybeSendBrowserNotifications();
    }
    renderNotifications();
    return;
  }

  const itemLink = event.target.closest(".notif-item[data-notif-id]");
  if (itemLink) {
    markNotifSeen(itemLink.dataset.notifId);
    setNotifOpen(false);
    renderNotifications();
  }
});

document.addEventListener("click", (event) => {
  if (state.notifOpen && notifWrapEl && !notifWrapEl.contains(event.target)) {
    setNotifOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (state.notifOpen) setNotifOpen(false);
});

let examStatsAttempted = false;
let examStatsPromise = null;
let allQuestionsAttempted = false;
let allQuestionsPromise = null;
const attemptedQuestionSubjects = new Set();
const subjectQuestionPromises = new Map();

function buildVersionSuffix() {
  return `?v=${encodeURIComponent(window.__SITE_BUILD_VERSION__ || "dev")}`;
}

async function loadData() {
  if (window.HubData) return window.HubData.loadManifest();
  if (location.protocol !== "file:") {
    try {
      const response = await fetch(`data/hubs/fcis-is-y3-t1-2026/subjects.json${buildVersionSuffix()}`, {
        cache: "default",
      });
      if (response.ok) return await response.json();
    } catch (error) {
      console.warn("manifest fetch failed, using embedded copy", error);
    }
  }
  if (window.__SITE_DATA__) return window.__SITE_DATA__;
  throw new Error("no manifest available");
}

async function loadSchedule() {
  if (window.HubData) return window.HubData.loadSchedule();
  if (location.protocol !== "file:") {
    try {
      const response = await fetch(`data/hubs/fcis-is-y3-t1-2026/schedule.json${buildVersionSuffix()}`, {
        cache: "default",
      });
      if (response.ok) return await response.json();
    } catch (error) {
      console.warn("schedule fetch failed, using embedded copy", error);
    }
  }
  return window.__SITE_SCHEDULE__ || null;
}

async function ensureExamStatsLoaded() {
  if (examStatsAttempted) return state.examStats;
  if (examStatsPromise) return examStatsPromise;
  examStatsPromise = (async () => {
    try {
      state.examStats = window.HubData
        ? await window.HubData.loadExamStats()
        : (window.__SITE_EXAM_STATS__ || null);
      examStatsAttempted = true;
      window.HubQuiz?.updateData?.({ examStats: state.examStats });
      window.HubFlashcards?.updateData?.({ examStats: state.examStats });
      refreshReadiness();
      return state.examStats;
    } finally {
      examStatsPromise = null;
    }
  })();
  return examStatsPromise;
}

function scheduleLazyExamStats() {
  if (examStatsAttempted || examStatsPromise) return;
  const run = () => {
    ensureExamStatsLoaded();
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(run, { timeout: 800 });
  } else {
    window.setTimeout(run, 150);
  }
}

async function ensureQuestionsLoaded(subjectId = null) {
  if (!state.questions) state.questions = {};
  if (subjectId && subjectId !== "all" && subjectById(subjectId)) {
    if (!attemptedQuestionSubjects.has(subjectId)) {
      let pending = subjectQuestionPromises.get(subjectId);
      if (!pending) {
        pending = (async () => {
          try {
            const bank = window.HubData?.loadSubjectQuestions
              ? await window.HubData.loadSubjectQuestions(undefined, subjectId)
              : (window.__SITE_QUESTIONS__?.[subjectId] || null);
            if (bank) state.questions[subjectId] = bank;
            attemptedQuestionSubjects.add(subjectId);
            const list = Array.isArray(bank) ? bank : bank?.questions;
            if (isStudySubject(subjectById(subjectId)) && (!Array.isArray(list) || list.length === 0)) {
              window.HubAnalytics?.trackError?.({
                error_code: "empty_question_bank",
                context: "ensureQuestionsLoaded",
                subject_id: subjectId,
                message: "Question bank served 0 questions",
                fatal: true,
              });
            }
          } catch (error) {
            window.HubAnalytics?.trackError?.({
              error_code: "question_bank_load_failed",
              context: "ensureQuestionsLoaded",
              subject_id: subjectId,
              message: error?.message || "Failed to load question bank",
              fatal: true,
            });
          } finally {
            subjectQuestionPromises.delete(subjectId);
          }
        })();
        subjectQuestionPromises.set(subjectId, pending);
      }
      await pending;
    }
  } else if (!allQuestionsAttempted) {
    if (!allQuestionsPromise) {
      allQuestionsPromise = (async () => {
        try {
          const loaded = window.HubData
            ? await window.HubData.loadQuestions(undefined, state.data?.subjects || [])
            : (window.__SITE_QUESTIONS__ || {});
          state.questions = Object.assign({}, state.questions, loaded);
          (state.data?.subjects || []).filter(isStudySubject).forEach((s) => {
            attemptedQuestionSubjects.add(s.id);
            const bank = state.questions[s.id];
            const list = Array.isArray(bank) ? bank : bank?.questions;
            if (!Array.isArray(list) || list.length === 0) {
              window.HubAnalytics?.trackError?.({
                error_code: "empty_question_bank",
                context: "ensureQuestionsLoaded.all",
                subject_id: s.id,
                message: "Question bank served 0 questions",
                fatal: true,
              });
            }
          });
          allQuestionsAttempted = true;
        } catch (error) {
          window.HubAnalytics?.trackError?.({
            error_code: "question_bank_load_failed",
            context: "ensureQuestionsLoaded.all",
            message: error?.message || "Failed to load question banks",
            fatal: true,
          });
        } finally {
          allQuestionsPromise = null;
        }
      })();
    }
    await allQuestionsPromise;
  }
  await ensureExamStatsLoaded();
  state.questionIndex = buildQuestionIndex();
  window.HubQuiz?.updateData?.({ banks: state.questions, examStats: state.examStats });
  window.HubFlashcards?.updateData?.({ banks: state.questions, examStats: state.examStats });
  syncFlashcardsBadge();
  return state.questions;
}

(async function boot() {
  themeInit();

  let data;
  let schedule;
  try {
    [data, schedule] = await Promise.all([loadData(), loadSchedule()]);
  } catch (error) {
    window.HubAnalytics?.trackError?.({
      error_code: "manifest_load_failed",
      context: "boot",
      message: error?.message || "Failed to load manifest or schedule",
      fatal: true,
    });
    initSection();
    renderSectionPicker();
    viewEl.innerHTML = `<div class="empty">
      ${ICONS.file}
      <strong>تعذّر تحميل قائمة الملفات</strong>
      <span>شغّل الموقع من سيرفر محلي: <code>python -m http.server 8080</code></span>
    </div>`;
    return;
  }

  state.data = data;
  state.schedule = schedule;
  syncExamPeriodUi();
  const orderedSubjects = getExamOrderedSubjects(state.data.subjects);
  initSection();
  renderSectionPicker();
  state.questions = {};
  state.examStats = null;
  window.HubQuiz?.init({
    banks: state.questions,
    subjects: orderedSubjects,
    examStats: state.examStats,
    ensureBank: (subjectId) => ensureQuestionsLoaded(subjectId || null),
    onSubjectChange: (sid) => {
      if (sid && sid !== "all") setActiveExamSubject(sid);
    },
    onReturnToSource: (returnTo) => {
      if (!returnTo || !returnTo.subjectId) {
        navigate("guides");
        return;
      }
      pendingGuideReturn = returnTo;
      const hash = `guides/${returnTo.subjectId}${returnTo.unitId ? `/${returnTo.unitId}` : ""}`;
      if (location.hash === `#${hash}`) route();
      else navigate(hash);
    },
  });
  window.HubFlashcards?.init({
    banks: state.questions,
    subjects: orderedSubjects,
    examStats: state.examStats,
    ensureBank: (subjectId) => ensureQuestionsLoaded(subjectId || null),
    onSubjectChange: (sid) => {
      if (sid && sid !== "all") setActiveExamSubject(sid);
    },
    isActive: () => state.feature === "flashcards" && !searchActive(),
  });
  window.HubPomodoro?.init({
    topbarBtnEl: $("#pomo-toggle"),
    subjects: orderedSubjects,
    getCurrentSubjectId: () => (!state.feature && !searchActive() ? state.subjectId : null),
    getStudyItems: pomodoroStudyItems,
    onStudyChanged: handlePomodoroStudyChanged,
  });
  window.HubAzkar?.init({
    isSuppressed: () =>
      document.body.classList.contains("is-exam-active") || state.feature === "azkar",
    onOpenTab: (tab) => navigate(tab ? `azkar/${tab}` : "azkar"),
  });
  buildSearchIndex();
  setFooter();
  route();
  renderTopNoticeBar();
  maybeSendBrowserNotifications();

  const refreshTimedUi = () => {
    renderExamCountdown();
    renderNotifications();
    renderTopNoticeBar();
  };
  window.setInterval(refreshTimedUi, 60000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) refreshTimedUi();
  });
  window.addEventListener("online", updateOfflineStatus);
  window.addEventListener("offline", updateOfflineStatus);
  updateOfflineStatus();
})();

