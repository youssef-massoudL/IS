import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { listAllHubPaths, resolveHubPaths } from "./hub-config.mjs";

const SITE = path.resolve(import.meta.dirname, "..");
const argv = process.argv.slice(2);
const args = new Set(argv);
const checkOnly = args.has("--check");
const fix = args.has("--fix");
const hubFlagIdx = argv.indexOf("--hub");
const requestedHub = hubFlagIdx >= 0 && argv[hubFlagIdx + 1] ? argv[hubFlagIdx + 1] : null;

const {
  hubId,
  registry,
  manifestPath: MANIFEST,
  schedulePath: SCHEDULE,
  questionsDir: QUESTIONS_DIR,
  examStatsPath: EXAM_STATS,
  glossaryPath: GLOSSARY,
  ocrDir: OCR_DIR,
  guidesDir: GUIDES_DIR,
} = resolveHubPaths(SITE, requestedHub);
const FILES = path.join(SITE, "files");
const EMBED = path.join(SITE, "assets", "data.js");
const INDEX = path.join(SITE, "index.html");
const SW_MANIFEST = path.join(SITE, "assets", "sw-manifest.json");

if (!fs.existsSync(MANIFEST)) {
  console.error(`missing manifest: ${MANIFEST}`);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
const problems = [];
const referenced = new Set();
const touched = [];
let classificationChanged = 0;

const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const EXTENDED_ARABIC_INDIC = "۰۱۲۳۴۵۶۷۸۹";

const asciiDigits = (value) =>
  String(value).replace(/[٠-٩۰-۹]/g, (digit) => {
    const standard = ARABIC_INDIC.indexOf(digit);
    if (standard !== -1) return String(standard);
    return String(EXTENDED_ARABIC_INDIC.indexOf(digit));
  });

const normalizeAr = (value) =>
  asciiDigits(String(value || "").toLowerCase())
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي");

const itemText = (item) =>
  `${item.title || ""} ${item.original || ""} ${item.id || ""} ${item.path || ""}`;

const hasAny = (haystack, words) => words.some((word) => haystack.includes(normalizeAr(word)));

const KIND_KEYWORDS = {
  lecture: ["محاضرة", "محاضرات", "lecture", "lec"],
  summary: ["ملخص", "ملخصات", "summary", "خلاصة"],
  questions: ["أسئلة", "اسئلة", "questions", "question", "امتحان", "بنك أسئلة"],
  solution: ["حل", "إجابة", "اجابة", "solved", "solution", "answers"],
  review: ["مراجعة", "مراجعات", "ميدترم", "midterm", "revision", "شامل"],
  book: ["كتاب", "كتب", "book", "مرجع", "reference"],
  section: ["سكشن", "سكاشن", "معمل", "عملي", "section", "sections", "lab", "labs", "sql"],
};

const REVIEW_RANGE_PATTERNS = [
  /\b\d{1,2}\s*[-_]\s*to\s*[-_]\s*\d{1,2}\b/,
  /\b\d{1,2}\s+to\s+\d{1,2}\b/,
  /first[-_\s]*\d{1,2}[-_\s]*lectures?/,
  /\b\d{1,2}[-_\s]*lectures?\b/,
  /\b\d{1,2}\s*[-–]\s*\d{1,2}\s*lectures?\b/,
];

const ARABIC_ORDINALS = [
  ["الحاديه عشر", 11],
  ["العاشره", 10],
  ["التاسعه", 9],
  ["الثامنه", 8],
  ["السابعه", 7],
  ["السادسه", 6],
  ["الخامسه", 5],
  ["الرابعه", 4],
  ["الثالثه", 3],
  ["الثانيه", 2],
  ["الاولي", 1],
  ["الاول", 1],
];

const VALID_KINDS = new Set(["lecture", "summary", "questions", "solution", "review", "book", "section"]);

function isReviewItem(subjectId, sectionId, item, haystack) {
  if (item.midtermReview === false) return false;
  if (item.midtermReview === true) return true;
  if (sectionId === "sections" || sectionId === "labs") return false;
  if (item.lectureLocked === true && Number.isInteger(item.lecture) && item.lecture > 0 && sectionId !== "midterm-revision") {
    return false;
  }
  if (subjectId === "midterm-revision" || sectionId === "midterm-revision") return true;
  if (String(item.path || "").toLowerCase().includes("/midterm-revision/")) return true;
  return REVIEW_RANGE_PATTERNS.some((pattern) => pattern.test(haystack));
}

function extractLectureNumber(item, haystack) {
  let match = haystack.match(/lec(?:ture)?[-_\s]*0*(\d{1,2})/);
  if (match) return Number(match[1]);

  match = haystack.match(/محاضر(?:ه|ات)?\s*0*(\d{1,2})/);
  if (match) return Number(match[1]);

  match = haystack.match(/(?:week|الاسبوع|اسبوع)[-_\s]*0*(\d{1,2})/);
  if (match) return Number(match[1]);

  for (const [word, number] of ARABIC_ORDINALS) {
    if (haystack.includes(word)) return number;
  }
  return null;
}

function detectLectureSpan(item, subjectId, sectionId, haystack) {
  if (
    subjectId === "computer-networks" &&
    sectionId === "lectures" &&
    /lect(?:ure)?[-_\s]*0*3[-_\s]*0*4/.test(haystack)
  ) {
    return [3, 4];
  }

  const match = haystack.match(/lec(?:ture)?[-_\s]*0*(\d{1,2})[-_\s]+0*(\d{1,2})/);
  if (match && Number(match[1]) !== Number(match[2])) {
    return [Number(match[1]), Number(match[2])];
  }
  return null;
}

function inferKind(sectionId, haystack) {
  if (sectionId === "sections" || sectionId === "labs") {
    return "section";
  }

  if (hasAny(haystack, ["book", "books", "كتاب", "كتب", "reference", "مرجع", "مراجع"])) {
    return "book";
  }

  if (
    hasAny(haystack, ["unsolved", "بدون حل", "غير محلول", "غير محلوله", "بدون اجابه", "بدون إجابة"])
  ) {
    return "questions";
  }

  const questionish = hasAny(haystack, [
    "question",
    "questions",
    "quiz",
    "mcq",
    "أسئلة",
    "اسئلة",
    "امتحان",
    "امتحانات",
    "بنك",
    "بنك أسئلة",
  ]);
  const solutionish = hasAny(haystack, [
    "solved",
    "solution",
    "solutions",
    "answers",
    "answer",
    "محلول",
    "محلوله",
    "إجابة",
    "اجابة",
    "حل",
    "حلول",
  ]);

  if (questionish && !solutionish) return "questions";
  if (solutionish) return "solution";
  if (sectionId === "questions") return "questions";

  if (
    sectionId === "summaries" ||
    hasAny(haystack, [
      "summary",
      "summaries",
      "ملخص",
      "ملخصات",
      "mind-map",
      "mindmap",
      "خريطة ذهنية",
      "handwritten",
      "ملاحظات",
    ])
  ) {
    return "summary";
  }

  if (
    sectionId === "lectures" ||
    hasAny(haystack, ["lecture", "lectures", "محاضرة", "محاضرات"])
  ) {
    return "lecture";
  }

  return "summary";
}

function buildKeywords(subject, section, item, kind, lecture) {
  const values = [];
  const seen = new Set();

  const push = (value) => {
    const text = String(value ?? "").trim();
    if (!text) return;
    const key = normalizeAr(text);
    if (!key || seen.has(key)) return;
    seen.add(key);
    values.push(text);
  };

  for (const keyword of KIND_KEYWORDS[kind] || []) push(keyword);
  push(subject.nameAr);
  push(subject.name);
  push(subject.id);
  push(section.name);
  push(section.nameEn);
  push(section.id);

  if (lecture) {
    push(`محاضرة ${lecture}`);
    push(`lecture ${lecture}`);
    push(`lec ${lecture}`);
    push(String(lecture));
  }

  push(item.ext);

  const tokens = `${item.title || ""} ${item.original || ""} ${item.id || ""}`.split(
    /[^0-9A-Za-z\u0600-\u06FF]+/,
  );
  for (const token of tokens) {
    if (values.length >= 36) break;
    if (token.trim().length >= 2) push(token);
  }

  return values;
}

function classifyItem(subject, section, item) {
  const haystack = normalizeAr(itemText(item));
  const review = isReviewItem(subject.id, section.id, item, haystack);
  const span = review ? null : detectLectureSpan(item, subject.id, section.id, haystack);

  let lecture;
  if (item.lectureLocked === true) {
    lecture = Number.isInteger(item.lecture) && item.lecture > 0 ? item.lecture : null;
  } else if (review) {
    lecture = null;
  } else if (span) {
    lecture = span[0];
  } else {
    const extracted = extractLectureNumber(item, haystack);
    if (extracted !== null) lecture = extracted;
    else if (Number.isInteger(item.lecture) && item.lecture > 0) lecture = item.lecture;
    else lecture = null;
  }

  let kind;
  if (item.kindLocked === true && VALID_KINDS.has(item.kind)) {
    kind = item.kind;
  } else {
    kind = review ? "review" : inferKind(section.id, haystack);
  }

  const classification = { lecture, kind, keywords: buildKeywords(subject, section, item, kind, lecture) };
  if (span) classification.lectureSpan = span;
  return classification;
}

for (const subject of manifest.subjects) {
  for (const section of subject.sections) {
    for (const file of section.files) {
      const absolute = path.join(SITE, file.path.replace(/\//g, path.sep));
      referenced.add(path.resolve(absolute));

      const classification = classifyItem(subject, section, file);
      const changed =
        classification.lecture !== file.lecture ||
        classification.kind !== file.kind ||
        JSON.stringify(classification.lectureSpan ?? null) !==
          JSON.stringify(file.lectureSpan ?? null) ||
        JSON.stringify(classification.keywords) !== JSON.stringify(file.keywords);

      if (changed) {
        classificationChanged += 1;
        if (checkOnly) problems.push(`classification out of date: ${file.path}`);
      }

      file.lecture = classification.lecture;
      file.kind = classification.kind;
      file.keywords = classification.keywords;
      if (classification.lectureSpan) file.lectureSpan = classification.lectureSpan;
      else delete file.lectureSpan;

      if (!fs.existsSync(absolute)) {
        problems.push(`missing file: ${file.path} (${subject.id}/${section.id})`);
        continue;
      }

      const stat = fs.statSync(absolute);
      const ext = path.extname(absolute).slice(1).toLowerCase();

      if (file.size !== stat.size) {
        problems.push(`size mismatch: ${file.path} (${file.size} -> ${stat.size})`);
        if (fix) {
          file.size = stat.size;
          touched.push(file.path);
        }
      }

      if (file.ext !== ext) {
        problems.push(`extension mismatch: ${file.path} (${file.ext} -> ${ext})`);
        if (fix) {
          file.ext = ext;
          touched.push(file.path);
        }
      }

      if (!file.title || !file.title.trim()) problems.push(`empty title: ${file.path}`);
    }
  }
}

const onDisk = [];
const walk = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else onDisk.push(path.resolve(full));
  }
};
walk(FILES);

// Also mark files referenced by any other hub in data/hubs.json so archived cohorts stay valid.
for (const otherHub of listAllHubPaths(SITE)) {
  if (otherHub.hubId === hubId || !fs.existsSync(otherHub.manifestPath)) continue;
  try {
    const otherManifest = JSON.parse(fs.readFileSync(otherHub.manifestPath, "utf8"));
    for (const s of otherManifest.subjects || []) {
      for (const sec of s.sections || []) {
        for (const f of sec.files || []) {
          if (f?.path) referenced.add(path.resolve(path.join(SITE, f.path.replace(/\//g, path.sep))));
        }
      }
    }
  } catch {
    // Manifest syntax errors are reported by check-pr.mjs / targeted build --hub runs.
  }
}

for (const absolute of onDisk) {
  if (!referenced.has(absolute)) {
    const rel = path.relative(SITE, absolute).replace(/\\/g, "/");
    problems.push(`not in manifest: ${rel}`);
  }
}

const manifestDirty = (fix && touched.length > 0) || (classificationChanged > 0 && !checkOnly);
if (manifestDirty) {
  manifest.updated = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n", "utf8");
}

const readJson = (file, label) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    problems.push(`${label}: ${error.message}`);
    return null;
  }
};

const relSchedule = path.relative(SITE, SCHEDULE).replace(/\\/g, "/");
const schedule = fs.existsSync(SCHEDULE) ? readJson(SCHEDULE, relSchedule) : null;

const questions = {};
if (fs.existsSync(QUESTIONS_DIR)) {
  const entries = fs
    .readdirSync(QUESTIONS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".json"))
    .sort((a, b) => a.name.localeCompare(b.name));

  for (const entry of entries) {
    const key = entry.name.slice(0, -5);
    const full = path.join(QUESTIONS_DIR, entry.name);
    const bank = readJson(full, path.relative(SITE, full).replace(/\\/g, "/"));
    if (bank) questions[key] = bank;
  }
}

const examStats = fs.existsSync(EXAM_STATS) ? readJson(EXAM_STATS, path.relative(SITE, EXAM_STATS)) : null;
const glossary = fs.existsSync(GLOSSARY) ? readJson(GLOSSARY, path.relative(SITE, GLOSSARY)) : null;

let ocrIndex = null;
const ocrSidecars = {};
if (fs.existsSync(OCR_DIR)) {
  const ocrIndexPath = path.join(OCR_DIR, "index.json");
  if (fs.existsSync(ocrIndexPath)) {
    ocrIndex = readJson(ocrIndexPath, path.relative(SITE, ocrIndexPath).replace(/\\/g, "/"));
  }
  const ocrEntries = fs
    .readdirSync(OCR_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".json") && entry.name !== "index.json")
    .sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of ocrEntries) {
    const key = entry.name.slice(0, -5);
    const full = path.join(OCR_DIR, entry.name);
    const parsed = readJson(full, path.relative(SITE, full).replace(/\\/g, "/"));
    if (parsed) ocrSidecars[key] = parsed;
  }
}

