(function () {
  "use strict";

  var MAX_LOG_SIZE = 100;
  var eventLog = [];
  var reportedErrors = {};
  var lastPagePath = null;

  var THIRD_PARTY_RE = /(?:google-analytics\.com|googletagmanager\.com|cloudflareinsights\.com)/i;

  function activeHubId() {
    try {
      if (window.HubData && typeof window.HubData.getActiveHubId === "function") {
        return window.HubData.getActiveHubId() || "fcis-is-y3-t1-2026";
      }
    } catch {
      // Ignore hub lookup errors
    }
    return "fcis-is-y3-t1-2026";
  }

  function sanitizeParams(raw) {
    var out = { hub_id: activeHubId() };
    if (!raw || typeof raw !== "object") return out;
    Object.keys(raw).forEach(function (key) {
      var val = raw[key];
      if (val === undefined || val === null || val === "") return;
      if (typeof val === "string") {
        out[key] = val.length > 180 ? val.slice(0, 180) : val;
      } else if (typeof val === "number" || typeof val === "boolean") {
        if (typeof val === "number" && !Number.isFinite(val)) return;
        out[key] = val;
      }
    });
    return out;
  }

  function pushLog(eventName, params) {
    eventLog.push({
      ts: new Date().toISOString(),
      event: eventName,
      params: params,
    });
    if (eventLog.length > MAX_LOG_SIZE) {
      eventLog.splice(0, eventLog.length - MAX_LOG_SIZE);
    }
  }

  function send(eventName, params) {
    if (!eventName || typeof eventName !== "string") return false;
    var clean = sanitizeParams(params);
    pushLog(eventName, clean);
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, clean);
      }
      return true;
    } catch {
      return false;
    }
  }

  function trackPageView(info) {
    if (!info || typeof info !== "object" || !info.page_path) return false;
    var pagePath = String(info.page_path);
    if (pagePath === lastPagePath) return false;
    lastPagePath = pagePath;

    var origin = "";
    try {
      origin = window.location && window.location.origin && window.location.origin !== "null"
        ? window.location.origin
        : "";
    } catch {
      origin = "";
    }

    return send("page_view", {
      page_path: pagePath,
      page_location: origin ? origin + pagePath : pagePath,
      page_title: info.page_title || document.title,
      hub_section: info.hub_section,
      feature: info.feature,
      subject_id: info.subject_id,
      unit_id: info.unit_id,
    });
  }

  function trackEvent(eventName, params) {
    return send(eventName, params);
  }

  function trackError(info) {
    var data = info && typeof info === "object" ? info : {};
    var code = String(data.error_code || "unknown_error");
    var context = String(data.context || "app");
    var subjectId = data.subject_id ? String(data.subject_id) : "";
    var dedupeKey = code + ":" + context + ":" + subjectId;
    if (reportedErrors[dedupeKey]) return false;
    reportedErrors[dedupeKey] = true;

    return send("app_error", {
      error_code: code,
      context: context,
      subject_id: subjectId || undefined,
      error_message: String(data.message || "Unexpected error").slice(0, 180),
      fatal: Boolean(data.fatal),
      page_path: lastPagePath || (window.location && window.location.hash) || "/",
    });
  }

  window.addEventListener("error", function (event) {
    var msg = String((event && event.message) || "");
    var file = String((event && event.filename) || "");
    if (!msg || msg === "Script error." || THIRD_PARTY_RE.test(file)) return;
    trackError({
      error_code: "runtime_error",
      context: file ? file.split("/").slice(-1)[0] : "window.error",
      message: msg,
      fatal: false,
    });
  });

  window.addEventListener("unhandledrejection", function (event) {
    var reason = event && event.reason;
    var msg = reason instanceof Error ? reason.message : String(reason || "");
    if (!msg || THIRD_PARTY_RE.test(msg)) return;
    trackError({
      error_code: "unhandled_rejection",
      context: "promise",
      message: msg,
      fatal: false,
    });
  });

  window.HubAnalytics = {
    trackPageView: trackPageView,
    trackEvent: trackEvent,
    trackError: trackError,
    getLog: function () {
      return eventLog.slice();
    },
    clearLog: function () {
      eventLog.length = 0;
      reportedErrors = {};
      lastPagePath = null;
    },
  };
})();
