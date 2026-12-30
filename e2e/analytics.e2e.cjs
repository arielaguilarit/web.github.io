const { test, expect } = require("@playwright/test");
const fs = require("node:fs");
const crypto = require("node:crypto");
const {
  origin,
  root,
  syntheticId,
  consentKey,
  isolatedFixture,
  parseCollectEvents,
  panel,
  commands: readCommands,
  events,
  accept,
  reject,
  changePreferences,
} = require("./analytics-fixture.cjs");

const study = "De múltiples hosts a una experiencia integrada";

// The standard Full CI still runs all its original functional/visual tests.
// Synthetic tests are only registered in the isolated, explicit CI phase.
if (process.env.WEB33_SYNTHETIC === "1") {
  test.use({
    serviceWorkers: "block",
    trace: "off", // Do not retain raw SDK payloads in diagnostic artifacts.
    // No service listens here; network not satisfied by route.fulfill fails.
    proxy: { server: "http://127.0.0.1:9" },
  });

  test("analytics mocked Pages: opt-in, canonical SPA views, professional actions, revocation", async ({
    page,
    context,
  }, testInfo) => {
    const fixture = await isolatedFixture(context);
    const tagRequests = fixture.tags;
    const otherRequests = () => fixture.attempts();
    const commands = () => readCommands(page);
    await page.goto(origin + root + "?email=fake@example.test&utm_source=secret#private");
    const panel = page.getByRole("region", { name: "Privacidad y preferencias" });
    await expect(panel).toBeVisible();
    expect(tagRequests).toEqual([]);
    await page.locator('[data-analytics-action="avatar-github"]').click();
    expect(tagRequests).toEqual([]);
    await panel.getByRole("button", { name: "Rechazar analítica" }).click();
    await expect(panel).toContainText("Preferencia guardada: rechazada.");
    expect(tagRequests).toEqual([]);
    await panel.getByRole("button", { name: "Cambiar preferencias" }).click();
    await panel.getByRole("button", { name: "Aceptar analítica" }).click();
    await expect
      .poll(
        async () =>
          (await commands()).filter((cmd) => cmd[0] === "event" && cmd[1] === "page_view").length,
      )
      .toBe(1);
    expect(tagRequests).toHaveLength(1);
    const icon = page.locator('[data-analytics-action="avatar-github"] svg');
    if (testInfo.project.name === "chromium-mobile") await icon.tap();
    else await icon.click();
    await expect
      .poll(
        async () => (await commands()).filter((cmd) => cmd[1] === "professional_link_click").length,
      )
      .toBe(1);
    await page.locator('[data-analytics-action="avatar-email"]').focus();
    await page.keyboard.press("Enter");
    await expect
      .poll(async () => (await commands()).filter((cmd) => cmd[1] === "contact_click").length)
      .toBe(1);
    await page
      .getByRole("link", { name: /Conocer mi evolución profesional/ })
      .first()
      .click();
    await expect
      .poll(
        async () =>
          (await commands()).filter((cmd) => cmd[0] === "event" && cmd[1] === "page_view").length,
      )
      .toBe(2);
    await page.goBack();
    await expect
      .poll(
        async () =>
          (await commands()).filter((cmd) => cmd[0] === "event" && cmd[1] === "page_view").length,
      )
      .toBe(3);
    const list = await commands();
    expect(JSON.stringify(list)).not.toMatch(/fake@example|utm_source|#private|secret/);
    expect(
      list
        .filter((cmd) => cmd[0] === "event" && cmd[1] === "page_view")
        .map((cmd) => cmd[2].page_location),
    ).toEqual([origin + root, origin + root + "evolucion-profesional/", origin + root]);
    const clicks = list.filter((cmd) =>
      ["professional_link_click", "contact_click"].includes(cmd[1]),
    );
    expect(clicks).toHaveLength(2);
    expect(clicks[0]).toEqual([
      "event",
      "professional_link_click",
      expect.objectContaining({ destination: "github", placement: "avatar", route_id: "home" }),
    ]);
    expect(clicks[1]).toEqual([
      "event",
      "contact_click",
      expect.objectContaining({ channel: "email", placement: "avatar", route_id: "home" }),
    ]);
    await page.locator('a.hero-primary[data-analytics-action="case-spa"]').click();
    await expect
      .poll(async () => (await commands()).filter((cmd) => cmd[1] === "content_select").length)
      .toBe(1);
    const selection = (await commands()).find((cmd) => cmd[1] === "content_select");
    expect(selection).toEqual([
      "event",
      "content_select",
      expect.objectContaining({ category: "case", content_id: "spa", route_id: "home" }),
    ]);
    await expect(page.getByRole("heading", { name: study, level: 1 })).toBeVisible();
    await panel.getByRole("button", { name: "Cambiar preferencias" }).click();
    await panel.getByRole("button", { name: "Rechazar analítica" }).click();
    await expect(panel).toContainText("Preferencia guardada: rechazada.");
    await expect.poll(() => page.evaluate(() => window.dataLayer === undefined)).toBe(true);
    await page.locator('[data-analytics-action="demo-microfrontends"]').click();
    expect(await page.evaluate(() => window.dataLayer === undefined)).toBe(true);
    expect(tagRequests).toHaveLength(1);
    expect(otherRequests()).toEqual([]);
    expect(fixture.sockets).toEqual([]);
    expect(
      (await context.cookies()).filter((cookie) => /^portfolio_web_ga/.test(cookie.name)),
    ).toEqual([]);
  });

  test("privacy layout is stable before and after delayed analytics collector", async ({
    page,
    context,
  }, testInfo) => {
    const fixture = await isolatedFixture(context, { holdBridge: true });
    await page.addInitScript(() => {
      window.qaLayoutShifts = [];
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.qaLayoutShifts.push(entry.value);
        }
      });
      observer.observe({ type: "layout-shift", buffered: true });
    });
    const measure = () =>
      page.evaluate(async () => {
        await document.fonts.ready;
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        const box = (selector) => {
          const element = document.querySelector(selector);
          if (!element) throw new Error("Missing expected layout element");
          const rect = element.getBoundingClientRect();
          return { top: rect.top, bottom: rect.bottom, height: rect.height };
        };
        return {
          panel: box('[aria-label="Privacidad y preferencias"]'),
          main: box(".decision-space"),
          cta: box("a.hero-primary"),
          cls: window.qaLayoutShifts.reduce((sum, value) => sum + value, 0),
        };
      });
    try {
      await page.goto(origin + root, { waitUntil: "commit" });
      await expect.poll(() => fixture.bridgeRequests.length).toBe(1);
      // Critical regression: panel must be complete while bridge JS is still
      // held, not inserted after content has already painted.
      await expect(panel(page)).toBeVisible();
      await expect(panel(page).getByRole("button", { name: "Aceptar analítica" })).toBeVisible();
      await expect(panel(page).getByRole("button", { name: "Rechazar analítica" })).toBeVisible();
      await expect(page.locator("a.hero-primary")).toBeVisible();
      const before = await measure();
      expect(before.panel.bottom).toBeLessThanOrEqual(before.main.top + 1);
      expect(before.panel.bottom).toBeLessThanOrEqual(before.cta.top + 1);
      expect(fixture.tags).toEqual([]);
      const loaded = page.waitForResponse((response) =>
        fixture.bridgeRequests.includes(response.url()),
      );
      fixture.releaseBridge();
      expect((await loaded).ok()).toBe(true);
      // Observe the async module's evaluation/effect and subsequent frames.
      await page.waitForTimeout(250);
      const after = await measure();
      await testInfo.attach("privacy-layout-stability", {
        contentType: "application/json",
        body: JSON.stringify({ before, after }, null, 2),
      });
      for (const key of ["panel", "main", "cta"]) {
        expect(Math.abs(after[key].top - before[key].top)).toBeLessThanOrEqual(1);
        expect(Math.abs(after[key].height - before[key].height)).toBeLessThanOrEqual(1);
      }
      expect(after.cls - before.cls).toBeLessThanOrEqual(0.01);
      expect(after.cls).toBeLessThanOrEqual(0.1);
      expect(fixture.tags).toEqual([]);
      expect(fixture.attempts()).toEqual([]);
      expect(fixture.sockets).toEqual([]);
      await reject(page);
      await expect(panel(page)).toContainText("Preferencia guardada: rechazada.");
      await page.locator("a.hero-primary").click();
      await expect(page.getByRole("heading", { name: study, level: 1 })).toBeVisible();
      expect(fixture.tags).toEqual([]);
    } finally {
      fixture.releaseBridge();
    }
  });

  test("consent selected before delayed collector is reconciled once loaded", async ({
    page,
    context,
  }) => {
    const fixture = await isolatedFixture(context, { holdBridge: true });
    try {
      await page.goto(origin + root, { waitUntil: "commit" });
      await expect.poll(() => fixture.bridgeRequests.length).toBe(1);
      await accept(page);
      await expect(panel(page)).toContainText("Preferencia guardada: aceptada.");
      expect(fixture.tags).toEqual([]);
      fixture.releaseBridge();
      await expect.poll(async () => (await events(page, "page_view")).length).toBe(1);
      expect(fixture.tags).toHaveLength(1);
      expect((await events(page, "page_view"))[0][2].route_id).toBe("home");
      await changePreferences(page);
      await reject(page);
      await expect(panel(page)).toContainText("Preferencia guardada: rechazada.");
      await expect.poll(() => page.evaluate(() => window.dataLayer === undefined)).toBe(true);
      expect(fixture.tags).toHaveLength(1);
      expect(fixture.attempts()).toEqual([]);
    } finally {
      fixture.releaseBridge();
    }
  });

  test("latest rejection wins before delayed collector loads even after an early acceptance", async ({
    page,
    context,
  }) => {
    const fixture = await isolatedFixture(context, { holdBridge: true });
    try {
      await page.goto(origin + root, { waitUntil: "commit" });
      await expect.poll(() => fixture.bridgeRequests.length).toBe(1);
      await accept(page);
      await changePreferences(page);
      await reject(page);
      await expect(panel(page)).toContainText("Preferencia guardada: rechazada.");
      expect(fixture.tags).toEqual([]);
      const loaded = page.waitForResponse((response) =>
        fixture.bridgeRequests.includes(response.url()),
      );
      fixture.releaseBridge();
      expect((await loaded).ok()).toBe(true);
      await page.waitForTimeout(250);
      expect(fixture.tags).toEqual([]);
      expect(await page.evaluate(() => window.dataLayer === undefined)).toBe(true);
      expect(fixture.attempts()).toEqual([]);
      // A subsequent genuine opt-in should still work, exactly once.
      await changePreferences(page);
      await accept(page);
      await expect.poll(async () => (await events(page, "page_view")).length).toBe(1);
      expect(fixture.tags).toHaveLength(1);
    } finally {
      fixture.releaseBridge();
    }
  });

  test("analytics mock: obsolete consent, persisted rejection, direct SPA/query/hash and legacy redirect", async ({
    page,
    context,
  }) => {
    const fixture = await isolatedFixture(context);
    await page.addInitScript((key) => {
      if (!sessionStorage.getItem("qa-seeded")) {
        localStorage.setItem(key, '{"version":1,"decision":"accepted"}');
        sessionStorage.setItem("qa-seeded", "1");
      }
    }, consentKey);
    await page.goto(origin + root + "engineering-lab/?demo=microfrontends");
    await expect(panel(page).getByRole("button", { name: "Aceptar analítica" })).toBeVisible();
    expect(fixture.tags).toEqual([]);
    await reject(page);
    await page.reload();
    await expect(panel(page)).toContainText("Preferencia guardada: rechazada.");
    expect(fixture.tags).toEqual([]);
    await changePreferences(page);
    await accept(page);
    await expect.poll(async () => (await events(page, "page_view")).length).toBe(1);
    await page.locator('[data-analytics-action="demo-agentes"]').click();
    await expect(page).toHaveURL(/demo=agentes/);
    await expect.poll(async () => (await events(page, "content_select")).length).toBe(1);
    await page.evaluate(() => {
      location.hash = "qa-private";
    });
    await expect(page).toHaveURL(/#qa-private$/);
    expect(await events(page, "page_view")).toHaveLength(1);
    await page.goBack();
    expect(await events(page, "page_view")).toHaveLength(1);
    await page.goto(origin + root + "engineering-lab/?juego=gato&email=qa%40example.test");
    await expect(page.getByRole("heading", { name: "Playground", level: 1 })).toBeVisible();
    await expect.poll(async () => (await events(page, "page_view")).length).toBe(1);
    expect((await events(page, "page_view"))[0][2].route_id).toBe("playground");
    expect(JSON.stringify(await readCommands(page))).not.toMatch(
      /qa-private|qa@example|email=|juego=/,
    );
    expect(fixture.attempts()).toEqual([]);
  });

  test("analytics mock: direct 404 does not load even with valid grant; return starts one clean view", async ({
    page,
    context,
  }) => {
    const fixture = await isolatedFixture(context);
    await page.addInitScript(
      (key) => localStorage.setItem(key, '{"version":2,"decision":"accepted"}'),
      consentKey,
    );
    await page.goto(origin + root + "unknown-qa@example.test/");
    await expect(
      page.getByRole("heading", { name: "Página no encontrada", level: 1 }),
    ).toBeVisible();
    await expect(panel(page)).toContainText("Preferencia guardada: aceptada.");
    expect(fixture.tags).toEqual([]);
    await page.getByRole("link", { name: /Volver al inicio/ }).click();
    await expect.poll(async () => (await events(page, "page_view")).length).toBe(1);
    expect((await events(page, "page_view"))[0][2].route_id).toBe("home");
    expect(JSON.stringify(await readCommands(page))).not.toContain("unknown-qa");
    expect(fixture.attempts()).toEqual([]);
  });

  test("analytics mock: revoke while SDK loading cancels callback; reaccept starts a clean document", async ({
    page,
    context,
  }) => {
    const fixture = await isolatedFixture(context, { mode: "hold" });
    try {
      await page.goto(origin + root);
      await accept(page);
      await expect.poll(() => fixture.tags.length).toBe(1);
      expect(await readCommands(page)).toEqual([]);
      await changePreferences(page);
      await reject(page);
      await expect(panel(page)).toContainText("Preferencia guardada: rechazada.");
      expect(await page.evaluate((id) => window["ga-disable-" + id], syntheticId)).toBe(true);
      fixture.release();
      expect(await readCommands(page)).toEqual([]);
      await changePreferences(page);
      await accept(page);
      await expect.poll(async () => (await events(page, "page_view")).length).toBe(1);
      expect(fixture.tags).toHaveLength(2);
      expect(await events(page, "contact_click")).toEqual([]);
      expect(fixture.attempts()).toEqual([]);
    } finally {
      fixture.release();
    }
  });

  test("analytics mock: adblock fails closed without retry and leaves navigation intact", async ({
    page,
    context,
  }) => {
    const fixture = await isolatedFixture(context, { mode: "blocked" });
    await page.goto(origin + root);
    await accept(page);
    await expect.poll(() => fixture.tags.length).toBe(1);
    await expect
      .poll(() =>
        page.evaluate(() => document.querySelector('script[src*="googletagmanager"]') === null),
      )
      .toBe(true);
    await page.locator('a.hero-primary[data-analytics-action="case-spa"]').click();
    await expect(page.getByRole("heading", { name: study, level: 1 })).toBeVisible();
    expect(await readCommands(page)).toEqual([]);
    expect(fixture.tags).toHaveLength(1);
    expect(fixture.attempts()).toEqual([]);
  });

  test("analytics mock: revoke across tabs clears only exact project cookies and does not replay", async ({
    page,
    context,
  }) => {
    const fixture = await isolatedFixture(context);
    await page.goto(origin + root);
    await accept(page);
    await expect.poll(async () => (await events(page, "page_view")).length).toBe(1);
    const other = await context.newPage();
    await other.goto(origin + root + "proyectos/");
    await expect.poll(async () => (await events(other, "page_view")).length).toBe(1);
    await page.evaluate(() => {
      document.cookie = "portfolio_web_ga=qa; Path=/web.github.io/; Secure; SameSite=Lax";
      document.cookie =
        "portfolio_web_ga_TEST000001=qa; Path=/web.github.io/; Secure; SameSite=Lax";
      document.cookie = "_ga=unrelated; Path=/web.github.io/; Secure; SameSite=Lax";
      document.cookie = "portfolio_web_ga=otherPath; Path=/other/; Secure; SameSite=Lax";
    });
    expect(
      (await context.cookies()).filter(
        (cookie) => cookie.path === root && cookie.name.startsWith("portfolio_web_ga"),
      ),
    ).toHaveLength(2);
    await changePreferences(page);
    await reject(page);
    await expect(panel(page)).toContainText("Preferencia guardada: rechazada.");
    await expect(panel(other)).toContainText("Preferencia guardada: rechazada.");
    await expect.poll(() => page.evaluate(() => window.dataLayer === undefined)).toBe(true);
    await expect.poll(() => other.evaluate(() => window.dataLayer === undefined)).toBe(true);
    const cookies = await context.cookies();
    expect(
      cookies.filter(
        (cookie) => cookie.path === root && cookie.name.startsWith("portfolio_web_ga"),
      ),
    ).toEqual([]);
    expect(cookies.find((cookie) => cookie.name === "_ga")?.value).toBe("unrelated");
    expect(
      cookies.find((cookie) => cookie.path === "/other/" && cookie.name === "portfolio_web_ga")
        ?.value,
    ).toBe("otherPath");
    expect(fixture.tags).toHaveLength(2);
    expect(fixture.attempts()).toEqual([]);
  });

  test("analytics mock: failed durable revoke blocks current document without reloading stale grant", async ({
    page,
    context,
  }) => {
    const fixture = await isolatedFixture(context);
    await page.goto(origin + root);
    await accept(page);
    await expect.poll(async () => (await events(page, "page_view")).length).toBe(1);
    await page.evaluate((key) => {
      const originalSet = Storage.prototype.setItem;
      const originalRemove = Storage.prototype.removeItem;
      Storage.prototype.setItem = function (name, value) {
        if (name === key) throw new Error("qa denied");
        return originalSet.call(this, name, value);
      };
      Storage.prototype.removeItem = function (name) {
        if (name === key) throw new Error("qa denied");
        return originalRemove.call(this, name);
      };
      window.qaDocumentMarker = true;
    }, consentKey);
    await changePreferences(page);
    await reject(page);
    await expect(panel(page).getByRole("alert")).toBeVisible();
    expect(await page.evaluate(() => window.qaDocumentMarker)).toBe(true);
    expect(await page.evaluate((id) => window["ga-disable-" + id], syntheticId)).toBe(true);
    expect(await readCommands(page)).toEqual([]);
    await page.locator('[data-analytics-action="avatar-github"]').click();
    expect(await readCommands(page)).toEqual([]);
    expect(fixture.tags).toHaveLength(1);
    expect(fixture.attempts()).toEqual([]);
  });

  test("analytics genuine SDK diagnostic: all attempted traffic intercepted, synthetic ID only", async ({
    page,
    context,
  }, testInfo) => {
    const sdkFile = process.env.WEB33_SDK_PATH;
    const report = {
      status: "NE",
      reason: "Official SDK unavailable for synthetic ID",
      syntheticId,
      source: "https://www.googletagmanager.com/gtag/js?id=" + syntheticId,
      transport: "intercepted; no external browser network",
      observedAt: new Date().toISOString(),
    };
    try {
      if (!sdkFile || !fs.existsSync(sdkFile)) return;
      const bytes = fs.readFileSync(sdkFile);
      report.sdkBytes = bytes.length;
      report.sdkSha256 = crypto.createHash("sha256").update(bytes).digest("hex");
      if (bytes.length < 10000 || !bytes.includes(syntheticId)) {
        report.reason = "Synthetic ID source did not contain a usable SDK";
        return;
      }
      report.status = "FAIL";
      report.reason = "Runtime diagnostic incomplete or failed";
      const fixture = await isolatedFixture(context, { mode: "genuine", sdkFile });
      await page.goto(
        origin +
          root +
          "?email=qa-private%40example.test&utm_source=qa-private-campaign#qa-private-fragment",
        {
          referer: "https://www.linkedin.com/in/qa-private-profile?email=qa-private%40example.test",
        },
      );
      await expect(panel(page)).toBeVisible();
      expect(fixture.tags).toEqual([]);
      expect(fixture.attempts()).toEqual([]);
      expect(await context.cookies()).toEqual([]);
      await reject(page);
      expect(fixture.tags).toEqual([]);
      expect(fixture.attempts()).toEqual([]);
      expect(await context.cookies()).toEqual([]);
      fixture.setPhase("accepted");
      await changePreferences(page);
      await accept(page);
      await expect.poll(() => fixture.tags.length).toBe(1);
      // Explicit observation interval: provider auto events are asynchronous.
      await page.waitForTimeout(1500);
      await page.locator('a.hero-primary[data-analytics-action="case-spa"]').click();
      await expect(page.getByRole("heading", { name: study, level: 1 })).toBeVisible();
      // Give the genuine SDK its batching window before revocation. Do not
      // silently deduplicate fallback requests: the strict record/sequence
      // checks below still inspect every attempt.
      const deadline = Date.now() + 10000;
      while (Date.now() < deadline) {
        const observed = fixture
          .attempts()
          .filter((item) => /\/collect(?:\?|$)/.test(item.url))
          .flatMap(parseCollectEvents);
        if (
          observed.filter(({ params }) => params.get("en") === "page_view").length >= 2 &&
          observed.some(({ params }) => params.get("en") === "content_select")
        )
          break;
        await page.waitForTimeout(200);
      }
      // A finite summary of the app commands allows comparison with actual
      // SDK records without logging raw URLs, cookie IDs or payloads.
      const canonicalRoute = (value) =>
        value === origin + root
          ? "home"
          : value === origin + root + "casos/evolucion-spa/"
            ? "case-spa"
            : "other";
      report.commandEvents = (await readCommands(page))
        .filter((cmd) => cmd[0] === "event")
        .map((cmd) => ({
          name: ["page_view", "content_select"].includes(cmd[1]) ? cmd[1] : "other",
          location: canonicalRoute(cmd[2]?.page_location),
        }));
      const observedCookies = await context.cookies();
      report.cookies = observedCookies.map(({ name, domain, path, secure, expires, sameSite }) => ({
        name,
        domain,
        path,
        secure,
        expires,
        sameSite,
      }));
      for (const cookie of observedCookies) {
        expect(cookie.name).toMatch(/^portfolio_web_ga(?:_TEST000001)?$/);
        expect(cookie.domain).toBe("arielaguilarit.github.io");
        expect(cookie.path).toBe(root);
        expect(cookie.secure).toBe(true);
        expect(cookie.sameSite).toBe("Lax");
        const remaining = cookie.expires - Date.now() / 1000;
        expect(remaining).toBeGreaterThan(0);
        expect(remaining).toBeLessThanOrEqual(60 * 86400 + 60);
      }
      await changePreferences(page);
      fixture.armRevocation();
      await reject(page);
      await expect(panel(page)).toContainText("Preferencia guardada: rechazada.");
      await expect.poll(() => page.evaluate(() => window.dataLayer === undefined)).toBe(true);
      await page.goto(origin + root + "proyectos/");
      await expect(panel(page)).toContainText("Preferencia guardada: rechazada.");
      await page.waitForTimeout(1000);
      // Exercise pagehide/unload after revocation as well.
      await page.close();
      await new Promise((resolve) => setTimeout(resolve, 500));
      const attempts = fixture.attempts();
      const collect = attempts.filter((item) => /\/collect(?:\?|$)/.test(item.url));
      function decoded(value) {
        let result = value;
        for (let index = 0; index < 3; index++) {
          try {
            result = decodeURIComponent(result.replaceAll("+", " "));
          } catch {
            break;
          }
        }
        return result;
      }
      const leaks = attempts.filter((item) =>
        /qa-private|qa-private@example\.test/i.test(
          decoded(item.url + "\n" + item.body + "\n" + item.referrer),
        ),
      );
      const records = collect.flatMap(parseCollectEvents);
      const pageViews = records.filter((record) => record.params.get("en") === "page_view");
      report.attempts = attempts.map((item) => ({
        phase: item.phase,
        host: new URL(item.url).hostname,
        path: /qa-private/i.test(decoded(new URL(item.url).pathname))
          ? "[redacted]"
          : new URL(item.url).pathname,
        method: item.method,
        localReceipt: item.localReceipt,
      }));
      report.collectCount = collect.length;
      report.records = records.map(({ params, localReceipt }) => ({
        name: [
          "page_view",
          "content_select",
          "user_engagement",
          "session_start",
          "first_visit",
        ].includes(params.get("en"))
          ? params.get("en")
          : "other",
        location: canonicalRoute(params.get("dl")),
        route: ["home", "casos_evolucion_spa"].includes(params.get("ep.route_id"))
          ? params.get("ep.route_id")
          : "other-or-absent",
        sequence: /^\d{1,6}$/.test(params.get("_s") || "") ? Number(params.get("_s")) : null,
        sessionStart: params.has("_ss"),
        firstVisit: params.has("_fv"),
        localReceipt,
      }));
      report.pageViewCount = pageViews.length;
      const selections = records.filter((record) => record.params.get("en") === "content_select");
      report.contentSelectCount = selections.length;
      report.destinationMissing = records.filter((record) => !record.params.has("tid")).length;
      report.eventRecordCount = records.length;
      report.unparsedRecordCount = records.filter((record) => !record.params.has("en")).length;
      report.sessionStartFlags = records.filter((record) => record.params.has("_ss")).length;
      report.firstVisitFlags = records.filter((record) => record.params.has("_fv")).length;
      report.userEngagementEvents = records.filter(
        (record) => record.params.get("en") === "user_engagement",
      ).length;
      report.leakCount = leaks.length;
      const revokedAt = fixture.revokedAt();
      expect(revokedAt).not.toBeNull();
      report.afterRevocation = attempts.filter((item) => item.startedAt >= revokedAt).length;

      expect(leaks.length).toBe(0);
      expect(fixture.tags).toHaveLength(1);
      expect(report.afterRevocation).toBe(0);
      expect(fixture.sockets.length).toBe(0);
      expect(await context.cookies()).toEqual([]);
      expect(
        records.filter(({ params }) => params.has("tid") && params.get("tid") !== syntheticId)
          .length,
      ).toBe(0);
      for (const { params } of records) {
        expect(
          ["uid", "user_id", "ep.user_id", "up.user_id", "em"].some((key) => params.has(key)),
        ).toBe(false);
        if (params.has("dl"))
          expect([origin + root, origin + root + "casos/evolucion-spa/"]).toContain(
            params.get("dl"),
          );
        if (params.has("dr"))
          expect(["", "https://www.linkedin.com/", origin + root]).toContain(params.get("dr"));
      }
      expect(selections.length).toBeLessThanOrEqual(1);
      for (const { params } of selections) {
        expect(params.get("ep.category")).toBe("case");
        expect(params.get("ep.content_id")).toBe("spa");
        expect(params.get("ep.route_id")).toBe("home");
      }
      expect(pageViews.length).toBeLessThanOrEqual(2);
      if (pageViews.length === 2)
        expect(pageViews.map((record) => record.params.get("dl"))).toEqual([
          origin + root,
          origin + root + "casos/evolucion-spa/",
        ]);
      for (const { params } of pageViews) {
        expect([origin + root, origin + root + "casos/evolucion-spa/"]).toContain(params.get("dl"));
        expect(params.has("uid")).toBe(false);
        expect([
          "Ariel Aguilar | Technical Lead y evolución de plataformas",
          "De múltiples hosts a una experiencia integrada | Ariel Aguilar",
        ]).toContain(params.get("dt"));
        expect(["", null, "https://www.linkedin.com/", origin + root]).toContain(params.get("dr"));
      }
      report.status =
        pageViews.length === 2 &&
        observedCookies.length &&
        report.contentSelectCount === 1 &&
        !report.destinationMissing &&
        report.userEngagementEvents &&
        report.sessionStartFlags &&
        !report.unparsedRecordCount &&
        !report.afterRevocation
          ? "OBSERVED_PARTIAL"
          : "NE";
      report.reason =
        report.status === "NE"
          ? "No conclusive event/cookie/automatic-event runtime proof for an unconfigured synthetic ID"
          : "Observed synthetic runtime only; real property behavior still requires authorized verification";
    } finally {
      await testInfo.attach("genuine-sdk-diagnostic", {
        body: JSON.stringify(report, null, 2),
        contentType: "application/json",
      });
      console.log("WEB33 SDK diagnostic:", report.status, report.reason);
    }
  });
}