let guidesIndex = null;
const guidesMap = {};
if (GUIDES_DIR && fs.existsSync(GUIDES_DIR)) {
  const guidesIndexPath = path.join(GUIDES_DIR, "index.json");
  if (fs.existsSync(guidesIndexPath)) {
    guidesIndex = readJson(guidesIndexPath, path.relative(SITE, guidesIndexPath).replace(/\\/g, "/"));
  }
  const guideEntries = fs
    .readdirSync(GUIDES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".json") && entry.name !== "index.json")
    .sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of guideEntries) {
    const key = entry.name.slice(0, -5);
    const full = path.join(GUIDES_DIR, entry.name);
    const parsed = readJson(full, path.relative(SITE, full).replace(/\\/g, "/"));
    if (parsed) guidesMap[key] = parsed;
  }
}

const indexHtml = fs.existsSync(INDEX) ? fs.readFileSync(INDEX, "utf8") : "";
const indexHtmlStable = indexHtml.replace(/\r\n?/g, "\n");

const buildVersion = crypto
  .createHash("sha1")
  .update(JSON.stringify({ hubId, registry, manifest, schedule, questions, examStats, glossary, ocrIndex, ocrSidecars, guidesIndex, guidesMap, indexHtml: indexHtmlStable }))
  .digest("hex")
  .slice(0, 10);

