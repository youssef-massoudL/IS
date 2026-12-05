import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { resolveHubPaths } from "./hub-config.mjs";

const SITE = path.resolve(import.meta.dirname, "..");
const argv = process.argv.slice(2);
const hubFlagIdx = argv.indexOf("--hub");
const requestedHub = hubFlagIdx >= 0 && argv[hubFlagIdx + 1] ? argv[hubFlagIdx + 1] : null;

const { hubId, manifestPath: MANIFEST, questionsDir: QUESTIONS_DIR, examStatsPath: OUT_PATH } =
  resolveHubPaths(SITE, requestedHub);

const SITE_PREFIX = SITE + path.sep;
const MATCH_THRESHOLD = 0.72;
const MAX_CHUNK_CHARS = 1400;
const MAX_KEYWORDS = 28;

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

const SOURCE_TAG_RE =
  /\[Source:\s*((?:Final|Midterm|Oral|Practical|MID|Exam)[^\]]*?)(?:\s+Q\d+)?\s*\]/gi;

const KEYWORD_NOISE = new Set(
  (
    "final mid exam exams quiz quizzes slide slides lide page pages lecture lectures chapter chapters " +
    "book bank question questions answer answers choice mcq true false none following option options " +
    "nageh youssef amr hesham doctor dr university course source sources explanation note notes authored style"
  )
    .split(/\s+/)
    .filter(Boolean),
);

const STOPWORDS = new Set(
  (
    "the a an and or of to in on for with without from by as at is are was were be been being this that these those " +
    "it its which what who whom whose why how when where all any both each few more most other some such only own " +
    "same so than too very can will just should now into over after before between during through above below " +
    "does do did doing done has have had having not no nor if then else also about within upon under again " +
    "one two three four five six seven eight nine ten true false none only following which select choose answer " +
    "question questions option options correct wrong best main primary most important may might must shall " +
    "في من على الى إلى عن مع هذا هذه ذلك تلك هو هي هم ان أن لا ما اذا إذا او أو كل بعض غير بين عند قد كان كانت يكون " +
    "التي الذي الذين التى والى وعن وفي وهو وهي ثم لكن حتى اي أي كما بعد قبل فوق تحت"
  )
    .split(/\s+/)
    .filter(Boolean),
);

function stripSource(text) {
  return String(text || "").replace(SOURCE_TAG_RE, " ");
}

