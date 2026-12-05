import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { listAllHubPaths } from "./hub-config.mjs";
import { verifyHubGuides } from "./guides-sync.mjs";

const SITE = path.resolve(import.meta.dirname, "..");
const MAX_FILE_BYTES = 25 * 1024 * 1024;
const MAX_TOTAL_FILES_BYTES = 450 * 1024 * 1024;
const URL_KEYS = new Set(["youtube", "url", "href"]);

const errors = [];

function isSafeHttpUrl(value, key = "") {
  if (key === "href" && /^#[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)?$/.test(value)) {
    return true;
  }
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function scanUrls(node, sourceLabel) {
  if (Array.isArray(node)) {
    node.forEach((item, index) => scanUrls(item, `${sourceLabel}[${index}]`));
    return;
  }
  if (!node || typeof node !== "object") return;

  for (const [key, value] of Object.entries(node)) {
    if (URL_KEYS.has(key) && typeof value === "string" && value.trim()) {
      if (!isSafeHttpUrl(value.trim(), key)) {
        errors.push(`unsafe or invalid URL at ${sourceLabel}.${key}: ${value}`);
      }
    } else if (value && typeof value === "object") {
      scanUrls(value, `${sourceLabel}.${key}`);
    }
  }
}

function checkJsonUrls() {
  const jsonTargets = [];
  const hubsRegistryPath = path.join(SITE, "data", "hubs.json");
  if (fs.existsSync(hubsRegistryPath)) jsonTargets.push(hubsRegistryPath);

  for (const hub of listAllHubPaths(SITE)) {
    jsonTargets.push(hub.manifestPath, hub.schedulePath, hub.examStatsPath, hub.glossaryPath);
    if (fs.existsSync(hub.questionsDir)) {
      for (const entry of fs.readdirSync(hub.questionsDir, { withFileTypes: true })) {
        if (entry.isFile() && entry.name.toLowerCase().endsWith(".json")) {
          jsonTargets.push(path.join(hub.questionsDir, entry.name));
        }
      }
    }
    if (hub.guidesDir && fs.existsSync(hub.guidesDir)) {
      for (const entry of fs.readdirSync(hub.guidesDir, { withFileTypes: true })) {
        if (entry.isFile() && entry.name.toLowerCase().endsWith(".json")) {
          jsonTargets.push(path.join(hub.guidesDir, entry.name));
        }
      }
    }
  }

  for (const file of jsonTargets) {
    if (!fs.existsSync(file)) continue;
    const rel = path.relative(SITE, file).replace(/\\/g, "/");
    try {
      const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
      scanUrls(parsed, rel);
    } catch (err) {
      errors.push(`failed to parse ${rel}: ${err.message}`);
    }
  }
}

function checkFileSizes() {
  const filesDir = path.join(SITE, "files");
  if (!fs.existsSync(filesDir)) return;

  let totalBytes = 0;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile()) {
        const size = fs.statSync(full).size;
        totalBytes += size;
        if (size > MAX_FILE_BYTES) {
          const rel = path.relative(SITE, full).replace(/\\/g, "/");
          errors.push(
            `file exceeds ${(MAX_FILE_BYTES / 1048576).toFixed(0)} MiB Cloudflare Workers limit: ${rel} (${(size / 1048576).toFixed(2)} MiB)`,
          );
        }
      }
    }
  };
  walk(filesDir);

  if (totalBytes > MAX_TOTAL_FILES_BYTES) {
    errors.push(
      `total files/ size ${(totalBytes / 1048576).toFixed(1)} MB exceeds ${(MAX_TOTAL_FILES_BYTES / 1048576).toFixed(0)} MB cap`,
    );
  }
}

function checkTrackedForbiddenFiles() {
  let tracked = [];
  try {
    const out = execFileSync("git", ["ls-files", "-z"], {
      cwd: SITE,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    });
    tracked = out.split("\0").filter(Boolean);
  } catch {
    return;
  }

  for (const rel of tracked) {
    const base = path.posix.basename(rel);
    if ((base === ".env" || base.startsWith(".env.")) && base !== ".env.example") {
      errors.push(`forbidden secret env file tracked in git: ${rel}`);
    }
    if (rel.startsWith("downloads/") && rel.endsWith(".zip")) {
      errors.push(`generated archive should not be committed: ${rel}`);
    }
    if (rel.startsWith("_site/")) {
      errors.push(`build output should not be committed: ${rel}`);
    }
    if (rel.startsWith(".tmp/")) {
      errors.push(`scratch packet directory should not be committed: ${rel}`);
    }
  }
}