const embedParts = [
  `window.__SITE_HUB_ID__ = ${JSON.stringify(hubId)};`,
  `window.__SITE_HUBS__ = ${JSON.stringify(registry)};`,
  `window.__SITE_BUILD_VERSION__ = ${JSON.stringify(buildVersion)};`,
  `window.__SITE_DATA__ = ${JSON.stringify(manifest)};`,
  `window.__SITE_SCHEDULE__ = ${JSON.stringify(schedule)};`,
];
embedParts.push("");
const embed = embedParts.join("\n");

const currentEmbed = fs.existsSync(EMBED) ? fs.readFileSync(EMBED, "utf8") : null;
if (currentEmbed !== embed) {
  if (checkOnly) problems.push("assets/data.js is out of date");
  else fs.writeFileSync(EMBED, embed, "utf8");
}

// Emit per-bank .js fallback scripts for offline file:// usage without bloating assets/data.js
const BANKS_JS_DIR = path.join(SITE, "assets", "banks", hubId);
const expectedBankScripts = new Map();
for (const [subjectKey, bank] of Object.entries(questions)) {
  expectedBankScripts.set(
    `${subjectKey}.js`,
    `window.__SITE_QUESTIONS__ = window.__SITE_QUESTIONS__ || {};\nwindow.__SITE_QUESTIONS__[${JSON.stringify(subjectKey)}] = ${JSON.stringify(bank)};\n`,
  );
}
if (examStats) {
  expectedBankScripts.set(
    "exam-stats.js",
    `window.__SITE_EXAM_STATS__ = ${JSON.stringify(examStats)};\n`,
  );
}
if (glossary) {
  expectedBankScripts.set(
    "glossary.js",
    `window.__SITE_GLOSSARY__ = ${JSON.stringify(glossary)};\n`,
  );
}
if (ocrIndex) {
  expectedBankScripts.set(
    "ocr-index.js",
    `window.__SITE_OCR_INDEX__ = ${JSON.stringify(ocrIndex)};\n`,
  );
}
for (const [ocrKey, sidecar] of Object.entries(ocrSidecars)) {
  expectedBankScripts.set(
    `ocr/${ocrKey}.js`,
    `window.__SITE_OCR__ = window.__SITE_OCR__ || {};\nwindow.__SITE_OCR__[${JSON.stringify(ocrKey)}] = ${JSON.stringify(sidecar)};\n`,
  );
}
if (guidesIndex) {
  expectedBankScripts.set(
    "guides-index.js",
    `window.__SITE_GUIDES_INDEX__ = ${JSON.stringify(guidesIndex)};\n`,
  );
}
for (const [guideKey, guideDoc] of Object.entries(guidesMap)) {
  expectedBankScripts.set(
    `guides/${guideKey}.js`,
    `window.__SITE_GUIDES__ = window.__SITE_GUIDES__ || {};\nwindow.__SITE_GUIDES__[${JSON.stringify(guideKey)}] = ${JSON.stringify(guideDoc)};\n`,
  );
}
if (!checkOnly && !fs.existsSync(BANKS_JS_DIR)) {
  fs.mkdirSync(BANKS_JS_DIR, { recursive: true });
}
for (const [filename, content] of expectedBankScripts.entries()) {
  const full = path.join(BANKS_JS_DIR, filename.replace(/\//g, path.sep));
  const parent = path.dirname(full);
  if (!checkOnly && !fs.existsSync(parent)) {
    fs.mkdirSync(parent, { recursive: true });
  }
  const existing = fs.existsSync(full) ? fs.readFileSync(full, "utf8") : null;
  if (existing !== content) {
    if (checkOnly) problems.push(`assets/banks/${hubId}/${filename} is out of date`);
    else fs.writeFileSync(full, content, "utf8");
  }
}

const SHELL_ASSETS = new Set([
  "index.html",
  "manifest.webmanifest",
  "assets/logo.png",
  "assets/favicon.svg",
  "assets/pdfjs/pdf.min.js",
  "assets/pdfjs/pdf.worker.min.js",
]);
for (const match of indexHtml.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
  const value = match[1];
  if (value === "manifest.webmanifest" || (value.startsWith("assets/") && !value.startsWith("assets/banks/"))) {
    SHELL_ASSETS.add(value);
  }
}
for (const dirName of ["fonts", "icons", "azkar"]) {
  const dir = path.join(SITE, "assets", dirName);
  if (!fs.existsSync(dir)) continue;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isFile()) SHELL_ASSETS.add(`assets/${dirName}/${entry.name}`);
  }
}
if (fs.existsSync(BANKS_JS_DIR)) {
  for (const entry of fs.readdirSync(BANKS_JS_DIR, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".js")) {
      SHELL_ASSETS.add(`assets/banks/${hubId}/${entry.name}`);
    }
  }
}