function normalizeText(value) {
  return normalizeAr(stripSource(value))
    .replace(/_{2,}/g, " ")
    .replace(/\.{3,}/g, " ")
    .replace(/[\[\]{}<>]/g, " ")
    .replace(/\b(?:true|false)\b/g, (match) => match)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenList(normalized) {
  return normalized.split(" ").filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

function bigrams(tokens) {
  const set = new Set();
  for (let index = 0; index < tokens.length - 1; index += 1) {
    set.add(tokens[index] + " " + tokens[index + 1]);
  }
  return set;
}

function setIntersectionSize(a, b) {
  let count = 0;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  small.forEach((value) => {
    if (large.has(value)) count += 1;
  });
  return count;
}

function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  const inter = setIntersectionSize(a, b);
  return inter / (a.size + b.size - inter);
}

function chunkMeta(raw) {
  const normalized = normalizeText(raw);
  const tokens = tokenList(normalized);
  return {
    raw,
    normalized,
    tokenSet: new Set(tokens),
    bigramSet: bigrams(tokens),
    tokenCount: tokens.length,
  };
}

function splitExamChunks(text) {
  const collapsed = String(text || "").replace(/\s+/g, " ").trim();
  if (!collapsed) return [];

  const starts = [];
  const markerRe = /(?:^|\s)(?:Q|Question)\s*0*(\d{1,3})\b/gi;
  let match;
  while ((match = markerRe.exec(collapsed))) {
    const index = match.index + (collapsed[match.index] === " " ? 1 : 0);
    if (!starts.length || index - starts[starts.length - 1] > 30) starts.push(index);
  }

  const chunks = [];
  if (starts.length >= 3) {
    starts.forEach((start, index) => {
      const end = index + 1 < starts.length ? starts[index + 1] : collapsed.length;
      chunks.push(collapsed.slice(start, end));
    });
  } else {
    collapsed.split(/(?<=\?)\s+/).forEach((part) => {
      if (part.trim().length >= 20) chunks.push(part.trim());
    });
    if (chunks.length < 3) chunks.push(collapsed);
  }

  const bounded = [];
  chunks.forEach((chunk) => {
    if (chunk.length <= MAX_CHUNK_CHARS) {
      bounded.push(chunk);
      return;
    }
    let cursor = 0;
    while (cursor < chunk.length) {
      let sliceEnd = Math.min(chunk.length, cursor + MAX_CHUNK_CHARS);
      if (sliceEnd < chunk.length) {
        const cut = chunk.lastIndexOf("Answer:", sliceEnd);
        if (cut > cursor + 200) sliceEnd = cut;
      }
      bounded.push(chunk.slice(cursor, sliceEnd));
      cursor = sliceEnd;
    }
  });
  return bounded;
}

async function extractPdfText(pdfjs, absolutePath) {
  const doc = await pdfjs.getDocument({
    data: new Uint8Array(fs.readFileSync(absolutePath)),
    useSystemFonts: true,
    disableFontFace: true,
  }).promise;
  const pages = [];
  for (let pageNumber = 1; pageNumber <= doc.numPages; pageNumber += 1) {
    const page = await doc.getPage(pageNumber);
    const content = await page.getTextContent();
    const parts = [];
    let prevY = null;
    let prevEndX = null;
    let prevFontSize = 10;
    for (const item of content.items) {
      const str = item && typeof item.str === "string" ? item.str : "";
      if (!str) {
        if (item && item.hasEOL && parts.length) {
          parts.push("\n");
          prevY = null;
          prevEndX = null;
        }
        continue;
      }
      const tr = Array.isArray(item.transform) ? item.transform : [10, 0, 0, 10, 0, 0];
      const x = Number(tr[4]) || 0;
      const y = Number(tr[5]) || 0;
      const fontSize =
        Math.hypot(Number(tr[0]) || 0, Number(tr[1]) || 0) ||
        Math.abs(Number(tr[3]) || 0) ||
        prevFontSize ||
        10;
      const width = Number(item.width) || 0;
      if (prevY !== null) {
        if (Math.abs(y - prevY) > 3) {
          parts.push("\n");
        } else if (prevEndX !== null) {
          const gap = x - prevEndX;
          const threshold = Math.max(1.5, fontSize * 0.18);
          if (gap >= threshold || gap < -fontSize * 0.5) {
            parts.push(" ");
          }
        }
      }
      parts.push(str);
      if (item.hasEOL) {
        parts.push("\n");
        prevY = null;
        prevEndX = null;
      } else {
        prevY = y;
        prevEndX = x + width;
        prevFontSize = fontSize;
      }
    }
    pages.push(parts.join(""));
    page.cleanup();
  }
  if (typeof doc.destroy === "function") await doc.destroy();
  return pages.join("\n");
}

function sourceKeyForFile(file) {
  return "pdf:" + (file.id || file.path);
}

function canonicalTagLabel(label) {
  return String(label || "")
    .replace(/\s+/g, " ")
    .replace(/\s+Q\d+\s*$/i, "")
    .trim()
    .toUpperCase();
}

function readBank(file) {
  try {
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    return Array.isArray(parsed) ? parsed : Array.isArray(parsed?.questions) ? parsed.questions : [];
  } catch (error) {
    console.warn(`skip unreadable bank ${path.basename(file)}: ${error.message}`);
    return [];
  }
}

function questionText(question) {
  return String((question && (question.q || question.question)) || "");
}

async function main() {
  if (!fs.existsSync(MANIFEST)) {
    console.error(`missing manifest: ${MANIFEST}`);
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
  const subjects = manifest.subjects || [];

  const banksBySubject = {};
  if (fs.existsSync(QUESTIONS_DIR)) {
    for (const entry of fs.readdirSync(QUESTIONS_DIR, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".json")) continue;
      const subjectId = entry.name.slice(0, -5);
      banksBySubject[subjectId] = readBank(path.join(QUESTIONS_DIR, entry.name));
    }
  }

  const pdfjs = await import(pathToFileURL(path.join(SITE, "assets/pdfjs/pdf.min.js")).href);
  pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(
    path.join(SITE, "assets/pdfjs/pdf.worker.min.js"),
  ).href;

  const subjectSources = {};
  const analytics = {};
  const questionStats = {};

  for (const subject of subjects) {
    const sources = new Map();
    const pdfFiles = [];
    for (const section of subject.sections || []) {
      for (const file of section.files || []) {
        if (file && file.isPastExam === true) pdfFiles.push(file);
      }
    }

    for (const file of pdfFiles) {
      const key = sourceKeyForFile(file);
      const label = file.examLabel || file.title || path.basename(file.path);
      const absolute = path.resolve(SITE, String(file.path).replace(/\//g, path.sep));
      if (!absolute.startsWith(SITE_PREFIX) || !fs.existsSync(absolute)) {
        console.warn(`past-exam file missing, skipped: ${file.path}`);
        continue;
      }
      process.stdout.write(`indexing ${subject.id}/${path.basename(file.path)} ... `);
      let text = "";
      try {
        text = await extractPdfText(pdfjs, absolute);
      } catch (error) {
        console.warn(`failed (${error.message})`);
        continue;
      }
      const chunks = splitExamChunks(text).map(chunkMeta).filter((chunk) => chunk.tokenCount >= 2);
      process.stdout.write(`${chunks.length} chunks\n`);
      sources.set(key, { key, label, kind: "pdf", chunks });
    }

    const questions = banksBySubject[subject.id] || [];
    for (const question of questions) {
      const text = questionText(question);
      const tags = [];
      let tagMatch;
      SOURCE_TAG_RE.lastIndex = 0;
      while ((tagMatch = SOURCE_TAG_RE.exec(text))) {
        const label = String(tagMatch[1] || "").replace(/\s+Q\d+\s*$/i, "").trim();
        if (!label) continue;
        tags.push(label);
      }
      for (const label of tags) {
        const key = "tag:" + canonicalTagLabel(label);
        if (!sources.has(key)) {
          sources.set(key, { key, label, kind: "tag", chunks: [] });
        }
      }
      question.__examTags = tags;
    }

    subjectSources[subject.id] = sources;
  }

  for (const subject of subjects) {
    const subjectId = subject.id;
    const sources = subjectSources[subjectId] || new Map();
    const sourceList = Array.from(sources.values());
    const totalExams = sourceList.length;

    const pdfChunks = [];
    sourceList.forEach((source) => {
      if (source.kind === "pdf") {
        source.chunks.forEach((chunk) => pdfChunks.push(chunk));
      }
    });

    const keywordCounts = new Map();
    const bumpKeyword = (token) => {
      if (token.length < 4 || STOPWORDS.has(token) || KEYWORD_NOISE.has(token)) return;
      if (/^\d+$/.test(token) || /^[\d\u0660-\u0669]+$/.test(token)) return;
      keywordCounts.set(token, (keywordCounts.get(token) || 0) + 1);
    };
    pdfChunks.forEach((chunk) => {
      chunk.tokenSet.forEach(bumpKeyword);
    });

    const questions = banksBySubject[subjectId] || [];
    const bankTokenSet = new Set();
    questions.forEach((question) => {
      if (!question) return;
      const combined = [questionText(question)]
        .concat(Array.isArray(question.options) ? question.options : [])
        .join(" ");
      tokenList(normalizeText(combined)).forEach((token) => bankTokenSet.add(token));
    });
    const perQuestion = [];
    const lectureMatched = {};
    let matchedTotal = 0;

    for (const question of questions) {
      if (!question || !question.id) continue;
      const qText = questionText(question);
      const qNorm = normalizeText(qText);
      const qTokens = tokenList(qNorm);
      const qTokenSet = new Set(qTokens);
      const qBigramSet = bigrams(qTokens);
      const matchedSources = new Set();

      const tags = question.__examTags || [];
      for (const label of tags) {
        const key = "tag:" + canonicalTagLabel(label);
        if (sources.has(key)) matchedSources.add(key);
      }

      if (qNorm && qTokens.length) {
        for (const source of sourceList) {
          if (source.kind !== "pdf" || !source.chunks.length) continue;
          for (const chunk of source.chunks) {
            let score = 0;
            if (qTokens.length <= 6) {
              score = qNorm.length >= 12 && chunk.normalized.includes(qNorm) ? 1 : 0;
            } else {
              const uni = jaccard(qTokenSet, chunk.tokenSet);
              const bi = jaccard(qBigramSet, chunk.bigramSet);
              score = 0.4 * uni + 0.6 * bi;
              const inter = setIntersectionSize(qTokenSet, chunk.tokenSet);
              const containment = inter / qTokenSet.size;
              if (containment >= 0.9 && chunk.tokenCount <= qTokenSet.size + 40) {
                score = Math.max(score, 0.8);
              }
            }
            if (score >= MATCH_THRESHOLD) {
              matchedSources.add(source.key);
              break;
            }
          }
        }
      }

      const examCount = matchedSources.size;
      const lecture = Number.isInteger(question.lecture) ? String(question.lecture) : null;
      if (examCount > 0) {
        matchedTotal += 1;
        if (lecture) lectureMatched[lecture] = (lectureMatched[lecture] || 0) + 1;
        qTokens.forEach((token) => {
          if (matchedSources.size >= 2) bumpKeyword(token);
        });
      }

      perQuestion.push({
        id: question.id,
        lecture,
        examCount,
        examSources: Array.from(matchedSources)
          .map((key) => sources.get(key)?.label)
          .filter(Boolean)
          .sort((a, b) => a.localeCompare(b)),
      });
    }

    const lecturePct = {};
    Object.keys(lectureMatched)
      .sort((a, b) => Number(a) - Number(b))
      .forEach((lecture) => {
        lecturePct[lecture] = matchedTotal
          ? Math.round((lectureMatched[lecture] / matchedTotal) * 100)
          : 0;
      });

    const highYieldKeywords = Array.from(keywordCounts.entries())
      .filter((entry) => !questions.length || bankTokenSet.has(entry[0]))
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map((entry) => entry[0])
      .slice(0, MAX_KEYWORDS);

    subjectSources[subjectId] = {
      totalExams,
      examLabels: sourceList.map((source) => source.label).sort((a, b) => a.localeCompare(b)),
      lecturePct,
      highYieldKeywords,
    };

    perQuestion.forEach((item) => {
      const topicPct = item.lecture ? lecturePct[item.lecture] || 0 : 0;
      const include = item.examCount > 0 || topicPct > 0;
      if (!include) return;
      questionStats[item.id] = {
        examCount: item.examCount,
        totalExams,
        questionExamPct: totalExams
          ? Math.round((item.examCount / totalExams) * 100)
          : 0,
        topicExamPct: topicPct,
        examSources: item.examSources,
      };
    });

    console.log(
      `subject ${subjectId}: ${totalExams} exam source(s), ${matchedTotal} matched question(s), ${pdfChunks.length} chunk(s)`,
    );
  }

  const subjectsOut = {};
  Object.keys(subjectSources)
    .sort()
    .forEach((subjectId) => {
      const value = subjectSources[subjectId];
      if (!value || typeof value.totalExams !== "number") return;
      subjectsOut[subjectId] = value;
    });

  const questionsOut = {};
  Object.keys(questionStats)
    .sort()
    .forEach((id) => {
      questionsOut[id] = questionStats[id];
    });

  const payload = {
    generatedAt: new Date().toISOString().slice(0, 10),
    hubId,
    subjects: subjectsOut,
    questions: questionsOut,
  };

  fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");

  const zero = Object.values(subjectsOut).filter((subject) => !subject.totalExams).length;
  console.log(
    `wrote ${path.relative(SITE, OUT_PATH).replace(/\\/g, "/")} · ${Object.keys(subjectsOut).length} subjects (${zero} with zero exams) · ${Object.keys(questionsOut).length} scored questions`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
