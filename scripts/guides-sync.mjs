import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { pathToFileURL } from "node:url";
import { listAllHubPaths, resolveHubPaths } from "./hub-config.mjs";

const SITE = path.resolve(import.meta.dirname, "..");
const WATERMARK_RE = /Quick Revision\s*BY\s*:|BY\s*:\s*Ahmed\s+M\s+Elsayyad|Prepared\s+by\s*:|🔁/i;
const TRACKABLE_KINDS = new Set(["lecture", "summary", "review", "section"]);
const VALID_UNIT_CATEGORIES = new Set(["lecture", "section"]);
const VALID_PRESET_CATEGORIES = new Set(["lecture", "section", "all"]);
const EXTRACTABLE_EXTS = new Set(["pdf", "md", "sql"]);
const UNIT_ID_RE = /^[a-z0-9-]+$/;
const SHA256_RE = /^[a-f0-9]{64}$/i;

export function computeFileSha256(filePath) {
  const hash = crypto.createHash("sha256");
  hash.update(fs.readFileSync(filePath));
  return hash.digest("hex");
}

function readJsonSafe(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function collectSubjectFiles(subject) {
  const map = new Map();
  const isPreferred = (f) => {
    const ext = String(f?.ext || path.extname(f?.path || "").slice(1)).toLowerCase();
    return EXTRACTABLE_EXTS.has(ext);
  };
  for (const section of subject?.sections || []) {
    for (const file of section?.files || []) {
      if (!file || !file.id) continue;
      const existing = map.get(file.id);
      if (!existing || (!isPreferred(existing) && isPreferred(file))) {
        map.set(file.id, { ...file, sectionId: section.id, sectionName: section.name });
      }
    }
  }
  return map;
}

function checkWatermarks(value, loc, errors) {
  if (typeof value === "string") {
    if (WATERMARK_RE.test(value)) {
      errors.push(`${loc}: contains raw PDF watermark noise`);
    }
    if (value.includes("\uFFFD")) {
      errors.push(`${loc}: contains replacement character (U+FFFD)`);
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => checkWatermarks(item, `${loc}[${idx}]`, errors));
    return;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      checkWatermarks(v, `${loc}.${k}`, errors);
    }
  }
}