function checkGeneratedHubFiles() {
  const finiteNumber = (value) => typeof value === "number" && Number.isFinite(value);

  for (const hub of listAllHubPaths(SITE)) {
    if (fs.existsSync(hub.examStatsPath)) {
      const rel = path.relative(SITE, hub.examStatsPath).replace(/\\/g, "/");
      try {
        const stats = JSON.parse(fs.readFileSync(hub.examStatsPath, "utf8"));
        if (!stats || typeof stats !== "object" || Array.isArray(stats)) {
          errors.push(`${rel}: expected an object`);
        } else {
          if (stats.subjects && typeof stats.subjects === "object") {
            for (const [subjectId, subject] of Object.entries(stats.subjects)) {
              if (!subject || !finiteNumber(subject.totalExams) || subject.totalExams < 0) {
                errors.push(`${rel}: subject "${subjectId}" has invalid totalExams`);
              }
              if (subject && subject.lecturePct && typeof subject.lecturePct === "object") {
                for (const [lecture, pct] of Object.entries(subject.lecturePct)) {
                  if (!finiteNumber(pct) || pct < 0 || pct > 100) {
                    errors.push(`${rel}: subject "${subjectId}" lecture "${lecture}" has invalid percentage`);
                  }
                }
              }
            }
          } else if (stats.subjects !== undefined) {
            errors.push(`${rel}: "subjects" must be an object`);
          }
          if (stats.questions && typeof stats.questions === "object") {
            for (const [id, item] of Object.entries(stats.questions)) {
              if (!item || !finiteNumber(item.examCount)) {
                errors.push(`${rel}: question "${id}" has invalid examCount`);
                continue;
              }
              if (!finiteNumber(item.questionExamPct) || item.questionExamPct < 0 || item.questionExamPct > 100) {
                errors.push(`${rel}: question "${id}" has invalid questionExamPct`);
              }
              if (!finiteNumber(item.topicExamPct) || item.topicExamPct < 0 || item.topicExamPct > 100) {
                errors.push(`${rel}: question "${id}" has invalid topicExamPct`);
              }
            }
          } else if (stats.questions !== undefined) {
            errors.push(`${rel}: "questions" must be an object`);
          }
        }
      } catch (err) {
        errors.push(`failed to parse ${rel}: ${err.message}`);
      }
    }

    if (fs.existsSync(hub.glossaryPath)) {
      const rel = path.relative(SITE, hub.glossaryPath).replace(/\\/g, "/");
      try {
        const glossary = JSON.parse(fs.readFileSync(hub.glossaryPath, "utf8"));
        if (!glossary || (typeof glossary !== "object" && !Array.isArray(glossary))) {
          errors.push(`${rel}: expected an object or array`);
        }
      } catch (err) {
        errors.push(`failed to parse ${rel}: ${err.message}`);
      }
    }

    if (hub.ocrDir && fs.existsSync(hub.ocrDir)) {
      const indexPath = path.join(hub.ocrDir, "index.json");
      const indexRel = path.relative(SITE, indexPath).replace(/\\/g, "/");
      let indexedFiles = null;
      if (!fs.existsSync(indexPath)) {
        errors.push(`missing OCR index: ${indexRel}`);
      } else {
        try {
          const parsedIndex = JSON.parse(fs.readFileSync(indexPath, "utf8"));
          if (!parsedIndex || !Array.isArray(parsedIndex.files)) {
            errors.push(`${indexRel}: "files" must be an array`);
          } else {
            indexedFiles = new Set();
            for (const item of parsedIndex.files) {
              if (typeof item !== "string" || !item.trim()) {
                errors.push(`${indexRel}: invalid file id entry`);
                continue;
              }
              indexedFiles.add(item);
              const sidecarPath = path.join(hub.ocrDir, `${item}.json`);
              if (!fs.existsSync(sidecarPath)) {
                errors.push(`${indexRel}: missing sidecar file ${item}.json`);
              }
            }
          }
        } catch (err) {
          errors.push(`failed to parse ${indexRel}: ${err.message}`);
        }
      }

      for (const entry of fs.readdirSync(hub.ocrDir, { withFileTypes: true })) {
        if (!entry.isFile() || !entry.name.endsWith(".json") || entry.name === "index.json") continue;
        const fid = entry.name.slice(0, -5);
        const sidecarPath = path.join(hub.ocrDir, entry.name);
        const rel = path.relative(SITE, sidecarPath).replace(/\\/g, "/");
        if (indexedFiles && !indexedFiles.has(fid)) {
          errors.push(`${rel}: orphan OCR sidecar not listed in index.json`);
        }
        try {
          const sidecar = JSON.parse(fs.readFileSync(sidecarPath, "utf8"));
          if (!sidecar || (sidecar.mode !== "full" && sidecar.mode !== "merge")) {
            errors.push(`${rel}: mode must be "full" or "merge"`);
          } else if (sidecar.mode === "full") {
            if (!Array.isArray(sidecar.pages) || !sidecar.pages.length) {
              errors.push(`${rel}: full OCR sidecar must define non-empty pages array`);
            } else if (!sidecar.pages.some((p) => typeof p === "string" && p.trim().length > 0)) {
              errors.push(`${rel}: full OCR sidecar has no non-empty page text`);
            }
          } else if (sidecar.mode === "merge") {
            if (!sidecar.ocrPages || typeof sidecar.ocrPages !== "object" || Array.isArray(sidecar.ocrPages)) {
              errors.push(`${rel}: merge OCR sidecar must define ocrPages object`);
            } else {
              for (const [pgKey, pgVal] of Object.entries(sidecar.ocrPages)) {
                if (!/^[1-9]\d*$/.test(pgKey) || typeof pgVal !== "string") {
                  errors.push(`${rel}: invalid ocrPages entry "${pgKey}"`);
                }
              }
            }
          }
        } catch (err) {
          errors.push(`failed to parse ${rel}: ${err.message}`);
        }
      }
    }

    const guideRes = verifyHubGuides(SITE, hub, { checkOnly: true });
    for (const gErr of guideRes.errors) {
      errors.push(gErr);
    }
  }
}

