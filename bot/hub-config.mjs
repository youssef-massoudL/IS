import fs from "node:fs";
import path from "node:path";

/**
 * Resolve the active cohort hub directory and data files from data/hubs.json,
 * with a fallback to the legacy flat data/ layout when hubs.json is absent.
 */
export function readHubsRegistry(siteDir) {
  const registryPath = path.join(siteDir, "data", "hubs.json");
  if (!fs.existsSync(registryPath)) return null;
  const parsed = JSON.parse(fs.readFileSync(registryPath, "utf8"));
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.hubs) || !parsed.hubs.length) {
    throw new Error(`Invalid hubs registry at ${registryPath}`);
  }
  return parsed;
}

export function resolveHubPaths(siteDir, requestedHubId = null) {
  const registry = readHubsRegistry(siteDir);
  if (!registry) {
    const legacyDir = path.join(siteDir, "data");
    return {
      hubId: requestedHubId || "default",
      registry: null,
      hubMeta: null,
      hubDir: legacyDir,
      manifestPath: path.join(legacyDir, "subjects.json"),
      schedulePath: path.join(legacyDir, "schedule.json"),
      questionsDir: path.join(legacyDir, "questions"),
      examStatsPath: path.join(legacyDir, "exam-stats.json"),
      glossaryPath: path.join(legacyDir, "glossary.json"),
      ocrDir: path.join(legacyDir, "ocr"),
      guidesDir: path.join(legacyDir, "guides"),
    };
  }

  const hubId = requestedHubId || registry.defaultHub || registry.hubs[0].id;
  const hubMeta = registry.hubs.find((entry) => entry && entry.id === hubId);
  if (!hubMeta) {
    const known = registry.hubs.map((entry) => entry.id).join(", ");
    throw new Error(`Unknown hub "${hubId}". Available hubs: ${known}`);
  }

  const relPath = String(hubMeta.path || `data/hubs/${hubId}`).replace(/^\/+/, "");
  const hubDir = path.resolve(siteDir, relPath);
  return {
    hubId,
    registry,
    hubMeta,
    hubDir,
    manifestPath: path.join(hubDir, "subjects.json"),
    schedulePath: path.join(hubDir, "schedule.json"),
    questionsDir: path.join(hubDir, "questions"),
    examStatsPath: path.join(hubDir, "exam-stats.json"),
    glossaryPath: path.join(hubDir, "glossary.json"),
    ocrDir: path.join(hubDir, "ocr"),
    guidesDir: path.join(hubDir, "guides"),
  };
}

export function listAllHubPaths(siteDir) {
  const registry = readHubsRegistry(siteDir);
  if (!registry) return [resolveHubPaths(siteDir)];
  return registry.hubs.map((entry) => resolveHubPaths(siteDir, entry.id));
}
