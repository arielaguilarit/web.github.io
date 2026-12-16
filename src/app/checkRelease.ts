// Embedded in the production HTML so a retired bundle cannot prevent recovery.
(() => {
  const current = document.currentScript?.getAttribute("data-release");
  if (!current) return;
  const root = new URL(import.meta.env.BASE_URL, location.origin);
  const entry = new URL(location.href);
  const retry = /^[a-f0-9]{32}$/.test(entry.searchParams.get("__release") ?? "");
  if (retry) {
    entry.searchParams.delete("__release");
    history.replaceState(history.state, "", entry);
  }

  let interacted = false;
  let checking = false;
  let deferred: string | undefined;
  const markActive = () => {
    interacted = true;
  };
  for (const event of ["pointerdown", "keydown", "input", "scroll"]) {
    window.addEventListener(event, markActive, { once: true, passive: true });
  }

  function refresh(version: string) {
    // Reuse the Pages fallback to restore the SPA route after fetching fresh HTML.
    try {
      sessionStorage.setItem("spa-path", location.pathname + location.search + location.hash);
    } catch {
      return;
    }
    const next = new URL(root);
    next.searchParams.set("__release", version);
    location.replace(next);
  }

  async function check(initial = false) {
    if (checking || document.hidden) return;
    checking = true;
    try {
      const url = new URL("version.json", root);
      url.searchParams.set("t", String(Date.now()));
      const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(5000) });
      if (!response.ok) return;
      const version: unknown = await response.json();
      if (typeof version !== "string" || !/^[a-f0-9]{32}$/.test(version)) return;
      const notice = document.getElementById("release-notice");
      const button = document.getElementById("refresh-site");
      const defer = document.getElementById("defer-update");
      if (!notice || !button || !defer) return;
      if (version === current || version === deferred) {
        notice.hidden = true;
        return;
      }
      if (initial && !retry && !interacted && performance.now() < 3000) {
        refresh(version);
        return;
      }
      button.onclick = () => refresh(version);
      defer.onclick = () => {
        deferred = version;
        notice.hidden = true;
      };
      notice.hidden = false;
    } catch {
      // A missing manifest or temporary network failure must not block the site.
    } finally {
      checking = false;
    }
  }

  document.addEventListener("DOMContentLoaded", () => void check(true), { once: true });
  document.addEventListener("visibilitychange", () => void check());
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) void check();
  });
  window.setInterval(() => void check(), 300000);
})();