const SW_DATA = new Set(["data/hubs.json"]);
const hubDataDir = path.join(SITE, "data", "hubs", hubId);
if (fs.existsSync(hubDataDir)) {
  for (const entry of fs.readdirSync(hubDataDir, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".json")) {
      SW_DATA.add(`data/hubs/${hubId}/${entry.name}`);
    }
  }
  const questionsJsonDir = path.join(hubDataDir, "questions");
  if (fs.existsSync(questionsJsonDir)) {
    for (const entry of fs.readdirSync(questionsJsonDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".json")) {
        SW_DATA.add(`data/hubs/${hubId}/questions/${entry.name}`);
      }
    }
  }
  const ocrJsonDir = path.join(hubDataDir, "ocr");
  if (fs.existsSync(ocrJsonDir)) {
    for (const entry of fs.readdirSync(ocrJsonDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".json")) {
        SW_DATA.add(`data/hubs/${hubId}/ocr/${entry.name}`);
      }
    }
  }
  const guidesJsonDir = path.join(hubDataDir, "guides");
  if (fs.existsSync(guidesJsonDir)) {
    for (const entry of fs.readdirSync(guidesJsonDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".json")) {
        SW_DATA.add(`data/hubs/${hubId}/guides/${entry.name}`);
      }
    }
  }
}

