const fs = require("node:fs");
const path = require("node:path");
const { expect } = require("@playwright/test");

const origin = "https://arielaguilarit.github.io";
const root = "/web.github.io/";
const syntheticId = "G-TEST000001";
const sdkUrl = "https://www.googletagmanager.com/gtag/js?id=" + syntheticId;
const consentKey = "portfolio.analytics-consent";
const dist = path.resolve(__dirname, "../dist");
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

async function fulfillPages(route, url) {
  // Serve only local built files. Unlike real Pages, serve directory indexes
  // directly for both URL forms: Playwright route handlers only intercept
  // the first hop of a redirect, so replaying a hosting 301 would fall through
  // to the fail-closed proxy on reload of the SPA-normalized slashless URL.
  // The hosting redirect itself is covered by the default suite.
  const pathname = decodeURIComponent(url.pathname);
  const relative = pathname.slice(root.length) || "index.html";
  let file = path.resolve(dist, relative);
  if (!file.startsWith(dist + path.sep)) return route.fulfill({ status: 403 });
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    file = path.join(file, "index.html");
  }
  const exists = fs.existsSync(file) && fs.statSync(file).isFile();
  if (!exists) file = path.join(dist, "404.html");
  return route.fulfill({
    path: file,
    status: exists ? 200 : 404,
    contentType: mime[path.extname(file)] || "application/octet-stream",
    headers: { "cache-control": "no-store" },
  });
}

function isAppAvatar(url) {
  return url === "https://avatars.githubusercontent.com/u/1995779?v=4";
}

// A locally fulfilled 204 simulates successful collection without any
// external network. Aborts yielded identical initial-view attempts at two hosts, consistent
// with fallback/retry, so model receipt without allowing real collection.
function isSyntheticCollect(url, method) {
  return (
    url.origin === "https://www.google-analytics.com" &&
    url.pathname === "/g/collect" &&
    ["GET", "POST"].includes(method) &&
    url.searchParams.getAll("tid").length === 1 &&
    url.searchParams.get("tid") === syntheticId
  );
}

async function isolatedFixture(context, { mode = "fake", sdkFile, holdBridge = false } = {}) {
  expect(process.env.VITE_GA_MEASUREMENT_ID).toBe(syntheticId);
  expect(process.env.VITE_ANALYTICS_ENABLED).toBe("true");
  let currentMode = mode;
  let phase = "fresh";
  let revocationArmed = false;
  let revokedAt = null;
  let releaseHold;
  const hold = new Promise((resolve) => {
    releaseHold = resolve;
  });
  let releaseBridge;
  const bridgeHold = new Promise((resolve) => {
    releaseBridge = resolve;
  });
  const bridgeRequests = [];
  const tags = [];
  const external = [];
  const sockets = [];

  // This context also has serviceWorkers:block and a fail-closed proxy in its
  // test.use options. Even a request outside Playwright routing cannot reach
  // an external host. Never use route.continue or route.fetch here.
  // The precise boundary is the trusted reject-button click, not opening
  // the preference editor. Request startTime distinguishes in-flight work.
  await context.exposeBinding("qaRevocationBoundary", (_source, timestamp) => {
    if (revocationArmed && typeof timestamp === "number") {
      revokedAt = timestamp;
      phase = "revoked";
    }
  });
  await context.routeWebSocket("**/*", (socket) => {
    sockets.push({ phase, url: socket.url() });
    return socket.close();
  });
  await context.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin === origin && url.pathname.startsWith(root)) {
      if (
        holdBridge &&
        /^\/web\.github\.io\/assets\/AnalyticsBridge-[^/]+\.js$/.test(url.pathname)
      ) {
        bridgeRequests.push(url.href);
        await bridgeHold;
      }
      return fulfillPages(route, url);
    }
    if (url.href === sdkUrl) {
      tags.push({ phase, url: url.href });
      if (currentMode === "blocked") return route.abort();
      if (currentMode === "hold") {
        await hold;
      }
      try {
        if (currentMode === "genuine") {
          return await route.fulfill({ path: sdkFile, contentType: "application/javascript" });
        }
        return await route.fulfill({
          contentType: "application/javascript",
          body: "/* No network: fake SDK */",
        });
      } catch (error) {
        // Revoking while the response is paused may cancel the intercepted
        // script itself. Only tolerate the explicitly held/cancelled case.
        if (mode !== "hold") throw error;
      }
      return;
    }
    const localReceipt = currentMode === "genuine" && isSyntheticCollect(url, request.method());
    external.push({
      phase,
      localReceipt,
      startedAt: request.timing().startTime > 0 ? request.timing().startTime : Date.now(),
      url: url.href,
      method: request.method(),
      body: request.postData() || "",
      referrer: request.headers().referer || "",
    });
    if (localReceipt) {
      return route.fulfill({
        status: 204,
        headers: {
          "access-control-allow-origin": origin,
          "access-control-allow-credentials": "true",
        },
      });
    }
    return route.abort();
  });
  await context.addInitScript(() => {
    document.addEventListener(
      "click",
      (event) => {
        const button = event.target instanceof Element && event.target.closest("button");
        if (event.isTrusted && button?.textContent?.trim() === "Rechazar analítica")
          void window.qaRevocationBoundary(Date.now());
      },
      true,
    );
    document.addEventListener("click", (event) => {
      const link =
        event.target instanceof Element && event.target.closest("a[data-analytics-action]");
      if (link && (link.protocol === "mailto:" || link.origin !== location.origin))
        event.preventDefault();
    });
  });
  return {
    tags,
    bridgeRequests,
    releaseBridge,
    external,
    sockets,
    setPhase(value) {
      phase = value;
    },
    armRevocation() {
      revocationArmed = true;
    },
    revokedAt() {
      return revokedAt;
    },
    release() {
      currentMode = "fake";
      releaseHold();
    },
    attempts() {
      return external.filter((item) => !isAppAvatar(item.url));
    },
  };
}

// A GA batch may contain many events in newline-delimited URL-encoded
// POST bodies. Preserve each record, rather than merging event names.
function parseCollectEvents(item) {
  const base = new URLSearchParams(new URL(item.url).search);
  const lines = item.body.split(/\r?\n/).filter((line) => line.trim().length > 0);
  return (lines.length ? lines : [""]).map((line) => {
    const params = new URLSearchParams(base);
    for (const [key, value] of new URLSearchParams(line)) params.set(key, value);
    return { phase: item.phase, params, localReceipt: item.localReceipt === true };
  });
}

const panel = (page) => page.getByRole("region", { name: "Privacidad y preferencias" });
const commands = (page) =>
  page.evaluate(() => (window.dataLayer || []).map((entry) => Array.from(entry)));
const events = async (page, name) =>
  (await commands(page)).filter((cmd) => cmd[0] === "event" && cmd[1] === name);
const accept = (page) => panel(page).getByRole("button", { name: "Aceptar analítica" }).click();
const reject = (page) => panel(page).getByRole("button", { name: "Rechazar analítica" }).click();
const changePreferences = (page) =>
  panel(page).getByRole("button", { name: "Cambiar preferencias" }).click();

module.exports = {
  origin,
  root,
  sdkUrl,
  syntheticId,
  consentKey,
  isolatedFixture,
  fulfillPages,
  isSyntheticCollect,
  parseCollectEvents,
  panel,
  commands,
  events,
  accept,
  reject,
  changePreferences,
};