function findLatexErrors(text) {
  const s = String(text ?? "");
  const problems = [];
  let i = 0;
  let mathMode = null; // "$$" | "$" | "\\(" | "\\["
  let braceDepth = 0;

  while (i < s.length) {
    if (s[i] === "\\") {
      const next = s[i + 1];
      if (next === "(") {
        if (mathMode) {
          problems.push("nested \\( inside active math");
        } else {
          mathMode = "\\(";
          braceDepth = 0;
        }
        i += 2;
        continue;
      }
      if (next === ")") {
        if (mathMode !== "\\(") {
          problems.push("unmatched \\)");
        } else {
          if (braceDepth !== 0) problems.push("unmatched { or } inside \\(...\\)");
          mathMode = null;
          braceDepth = 0;
        }
        i += 2;
        continue;
      }
      if (next === "[") {
        if (mathMode) {
          problems.push("nested \\[ inside active math");
        } else {
          mathMode = "\\[";
          braceDepth = 0;
        }
        i += 2;
        continue;
      }
      if (next === "]") {
        if (mathMode !== "\\[") {
          problems.push("unmatched \\]");
        } else {
          if (braceDepth !== 0) problems.push("unmatched { or } inside \\[...\\]");
          mathMode = null;
          braceDepth = 0;
        }
        i += 2;
        continue;
      }
      // Skip escaped char (\\, \$, \{, \}, etc.)
      i += 2;
      continue;
    }

    if (s[i] === "$") {
      const isDouble = s[i + 1] === "$";
      if (isDouble) {
        if (mathMode === "$$") {
          if (braceDepth !== 0) problems.push("unmatched { or } inside $$...$$");
          mathMode = null;
          braceDepth = 0;
        } else if (mathMode) {
          problems.push("unexpected $$ inside active math");
        } else {
          mathMode = "$$";
          braceDepth = 0;
        }
        i += 2;
        continue;
      }
      if (mathMode === "$") {
        if (braceDepth !== 0) problems.push("unmatched { or } inside $...$");
        mathMode = null;
        braceDepth = 0;
      } else if (mathMode) {
        problems.push("unexpected $ inside active math");
      } else {
        mathMode = "$";
        braceDepth = 0;
      }
      i += 1;
      continue;
    }

    if (mathMode) {
      if (s[i] === "{") {
        braceDepth += 1;
      } else if (s[i] === "}") {
        braceDepth -= 1;
        if (braceDepth < 0) {
          problems.push("extra } inside math");
          braceDepth = 0;
        }
      }
    }
    i += 1;
  }

  if (mathMode) {
    problems.push(`unclosed ${mathMode}`);
  }
  return problems;
}

function checkQuestionBanks() {
  const mergedExamRe = /•\s*20\d{2}\b/;
  for (const hub of listAllHubPaths(SITE)) {
    if (!fs.existsSync(hub.questionsDir)) continue;
    for (const entry of fs.readdirSync(hub.questionsDir, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.toLowerCase().endsWith(".json")) continue;
      const full = path.join(hub.questionsDir, entry.name);
      const rel = path.relative(SITE, full).replace(/\\/g, "/");
      let parsed;
      try {
        parsed = JSON.parse(fs.readFileSync(full, "utf8"));
      } catch {
        continue; // Already reported by checkJsonUrls
      }
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.questions) ? parsed.questions : [];
      for (const q of list) {
        if (!q || typeof q !== "object") continue;
        const qid = q.id || "?";
        const loc = `${rel}:${qid}`;

        const fields = [
          ["q", q.q],
          ["explanation", q.explanation],
        ];
        if (Array.isArray(q.options)) {
          q.options.forEach((opt, idx) => {
            const text = String(opt ?? "");
            if (text.trim().length > 240) {
              errors.push(`${loc} option[${idx}] exceeds 240 chars (${text.trim().length})`);
            }
            fields.push([`options[${idx}]`, text]);
          });
        }

        for (const [fieldName, val] of fields) {
          if (typeof val !== "string" || !val) continue;
          if (mergedExamRe.test(val)) {
            errors.push(`${loc} ${fieldName} contains merged exam marker (• 20xx)`);
          }
          const latexErrs = findLatexErrors(val);
          for (const err of latexErrs) {
            errors.push(`${loc} ${fieldName} LaTeX error: ${err}`);
          }
        }
      }
    }
  }
}