export function validateGuideDocument({
  guide,
  subject,
  subjectId,
  subjectQuestions = [],
  siteDir = SITE,
  relLabel = "guide.json",
}) {
  const errors = [];
  const warnings = [];

  if (!guide || typeof guide !== "object" || Array.isArray(guide)) {
    errors.push(`${relLabel}: root must be a JSON object`);
    return { errors, warnings };
  }

  if (guide.version !== 1) {
    errors.push(`${relLabel}: version must be 1`);
  }
  if (guide.subjectId !== subjectId) {
    errors.push(`${relLabel}: subjectId "${guide.subjectId}" does not match filename "${subjectId}"`);
  }
  if (!subject) {
    errors.push(`${relLabel}: subject "${subjectId}" does not exist in subjects.json`);
  }
  if (typeof guide.updatedAt !== "string" || !guide.updatedAt.trim()) {
    errors.push(`${relLabel}: updatedAt must be a non-empty string`);
  }

  const fileMap = collectSubjectFiles(subject);
  const questionIds = new Set(
    (Array.isArray(subjectQuestions) ? subjectQuestions : [])
      .map((q) => q && q.id)
      .filter(Boolean),
  );

  if (guide.ignoredSourceIds !== undefined) {
    if (!Array.isArray(guide.ignoredSourceIds)) {
      errors.push(`${relLabel}: ignoredSourceIds must be an array`);
    } else {
      for (const fid of guide.ignoredSourceIds) {
        if (typeof fid !== "string" || !fileMap.has(fid)) {
          errors.push(`${relLabel}: ignoredSourceIds entry "${fid}" not found in subjects.json`);
        }
      }
    }
  }

  if (!Array.isArray(guide.units) || guide.units.length === 0) {
    errors.push(`${relLabel}: units must be a non-empty array`);
    return { errors, warnings };
  }

  const unitIds = new Set();
  guide.units.forEach((unit, uIdx) => {
    const uLoc = `${relLabel}.units[${uIdx}]`;
    if (!unit || typeof unit !== "object") {
      errors.push(`${uLoc}: must be an object`);
      return;
    }
    if (typeof unit.id !== "string" || !UNIT_ID_RE.test(unit.id)) {
      errors.push(`${uLoc}: invalid id "${unit.id}" (must match ^[a-z0-9-]+$)`);
    } else if (unitIds.has(unit.id)) {
      errors.push(`${uLoc}: duplicate unit id "${unit.id}"`);
    } else {
      unitIds.add(unit.id);
    }

    if (typeof unit.order !== "number" || !Number.isFinite(unit.order)) {
      errors.push(`${uLoc}: order must be a finite number`);
    }
    if (unit.track !== undefined && unit.track !== null && typeof unit.track !== "string") {
      errors.push(`${uLoc}: track must be null or a string`);
    }
    if (unit.category !== undefined && !VALID_UNIT_CATEGORIES.has(unit.category)) {
      errors.push(`${uLoc}: category "${unit.category}" must be "lecture" or "section"`);
    }
    if (typeof unit.label !== "string" || !unit.label.trim()) {
      errors.push(`${uLoc}: label is required`);
    }
    if (typeof unit.labelAr !== "string" || !unit.labelAr.trim()) {
      errors.push(`${uLoc}: labelAr is required`);
    }
    if (typeof unit.overviewAr !== "string" || !unit.overviewAr.trim()) {
      errors.push(`${uLoc}: overviewAr is required`);
    }

    if (!Array.isArray(unit.sources)) {
      errors.push(`${uLoc}: sources must be an array`);
    } else {
      unit.sources.forEach((src, sIdx) => {
        const sLoc = `${uLoc}.sources[${sIdx}]`;
        if (!src || typeof src !== "object") {
          errors.push(`${sLoc}: must be an object`);
          return;
        }
        const manifestFile = fileMap.get(src.fileId);
        if (!manifestFile) {
          errors.push(`${sLoc}: fileId "${src.fileId}" not found in subjects.json for "${subjectId}"`);
          return;
        }
        if (typeof src.sha256 !== "string" || !SHA256_RE.test(src.sha256)) {
          errors.push(`${sLoc}: sha256 must be a 64-char hex digest`);
        } else {
          const abs = path.join(siteDir, String(manifestFile.path || "").replace(/\//g, path.sep));
          if (fs.existsSync(abs)) {
            const diskHash = computeFileSha256(abs);
            if (diskHash !== src.sha256.toLowerCase()) {
              warnings.push(`${sLoc}: STALE_SOURCE (${src.fileId} sha256 differs from disk)`);
            }
          }
        }
      });
    }

    if (!Array.isArray(unit.sections) || unit.sections.length === 0) {
      errors.push(`${uLoc}: sections must be a non-empty array`);
    } else {
      const secIds = new Set();
      unit.sections.forEach((sec, secIdx) => {
        const secLoc = `${uLoc}.sections[${secIdx}]`;
        if (!sec || typeof sec !== "object") {
          errors.push(`${secLoc}: must be an object`);
          return;
        }
        if (typeof sec.id !== "string" || !sec.id.trim()) {
          errors.push(`${secLoc}: id is required`);
        } else if (secIds.has(sec.id)) {
          errors.push(`${secLoc}: duplicate section id "${sec.id}"`);
        } else {
          secIds.add(sec.id);
        }
        if (typeof sec.heading !== "string" || !sec.heading.trim()) {
          errors.push(`${secLoc}: heading is required`);
        }
        if (typeof sec.headingAr !== "string" || !sec.headingAr.trim()) {
          errors.push(`${secLoc}: headingAr is required`);
        }
        if (typeof sec.summaryAr !== "string" || !sec.summaryAr.trim()) {
          errors.push(`${secLoc}: summaryAr is required`);
        }
        if (sec.points !== undefined && !Array.isArray(sec.points)) {
          errors.push(`${secLoc}: points must be an array`);
        }
        if (sec.pointsEn !== undefined) {
          if (!Array.isArray(sec.pointsEn) || sec.pointsEn.some((p) => typeof p !== "string" || !p.trim())) {
            errors.push(`${secLoc}: pointsEn must be an array of non-empty strings`);
          } else if (Array.isArray(sec.points) && sec.pointsEn.length !== sec.points.length) {
            errors.push(`${secLoc}: pointsEn length (${sec.pointsEn.length}) must match points length (${sec.points.length})`);
          }
        }
        if (sec.sourceFileId && !fileMap.has(sec.sourceFileId)) {
          errors.push(`${secLoc}: sourceFileId "${sec.sourceFileId}" not found in subjects.json`);
        }
        if (sec.linkedQuestionIds !== undefined) {
          if (!Array.isArray(sec.linkedQuestionIds)) {
            errors.push(`${secLoc}: linkedQuestionIds must be an array`);
          } else {
            for (const qid of sec.linkedQuestionIds) {
              if (typeof qid !== "string" || !questionIds.has(qid)) {
                errors.push(`${secLoc}: linkedQuestionIds contains unknown question id "${qid}"`);
              }
            }
          }
        }
      });
    }

    if (unit.definitions !== undefined) {
      if (!Array.isArray(unit.definitions)) {
        errors.push(`${uLoc}: definitions must be an array`);
      } else {
        unit.definitions.forEach((def, dIdx) => {
          const dLoc = `${uLoc}.definitions[${dIdx}]`;
          if (!def || typeof def !== "object" || !def.term || !def.meaning) {
            errors.push(`${dLoc}: definition must include term and meaning`);
          }
        });
      }
    }

    if (unit.formulas !== undefined) {
      if (!Array.isArray(unit.formulas)) {
        errors.push(`${uLoc}: formulas must be an array`);
      } else {
        unit.formulas.forEach((f, fIdx) => {
          const fLoc = `${uLoc}.formulas[${fIdx}]`;
          if (!f || typeof f !== "object" || !f.name || !f.expression) {
            errors.push(`${fLoc}: formula must include name and expression`);
          }
        });
      }
    }

    if (unit.comparisons !== undefined) {
      if (!Array.isArray(unit.comparisons)) {
        errors.push(`${uLoc}: comparisons must be an array`);
      } else {
        unit.comparisons.forEach((cmp, cIdx) => {
          const cLoc = `${uLoc}.comparisons[${cIdx}]`;
          if (!cmp || typeof cmp !== "object" || !cmp.title) {
            errors.push(`${cLoc}: comparison must include title`);
            return;
          }
          if (!Array.isArray(cmp.columns) || cmp.columns.length < 2) {
            errors.push(`${cLoc}: columns must have length >= 2`);
            return;
          }
          if (!Array.isArray(cmp.rows) || cmp.rows.length < 1) {
            errors.push(`${cLoc}: rows must have length >= 1`);
            return;
          }
          cmp.rows.forEach((row, rIdx) => {
            if (!Array.isArray(row) || row.length !== cmp.columns.length) {
              errors.push(
                `${cLoc}.rows[${rIdx}]: row length (${Array.isArray(row) ? row.length : "non-array"}) must equal columns.length (${cmp.columns.length})`,
              );
            }
          });
          if (cmp.columnsEn !== undefined) {
            if (!Array.isArray(cmp.columnsEn) || cmp.columnsEn.length !== cmp.columns.length) {
              errors.push(`${cLoc}.columnsEn: length must equal columns.length (${cmp.columns.length})`);
            }
          }
          if (cmp.rowsEn !== undefined) {
            if (!Array.isArray(cmp.rowsEn) || cmp.rowsEn.length !== cmp.rows.length) {
              errors.push(`${cLoc}.rowsEn: row count must equal rows.length (${cmp.rows.length})`);
            } else {
              cmp.rowsEn.forEach((row, rIdx) => {
                if (!Array.isArray(row) || row.length !== cmp.columns.length) {
                  errors.push(
                    `${cLoc}.rowsEn[${rIdx}]: row length (${Array.isArray(row) ? row.length : "non-array"}) must equal columns.length (${cmp.columns.length})`,
                  );
                }
              });
            }
          }
        });
      }
    }
  });

  if (guide.presets !== undefined) {
    if (!Array.isArray(guide.presets)) {
      errors.push(`${relLabel}: presets must be an array`);
    } else {
      guide.presets.forEach((preset, pIdx) => {
        const pLoc = `${relLabel}.presets[${pIdx}]`;
        if (!preset || typeof preset !== "object" || !preset.id || !preset.label) {
          errors.push(`${pLoc}: preset must include id and label`);
          return;
        }
        if (preset.category !== undefined && !VALID_PRESET_CATEGORIES.has(preset.category)) {
          errors.push(`${pLoc}: category "${preset.category}" must be "lecture", "section", or "all"`);
        }
        if (!Array.isArray(preset.unitIds) || preset.unitIds.length === 0) {
          errors.push(`${pLoc}: unitIds must be a non-empty array`);
          return;
        }
        for (const uid of preset.unitIds) {
          if (!unitIds.has(uid)) {
            errors.push(`${pLoc}: unknown unitId "${uid}"`);
          }
        }
      });
    }
  }

  checkWatermarks(guide, relLabel, errors);

  return { errors, warnings };
}

export function buildGuidesIndex(hubId, guidesBySubject) {
  const subjectIds = Object.keys(guidesBySubject).sort((a, b) => a.localeCompare(b));
  const subjects = {};
  let latestUpdated = "";

  for (const subjectId of subjectIds) {
    const guide = guidesBySubject[subjectId];
    const tracks = [];
    const seenTracks = new Set();
    for (const unit of guide.units || []) {
      const tr = typeof unit.track === "string" ? unit.track.trim() : "";
      if (tr && !seenTracks.has(tr)) {
        seenTracks.add(tr);
        tracks.push(tr);
      }
    }
    const updatedAt = String(guide.updatedAt || "");
    if (updatedAt > latestUpdated) latestUpdated = updatedAt;
    const allUnits = Array.isArray(guide.units) ? guide.units : [];
    const sectionUnitCount = allUnits.filter((u) => u && u.category === "section").length;
    const lectureUnitCount = allUnits.length - sectionUnitCount;
    subjects[subjectId] = {
      unitCount: allUnits.length,
      lectureUnitCount,
      sectionUnitCount,
      tracks,
      updatedAt,
    };
  }

  return {
    version: 1,
    hubId,
    generatedAt: latestUpdated || new Date().toISOString().slice(0, 10),
    subjects,
  };
}

export function verifyHubGuides(siteDir, hub, options = {}) {
  const { subjectFilter = null, checkOnly = false } = options;
  const errors = [];
  const warnings = [];
  const guidesDir = hub.guidesDir;

  if (!guidesDir || !fs.existsSync(guidesDir)) {
    return { errors, warnings, subjectsVerified: 0, indexChanged: false };
  }

  const entries = fs
    .readdirSync(guidesDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json") && entry.name !== "index.json")
    .sort((a, b) => a.name.localeCompare(b.name));

  if (entries.length === 0) {
    return { errors, warnings, subjectsVerified: 0, indexChanged: false };
  }

  const manifest = fs.existsSync(hub.manifestPath) ? readJsonSafe(hub.manifestPath) : { subjects: [] };
  const subjectMap = new Map((manifest.subjects || []).map((s) => [s.id, s]));
  const guidesBySubject = {};
  let subjectsVerified = 0;

  for (const entry of entries) {
    const subjectId = entry.name.slice(0, -5);
    const fullPath = path.join(guidesDir, entry.name);
    const relLabel = path.relative(siteDir, fullPath).replace(/\\/g, "/");

    let guide;
    try {
      guide = readJsonSafe(fullPath);
    } catch (err) {
      errors.push(`${relLabel}: JSON parse error: ${err.message}`);
      continue;
    }

    guidesBySubject[subjectId] = guide;

    if (subjectFilter && subjectId !== subjectFilter) continue;

    let subjectQuestions = [];
    const qPath = path.join(hub.questionsDir, `${subjectId}.json`);
    if (fs.existsSync(qPath)) {
      try {
        const parsedQ = readJsonSafe(qPath);
        subjectQuestions = Array.isArray(parsedQ) ? parsedQ : parsedQ?.questions || [];
      } catch (err) {
        errors.push(`${relLabel}: failed to read questions/${subjectId}.json: ${err.message}`);
      }
    }

    const res = validateGuideDocument({
      guide,
      subject: subjectMap.get(subjectId) || null,
      subjectId,
      subjectQuestions,
      siteDir,
      relLabel,
    });
    errors.push(...res.errors);
    warnings.push(...res.warnings);
    subjectsVerified += 1;
  }

  let indexChanged = false;
  if (Object.keys(guidesBySubject).length > 0) {
    const indexPath = path.join(guidesDir, "index.json");
    const indexRel = path.relative(siteDir, indexPath).replace(/\\/g, "/");
    const nextIndex = buildGuidesIndex(hub.hubId, guidesBySubject);
    const nextContent = JSON.stringify(nextIndex, null, 2) + "\n";
    const existingContent = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, "utf8") : null;
    if (existingContent !== nextContent) {
      if (checkOnly) {
        errors.push(`${indexRel}: out of date (run "node scripts/guides-sync.mjs --verify")`);
      } else {
        fs.writeFileSync(indexPath, nextContent, "utf8");
        indexChanged = true;
      }
    }
  }

  return { errors, warnings, subjectsVerified, indexChanged };
}

function getHubStatus(siteDir, hub, subjectFilter = null) {
  const manifest = fs.existsSync(hub.manifestPath) ? readJsonSafe(hub.manifestPath) : { subjects: [] };
  const studySubjects = (manifest.subjects || []).filter(
    (s) => s && !s.isVirtual && !s.excludeFromStudy && (!subjectFilter || s.id === subjectFilter),
  );

  const report = [];
  for (const subject of studySubjects) {
    const fileMap = collectSubjectFiles(subject);
    const diskHashes = new Map();
    for (const [fid, file] of fileMap.entries()) {
      const ext = String(file.ext || path.extname(file.path || "").slice(1)).toLowerCase();
      if (!EXTRACTABLE_EXTS.has(ext)) continue;
      const abs = path.join(siteDir, String(file.path || "").replace(/\//g, path.sep));
      if (fs.existsSync(abs)) {
        diskHashes.set(fid, computeFileSha256(abs));
      }
    }

    const guidePath = hub.guidesDir ? path.join(hub.guidesDir, `${subject.id}.json`) : null;
    if (!guidePath || !fs.existsSync(guidePath)) {
      const candidateFiles = [];
      for (const [fid, file] of fileMap.entries()) {
        if (TRACKABLE_KINDS.has(file.kind) && diskHashes.has(fid)) {
          candidateFiles.push(fid);
        }
      }
      report.push({
        subjectId: subject.id,
        status: "MISSING_GUIDE",
        units: [],
        unmappedFiles: candidateFiles,
      });
      continue;
    }

    const guide = readJsonSafe(guidePath);
    const ignored = new Set(Array.isArray(guide.ignoredSourceIds) ? guide.ignoredSourceIds : []);
    const mappedFileIds = new Set();
    const unitStatuses = [];

    for (const unit of guide.units || []) {
      const issues = [];
      for (const src of unit.sources || []) {
        mappedFileIds.add(src.fileId);
        const diskHash = diskHashes.get(src.fileId);
        if (!fileMap.has(src.fileId)) {
          issues.push(`UNKNOWN_SOURCE:${src.fileId}`);
        } else if (!diskHash) {
          issues.push(`MISSING_ON_DISK:${src.fileId}`);
        } else if (diskHash !== String(src.sha256 || "").toLowerCase()) {
          issues.push(`STALE_SOURCE:${src.fileId}`);
        }
      }
      unitStatuses.push({
        unitId: unit.id,
        status: issues.length === 0 ? "UP_TO_DATE" : "NEEDS_ENRICHMENT",
        issues,
      });
    }

    const unmappedFiles = [];
    for (const [fid, file] of fileMap.entries()) {
      if (ignored.has(fid) || mappedFileIds.has(fid)) continue;
      if (TRACKABLE_KINDS.has(file.kind) && diskHashes.has(fid)) {
        unmappedFiles.push(fid);
      }
    }

    const hasNeedsEnrichment =
      unitStatuses.some((u) => u.status !== "UP_TO_DATE") || unmappedFiles.length > 0;
    report.push({
      subjectId: subject.id,
      status: hasNeedsEnrichment ? "NEEDS_ENRICHMENT" : "UP_TO_DATE",
      units: unitStatuses,
      unmappedFiles,
    });
  }

  return report;
}

async function extractPdfPages(pdfjs, absolutePath) {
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
  return pages;
}

function cleanPageLines(pages) {
  // Count line occurrences across pages to strip repeated headers/footers.
  const lineFreq = new Map();
  const splitPages = pages.map((p) =>
    String(p || "")
      .split(/\r?\n/)
      .map((line) => line.replace(/[ \t]+/g, " ").trim())
      .filter(Boolean),
  );

  for (const lines of splitPages) {
    const uniqueOnPage = new Set(lines);
    for (const line of uniqueOnPage) {
      if (line.length <= 90) {
        lineFreq.set(line, (lineFreq.get(line) || 0) + 1);
      }
    }
  }

  const repeatThreshold = Math.max(3, Math.floor(pages.length * 0.55));
  return splitPages.map((lines) =>
    lines
      .filter((line) => {
        if (/^(?:page\s*)?\d+(?:\s*(?:of|\/)\s*\d+)?$/i.test(line)) return false;
        if (WATERMARK_RE.test(line)) return false;
        if (pages.length >= 5 && (lineFreq.get(line) || 0) >= repeatThreshold) return false;
        return true;
      })
      .join("\n"),
  );
}

function loadOcrForFile(ocrDir, fileId) {
  if (!ocrDir) return null;
  const p = path.join(ocrDir, `${fileId}.json`);
  if (!fs.existsSync(p)) return null;
  try {
    return readJsonSafe(p);
  } catch {
    return null;
  }
}

async function preparePackets({ siteDir, hub, subjectId, unitFilter, outDir }) {
  if (!subjectId) {
    throw new Error("--prepare requires --subject <subjectId>");
  }
  const manifest = readJsonSafe(hub.manifestPath);
  const subject = (manifest.subjects || []).find((s) => s && s.id === subjectId);
  if (!subject) {
    throw new Error(`Unknown subject "${subjectId}" in hub "${hub.hubId}"`);
  }

  const targetDir = outDir
    ? path.resolve(siteDir, outDir)
    : path.join(siteDir, ".tmp", "guide-packets", hub.hubId, subjectId);
  const sourcesDir = path.join(targetDir, "sources");
  fs.mkdirSync(sourcesDir, { recursive: true });

  const guidePath = path.join(hub.guidesDir, `${subjectId}.json`);
  const existingGuide = fs.existsSync(guidePath) ? readJsonSafe(guidePath) : null;
  const referencedInUnits = new Set();
  if (existingGuide) {
    for (const u of existingGuide.units || []) {
      if (unitFilter && u.id !== unitFilter) continue;
      for (const s of u.sources || []) {
        if (s?.fileId) referencedInUnits.add(s.fileId);
      }
    }
  }

  const fileMap = collectSubjectFiles(subject);
  const pdfjs = await import(pathToFileURL(path.join(siteDir, "assets/pdfjs/pdf.min.js")).href);
  pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(
    path.join(siteDir, "assets/pdfjs/pdf.worker.min.js"),
  ).href;

  const fileManifest = [];
  for (const [fid, file] of fileMap.entries()) {
    const ext = String(file.ext || path.extname(file.path || "").slice(1)).toLowerCase();
    if (!EXTRACTABLE_EXTS.has(ext)) continue;
    const abs = path.join(siteDir, String(file.path || "").replace(/\//g, path.sep));
    if (!fs.existsSync(abs)) continue;
    const sha256 = computeFileSha256(abs);
    const shouldExtract =
      referencedInUnits.has(fid) ||
      (!unitFilter && TRACKABLE_KINDS.has(file.kind));

    const entry = {
      fileId: fid,
      title: file.title,
      sectionId: file.sectionId,
      kind: file.kind,
      ext,
      lecture: file.lecture ?? null,
      path: file.path,
      size: file.size,
      sha256,
      extractedFile: null,
      pageCount: null,
    };

    if (shouldExtract) {
      if (ext === "md" || ext === "sql") {
        const plainText = fs.readFileSync(abs, "utf8").trim();
        const outName = `${fid}.txt`;
        fs.writeFileSync(path.join(sourcesDir, outName), plainText + "\n", "utf8");
        entry.extractedFile = `sources/${outName}`;
        entry.pageCount = 1;
      } else if (ext === "pdf") {
        let pages = [];
        try {
          pages = await extractPdfPages(pdfjs, abs);
        } catch (err) {
          console.warn(`PDF extract warning for ${fid}: ${err.message}`);
          pages = [];
        }
        const ocr = loadOcrForFile(hub.ocrDir, fid);
        if (ocr) {
          if (ocr.mode === "full" && Array.isArray(ocr.pages)) {
            const total = Math.max(pages.length, ocr.pages.length);
            for (let i = 0; i < total; i += 1) {
              const nativeText = String(pages[i] || "").replace(/\s+/g, "");
              if (nativeText.length < 40 && ocr.pages[i]) {
                pages[i] = ocr.pages[i];
              }
            }
          } else if (ocr.mode === "merge" && ocr.ocrPages) {
            for (const [pgKey, ocrText] of Object.entries(ocr.ocrPages)) {
              const idx = Number(pgKey) - 1;
              if (idx >= 0 && ocrText) {
                const nativeText = String(pages[idx] || "").replace(/\s+/g, "");
                if (nativeText.length < 40) pages[idx] = ocrText;
              }
            }
          }
        }
        const cleaned = cleanPageLines(pages);
        const formatted = cleaned
          .map((txt, idx) => `--- Page ${idx + 1} ---\n${txt}`)
          .join("\n\n");
        const outName = `${fid}.txt`;
        fs.writeFileSync(path.join(sourcesDir, outName), formatted + "\n", "utf8");
        entry.extractedFile = `sources/${outName}`;
        entry.pageCount = pages.length;
      }
    }
    fileManifest.push(entry);
  }

  const qPath = path.join(hub.questionsDir, `${subjectId}.json`);
  const parsedQ = fs.existsSync(qPath) ? readJsonSafe(qPath) : [];
  const questions = Array.isArray(parsedQ) ? parsedQ : parsedQ?.questions || [];
  const examStats = fs.existsSync(hub.examStatsPath) ? readJsonSafe(hub.examStatsPath) : { questions: {} };

  const prefixGroups = {};
  const lectureGroups = {};
  const questionSummaries = questions.map((q) => {
    const idStr = String(q.id || "");
    const m = idStr.match(/^([a-z0-9]+(?:-[a-z0-9]+){1,2})-\d+$/i);
    const prefix = m ? m[1] : idStr.replace(/-\d+$/, "");
    prefixGroups[prefix] = prefixGroups[prefix] || [];
    prefixGroups[prefix].push(idStr);
    const lecKey = String(q.lecture ?? "none");
    lectureGroups[lecKey] = lectureGroups[lecKey] || [];
    lectureGroups[lecKey].push(idStr);

    const stat = examStats?.questions?.[idStr] || null;
    const ansIdx = Number(q.answer);
    return {
      id: idStr,
      prefix,
      lecture: q.lecture ?? null,
      difficulty: q.difficulty || "medium",
      q: q.q,
      options: q.options || [],
      answerIndex: ansIdx,
      answerText: Array.isArray(q.options) && Number.isInteger(ansIdx) ? q.options[ansIdx] : "",
      explanation: q.explanation || "",
      examCount: stat ? stat.examCount || 0 : 0,
      topicExamPct: stat ? stat.topicExamPct || 0 : 0,
    };
  });

  fs.writeFileSync(
    path.join(targetDir, "questions-summary.json"),
    JSON.stringify(
      {
        subjectId,
        totalQuestions: questionSummaries.length,
        prefixCounts: Object.fromEntries(
          Object.entries(prefixGroups).map(([k, arr]) => [k, arr.length]),
        ),
        lectureCounts: Object.fromEntries(
          Object.entries(lectureGroups).map(([k, arr]) => [k, arr.length]),
        ),
        questions: questionSummaries,
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );

  const packetManifest = {
    hubId: hub.hubId,
    subjectId,
    subjectName: subject.name,
    subjectNameAr: subject.nameAr,
    preparedAt: new Date().toISOString(),
    existingGuide,
    files: fileManifest,
  };
  fs.writeFileSync(
    path.join(targetDir, "manifest.json"),
    JSON.stringify(packetManifest, null, 2) + "\n",
    "utf8",
  );

  console.log(
    `Prepared packet for ${hub.hubId}/${subjectId}: ${fileManifest.filter((f) => f.extractedFile).length} source text(s), ${questionSummaries.length} questions -> ${path.relative(siteDir, targetDir).replace(/\\/g, "/")}`,
  );
}

function parseCliArgs(argv) {
  const getArg = (flag) => {
    const idx = argv.indexOf(flag);
    return idx >= 0 && argv[idx + 1] && !argv[idx + 1].startsWith("--") ? argv[idx + 1] : null;
  };
  return {
    status: argv.includes("--status"),
    prepare: argv.includes("--prepare"),
    verify: argv.includes("--verify"),
    check: argv.includes("--check"),
    hub: getArg("--hub"),
    subject: getArg("--subject"),
    unit: getArg("--unit"),
    out: getArg("--out"),
  };
}

async function runCli() {
  const opts = parseCliArgs(process.argv.slice(2));
  if (!opts.status && !opts.prepare && !opts.verify) {
    console.log("Usage: node scripts/guides-sync.mjs [--status | --prepare | --verify] [--hub <id>] [--subject <id>] [--unit <id>] [--out <dir>] [--check]");
    process.exit(1);
  }

  if (opts.prepare) {
    const hub = resolveHubPaths(SITE, opts.hub);
    await preparePackets({
      siteDir: SITE,
      hub,
      subjectId: opts.subject,
      unitFilter: opts.unit,
      outDir: opts.out,
    });
    return;
  }

  if (opts.status) {
    const hubs = opts.hub ? [resolveHubPaths(SITE, opts.hub)] : listAllHubPaths(SITE);
    for (const hub of hubs) {
      const report = getHubStatus(SITE, hub, opts.subject);
      console.log(`=== Guides Status · hub: ${hub.hubId} ===`);
      for (const item of report) {
        console.log(`  [${item.status}] ${item.subjectId}`);
        for (const u of item.units) {
          const suffix = u.issues.length ? ` (${u.issues.join(", ")})` : "";
          console.log(`    - ${u.unitId}: ${u.status}${suffix}`);
        }
        if (item.unmappedFiles.length) {
          console.log(`    unmapped files: ${item.unmappedFiles.join(", ")}`);
        }
      }
    }
    return;
  }

  if (opts.verify) {
    const hubs = opts.hub ? [resolveHubPaths(SITE, opts.hub)] : listAllHubPaths(SITE);
    let totalErrors = 0;
    let totalWarnings = 0;
    let totalSubjects = 0;
    for (const hub of hubs) {
      const res = verifyHubGuides(SITE, hub, {
        subjectFilter: opts.subject,
        checkOnly: opts.check,
      });
      totalSubjects += res.subjectsVerified;
      for (const w of res.warnings) {
        totalWarnings += 1;
        console.warn(`WARN [${hub.hubId}]: ${w}`);
      }
      for (const e of res.errors) {
        totalErrors += 1;
        console.error(`ERROR [${hub.hubId}]: ${e}`);
      }
    }
    if (totalErrors > 0) {
      console.error(`guides-sync --verify failed with ${totalErrors} error(s)`);
      process.exit(1);
    }
    console.log(
      `guides-sync --verify passed (${totalSubjects} subject guide(s) verified, ${totalWarnings} warning(s))`,
    );
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
if (isMain) {
  runCli().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