const swManifest = {
  buildVersion,
  hubId,
  shell: [...SHELL_ASSETS].sort(),
  data: [...SW_DATA].sort(),
};
const swManifestContent = JSON.stringify(swManifest, null, 2) + "\n";
const currentSwManifest = fs.existsSync(SW_MANIFEST) ? fs.readFileSync(SW_MANIFEST, "utf8") : null;
if (currentSwManifest !== swManifestContent) {
  if (checkOnly) problems.push("assets/sw-manifest.json is out of date");
  else fs.writeFileSync(SW_MANIFEST, swManifestContent, "utf8");
}

const files = manifest.subjects.reduce((sum, s) => sum + s.sections.reduce((n, sec) => n + sec.files.length, 0), 0);
const bytes = manifest.subjects.reduce(
  (sum, s) => sum + s.sections.reduce((n, sec) => n + sec.files.reduce((m, f) => m + (f.size || 0), 0), 0),
  0,
);
const questionCount = Object.values(questions).reduce(
  (sum, bank) =>
    sum +
    (Array.isArray(bank) ? bank.length : Array.isArray(bank?.questions) ? bank.questions.length : 0),
  0,
);

console.log(`hub ${hubId} · subjects ${manifest.subjects.length} · entries ${files} · ${(bytes / 1048576).toFixed(1)} MB`);
console.log(`schedule: ${schedule ? "yes" : "no"} · question banks: ${Object.keys(questions).length} (${questionCount} questions)`);
if (classificationChanged) {
  console.log(
    checkOnly
      ? `classification is out of date for ${classificationChanged} entries`
      : `classified ${classificationChanged} entries and saved the manifest`,
  );
}
if (fix && touched.length) console.log(`fixed ${touched.length} size/extension field(s) and saved the manifest`);

if (!problems.length) {
  console.log("manifest is in sync with files/, schedule and embedded data");
  process.exit(0);
}

console.log(`\n${problems.length} problem(s):`);
for (const problem of problems) console.log("  - " + problem);
console.log(
  checkOnly
    ? "\nfailing because --check was passed"
    : `\nrun with --fix to update sizes, or edit ${path.relative(SITE, MANIFEST).replace(/\\/g, "/")}`,
);
process.exit(checkOnly ? 1 : 0);