function checkHubConfigSchema() {
  for (const hub of listAllHubPaths(SITE)) {
    if (fs.existsSync(hub.manifestPath)) {
      const rel = path.relative(SITE, hub.manifestPath).replace(/\\/g, "/");
      try {
        const manifest = JSON.parse(fs.readFileSync(hub.manifestPath, "utf8"));
        if (manifest.sectionsCount !== undefined) {
          if (!Number.isInteger(manifest.sectionsCount) || manifest.sectionsCount < 1) {
            errors.push(`${rel}: sectionsCount must be a positive integer`);
          }
        }
        if (manifest.communityLinks !== undefined) {
          if (!Array.isArray(manifest.communityLinks)) {
            errors.push(`${rel}: communityLinks must be an array`);
          } else {
            manifest.communityLinks.forEach((link, idx) => {
              if (!link || typeof link !== "object") {
                errors.push(`${rel}: communityLinks[${idx}] must be an object`);
                return;
              }
              if (!link.id || typeof link.id !== "string") {
                errors.push(`${rel}: communityLinks[${idx}] missing id`);
              }
              if (!link.label || typeof link.label !== "string") {
                errors.push(`${rel}: communityLinks[${idx}] missing label`);
              }
              if (!link.url || !isSafeHttpUrl(String(link.url).trim())) {
                errors.push(`${rel}: communityLinks[${idx}] has invalid url`);
              }
            });
          }
        }
        for (const subject of manifest.subjects || []) {
          if (!subject || typeof subject !== "object") continue;
          if (subject.layout === "units") {
            if (!Array.isArray(subject.tracks) || !subject.tracks.length) {
              errors.push(`${rel}: subject "${subject.id}" with layout="units" must define non-empty tracks`);
              continue;
            }
            subject.tracks.forEach((track, tIdx) => {
              if (!track || !track.id || !track.sectionId || !track.title) {
                errors.push(`${rel}: subject "${subject.id}" tracks[${tIdx}] missing id/sectionId/title`);
              }
              if (!Array.isArray(track?.units) || !track.units.length) {
                errors.push(`${rel}: subject "${subject.id}" tracks[${tIdx}] must define units`);
              } else {
                track.units.forEach((unit, uIdx) => {
                  if (!unit || !unit.id || !unit.title) {
                    errors.push(`${rel}: subject "${subject.id}" tracks[${tIdx}].units[${uIdx}] missing id/title`);
                  }
                });
              }
            });
          }
        }
      } catch (err) {
        errors.push(`failed to parse ${rel}: ${err.message}`);
      }
    }

    if (fs.existsSync(hub.schedulePath)) {
      const rel = path.relative(SITE, hub.schedulePath).replace(/\\/g, "/");
      try {
        const schedule = JSON.parse(fs.readFileSync(hub.schedulePath, "utf8"));
        if (schedule.sections !== undefined) {
          if (!Array.isArray(schedule.sections) || !schedule.sections.length) {
            errors.push(`${rel}: sections must be a non-empty array`);
          }
        }
        if (schedule.announcements !== undefined) {
          if (!Array.isArray(schedule.announcements)) {
            errors.push(`${rel}: announcements must be an array`);
          } else {
            schedule.announcements.forEach((note, idx) => {
              if (!note || !note.id || !note.title) {
                errors.push(`${rel}: announcements[${idx}] missing id/title`);
              }
              if (note?.href && !isSafeHttpUrl(String(note.href).trim(), "href")) {
                errors.push(`${rel}: announcements[${idx}] invalid href`);
              }
            });
          }
        }
      } catch (err) {
        errors.push(`failed to parse ${rel}: ${err.message}`);
      }
    }
  }
}

checkJsonUrls();
checkHubConfigSchema();
checkGeneratedHubFiles();
checkQuestionBanks();
checkFileSizes();
checkTrackedForbiddenFiles();

if (errors.length) {
  console.error(`PR guardrail checks failed (${errors.length}):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

console.log("PR guardrail checks passed (URLs, file sizes, tracked files)");
