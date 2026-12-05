(function () {
  "use strict";

  var LEGACY_OWNER_HUB = "fcis-is-y3-t1-2026";
  var CLIENT_ID_KEY = "hub:clientId";
  var GLOBAL_KEYS = {
    theme: true,
    "hub:clientId": true,
  };

  var memoryClientId = null;
  var registryCache = null;
  var manifestCache = {};
  var scheduleCache = {};
  var questionsCache = {};
  var examStatsCache = {};
  var glossaryCache = {};
  var ocrIndexCache = {};
  var ocrSidecarCache = {};
  var guidesIndexCache = {};
  var subjectGuideCache = {};
  var inFlight = {
    registry: null,
    manifest: {},
    schedule: {},
    questions: {},
    examStats: {},
    glossary: {},
    ocrIndex: {},
    ocrSidecar: {},
    guidesIndex: {},
    subjectGuide: {},
  };
  var fileProtocolWarned = false;

  function fallbackRegistry() {
    if (window.__SITE_HUBS__ && Array.isArray(window.__SITE_HUBS__.hubs)) {
      return window.__SITE_HUBS__;
    }
    var id = window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB;
    return {
      defaultHub: id,
      hubs: [
        {
          id: id,
          path: "data/hubs/" + id,
        },
      ],
    };
  }

  function resolveInitialHubId() {
    var registry = fallbackRegistry();
    var hubs = Array.isArray(registry.hubs) ? registry.hubs : [];
    var requested = null;
    try {
      requested = new URLSearchParams(window.location.search).get("hub");
    } catch {
      requested = null;
    }
    if (requested && hubs.some(function (entry) { return entry && entry.id === requested; })) {
      return requested;
    }
    return window.__SITE_HUB_ID__ || registry.defaultHub || (hubs[0] && hubs[0].id) || LEGACY_OWNER_HUB;
  }

  var activeHubId = resolveInitialHubId();

  function knownHubIdSet() {
    var registry = registryCache || fallbackRegistry();
    var set = {};
    (registry.hubs || []).forEach(function (entry) {
      if (entry && entry.id) set[entry.id] = true;
    });
    set[activeHubId] = true;
    set[LEGACY_OWNER_HUB] = true;
    return set;
  }

  function isAlreadyScopedKey(rawKey) {
    if (typeof rawKey !== "string" || rawKey.indexOf("hub:") !== 0) return false;
    var rest = rawKey.slice(4);
    var colon = rest.indexOf(":");
    if (colon <= 0) return false;
    var maybeHubId = rest.slice(0, colon);
    return Boolean(knownHubIdSet()[maybeHubId]);
  }

  function scopeKey(rawKey, hubId) {
    var targetHub = hubId || activeHubId;
    var key = String(rawKey || "");
    if (GLOBAL_KEYS[key]) return key;
    if (isAlreadyScopedKey(key)) return key;
    var suffix = key.indexOf("hub:") === 0 ? key.slice(4) : key;
    return "hub:" + targetHub + ":" + suffix;
  }

  function generateUuid() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === "function") {
        return window.crypto.randomUUID();
      }
    } catch {
      // Fallback below
    }
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      var v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function getClientId() {
    try {
      var existing = localStorage.getItem(CLIENT_ID_KEY);
      if (existing) return existing;
      var created = generateUuid();
      localStorage.setItem(CLIENT_ID_KEY, created);
      return created;
    } catch {
      if (!memoryClientId) memoryClientId = generateUuid();
      return memoryClientId;
    }
  }

  function migrateLegacyKeys(hubId) {
    if (hubId !== LEGACY_OWNER_HUB) return;
    var markerKey = "hub:" + hubId + ":_migrated_v1";
    try {
      if (localStorage.getItem(markerKey) === "1") return;
      var snapshot = [];
      for (var i = 0; i < localStorage.length; i += 1) {
        var k = localStorage.key(i);
        if (k) snapshot.push(k);
      }
      snapshot.forEach(function (rawKey) {
        if (GLOBAL_KEYS[rawKey] || isAlreadyScopedKey(rawKey)) return;
        if (
          rawKey.indexOf("hub:") !== 0 &&
          rawKey.indexOf("section:") !== 0 &&
          rawKey.indexOf("blueprint:") !== 0
        ) {
          return;
        }
        var scoped = scopeKey(rawKey, hubId);
        if (localStorage.getItem(scoped) === null) {
          var val = localStorage.getItem(rawKey);
          if (val !== null) localStorage.setItem(scoped, val);
        }
      });
      localStorage.setItem(markerKey, "1");
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }

  var storage = {
    getHubId: function () {
      return activeHubId;
    },
    getClientId: getClientId,
    scopeKey: function (key) {
      return scopeKey(key, activeHubId);
    },
    get: function (key, fallback) {
      if (fallback === undefined) fallback = null;
      try {
        var val = localStorage.getItem(scopeKey(key));
        return val === null ? fallback : val;
      } catch {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(scopeKey(key), value);
        return true;
      } catch {
        return false;
      }
    },
    remove: function (key) {
      try {
        localStorage.removeItem(scopeKey(key));
      } catch {
        return;
      }
    },
    getJson: function (key, fallback) {
      try {
        var raw = localStorage.getItem(scopeKey(key));
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    setJson: function (key, value) {
      try {
        localStorage.setItem(scopeKey(key), JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
    keysWithPrefix: function (logicalPrefix) {
      var scopedPrefix = scopeKey(logicalPrefix);
      var logicalBase = String(logicalPrefix || "");
      var matches = [];
      try {
        for (var i = 0; i < localStorage.length; i += 1) {
          var fullKey = localStorage.key(i);
          if (fullKey && fullKey.indexOf(scopedPrefix) === 0) {
            var suffix = fullKey.slice(scopedPrefix.length);
            matches.push({
              scopedKey: fullKey,
              logicalKey: logicalBase + suffix,
              suffix: suffix,
            });
          }
        }
      } catch {
        return [];
      }
      return matches;
    },
  };

  function getHubMeta(registry, hubId) {
    var target = hubId || activeHubId;
    var list = (registry && registry.hubs) || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].id === target) return list[i];
    }
    return { id: target, path: "data/hubs/" + target };
  }

  function buildVersionParam() {
    return encodeURIComponent(window.__SITE_BUILD_VERSION__ || "dev");
  }

  function versionedUrl(url) {
    var sep = url.indexOf("?") === -1 ? "?" : "&";
    return url + sep + "v=" + buildVersionParam();
  }

  async function getRegistry() {
    if (registryCache) return registryCache;
    if (inFlight.registry) return inFlight.registry;
    if (window.location.protocol !== "file:") {
      inFlight.registry = (async function () {
        try {
          var res = await fetch("data/hubs.json", { cache: "no-cache" });
          if (res.ok) {
            registryCache = await res.json();
            return registryCache;
          }
        } catch {
          // Fallback to embedded registry
        } finally {
          inFlight.registry = null;
        }
        registryCache = fallbackRegistry();
        return registryCache;
      })();
      return inFlight.registry;
    }
    registryCache = fallbackRegistry();
    return registryCache;
  }

  async function hubBasePath(hubId) {
    var registry = await getRegistry();
    var meta = getHubMeta(registry, hubId);
    return String(meta.path || "data/hubs/" + (hubId || activeHubId)).replace(/\/+$/, "");
  }

  function isStudySubject(subject) {
    return Boolean(subject && subject.id && !subject.isVirtual && !subject.excludeFromStudy);
  }

  function getSubjectUnits(subject) {
    if (!subject || typeof subject !== "object") return [];
    var units = [];
    if (Array.isArray(subject.tracks)) {
      subject.tracks.forEach(function (track) {
        if (track && Array.isArray(track.units)) {
          track.units.forEach(function (unit) {
            if (unit && unit.id) units.push(unit);
          });
        }
      });
    } else if (Array.isArray(subject.units)) {
      subject.units.forEach(function (unit) {
        if (unit && unit.id) units.push(unit);
      });
    }
    return units;
  }

  function getTrackedUnits(subject) {
    return getSubjectUnits(subject).filter(function (unit) {
      return Boolean(unit && unit.trackStudy);
    });
  }

  function getSections(manifest, schedule) {
    if (schedule && Array.isArray(schedule.sections) && schedule.sections.length) {
      return schedule.sections.map(function (s) {
        return String(s);
      });
    }
    if (manifest && Array.isArray(manifest.sections) && manifest.sections.length) {
      return manifest.sections.map(function (s) {
        return String(s);
      });
    }
    var count = Number(
      (schedule && schedule.sectionsCount) || (manifest && manifest.sectionsCount) || 11,
    );
    var safeCount = Number.isInteger(count) && count >= 1 ? count : 11;
    var list = [];
    for (var i = 1; i <= safeCount; i += 1) {
      list.push(String(i));
    }
    return list;
  }

  var fileScriptCache = {};

  function loadFallbackScript(src) {
    var url = versionedUrl(src);
    if (fileScriptCache[url]) return fileScriptCache[url];
    fileScriptCache[url] = new Promise(function (resolve) {
      if (typeof document === "undefined" || !document.head) {
        resolve(false);
        return;
      }
      var script = document.createElement("script");
      script.src = url;
      script.async = true;
      script.onload = function () { resolve(true); };
      script.onerror = function () { resolve(false); };
      document.head.appendChild(script);
    });
    return fileScriptCache[url];
  }

  async function loadSubjectQuestions(hubId, subjectId) {
    var target = hubId || activeHubId;
    if (!subjectId) return null;
    if (!questionsCache[target]) questionsCache[target] = {};
    if (Object.prototype.hasOwnProperty.call(questionsCache[target], subjectId)) {
      return questionsCache[target][subjectId];
    }
    if (
      target === (window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB) &&
      window.__SITE_QUESTIONS__ &&
      window.__SITE_QUESTIONS__[subjectId]
    ) {
      questionsCache[target][subjectId] = window.__SITE_QUESTIONS__[subjectId];
      return questionsCache[target][subjectId];
    }
    if (!inFlight.questions[target]) inFlight.questions[target] = {};
    if (inFlight.questions[target][subjectId]) {
      return inFlight.questions[target][subjectId];
    }
    inFlight.questions[target][subjectId] = (async function () {
      try {
        if (window.location.protocol === "file:") {
          var ok = await loadFallbackScript(
            "assets/banks/" + encodeURIComponent(target) + "/" + encodeURIComponent(subjectId) + ".js",
          );
          if (ok && window.__SITE_QUESTIONS__ && window.__SITE_QUESTIONS__[subjectId]) {
            questionsCache[target][subjectId] = window.__SITE_QUESTIONS__[subjectId];
            return questionsCache[target][subjectId];
          }
          if (!fileProtocolWarned) {
            fileProtocolWarned = true;
            console.warn("Question banks could not be loaded over file://; start a local HTTP server.");
          }
          return null;
        }
        var base = await hubBasePath(target);
        var res = await fetch(
          versionedUrl(base + "/questions/" + encodeURIComponent(subjectId) + ".json"),
          { cache: "default" },
        );
        if (res.ok) {
          var bank = await res.json();
          questionsCache[target][subjectId] = bank;
          return bank;
        }
      } catch {
        // Ignore subjects without a question bank
      } finally {
        delete inFlight.questions[target][subjectId];
      }
      return null;
    })();
    return inFlight.questions[target][subjectId];
  }

  var dataApi = {
    getHubId: function () {
      return activeHubId;
    },
    getDefaultHubId: function () {
      return fallbackRegistry().defaultHub || LEGACY_OWNER_HUB;
    },
    isStudySubject: isStudySubject,
    getSubjectUnits: getSubjectUnits,
    getTrackedUnits: getTrackedUnits,
    getSections: getSections,
    getRegistry: getRegistry,
    getHubMeta: async function (hubId) {
      var registry = await getRegistry();
      return getHubMeta(registry, hubId);
    },
    loadManifest: async function (hubId) {
      var target = hubId || activeHubId;
      if (manifestCache[target]) return manifestCache[target];
      if (inFlight.manifest[target]) return inFlight.manifest[target];
      inFlight.manifest[target] = (async function () {
        try {
          var base = await hubBasePath(target);
          if (window.location.protocol !== "file:") {
            try {
              var res = await fetch(versionedUrl(base + "/subjects.json"), { cache: "default" });
              if (res.ok) {
                manifestCache[target] = await res.json();
                return manifestCache[target];
              }
            } catch (error) {
              console.warn("manifest fetch failed, using embedded copy", error);
            }
          }
          if (target === (window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB) && window.__SITE_DATA__) {
            manifestCache[target] = window.__SITE_DATA__;
            return manifestCache[target];
          }
          throw new Error("no manifest available for hub: " + target);
        } finally {
          delete inFlight.manifest[target];
        }
      })();
      return inFlight.manifest[target];
    },
    loadSchedule: async function (hubId) {
      var target = hubId || activeHubId;
      if (Object.prototype.hasOwnProperty.call(scheduleCache, target)) return scheduleCache[target];
      if (inFlight.schedule[target]) return inFlight.schedule[target];
      inFlight.schedule[target] = (async function () {
        try {
          var base = await hubBasePath(target);
          if (window.location.protocol !== "file:") {
            try {
              var res = await fetch(versionedUrl(base + "/schedule.json"), { cache: "default" });
              if (res.ok) {
                scheduleCache[target] = await res.json();
                return scheduleCache[target];
              }
            } catch (error) {
              console.warn("schedule fetch failed, using embedded copy", error);
            }
          }
          if (target === (window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB)) {
            scheduleCache[target] = window.__SITE_SCHEDULE__ || null;
            return scheduleCache[target];
          }
          return null;
        } finally {
          delete inFlight.schedule[target];
        }
      })();
      return inFlight.schedule[target];
    },
    loadSubjectQuestions: loadSubjectQuestions,
    loadQuestions: async function (hubId, subjects) {
      var target = hubId || activeHubId;
      if (
        target === (window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB) &&
        window.__SITE_QUESTIONS__
      ) {
        questionsCache[target] = Object.assign({}, window.__SITE_QUESTIONS__, questionsCache[target] || {});
        return questionsCache[target];
      }
      var out = {};
      if (!Array.isArray(subjects)) return out;
      await Promise.all(
        subjects.filter(isStudySubject).map(async function (s) {
          var bank = await loadSubjectQuestions(target, s.id);
          if (bank) out[s.id] = bank;
        }),
      );
      return out;
    },
    loadExamStats: async function (hubId) {
      var target = hubId || activeHubId;
      if (Object.prototype.hasOwnProperty.call(examStatsCache, target)) return examStatsCache[target];
      if (inFlight.examStats[target]) return inFlight.examStats[target];
      inFlight.examStats[target] = (async function () {
        try {
          var base = await hubBasePath(target);
          if (window.location.protocol !== "file:") {
            try {
              var res = await fetch(versionedUrl(base + "/exam-stats.json"), { cache: "default" });
              if (res.ok) {
                examStatsCache[target] = await res.json();
                return examStatsCache[target];
              }
            } catch (error) {
              console.warn("exam stats fetch failed, using embedded copy", error);
            }
          } else {
            await loadFallbackScript("assets/banks/" + encodeURIComponent(target) + "/exam-stats.js");
          }
          if (target === (window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB)) {
            examStatsCache[target] = window.__SITE_EXAM_STATS__ || null;
            return examStatsCache[target];
          }
          return null;
        } finally {
          delete inFlight.examStats[target];
        }
      })();
      return inFlight.examStats[target];
    },
    loadGlossary: async function (hubId) {
      var target = hubId || activeHubId;
      if (Object.prototype.hasOwnProperty.call(glossaryCache, target)) return glossaryCache[target];
      if (inFlight.glossary[target]) return inFlight.glossary[target];
      inFlight.glossary[target] = (async function () {
        try {
          var base = await hubBasePath(target);
          if (window.location.protocol !== "file:") {
            try {
              var res = await fetch(versionedUrl(base + "/glossary.json"), { cache: "default" });
              if (res.ok) {
                glossaryCache[target] = await res.json();
                return glossaryCache[target];
              }
            } catch (error) {
              console.warn("glossary fetch failed, using embedded copy", error);
            }
          } else {
            await loadFallbackScript("assets/banks/" + encodeURIComponent(target) + "/glossary.js");
          }
          if (target === (window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB)) {
            glossaryCache[target] = window.__SITE_GLOSSARY__ || null;
            return glossaryCache[target];
          }
          return null;
        } finally {
          delete inFlight.glossary[target];
        }
      })();
      return inFlight.glossary[target];
    },
    loadOcrIndex: async function (hubId) {
      var target = hubId || activeHubId;
      if (Object.prototype.hasOwnProperty.call(ocrIndexCache, target)) return ocrIndexCache[target];
      if (inFlight.ocrIndex[target]) return inFlight.ocrIndex[target];
      inFlight.ocrIndex[target] = (async function () {
        try {
          var base = await hubBasePath(target);
          if (window.location.protocol !== "file:") {
            try {
              var res = await fetch(versionedUrl(base + "/ocr/index.json"), { cache: "default" });
              if (res.ok) {
                ocrIndexCache[target] = await res.json();
                return ocrIndexCache[target];
              }
            } catch {
              // Ignore missing OCR index
            }
            ocrIndexCache[target] = null;
            return null;
          }
          var ok = await loadFallbackScript("assets/banks/" + encodeURIComponent(target) + "/ocr-index.js");
          if (target === (window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB) && ok && window.__SITE_OCR_INDEX__) {
            ocrIndexCache[target] = window.__SITE_OCR_INDEX__;
            return ocrIndexCache[target];
          }
          ocrIndexCache[target] = null;
          return null;
        } finally {
          delete inFlight.ocrIndex[target];
        }
      })();
      return inFlight.ocrIndex[target];
    },
    loadOcrSidecar: async function (hubId, fileId) {
      var target = hubId || activeHubId;
      if (!fileId) return null;
      var index = await dataApi.loadOcrIndex(target);
      if (!index || !Array.isArray(index.files) || index.files.indexOf(fileId) === -1) {
        return null;
      }
      if (!ocrSidecarCache[target]) ocrSidecarCache[target] = {};
      if (Object.prototype.hasOwnProperty.call(ocrSidecarCache[target], fileId)) {
        return ocrSidecarCache[target][fileId];
      }
      if (!inFlight.ocrSidecar[target]) inFlight.ocrSidecar[target] = {};
      if (inFlight.ocrSidecar[target][fileId]) return inFlight.ocrSidecar[target][fileId];
      inFlight.ocrSidecar[target][fileId] = (async function () {
        try {
          if (window.location.protocol !== "file:") {
            var base = await hubBasePath(target);
            try {
              var res = await fetch(
                versionedUrl(base + "/ocr/" + encodeURIComponent(fileId) + ".json"),
                { cache: "default" },
              );
              if (res.ok) {
                ocrSidecarCache[target][fileId] = await res.json();
                return ocrSidecarCache[target][fileId];
              }
            } catch {
              // Ignore fetch errors for missing sidecars
            }
            ocrSidecarCache[target][fileId] = null;
            return null;
          }
          var ok = await loadFallbackScript(
            "assets/banks/" + encodeURIComponent(target) + "/ocr/" + encodeURIComponent(fileId) + ".js",
          );
          if (ok && window.__SITE_OCR__ && window.__SITE_OCR__[fileId]) {
            ocrSidecarCache[target][fileId] = window.__SITE_OCR__[fileId];
            return ocrSidecarCache[target][fileId];
          }
          ocrSidecarCache[target][fileId] = null;
          return null;
        } finally {
          delete inFlight.ocrSidecar[target][fileId];
        }
      })();
      return inFlight.ocrSidecar[target][fileId];
    },
    loadGuidesIndex: async function (hubId) {
      var target = hubId || activeHubId;
      if (Object.prototype.hasOwnProperty.call(guidesIndexCache, target)) return guidesIndexCache[target];
      if (inFlight.guidesIndex[target]) return inFlight.guidesIndex[target];
      inFlight.guidesIndex[target] = (async function () {
        try {
          var base = await hubBasePath(target);
          if (window.location.protocol !== "file:") {
            try {
              var res = await fetch(versionedUrl(base + "/guides/index.json"), { cache: "default" });
              if (res.ok) {
                guidesIndexCache[target] = await res.json();
                return guidesIndexCache[target];
              }
            } catch {
              // Ignore missing guides index
            }
            guidesIndexCache[target] = null;
            return null;
          }
          var ok = await loadFallbackScript("assets/banks/" + encodeURIComponent(target) + "/guides-index.js");
          if (target === (window.__SITE_HUB_ID__ || LEGACY_OWNER_HUB) && ok && window.__SITE_GUIDES_INDEX__) {
            guidesIndexCache[target] = window.__SITE_GUIDES_INDEX__;
            return guidesIndexCache[target];
          }
          guidesIndexCache[target] = null;
          return null;
        } finally {
          delete inFlight.guidesIndex[target];
        }
      })();
      return inFlight.guidesIndex[target];
    },
    loadSubjectGuide: async function (hubId, subjectId) {
      var target = hubId || activeHubId;
      if (!subjectId) return null;
      var index = await dataApi.loadGuidesIndex(target);
      if (index && index.subjects && !Object.prototype.hasOwnProperty.call(index.subjects, subjectId)) {
        return null;
      }
      if (!subjectGuideCache[target]) subjectGuideCache[target] = {};
      if (Object.prototype.hasOwnProperty.call(subjectGuideCache[target], subjectId)) {
        return subjectGuideCache[target][subjectId];
      }
      if (!inFlight.subjectGuide[target]) inFlight.subjectGuide[target] = {};
      if (inFlight.subjectGuide[target][subjectId]) return inFlight.subjectGuide[target][subjectId];
      inFlight.subjectGuide[target][subjectId] = (async function () {
        try {
          if (window.location.protocol !== "file:") {
            var base = await hubBasePath(target);
            try {
              var res = await fetch(
                versionedUrl(base + "/guides/" + encodeURIComponent(subjectId) + ".json"),
                { cache: "default" },
              );
              if (res.ok) {
                subjectGuideCache[target][subjectId] = await res.json();
                return subjectGuideCache[target][subjectId];
              }
            } catch {
              // Ignore fetch errors for subjects without guides yet
            }
            subjectGuideCache[target][subjectId] = null;
            return null;
          }
          var ok = await loadFallbackScript(
            "assets/banks/" + encodeURIComponent(target) + "/guides/" + encodeURIComponent(subjectId) + ".js",
          );
          if (ok && window.__SITE_GUIDES__ && window.__SITE_GUIDES__[subjectId]) {
            subjectGuideCache[target][subjectId] = window.__SITE_GUIDES__[subjectId];
            return subjectGuideCache[target][subjectId];
          }
          subjectGuideCache[target][subjectId] = null;
          return null;
        } finally {
          delete inFlight.subjectGuide[target][subjectId];
        }
      })();
      return inFlight.subjectGuide[target][subjectId];
    },
  };

  var FOCUSABLE_SELECTOR =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  var dialogStates = new WeakMap();
  var activeModals = new Set();

  function isVisibleFocusable(el) {
    if (!el || el.hidden || el.closest("[hidden]")) return false;
    if (el.getAttribute("aria-hidden") === "true") return false;
    if (typeof el.getClientRects === "function" && el.getClientRects().length === 0) return false;
    return true;
  }

  function getFocusableDescendants(container) {
    if (!container || typeof container.querySelectorAll !== "function") return [];
    return Array.prototype.slice.call(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isVisibleFocusable);
  }

  function setAppInert(isInert) {
    var appEl = document.querySelector(".app");
    if (!appEl) return;
    if ("inert" in HTMLElement.prototype) {
      appEl.inert = Boolean(isInert);
    } else if (isInert) {
      appEl.setAttribute("aria-hidden", "true");
    } else {
      appEl.removeAttribute("aria-hidden");
    }
  }

  function focusDialogTarget(dialogEl, initialFocusEl) {
    var target =
      initialFocusEl && isVisibleFocusable(initialFocusEl)
        ? initialFocusEl
        : getFocusableDescendants(dialogEl)[0] || dialogEl;
    if (!target) return;
    if (target === dialogEl && !dialogEl.hasAttribute("tabindex")) {
      dialogEl.setAttribute("tabindex", "-1");
    }
    try {
      target.focus({ preventScroll: true });
    } catch {
      try {
        target.focus();
      } catch {
        // Ignore focus error
      }
    }
  }

  var dialogManager = {
    open: function (dialogEl, options) {
      if (!dialogEl) return;
      options = options || {};
      var existing = dialogStates.get(dialogEl);
      var modal = options.modal !== false;
      var returnFocusEl =
        existing && existing.returnFocusEl
          ? existing.returnFocusEl
          : options.returnFocusEl || document.activeElement;

      if (existing) {
        if (existing.rafId) cancelAnimationFrame(existing.rafId);
        if (existing.onKeydown) dialogEl.removeEventListener("keydown", existing.onKeydown);
      }

      var onKeydown = null;
      if (modal) {
        activeModals.add(dialogEl);
        setAppInert(true);
        onKeydown = function (event) {
          if (event.key !== "Tab") return;
          var list = getFocusableDescendants(dialogEl);
          if (!list.length) {
            event.preventDefault();
            focusDialogTarget(dialogEl, dialogEl);
            return;
          }
          var first = list[0];
          var last = list[list.length - 1];
          var active = document.activeElement;
          if (event.shiftKey) {
            if (active === first || !dialogEl.contains(active)) {
              event.preventDefault();
              last.focus();
            }
          } else if (active === last || !dialogEl.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        };
        dialogEl.addEventListener("keydown", onKeydown);
      }

      var entry = {
        modal: modal,
        returnFocusEl: returnFocusEl,
        onKeydown: onKeydown,
        rafId: 0,
      };
      dialogStates.set(dialogEl, entry);
      entry.rafId = requestAnimationFrame(function () {
        entry.rafId = 0;
        if (!dialogEl.isConnected || dialogEl.closest("[hidden]")) return;
        focusDialogTarget(dialogEl, options.initialFocusEl);
      });
    },
    close: function (dialogEl, options) {
      options = options || {};
      var entry = dialogEl ? dialogStates.get(dialogEl) : null;
      if (entry) {
        if (entry.rafId) cancelAnimationFrame(entry.rafId);
        if (entry.onKeydown) dialogEl.removeEventListener("keydown", entry.onKeydown);
        dialogStates.delete(dialogEl);
      }
      if (dialogEl) activeModals.delete(dialogEl);
      if (activeModals.size === 0) setAppInert(false);

      if (options.restoreFocus === false) return;
      var restoreEl = (entry && entry.returnFocusEl) || options.returnFocusEl;
      if (restoreEl && restoreEl.isConnected && typeof restoreEl.focus === "function") {
        try {
          restoreEl.focus({ preventScroll: true });
        } catch {
          try {
            restoreEl.focus();
          } catch {
            // Ignore focus error
          }
        }
      }
    },
  };

  function bindTablistKeys(rootEl) {
    var target = rootEl || document;
    if (!target || target.__hubTablistBound) return;
    target.__hubTablistBound = true;
    target.addEventListener("keydown", function (event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      var key = event.key;
      if (key !== "ArrowLeft" && key !== "ArrowRight" && key !== "Home" && key !== "End") return;
      var tab = event.target && event.target.closest ? event.target.closest('[role="tablist"] [role="tab"]') : null;
      if (!tab) return;
      var tablist = tab.closest('[role="tablist"]');
      if (!tablist) return;
      var tabs = Array.prototype.slice
        .call(tablist.querySelectorAll('[role="tab"]:not([disabled]):not([hidden])'))
        .filter(isVisibleFocusable);
      var index = tabs.indexOf(tab);
      if (index === -1 || tabs.length < 2) return;

      var isRtl =
        getComputedStyle(tablist).direction === "rtl" ||
        Boolean(tablist.closest('[dir="rtl"]')) ||
        document.documentElement.dir === "rtl";
      var nextIndex = index;
      if (key === "Home") {
        nextIndex = 0;
      } else if (key === "End") {
        nextIndex = tabs.length - 1;
      } else if ((isRtl && key === "ArrowLeft") || (!isRtl && key === "ArrowRight")) {
        nextIndex = (index + 1) % tabs.length;
      } else {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      }
      if (nextIndex === index) return;

      event.preventDefault();
      var nextTab = tabs[nextIndex];
      var stableContainer = tablist.closest("#pomo-root, #quiz-mount, #view");
      var tablistLabel = tablist.getAttribute("aria-label") || "";
      nextTab.click();

      var liveList = tablist.isConnected
        ? tablist
        : stableContainer
          ? tablistLabel
            ? stableContainer.querySelector('[role="tablist"][aria-label="' + tablistLabel + '"]')
            : stableContainer.querySelector('[role="tablist"]')
          : null;
      if (!liveList) return;
      var liveTabs = Array.prototype.slice
        .call(liveList.querySelectorAll('[role="tab"]:not([disabled]):not([hidden])'))
        .filter(isVisibleFocusable);
      var focusTarget = liveTabs[nextIndex] || liveList.querySelector('[role="tab"][aria-selected="true"]');
      if (focusTarget && typeof focusTarget.focus === "function") {
        try {
          focusTarget.focus({ preventScroll: true });
        } catch {
          focusTarget.focus();
        }
      }
    });
  }

  bindTablistKeys(document);

  migrateLegacyKeys(activeHubId);

  window.HubStorage = storage;
  window.HubData = dataApi;
  window.HubDialog = dialogManager;
  window.bindTablistKeys = bindTablistKeys;
})();
