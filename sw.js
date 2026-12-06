/* Offline-first shell + selective subject files. Pure vanilla, root scope. */
"use strict";

const SHELL_PREFIX = "hub-shell-";
const FILES_PREFIX = "hub-files-";
const MANIFEST_URL = "assets/sw-manifest.json";
const FALLBACK_SHELL = [
  "index.html",
  "assets/styles.css",
  "assets/data.js",
  "assets/hub-core.js",
  "assets/analytics.js",
  "assets/qr.js",
  "assets/quiz.js",
  "assets/pomodoro.js",
  "assets/readiness.js",
  "assets/flashcards.js",
  "assets/wrapped.js",
  "assets/guides.js",
  "assets/summarizer.js",
  "assets/app.js",
  "assets/logo.png",
  "assets/favicon.svg",
  "assets/pdfjs/pdf.min.js",
  "assets/pdfjs/pdf.worker.min.js",
];

let buildVersion = "dev";
let shellUrls = FALLBACK_SHELL.slice();

function registrationVersion() {
  try {
    return new URL(self.location.href).searchParams.get("v") || "";
  } catch (error) {
    return "";
  }
}

function withVersion(url) {
  const version = registrationVersion() || buildVersion;
  if (!version || /[?&]v=/.test(url)) return url;
  return url + (url.includes("?") ? "&" : "?") + "v=" + encodeURIComponent(version);
}

async function loadManifest() {
  if (buildVersion !== "dev") return buildVersion;
  try {
    const response = await fetch(new Request(withVersion(MANIFEST_URL), { cache: "no-store" }));
    if (!response.ok) throw new Error("sw manifest " + response.status);
    const manifest = await response.json();
    if (manifest && manifest.buildVersion) buildVersion = String(manifest.buildVersion);
    if (manifest && Array.isArray(manifest.shell) && manifest.shell.length) {
      shellUrls = manifest.shell.slice();
    }
    if (manifest && Array.isArray(manifest.data)) {
      manifest.data.forEach((url) => {
        if (typeof url === "string" && !shellUrls.includes(url)) shellUrls.push(url);
      });
    }
  } catch (error) {
    buildVersion = registrationVersion() || "dev";
  }
  return buildVersion;
}

function shellCacheName() {
  return SHELL_PREFIX + buildVersion;
}

async function putSafely(cache, request) {
  try {
    const response = await fetch(new Request(request, { cache: "reload" }));
    if (response && response.ok) await cache.put(request, response);
  } catch (error) {
    /* A single missing shell asset must not abort the install. */
  }
}

async function installShell() {
  await loadManifest();
  const cache = await caches.open(shellCacheName());
  for (const url of shellUrls) {
    await putSafely(cache, new Request(url));
  }
  await self.skipWaiting();
}

async function activateWorker() {
  await loadManifest();
  const keep = shellCacheName();
  const names = await caches.keys();
  await Promise.all(
    names
      .filter((name) => name.startsWith(SHELL_PREFIX) && name !== keep)
      .map((name) => caches.delete(name)),
  );
  await self.clients.claim();
}

async function cachedResponse(request) {
  const url = new URL(request.url);
  const allowIgnoreSearch =
    !url.search ||
    /\/(?:data|files)\//.test(url.pathname) ||
    /\/assets\/banks\//.test(url.pathname);
  const names = await caches.keys();
  for (const name of names) {
    if (!name.startsWith(SHELL_PREFIX) && !name.startsWith(FILES_PREFIX)) continue;
    const cache = await caches.open(name);
    const hit =
      (await cache.match(request)) ||
      (allowIgnoreSearch ? await cache.match(request, { ignoreSearch: true }) : null);
    if (hit) return hit;
  }
  return null;
}

function isFilesRequest(url) {
  return /\/files\//.test(url.pathname);
}

function isCacheableRequest(url, response) {
  if (url.origin !== self.location.origin) return false;
  if (isFilesRequest(url)) return false;
  if (response && response.type === "opaque") return false;
  return true;
}

async function revalidate(request) {
  try {
    const response = await fetch(new Request(request, { cache: "no-store" }));
    if (response && response.ok) {
      const cache = await caches.open(shellCacheName());
      await cache.put(request, response.clone());
    }
  } catch (error) {
    /* Offline or flaky connection: the cached copy stays authoritative. */
  }
}

async function offlineResponse(request) {
  if (request.mode === "navigate" || request.destination === "document") {
    const cached = await cachedResponse(new Request("index.html"));
    if (cached) return cached;
    return new Response("Offline", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }
  return new Response("Offline", {
    status: 503,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

async function handleRequest(event) {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return fetch(request);

  if (request.mode === "navigate" || request.destination === "document") {
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(shellCacheName());
        await cache.put(new Request("index.html"), response.clone());
      }
      return response;
    } catch (error) {
      const cached = (await cachedResponse(request)) || (await cachedResponse(new Request("index.html")));
      return cached || offlineResponse(request);
    }
  }

  if (request.method !== "GET") return fetch(request);
  if (url.pathname.endsWith("/assets/sw-manifest.json")) return fetch(request);

  if (url.pathname.includes("/data/")) {
    try {
      const response = await fetch(new Request(request, { cache: "no-store" }));
      if (response && response.ok && isCacheableRequest(url, response)) {
        const cache = await caches.open(shellCacheName());
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cachedData = await cachedResponse(request);
      return cachedData || offlineResponse(request);
    }
  }

  const cached = await cachedResponse(request);
  if (cached) {
    if (!isFilesRequest(url)) event.waitUntil(revalidate(request));
    return cached;
  }

  try {
    const response = await fetch(request);
    if (response && response.ok && isCacheableRequest(url, response)) {
      const cache = await caches.open(shellCacheName());
      await cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    return offlineResponse(request);
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(installShell());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(activateWorker());
});

self.addEventListener("fetch", (event) => {
  event.respondWith(handleRequest(event));
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
