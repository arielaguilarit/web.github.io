const { test, expect } = require("@playwright/test");

const root = "/web.github.io/";
const career = "Mi evolución profesional";
const study = "De múltiples hosts a una experiencia integrada";
const homeHeroHeading = "Lidero la evolución de plataformas digitales";

test("stale HTML recovers the requested lab once and removes the release marker", async ({
  page,
  request,
}) => {
  const version = await (await request.get(root + "version.json")).json();
  expect(version).toMatch(/^[a-f0-9]{32}$/);
  let reloads = 0;
  await page.route("**/web.github.io/**", async (route) => {
    const url = new URL(route.request().url());
    if (url.searchParams.has("__release")) {
      if (!route.request().redirectedFrom()) reloads++;
      return route.continue();
    }
    if (url.pathname !== root + "engineering-lab/") return route.continue();
    const response = await route.fetch();
    const body = (await response.text()).replace(version, "0".repeat(32));
    await route.fulfill({ response, body });
  });
  await page.goto("engineering-lab/?demo=circuit-breaker#demo");
  await expect.poll(() => reloads).toBe(1);
  await expect(
    page.getByRole("heading", { name: "Cuando un servicio deja de responder" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/engineering-lab\?demo=circuit-breaker#demo$/);
  await expect(page.locator("script[data-release]")).toHaveAttribute("data-release", version);
  await expect(page.locator("#refresh-site")).toBeHidden();
});

test("deployment during a simulation waits for approval and cannot loop", async ({ page }) => {
  let changed = false;
  let reloads = 0;
  page.on("request", (req) => {
    if (req.isNavigationRequest() && !req.redirectedFrom() && req.url().includes("__release=")) {
      reloads++;
    }
  });
  await page.route("**/version.json?*", (route) =>
    changed ? route.fulfill({ json: "1".repeat(32) }) : route.continue(),
  );
  const ready = page.waitForResponse((response) => response.url().includes("/version.json?"));
  await page.goto("engineering-lab?demo=eventos");
  await ready;
  await page.getByRole("button", { name: "Publicar evento" }).click();
  changed = true;
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  const update = page.getByRole("button", { name: "Actualizar" });
  await expect(update).toBeVisible();
  await expect(page.getByRole("status")).toContainText("PedidoCreado");
  expect(reloads).toBe(0);
  await update.click();
  await expect.poll(() => reloads).toBe(1);
  await expect(page.getByRole("button", { name: "Publicar evento" })).toBeVisible();
  await expect(update).toBeVisible();
  await expect(page).toHaveURL(/engineering-lab\?demo=eventos$/);
  expect(reloads).toBe(1);
  await page.getByRole("button", { name: "Publicar evento" }).click();
  await page.getByRole("button", { name: "Más tarde" }).click();
  await expect(update).toBeHidden();
  await expect(page.getByRole("status")).toContainText("PedidoCreado");
});

test("an unavailable manifest leaves the page usable", async ({ page }) => {
  await page.route("**/version.json?*", (route) => route.abort());
  await page.goto("engineering-lab");
  await page.getByRole("button", { name: "Publicar evento" }).click();
  await expect(page.getByRole("status")).toContainText("PedidoCreado");
  await expect(page.locator("#refresh-site")).toBeHidden();
});

test("home renders with intact local assets and no horizontal overflow or JS errors", async ({
  page,
}) => {
  const pageErrors = [];
  const localFailures = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("response", (response) => {
    if (response.url().startsWith("http://127.0.0.1:4173/") && response.status() >= 400) {
      localFailures.push(response.status() + " " + new URL(response.url()).pathname);
    }
  });
  await page.goto("./");
  await expect(page.getByRole("heading", { level: 1, name: "Ariel Aguilar" })).toBeVisible();
  await expect(page.getByRole("main", { name: "Contenido principal" })).toBeVisible();
  const hero = page.getByRole("img", { name: /Evolución desde el desarrollo de software/ });
  await expect(hero).toBeVisible();
  await expect.poll(() => hero.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
  const comparison = page.getByRole("img", { name: /Comparación entre múltiples hosts/ });
  await comparison.scrollIntoViewIfNeeded();
  await expect
    .poll(() => comparison.evaluate((img) => img.complete && img.naturalWidth > 0))
    .toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  expect(pageErrors).toEqual([]);
  expect(localFailures).toEqual([]);
});

test("navigate to career and case, then return home", async ({ page }) => {
  await page.goto("./");
  await page
    .getByRole("link", { name: /Conocer mi evolución profesional/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/web\.github\.io\/evolucion-profesional$/);
  await expect(page.getByRole("heading", { level: 1, name: career })).toBeVisible();
  await expect(page).toHaveTitle(/Mi evolución profesional/);
  await page.getByRole("link", { name: /Volver al inicio/ }).click();
  await expect(page).toHaveURL(new RegExp(root + "$"));
  await page.locator("#about").getByRole("link", { name: "Ver caso real", exact: true }).click();
  await expect(page).toHaveURL(/\/web\.github\.io\/casos\/evolucion-spa$/);
  await expect(page.getByRole("heading", { level: 1, name: study })).toBeVisible();
  await page.getByRole("link", { name: /Volver al inicio/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Ariel Aguilar" })).toBeVisible();
});

test("menu opens, closes with Escape and navigates to capabilities", async ({ page }) => {
  await page.goto("./");
  const open = page.getByRole("button", { name: "Abrir navegación" });
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await expect(open).toHaveAttribute("aria-expanded", "false");
  await open.focus();
  await page.keyboard.press("Enter");
  await expect(nav).toBeVisible();
  await expect(page.getByRole("button", { name: "Cerrar navegación" })).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await page.keyboard.press("Escape");
  await expect(nav).toHaveCount(0);
  await open.click();
  await nav.getByRole("link", { name: "Capacidades técnicas" }).click();
  await expect(page).toHaveURL(/#skills$/);
  await expect(nav).toHaveCount(0);
  await expect(page.locator("#skills")).toBeVisible();
  await expect(page.locator("#skills")).toBeFocused();
});

for (const [route, heading] of [
  ["evolucion-profesional", career],
  ["casos/evolucion-spa", study],
]) {
  test("direct link and reload recover Pages route: " + route, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    expect((await page.goto(route + "?e2e=1")).status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    expect(new URL(page.url()).pathname).toBe(root + route);
    expect(new URL(page.url()).search).toBe("?e2e=1");
    expect((await page.reload()).status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    expect(new URL(page.url()).pathname).toBe(root + route);
    expect(new URL(page.url()).search).toBe("?e2e=1");
    expect(errors).toEqual([]);
  });
}

test("third-party license notices are published and accessible from home", async ({
  page,
  request,
}) => {
  await page.goto("./");
  const link = page.getByRole("link", { name: "Licencias y atribuciones de terceros" });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", root + "third-party-notices.txt");
  const response = await request.get(root + "third-party-notices.txt");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("text/plain");
  const notices = await response.text();
  for (const name of [
    "react@18.2.0",
    "react-icons@5.1.0",
    "Font Awesome",
    "Material Design",
    "css.gg",
    "Apache License",
    "CC BY 4.0",
  ]) {
    expect(notices).toContain(name);
  }
});

test("shared navigation supports keyboard, active route and focus", async ({ page }) => {
  await page.goto("evolucion-profesional");
  const trigger = page.getByRole("button", { name: "Abrir navegación" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const nav = page.getByRole("navigation", { name: "Navegación principal" });
  await expect(nav.getByRole("link", { name: "Trayectoria profesional" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "Inicio" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await nav.getByRole("link", { name: "AI Engineering" }).click();
  await expect(page).toHaveURL(/\/web\.github\.io\/ai-engineering$/);
  const heading = page.getByRole("heading", { name: "AI Engineering", level: 1 });
  await expect(heading).toBeFocused();
  await expect(nav).toHaveCount(0);
  await page.goBack();
  await expect(page.getByRole("heading", { name: career, level: 1 })).toBeVisible();
});

for (const [route, heading] of [
  ["arquitectura", "Arquitectura"],
  ["proyectos", "Proyectos"],
  ["engineering-lab", "Engineering Lab"],
  ["playground", "Playground"],
  ["ai-engineering", "AI Engineering"],
  ["casos/ingenieria-asistida-por-ia", "De asistente de código a equipo de ingeniería"],
  ["articulos", "Artículos"],
  ["ruta-inexistente", "Página no encontrada"],
]) {
  test("direct navigation and reload: " + route, async ({ page }) => {
    const status = route === "ruta-inexistente" ? 404 : 200;
    expect((await page.goto(route + "?e2e=1")).status()).toBe(status);
    const title = page.getByRole("heading", { level: 1, name: heading });
    await expect(title).toBeVisible();
    expect(new URL(page.url()).pathname).toBe(root + route);
    expect(new URL(page.url()).search).toBe("?e2e=1");
    expect((await page.reload()).status()).toBe(status);
    await expect(title).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
    await page.getByRole("link", { name: /Volver al inicio/ }).click();
    await expect(page).toHaveURL(new RegExp(root + "$"));
  });
}

const seoTitles = {
  "": "Ariel Aguilar | Technical Lead y evolución de plataformas",
  "evolucion-profesional": "Mi evolución profesional | Ariel Aguilar",
  arquitectura: "Arquitectura | Ariel Aguilar",
  "casos/evolucion-spa": "De múltiples hosts a una experiencia integrada | Ariel Aguilar",
  proyectos: "Proyectos | Ariel Aguilar",
  "engineering-lab": "Engineering Lab | Ariel Aguilar",
  playground: "Playground | Ariel Aguilar",
  "ai-engineering": "AI Engineering | Ariel Aguilar",
  "casos/ingenieria-asistida-por-ia":
    "De asistente de código a equipo de ingeniería | Ariel Aguilar",
  articulos: "Artículos | Ariel Aguilar",
  "articulos/probar-rutas-directas":
    "Por qué mi portafolio devolvía 404 aunque la página cargaba | Ariel Aguilar",
  "articulos/evolucionar-portafolio-con-ia":
    "Lo que aprendí al construir mi portafolio con IA | Ariel Aguilar",
  "articulos/del-ticket-a-produccion-con-ia":
    "Del ticket a producción: cómo trabajo con agentes de IA | Ariel Aguilar",
};
const seoCanonical = (route) =>
  "https://arielaguilarit.github.io" + root + (route ? route + "/" : "");

// Inspect raw HTTP HTML independently of the application's hydrated metadata.
const seoMetaValues = (html, attribute) =>
  [...html.matchAll(new RegExp("<meta\\s+" + attribute + '\\s+content="([^"]*)"[^>]*>', "g"))].map(
    (match) => match[1],
  );
const assertStaticSeo = (html, title, canonical) => {
  expect([...html.matchAll(/<title>([^<]+)<\/title>/g)].map((match) => match[1])).toEqual([title]);
  const descriptions = seoMetaValues(html, 'name="description"');
  expect(descriptions).toHaveLength(1);
  expect(descriptions[0].trim().length).toBeGreaterThan(20);
  expect(
    [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"[^>]*>/g)].map((match) => match[1]),
  ).toEqual(canonical ? [canonical] : []);
  for (const [attribute, values] of [
    ['name="robots"', [canonical ? "index, follow" : "noindex"]],
    ['property="og:title"', canonical ? [title] : []],
    ['property="og:description"', canonical ? descriptions : []],
    ['property="og:url"', canonical ? [canonical] : []],
    ['name="twitter:title"', canonical ? [title] : []],
    ['name="twitter:description"', canonical ? descriptions : []],
  ])
    expect(seoMetaValues(html, attribute)).toEqual(values);
  return descriptions[0];
};

test("static Pages entries resolve to a single directory redirect and serve route metadata", async ({
  request,
}) => {
  const descriptions = [];
  for (const [route, title] of Object.entries(seoTitles)) {
    const directory = route ? root + route + "/" : root;
    const htmlResponse = await request.get(directory, { maxRedirects: 0 });
    expect(htmlResponse.status()).toBe(200);
    expect(htmlResponse.headers()["content-type"]).toContain("text/html");
    const html = await htmlResponse.text();
    const canonical = seoCanonical(route);
    descriptions.push(assertStaticSeo(html, title, canonical));
    expect(html).toContain(`<link rel="canonical" href="${canonical}"`);
    expect(html).toContain(`<meta property="og:url" content="${canonical}"`);
    expect(html).toMatch(/data-release="[a-f0-9]{32}"/);
    expect(html).toContain(root + "assets/");
    if (!route) continue;
    const redirect = await request.get(root + route + "?e2e=1", { maxRedirects: 0 });
    expect(redirect.status()).toBe(301);
    expect(redirect.headers()["location"]).toBe(directory + "?e2e=1");
  }

  expect(new Set(descriptions).size).toBe(Object.keys(seoTitles).length);
  const errorFile = await request.get(root + "404.html", { maxRedirects: 0 });
  expect(errorFile.status()).toBe(200);
  const errorHtml = await errorFile.text();
  expect(errorHtml).toContain('name="robots" content="noindex"');
  expect(errorHtml).not.toContain('rel="canonical"');
  expect(errorHtml).toContain("<title>Página no encontrada | Ariel Aguilar</title>");
  expect(assertStaticSeo(errorHtml, "Página no encontrada | Ariel Aguilar")).toBe(
    "La dirección no corresponde a una página del portafolio.",
  );

  for (const suffix of [
    "desconocida",
    "casos/inexistente/",
    "assets/missing.js",
    "Proyectos",
    "articulos/no-publicado/",
    "articulos/no-publicado",
  ]) {
    const response = await request.get(root + suffix + "?e2e=1", { maxRedirects: 0 });
    expect(response.status()).toBe(404);
    expect(response.headers()["location"]).toBeUndefined();
    const html = await response.text();
    expect(html).toContain('name="robots" content="noindex"');
    expect(html).not.toContain('rel="canonical"');
    expect(html).toContain("<title>Página no encontrada | Ariel Aguilar</title>");
    expect(assertStaticSeo(html, "Página no encontrada | Ariel Aguilar")).toBe(
      "La dirección no corresponde a una página del portafolio.",
    );
  }
});

const articleHeading = "Por qué mi portafolio devolvía 404 aunque la página cargaba";
const articleSummary =
  "El navegador mostraba Artículos, pero GitHub Pages respondía 404. La solución fue generar un HTML para cada ruta publicada.";
const articlePath = root + "articulos/probar-rutas-directas";

test("article metadata is available before JavaScript and from the first direct load", async ({
  page,
  request,
}) => {
  const html = await (await request.get(articlePath + "/")).text();
  expect(html).toContain(`<title>${articleHeading} | Ariel Aguilar</title>`);
  expect(html).toContain(`<meta name="description" content="${articleSummary}"`);
  expect(html).toContain(`<meta property="og:description" content="${articleSummary}"`);
  expect(html).toContain(`<meta name="twitter:title" content="${articleHeading} | Ariel Aguilar"`);
  const imageResponse = await request.get(root + "images/rutas-directas-antes-despues.svg");
  expect(imageResponse.status()).toBe(200);
  expect(imageResponse.headers()["content-type"]).toContain("image/svg+xml");
  const response = await page.goto(articlePath + "?origen=prueba#lectura");
  expect(response.status()).toBe(200);
  expect(response.request().redirectedFrom()?.url()).toContain(articlePath + "?origen=prueba");
  expect(response.request().redirectedFrom()?.redirectedFrom()).toBeNull();
  await expect(page.getByRole("heading", { name: articleHeading, level: 1 })).toBeVisible();
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", articleSummary);
  expect(new URL(page.url()).pathname).toBe(articlePath);
  expect(new URL(page.url()).search + new URL(page.url()).hash).toBe("?origen=prueba#lectura");
  expect((await page.reload()).status()).toBe(200);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://arielaguilarit.github.io" + articlePath + "/",
  );
});

test("article index and reading work with keyboard and reduced motion at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(root + "articulos");
  // The tab order starts at the global skip link and reaches the normal article link.
  const link = page.getByRole("link", { name: articleHeading });
  for (
    let attempt = 0;
    attempt < 12 && !(await link.evaluate((element) => element === document.activeElement));
    attempt++
  ) {
    await page.keyboard.press("Tab");
  }
  await expect(link).toBeFocused();
  await page.keyboard.press("Enter");
  const heading = page.getByRole("heading", { name: articleHeading, level: 1 });
  await expect(heading).toBeFocused();
  await expect(heading).toBeVisible();
  await expect(page).toHaveTitle(articleHeading + " | Ariel Aguilar");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", articleSummary);
  const article = page.getByRole("article", { name: articleHeading });
  await expect(article.getByRole("listitem")).toHaveCount(6);
  const figure = article.getByRole("figure");
  const image = figure.getByRole("img", {
    name: /Antes, el servidor devolvía HTTP 404.*Después, GitHub Pages.*HTTP 200/,
  });
  await expect(figure.locator("figcaption")).toHaveText(
    "Esquema del caso real: la pantalla no cambió; la respuesta del servidor sí.",
  );
  await expect(image).toHaveAttribute("width", "640");
  await expect(image).toHaveAttribute("height", "650");
  await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBe(640);
  const figureBox = await image.boundingBox();
  const sectionBox = await article
    .getByRole("heading", { name: "Por qué el error no se veía" })
    .boundingBox();
  expect(figureBox.width).toBeGreaterThan(200);
  expect(figureBox.width).toBeLessThan(320);
  expect(figureBox.height / figureBox.width).toBeCloseTo(650 / 640, 2);
  expect(figureBox.y + figureBox.height).toBeLessThan(sectionBox.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("link", { name: /Volver a Artículos/ })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Artículos", level: 1 })).toBeFocused();
  await expect(page).toHaveTitle("Artículos | Ariel Aguilar");
  await expect(page.locator('meta[name="description"]')).not.toHaveAttribute(
    "content",
    articleSummary,
  );
});

test("the entire article card opens the article and reuses stable edge and press feedback", async ({
  page,
  isMobile,
}) => {
  await page.setViewportSize({ width: page.viewportSize().width, height: 480 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root + "articulos");
  const card = page.getByRole("link", { name: articleHeading, exact: true });
  const surface = page.locator('section[data-card-reveal="action"]').filter({ has: card });
  await expect(surface).toHaveAttribute("data-reveal-state", "pending");
  await expect(card).toHaveAccessibleDescription(articleSummary);
  await expect(surface.getByRole("link")).toHaveCount(1);
  await expect(card.locator("a,button,input,[tabindex]")).toHaveCount(0);
  const layoutBox = () =>
    card.evaluate((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x: x + scrollX, y: y + scrollY, width, height };
    });
  const before = await layoutBox();
  await card.scrollIntoViewIfNeeded();
  await expect(surface).toHaveAttribute("data-reveal-state", "entered");
  const edge = await surface.evaluate((element) => {
    const accent = getComputedStyle(element, "::after");
    return { animation: accent.animationName, radius: accent.borderTopLeftRadius };
  });
  expect(edge).toEqual({ animation: "decision-card-edge", radius: "16px" });
  expect(await layoutBox()).toEqual(before);

  await card.evaluate((element) => {
    document.addEventListener(
      "pointerdown",
      (event) => {
        const target = document.elementFromPoint(event.clientX, event.clientY);
        if (target?.closest("a") !== element) return;
        sessionStorage.setItem(
          "e2e-article-card-press",
          JSON.stringify({
            padding: target === element,
            type: event.pointerType,
            active: element.hasAttribute("data-decision-pressed"),
            animation: getComputedStyle(element, "::after").animationName,
            width: element.getBoundingClientRect().width,
            height: element.getBoundingClientRect().height,
          }),
        );
      },
      { once: true },
    );
  });
  const box = await card.boundingBox();
  const x = box.x + 10;
  const y = box.y + box.height / 2;
  if (isMobile) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
  await expect(page).toHaveURL(new RegExp(articlePath + "$"));
  await expect(page.getByRole("heading", { level: 1, name: articleHeading })).toBeFocused();
  const press = await page.evaluate(() =>
    JSON.parse(sessionStorage.getItem("e2e-article-card-press")),
  );
  expect(press).toEqual({
    padding: true,
    type: isMobile ? "touch" : "mouse",
    active: true,
    animation: "decision-card-press",
    width: before.width,
    height: before.height,
  });
});

test("article text rises once on real scroll without changing its anchor geometry", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.articleArrivals = [];
    document.addEventListener("animationstart", (event) => {
      const block = event.target;
      if (!block.matches?.("[data-article-reveal]")) return;
      const animation = block
        .getAnimations()
        .find((item) => item.animationName === event.animationName);
      const start = animation?.effect?.getKeyframes().find((frame) => frame.computedOffset === 0);
      const end = animation?.effect?.getKeyframes().find((frame) => frame.computedOffset === 1);
      window.articleArrivals.push({
        id: block.parentElement.id,
        fromOpacity: Number(start?.opacity),
        toOpacity: Number(end?.opacity),
        fromTransform: start?.transform,
        toTransform: end?.transform,
        duration: animation?.effect?.getTiming().duration,
        easing: getComputedStyle(block).animationTimingFunction,
        anchorTop: block.parentElement.getBoundingClientRect().top + scrollY,
        anchorHeight: block.parentElement.offsetHeight,
        clip: getComputedStyle(block).clipPath,
      });
    });
  });
  await page.goto(articlePath);
  const section = page.locator("#por-que-el-error-no-se-veia");
  const block = section.locator("[data-article-reveal]");
  await expect(block).not.toHaveAttribute("data-article-arrival");
  await expect(block).toHaveCSS("opacity", "1");
  const geometry = await section.evaluate((element) => ({
    top: element.getBoundingClientRect().top + scrollY,
    height: element.offsetHeight,
  }));
  const viewport = page.viewportSize();
  expect(geometry.top).toBeGreaterThan(viewport.height);
  const cdp = isMobile ? await page.context().newCDPSession(page) : null;
  const scroll = async (delta) => {
    if (cdp) {
      const x = Math.round(viewport.width / 2);
      const y = Math.round(viewport.height / 2 + delta / 2);
      const touch = (type, coordinate) =>
        cdp.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: coordinate === undefined ? [] : [{ x, y: coordinate }],
        });
      await touch("touchStart", y);
      for (let step = 1; step <= 5; step++) {
        await touch("touchMove", Math.round(y - (delta * step) / 5));
        await page.evaluate(() => new Promise(requestAnimationFrame));
      }
      await touch("touchEnd");
    } else {
      await page.mouse.move(viewport.width / 2, viewport.height / 2);
      await page.mouse.wheel(0, delta);
    }
  };
  for (
    let attempt = 0;
    attempt < 9 && (await block.getAttribute("data-article-arrival")) !== "entered";
    attempt++
  ) {
    const before = await page.evaluate(() => scrollY);
    await scroll(250);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before);
  }
  await expect(block).toHaveAttribute("data-article-arrival", "entered");
  const arrivals = () =>
    page.evaluate(() =>
      window.articleArrivals.filter(({ id }) => id === "por-que-el-error-no-se-veia"),
    );
  await expect.poll(arrivals).toHaveLength(1);
  const [proof] = await arrivals();
  expect(proof.fromOpacity).toBeCloseTo(0.84);
  expect(proof.toOpacity).toBe(1);
  expect(proof.fromTransform).toBe("translateY(28px)");
  expect(proof.duration).toBe(590);
  expect(proof.easing).toBe("cubic-bezier(0.28, 0.36, 0.35, 1)");

  expect(proof.toTransform).toBe("none");
  expect(proof.clip).toBe("none");
  expect(proof.anchorTop).toBeCloseTo(geometry.top);
  expect(proof.anchorHeight).toBe(geometry.height);
  await expect(block).toHaveCSS("opacity", "1");
  await expect(block).toHaveCSS("transform", "none");
  // Mobile gestures can continue with inertia after touchEnd. Measure the actual
  // anchor after scrolling settles, scroll back above the section, then
  // re-enter it with trusted input rather than assuming a fixed delta lands there.
  const settle = async () => {
    await expect
      .poll(() =>
        page.evaluate(async () => {
          const initial = scrollY;
          for (let frame = 0; frame < 8; frame++) {
            await new Promise(requestAnimationFrame);
            if (scrollY !== initial) return false;
          }
          return true;
        }),
      )
      .toBe(true);
  };
  const bounds = () =>
    section.evaluate((element) => {
      const { top, bottom } = element.getBoundingClientRect();
      return { top, bottom };
    });
  const move = async (delta) => {
    const before = await page.evaluate(() => scrollY);
    await scroll(delta);
    if (delta < 0) {
      await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(before);
    } else {
      await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before);
    }
    await settle();
  };
  await settle();
  for (let attempt = 0; attempt < 12 && (await bounds()).top < viewport.height; attempt++) {
    await move(-350);
  }
  expect((await bounds()).top).toBeGreaterThanOrEqual(viewport.height);
  await expect(section).not.toBeInViewport();
  for (let attempt = 0; attempt < 12; attempt++) {
    const { top, bottom } = await bounds();
    if (top < viewport.height && bottom > 0) break;
    await move(top >= viewport.height ? 180 : -180);
  }
  await expect(section).toBeInViewport();
  await expect(block).toHaveCSS("transform", "none");
  expect(await arrivals()).toHaveLength(1);
  await expect(page.locator("h1[data-article-reveal], #fuentes [data-article-reveal]")).toHaveCount(
    0,
  );
  await page.emulateMedia({ media: "print" });
  await expect(block).toHaveCSS("animation-name", "none");
  await expect(block).toHaveCSS("opacity", "1");
});

test("article fragment, reduced motion and missing observer keep the reading immediately available", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(articlePath + "#que-cambio");
  const target = page.locator("#que-cambio");
  const block = target.locator("[data-article-reveal]");
  await expect(target).toBeFocused();
  await expect(target).toBeInViewport();
  await expect(block).toHaveCSS("animation-name", "none");
  await expect(block).toHaveCSS("opacity", "1");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Cambio y pruebas del portafolio/ })).toBeFocused();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(articlePath + "#por-que-el-error-no-se-veia");
  const reading = page.locator("#por-que-el-error-no-se-veia");
  await expect(reading).toBeFocused();
  await expect(reading.locator("[data-article-reveal]")).toHaveCSS("animation-name", "none");
  await expect(page.locator("[data-article-arrival]")).toHaveCount(0);
  await page.addInitScript(() => {
    window.IntersectionObserver = undefined;
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.reload();
  await expect(reading).toBeFocused();
  await expect(reading.locator("[data-article-reveal]")).toHaveCSS("opacity", "1");
  await expect(page.locator("[data-article-arrival]")).toHaveCount(0);
});

test("directory Lab entry preserves the experiment and fragment without bouncing through Home", async ({
  page,
}) => {
  const documents = [];
  page.on("response", (response) => {
    if (response.request().isNavigationRequest()) {
      documents.push([new URL(response.url()).pathname, response.status()]);
    }
  });
  expect((await page.goto("engineering-lab?demo=circuit-breaker#demo")).status()).toBe(200);
  await expect(
    page.getByRole("heading", { name: "Cuando un servicio deja de responder" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/engineering-lab\?demo=circuit-breaker#demo$/);
  expect(documents).toEqual([
    [root + "engineering-lab", 301],
    [root + "engineering-lab/", 200],
  ]);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://arielaguilarit.github.io" + root + "engineering-lab/",
  );

  expect((await page.reload()).status()).toBe(200);
  await expect(page).toHaveURL(/engineering-lab\?demo=circuit-breaker#demo$/);
  await expect(
    page.getByRole("heading", { name: "Cuando un servicio deja de responder" }),
  ).toBeVisible();
});

test("unknown direct URL keeps its real 404 and remains navigable", async ({ page }) => {
  const documents = [];
  let changed = false;
  await page.route("**/version.json?*", (route) =>
    changed ? route.fulfill({ json: "1".repeat(32) }) : route.continue(),
  );
  const versionChecked = page.waitForResponse((response) =>
    response.url().includes("/version.json?"),
  );
  page.on("response", (response) => {
    if (response.request().isNavigationRequest()) documents.push(response.status());
  });
  expect((await page.goto("casos/inexistente/?origen=test#detalle")).status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Página no encontrada" })).toBeVisible();
  await expect(page).toHaveURL(/casos\/inexistente\/\?origen=test#detalle$/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  expect(documents).toEqual([404]);
  await versionChecked;
  changed = true;
  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await page.getByRole("button", { name: "Actualizar" }).click();
  await expect.poll(() => documents).toEqual([404, 404]);
  await expect(page).toHaveURL(/casos\/inexistente\/\?origen=test#detalle$/);
  await expect(page.getByRole("heading", { level: 1, name: "Página no encontrada" })).toBeVisible();
  await page.getByRole("link", { name: /Volver al inicio/ }).click();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://arielaguilarit.github.io" + root,
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
  await expect(page).toHaveTitle("Ariel Aguilar | Technical Lead y evolución de plataformas");
});

test("direct requests ignore and discard a stale legacy path", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.setItem("spa-path", "/web.github.io/proyectos?stale=yes#antiguo");
  });
  expect((await page.goto("arquitectura/?fresh=yes#actual")).status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Arquitectura" })).toBeVisible();
  await expect(page).toHaveURL(/arquitectura\?fresh=yes#actual$/);
  expect(await page.evaluate(() => sessionStorage.getItem("spa-path"))).toBeNull();

  expect((await page.goto("desconocida/?fresh=yes#actual")).status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "Página no encontrada" })).toBeVisible();
  await expect(page).toHaveURL(/desconocida\/\?fresh=yes#actual$/);
  expect(await page.evaluate(() => sessionStorage.getItem("spa-path"))).toBeNull();
});

test("architecture index links to the existing SPA case", async ({ page }) => {
  await page.goto("arquitectura");
  await page.getByRole("link", { name: "Ver caso de evolución de plataforma" }).click();
  await expect(page.getByRole("heading", { level: 1, name: study })).toBeVisible();
});

test("architecture foundations are readable at narrow widths and connect to the lab", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("arquitectura");
  await expect(page.getByRole("heading", { name: "Diseñar para evolucionar" })).toBeVisible();
  const titles = [
    "Monolito y monolito modular",
    "Microservicios",
    "Microfrontends",
    "SPA y shell persistente",
  ];
  for (const title of titles) {
    const heading = page.getByRole("heading", { name: title, exact: true });
    await heading.scrollIntoViewIfNeeded();
    await expect(heading).toBeVisible();
  }
  await expect(page.getByRole("figure")).toHaveCount(4);
  await expect(page.getByText("Desde mi experiencia", { exact: true })).toHaveCount(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  await testInfo.attach("architecture-foundations", {
    body: await page.screenshot({ fullPage: true, animations: "disabled" }),
    contentType: "image/png",
  });
  const lab = page.getByRole("link", { name: "Explorar la simulación de navegación" });
  await lab.focus();
  await expect(lab).toBeFocused();
  await lab.press("Enter");
  await expect(page).toHaveURL(/engineering-lab\?demo=microfrontends$/);
  expect(errors).toEqual([]);
});

test("AI Engineering case links home, evidence and simulation without overflow", async ({
  page,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const homeLink = page.getByRole("link", { name: "Ver el caso real del portafolio" });
  await homeLink.scrollIntoViewIfNeeded();
  await expect(homeLink).toBeVisible();
  await homeLink.focus();
  await homeLink.press("Enter");
  await expect(page).toHaveURL(/casos\/ingenieria-asistida-por-ia$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "De asistente de código a equipo de ingeniería" }),
  ).toBeVisible();
  await expect(
    page.getByRole("list", { name: "Etapas del flujo de entrega" }).getByRole("listitem"),
  ).toHaveCount(9);
  const evidence = page.getByText("Evidencia técnica y referencias (lectura opcional)", {
    exact: true,
  });
  await expect(page.getByText("33 → 0 hallazgos")).not.toBeVisible();
  await evidence.focus();
  await evidence.press("Enter");
  await expect(page.getByText("33 → 0 hallazgos")).toBeVisible();
  await expect(page.getByRole("link", { name: "PR #26 · Gobernanza" })).toHaveAttribute(
    "href",
    "https://github.com/arielaguilarit/web.github.io/pull/26",
  );
  await expect(page.getByRole("link", { name: "WEB-15 · Validación integral" })).toHaveAttribute(
    "href",
    "https://github.com/arielaguilarit/web.github.io/actions/runs/52629339486",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  await evidence.press("Enter");
  await expect(page.getByText("33 → 0 hallazgos")).not.toBeVisible();
  await testInfo.attach("ai-engineering-case", {
    body: await page.screenshot({ fullPage: true, animations: "disabled" }),
    contentType: "image/png",
  });
  await page.getByRole("link", { name: "Volver a los fundamentos de AI Engineering" }).click();
  await expect(page).toHaveURL(/ai-engineering$/);
  await expect(page.getByRole("heading", { name: "Más allá de generar código" })).toBeVisible();
  await testInfo.attach("ai-engineering-foundations", {
    body: await page.screenshot({ fullPage: true, animations: "disabled" }),
    contentType: "image/png",
  });
  await page.getByRole("link", { name: "Explorar la simulación del flujo de agentes" }).click();
  await expect(page).toHaveURL(/engineering-lab\?demo=agentes$/);
  expect(errors).toEqual([]);
});

test("career presents projects and responsibilities on home and detail", async ({ page }) => {
  const labels = [
    "Monitoreo y control de flotas",
    "Evolución de sistemas de software",
    "Integración de plataformas",
    "Seguimiento y automatización logística",
    "Autorizaciones transversales",
    "Evolución de arquitectura Frontend",
    "Liderazgo técnico y calidad",
  ];
  await page.goto("./");
  const preview = page.locator("#career").getByRole("listitem");
  await expect(preview).toHaveCount(labels.length);
  for (const [index, label] of labels.entries()) {
    await expect(preview.nth(index).locator("span")).toHaveText(label);
  }
  await page
    .getByRole("link", { name: /Conocer mi evolución profesional/ })
    .first()
    .click();
  const stages = page.getByRole("main").getByRole("listitem");
  await expect(stages).toHaveCount(labels.length);
  for (const [index, label] of labels.entries()) {
    await expect(stages.nth(index).locator(".stage-label")).toHaveText(label);
  }
});

test("project catalog filters with keyboard and links to the architecture case", async ({
  page,
}) => {
  await page.goto("proyectos");
  const filter = page.getByRole("combobox", { name: "Filtrar por categoría" });
  await expect(page.getByRole("article")).toHaveCount(6);
  await filter.focus();
  await expect(filter).toBeFocused();
  await filter.press("End");
  await expect(filter).toHaveValue("Ingeniería");
  await expect(page.getByRole("article")).toHaveCount(1);
  await filter.selectOption("Arquitectura");
  await expect(page.getByRole("status")).toHaveText("1 de 6 proyectos");
  await expect(page.getByText("Evolución implementada", { exact: true })).toBeVisible();
  await filter.selectOption("all");
  await expect(page.getByRole("article")).toHaveCount(6);
  await filter.selectOption("Arquitectura");
  await page.getByRole("link", { name: "Ver caso de evolución de plataforma" }).click();
  await expect(page.getByRole("heading", { level: 1, name: study })).toBeVisible();
});

test("event lab supports keyboard, failure isolation and reset", async ({ page }) => {
  await page.goto("engineering-lab");
  const status = page.getByRole("status");
  const publish = page.getByRole("button", { name: "Publicar evento" });
  await publish.press("Enter");
  await expect(status).toContainText("PedidoCreado");
  await page.getByRole("radio", { name: "Fallo persistente" }).check();
  await expect(status).toContainText("Listo para publicar");
  await publish.press("Enter");
  for (let i = 0; i < 7; i++) await page.keyboard.press("Enter");
  await expect(status).toContainText("Se agotaron los intentos");
  await expect(page.locator('[aria-current="step"]')).toContainText("DLQ");
  await page.getByRole("button", { name: "Reiniciar" }).click();
  await expect(page.getByText("Sin actividad.")).toBeVisible();
  await page.getByRole("radio", { name: "Entrega normal" }).check();
  await publish.click();
  for (let i = 0; i < 2; i++) await page.getByRole("button", { name: "Siguiente paso" }).click();
  await expect(status).toContainText("confirma la entrega");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("lab catalog keeps the selected experiment on reload", async ({ page }) => {
  await page.goto("engineering-lab?demo=unknown");
  const link = page.getByRole("link", { name: /Entrega de eventos/ });
  await expect(link).toHaveAttribute("aria-current", "page");
  await link.press("Enter");
  await expect(page).toHaveURL(/demo=eventos/);
  await page.reload();
  await expect(page.getByRole("heading", { name: "El recorrido de un evento" })).toBeVisible();
});

test("Playground preserves old game links without mixing the lab and game catalogs", async ({
  page,
}) => {
  await page.goto("engineering-lab?demo=microfrontends");
  for (const [game, label] of [
    ["gato", "Gato"],
    ["snake", "Snake"],
  ]) {
    expect(
      (
        await page.goto("engineering-lab/?demo=eventos&juego=" + game + "&e2e=1#main-content")
      ).status(),
    ).toBe(200);
    const destination = new RegExp("/playground\\?juego=" + game + "&e2e=1#main-content$");
    await expect(page).toHaveURL(destination);
    await expect(page.getByRole("heading", { name: "Playground", level: 1 })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Experimentos" })).toHaveCount(0);
    const current = page
      .getByRole("navigation", { name: "Juegos clásicos" })
      .getByRole("link", { name: new RegExp(label) });
    await expect(current).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("group", { name: "Tablero de " + label })).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://arielaguilarit.github.io" + root + "playground/",
    );
    expect((await page.reload()).status()).toBe(200);
    await expect(current).toHaveAttribute("aria-current", "page");
    await page.goBack();
    await expect(page).toHaveURL(/engineering-lab\?demo=microfrontends$/);
    await expect(page.getByRole("navigation", { name: "Experimentos" })).toBeVisible();
    await page.goForward();
    await expect(page).toHaveURL(destination);
    await expect(current).toHaveAttribute("aria-current", "page");
    await page.goBack();
  }
  await page.goto("playground?juego=inexistente");
  await expect(page.getByRole("navigation", { name: "Juegos clásicos" })).toBeVisible();
  await expect(page.getByRole("group", { name: /Tablero de/ })).toHaveCount(0);
  await page.goto("engineering-lab?demo=microfrontends&juego=inexistente");
  await expect(page.getByRole("navigation", { name: "Experimentos" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Juegos clásicos" })).toHaveCount(0);
  await expect(
    page
      .getByRole("navigation", { name: "Experimentos" })
      .getByRole("link", { name: /Microfrontends/ }),
  ).toHaveAttribute("aria-current", "page");
});

test("Gato separates classic games from lab demos and supports a complete local match", async ({
  page,
  isMobile,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("engineering-lab?demo=eventos");
  await expect(page.getByRole("navigation", { name: "Juegos clásicos" })).toHaveCount(0);
  await page.getByRole("button", { name: "Abrir navegación" }).click();
  await page
    .getByRole("navigation", { name: "Navegación principal" })
    .getByRole("link", { name: "Playground" })
    .click();
  await expect(page).toHaveURL(/playground$/);
  await expect(page.getByRole("navigation", { name: "Experimentos" })).toHaveCount(0);
  const games = page.getByRole("navigation", { name: "Juegos clásicos" });
  await testInfo.attach("playground-catalogo", {
    body: await page.screenshot({ fullPage: true, animations: "disabled" }),
    contentType: "image/png",
  });
  const gatoLink = games.getByRole("link", { name: /Gato/ });
  if (isMobile) await gatoLink.tap();
  else await gatoLink.press("Enter");
  await expect(page).toHaveURL(/playground\?juego=gato$/);
  const gameHeading = page.locator("[data-arcade-game] h2");
  await expect(gameHeading).toBeFocused();
  await expect(gameHeading).toBeInViewport();
  const board = page.getByRole("group", { name: "Tablero de Gato" });
  const status = page.getByRole("status");
  await expect(board.getByRole("button")).toHaveCount(9);
  await board.getByRole("button", { name: "Fila 1, columna 1: vacía" }).click();
  await expect(board.getByRole("button", { name: "Fila 1, columna 1: X" })).toBeVisible();
  await expect(board.getByRole("button", { name: "Fila 2, columna 2: O" })).toBeVisible();
  await page.getByRole("radio", { name: "Dos jugadores" }).check();
  await expect(status).toContainText("Turno de X");
  const moves = [
    [1, 1],
    [2, 1],
    [1, 2],
    [2, 2],
    [1, 3],
  ];
  for (const [row, column] of moves)
    await board.getByRole("button", { name: `Fila ${row}, columna ${column}: vacía` }).click();
  await expect(status).toContainText("Ganó X.");
  await expect(board.getByRole("button", { name: "Fila 3, columna 3: vacía" })).toHaveAttribute(
    "aria-disabled",
    "true",
  );
  await page.getByRole("button", { name: "Reiniciar partida" }).click();
  const first = board.getByRole("button", { name: "Fila 1, columna 1: vacía" });
  await first.focus();
  await first.press("ArrowRight");
  const second = board.getByRole("button", { name: "Fila 1, columna 2: vacía" });
  await expect(second).toBeFocused();
  await second.press("Enter");
  await expect(board.getByRole("button", { name: "Fila 1, columna 2: X" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  await testInfo.attach("gato-jugable", {
    body: await page.screenshot({ fullPage: true, animations: "disabled" }),
    contentType: "image/png",
  });
  await page.reload();
  await expect(games.getByRole("link", { name: /Gato/ })).toHaveAttribute("aria-current", "page");
  await expect(board.getByRole("button", { name: /vacía/ })).toHaveCount(9);
  await page.getByRole("button", { name: "Abrir navegación" }).click();
  await page
    .getByRole("navigation", { name: "Navegación principal" })
    .getByRole("link", { name: "Engineering Lab" })
    .click();
  await expect(page.getByRole("heading", { name: "El recorrido de un evento" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("Snake grows, pauses, accepts directional input, restarts and preserves the lab", async ({
  page,
  isMobile,
}, testInfo) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto("playground?juego=snake");
  expect(response.status()).toBe(200);
  const games = page.getByRole("navigation", { name: "Juegos clásicos" });
  const game = page.getByRole("region", { name: "Snake" });
  const board = game.getByRole("group", { name: "Tablero de Snake" });
  const status = game.getByRole("status");
  const score = game.getByText(/^Puntaje:/);
  const press = async (locator) => (isMobile ? locator.tap() : locator.click());
  await expect(games.getByRole("link", { name: /Snake/ })).toHaveAttribute("aria-current", "page");
  await expect(status).toHaveText("Listo para jugar.");
  await expect(board).toHaveAttribute("data-head", "5,6");
  await expect(score).toHaveText("Puntaje: 0");
  await press(game.getByRole("button", { name: "Comenzar" }));
  await expect(score).toHaveText(/^Puntaje: [1-9]\d*$/);
  if (isMobile) await press(game.getByRole("button", { name: "Pausar" }));
  else await board.press("Space");
  await expect(status).toHaveText("En pausa.");
  const pausedHead = await board.getAttribute("data-head");
  await page.waitForTimeout(750);
  await expect(board).toHaveAttribute("data-head", pausedHead);
  await testInfo.attach("snake-jugable", {
    body: await game.screenshot({ animations: "disabled" }),
    contentType: "image/png",
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  await press(game.getByRole("button", { name: "Continuar" }));
  if (isMobile) await press(game.getByRole("button", { name: "Arriba" }));
  else await board.press("ArrowUp");
  await expect(board).toHaveAttribute("data-direction", "up");
  await expect(status).toHaveText("Partida terminada.", { timeout: 7000 });
  const ended = await board.getAttribute("data-head");
  await page.waitForTimeout(750);
  await expect(board).toHaveAttribute("data-head", ended);
  await press(game.getByRole("button", { name: "Reiniciar partida" }));
  await expect(status).toHaveText("Listo para jugar.");
  await expect(score).toHaveText("Puntaje: 0");
  await press(game.getByRole("button", { name: "Comenzar" }));
  await press(games.getByRole("link", { name: /Gato/ }));
  await expect(page.getByRole("group", { name: "Tablero de Gato" })).toBeVisible();
  await press(games.getByRole("link", { name: /Snake/ }));
  await expect(status).toHaveText("Listo para jugar.");
  await page.reload();
  await expect(status).toHaveText("Listo para jugar.");
  await expect(board).toHaveAttribute("data-head", "5,6");
  await press(page.getByRole("button", { name: "Abrir navegación" }));
  await press(
    page
      .getByRole("navigation", { name: "Navegación principal" })
      .getByRole("link", { name: "Engineering Lab" }),
  );
  await expect(page.getByRole("heading", { name: "El recorrido de un evento" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("the SPA case links to the microfrontends simulation without losing query or focus", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const direct = await page.goto("casos/evolucion-spa");
  expect(direct.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: study, exact: true })).toBeVisible();
  const figure = page.getByRole("figure");
  await expect(
    figure.getByRole("img", {
      name: "Comparación entre múltiples hosts y una SPA con Shell persistente",
      exact: true,
    }),
  ).toBeVisible();
  const link = figure.getByRole("link", { name: "Prueba qué se recarga al cambiar de módulo" });
  await expect(link).toHaveAttribute("href", root + "engineering-lab?demo=microfrontends");
  await expect(
    figure.getByText("Simulación, no datos de producción.", { exact: false }),
  ).toBeVisible();

  // The reader follows the engineering decision, not disconnected achievements.
  // Scope every fact to its corresponding section instead of accepting numbers
  // and claims that might appear elsewhere on the page.
  const cards = page.locator('main section[data-card-reveal="info"]');
  await expect(cards.locator("h2")).toHaveText([
    "El problema al cambiar de módulo",
    "Diagnóstico: qué se repetía y por qué",
    "La decisión: un shell persistente",
    "Una mejora que los clientes percibieron",
    "Del diagnóstico a producción",
    "El compromiso de una capa compartida",
    "Alcance de las mediciones",
  ]);
  await expect(cards.nth(0)).toContainText("hosts separados");
  await expect(cards.nth(0)).toContainText("repetía solicitudes a servicios");
  await expect(cards.nth(1)).toContainText("Usé Lighthouse");
  await expect(cards.nth(1)).toContainText("tareas de arranque que todos comparten");
  await expect(cards.nth(2)).toContainText(
    "Diseñé una aplicación de página única (SPA) con un shell",
  );
  await expect(cards.nth(2)).toContainText("cada módulo mantiene su propia lógica");
  await expect(cards.nth(2)).toContainText(
    "el equipo la implementó y coordiné su despliegue a producción",
  );
  const results = cards.nth(3);
  await expect(results.locator("[data-case-copy]")).toHaveCount(3);
  await expect(
    results.getByText(
      /Más del 90 % de los clientes usaba la plataforma desde un computador de escritorio/,
    ),
  ).toBeVisible();
  await expect(
    results.getByText(/Speed Index de Lighthouse bajó de unos 12 s a 4 s/),
  ).toBeVisible();
  await expect(results).toContainText("no el tiempo que tarda en completarse toda la carga");
  await expect(
    results.getByText(/Después del cambio, el primer contenido aparecía en menos de 3 s/),
  ).toBeVisible();
  await expect(results).toContainText("Los clientes notaron la mejora");
  await expect(cards.nth(4)).toContainText("Mi responsabilidad como Technical Lead");
  await expect(cards.nth(4)).toContainText("debe llegar a producción");
  await expect(cards.nth(5)).toContainText("dependencia común");
  await expect(cards.nth(5)).toContainText("acceso directo por URL");
  await expect(cards.nth(6)).toContainText("Los tiempos son aproximados");
  await expect(cards.nth(6)).toContainText(
    "El informe original de Lighthouse no acompaña este caso",
  );
  await expect(cards.nth(6)).toContainText("comparación reproducible");
  if (isMobile) {
    await link.tap();
  } else {
    // In document order the figure's link follows the header's return link.
    await page.getByRole("link", { name: /Volver al inicio/ }).focus();
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page).toHaveURL(/engineering-lab\?demo=microfrontends$/);
  await expect(page.getByRole("heading", { level: 1, name: "Engineering Lab" })).toBeFocused();
  await expect(page.getByRole("link", { name: /Microfrontends/ })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(page.getByRole("heading", { name: "El coste de navegar" })).toBeVisible();
  const pedidos = page.getByRole("button", { name: "Pedidos" });
  if (isMobile) await pedidos.tap();
  else await pedidos.press("Enter");
  await expect(page.getByRole("status")).toContainText(
    "Visita 2 · Pedidos. Diferencia de solicitudes HTTP: 2",
  );
  await page.reload();
  await expect(page).toHaveURL(/engineering-lab\?demo=microfrontends$/);
  await expect(page.getByRole("status")).toContainText("Visita 1 · Inicio");
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1, name: study })).toBeVisible();
});

test("microfrontends compare the same visits and reset", async ({ page }) => {
  await page.goto("engineering-lab");
  await page.getByRole("link", { name: /Microfrontends/ }).click();
  const status = page.getByRole("status");
  await page.getByRole("button", { name: "Pedidos" }).press("Enter");
  await page.getByRole("button", { name: "Inventario" }).click();
  await page.getByRole("button", { name: "Inventario" }).click();
  await expect(status).toContainText("Visita 3 · Inventario. Diferencia de solicitudes HTTP: 4");
  await page.getByRole("button", { name: "Reiniciar" }).click();
  await expect(status).toContainText("Visita 1 · Inicio");
});

test("circuit breaker rejects locally and probes after recovery", async ({ page }) => {
  await page.goto("engineering-lab?demo=circuit-breaker");
  const click = (name) => page.getByRole("button", { name }).click();
  const status = page.getByRole("status");
  await click("Simular caída");
  for (let i = 0; i < 3; i++) await click("Enviar solicitud");
  await expect(status).toContainText("Rechazo local");
  await click("Restablecer servicio");
  await expect(status).toContainText("Abierto");
  await click("Avanzar 5 s");
  await expect(status).toContainText("Semiabierto");
  await click("Enviar solicitud");
  await expect(status).toContainText("Cerrado");
});

test("simulated agents send a regression back before human approval", async ({ page }) => {
  await page.goto("engineering-lab?demo=agentes");
  const choose = (name) => page.getByRole("button", { name, exact: true }).click();
  await choose("Analizar ticket");
  await choose("Introducir fallo");
  await choose("Ejecutar prueba");
  await expect(page.getByRole("status")).toContainText("La prueba falla");
  await expect(page.getByRole("button", { name: "Aprobar entrega" })).toHaveCount(0);
  await choose("Corregir propuesta");
  await choose("Ejecutar prueba");
  await choose("Aprobar entrega");
  await expect(page.getByRole("status")).toContainText("Despliegue simulado completado");
  await choose("Reiniciar");
  await expect(page.getByRole("button", { name: "Analizar ticket" })).toBeVisible();
});

test("simulated agents keep keyboard focus through failure, decisions and reset", async ({
  page,
}) => {
  await page.goto("engineering-lab?demo=agentes");
  const button = (name) => page.getByRole("button", { name, exact: true });
  await button("Analizar ticket").focus();
  await page.keyboard.press("Enter");
  await expect(button("Preparar cambio")).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(button("Introducir fallo")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button("Ejecutar prueba")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button("Corregir propuesta")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button("Ejecutar prueba")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button("Aprobar entrega")).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(button("Rechazar entrega")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button("Reiniciar")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button("Analizar ticket")).toBeFocused();

  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await expect(button("Aprobar entrega")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button("Reiniciar")).toBeFocused();
});

test("editorial homepage keeps its Lab entry in the first mobile viewport and preserves the deep link", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("./");
  const intro = page.locator("#about");
  const labEntry = intro.getByRole("link", { name: "Engineering Lab" });
  await expect(labEntry).toBeInViewport({ ratio: 1 });
  await expect(intro.getByRole("list", { name: "Etapas del flujo" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Accesos principales" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Abrir navegación: Menú" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await intro.getByRole("link", { name: "Ver el flujo de agentes" }).click();
  await expect(page).toHaveURL(/engineering-lab\?demo=agentes$/);
  await expect(page.getByRole("button", { name: "Analizar ticket" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "Analizar ticket" })).toBeVisible();
});

test("skip link reaches the main landmark on home and detail, and reduced motion disables the diagram trail", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  const skip = page.getByRole("link", { name: "Saltar al contenido" });
  await page.keyboard.press("Tab");
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main", { name: "Contenido principal" })).toBeFocused();
  await page.getByRole("link", { name: "Ver el flujo de agentes" }).focus();
  const signal = page.locator(".diagram-signal");
  expect(await signal.evaluate((element) => getComputedStyle(element).animationName)).toBe("none");
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("proyectos");
  const shortcuts = page.getByRole("navigation", { name: "Accesos principales" });
  await expect(shortcuts.getByRole("link", { name: "Engineering Lab" })).toBeVisible();
  await skip.focus();
  await page.keyboard.press("Enter");
  const main = page.getByRole("main");
  await expect(main).toBeFocused();
  expect((await main.boundingBox()).y).toBeGreaterThan(0);
});

test("Observatory stage selection works with keyboard and without motion", async ({ page }) => {
  await page.goto(root);
  const panel = page.getByRole("complementary", { name: "Del ticket a la revisión humana" });
  const analysis = panel.getByRole("button", { name: "Análisis", exact: true });
  const development = panel.getByRole("button", { name: "Desarrollo", exact: true });
  await expect(analysis).toHaveAttribute("aria-pressed", "true");
  await analysis.focus();
  await page.keyboard.press("Tab");
  await expect(development).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(development).toHaveAttribute("aria-pressed", "true");
  await expect(analysis).toHaveAttribute("aria-pressed", "false");
  await expect(panel.getByRole("status")).toContainText("Desarrollo");
  await expect(panel.locator("animateMotion")).toHaveCount(0);
  await panel.getByRole("link", { name: "Ver el flujo de agentes" }).click();
  await expect(page).toHaveURL(/engineering-lab\?demo=agentes$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("Observatory traces a stage and preserves accessible enhanced navigation", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const panel = page.getByRole("complementary", { name: "Del ticket a la revisión humana" });
  await expect(panel.locator("animateMotion")).toHaveCount(0);
  await panel.getByRole("button", { name: "Revisión humana" }).click();
  await expect(panel.getByRole("button", { name: "Revisión humana" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(panel.getByRole("status")).toContainText("decide si aprueba o rechaza");
  await expect(panel.locator("animateMotion")).toHaveAttribute("dur", "840ms");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(panel.locator("animateMotion")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await panel.getByRole("link", { name: "Ver el flujo de agentes" }).click();
  await expect(page).toHaveURL(/engineering-lab\?demo=agentes$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.getByRole("button", { name: "Analizar ticket" })).toBeVisible();
});

test("Observatory at 320px keeps a direct diagram link and no horizontal overflow", async ({
  page,
  isMobile,
}) => {
  if (!isMobile) {
    await page.goto(root);
    await expect(page.getByRole("link", { name: "Explorar diagrama" })).toBeHidden();
    return;
  }
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const shortcut = page.getByRole("link", { name: "Explorar diagrama" });
  await expect(shortcut).toBeInViewport({ ratio: 1 });
  await shortcut.click();
  await expect(page).toHaveURL(/#lab-preview-title$/);
  await expect(
    page.getByRole("heading", { name: "Del ticket a la revisión humana" }),
  ).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test("route motion distinguishes entering the Lab and returning home, but never animates reduced motion", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (!document.startViewTransition) return;
    const start = document.startViewTransition.bind(document);
    window.portfolioTestTransitions = [];
    document.startViewTransition = (...args) => {
      window.portfolioTestTransitions.push(document.documentElement.dataset.portfolioRouteMotion);
      return start(...args);
    };
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const canAnimate = await page.evaluate(() => Boolean(window.portfolioTestTransitions));
  await page.getByRole("link", { name: "Ver el flujo de agentes" }).click();
  await expect(page).toHaveURL(/engineering-lab\?demo=agentes$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.getByRole("button", { name: "Analizar ticket" })).toBeVisible();
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL(/web\.github\.io\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-route-motion");
  if (canAnimate) {
    expect(await page.evaluate(() => window.portfolioTestTransitions)).toEqual([
      "outbound",
      "return",
    ]);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("link", { name: "Ver el flujo de agentes" }).click();
  await expect(page).toHaveURL(/engineering-lab\?demo=agentes$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  if (canAnimate) {
    expect(await page.evaluate(() => window.portfolioTestTransitions)).toHaveLength(2);
  }
});

test("section shortcuts land below the masthead with focus, browser history, and native scrolling", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  await page.evaluate(() => {
    window.portfolioTestScrollPositions = [];
    window.addEventListener("scroll", () => window.portfolioTestScrollPositions.push(scrollY), {
      passive: true,
    });
  });
  const menu = page.getByRole("button", { name: "Abrir navegación: Menú" });
  await menu.click();
  await page.getByRole("link", { name: "Principios" }).click();
  await expect(page).toHaveURL(/#principles$/);
  await expect(page.locator("#principles")).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  const getLandingTop = () =>
    page.locator("#principles").evaluate((el) => el.getBoundingClientRect().top);
  await expect.poll(getLandingTop).toBeGreaterThanOrEqual(88);
  await expect.poll(getLandingTop).toBeLessThanOrEqual(92);
  const scrollSamples = await page.evaluate(() => ({
    end: scrollY,
    steps: window.portfolioTestScrollPositions,
  }));
  expect(scrollSamples.steps.some((y) => y > 1 && y < scrollSamples.end - 12)).toBe(true);
  const progress = await page.evaluate(() =>
    CSS.supports("animation-timeline", "scroll()")
      ? getComputedStyle(document.querySelector(".site-masthead"), "::before").animationName
      : null,
  );
  if (progress !== null) expect(progress).toBe("cinema-progress");
  await page.goBack();
  await expect(page).toHaveURL(/web\.github\.io\/$/);
});

test("the primary case and diagram shortcut fit fully at 320px with a broader system font", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  await page.addStyleTag({
    content: "#about, #about * { font-family: 'DejaVu Sans', system-ui, sans-serif !important; }",
  });
  const intro = page.locator("#about");
  for (const name of ["Ver caso real", "Explorar diagrama"]) {
    const action = intro.getByRole("link", { name });
    await expect(action).toBeInViewport({ ratio: 1 });
    const bounds = await action.boundingBox();
    expect(bounds.height).toBeGreaterThanOrEqual(44);
    expect(bounds.y + bounds.height).toBeLessThan(520);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

async function beginPrinciplesJump(page) {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.initialJumpWheels = [];
    addEventListener(
      "wheel",
      (event) => {
        window.initialJumpWheels.push({
          y: scrollY,
          trusted: event.isTrusted,
          delta: event.deltaY,
          targetAhead: document.getElementById("principles").getBoundingClientRect().top,
        });
      },
      { capture: true, passive: true },
    );
  });
  await page.goto(root);
  await page.getByRole("button", { name: "Abrir navegación: Menú" }).click();
  await page.mouse.move(40, 200);
  await page.getByRole("link", { name: "Principios" }).focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => document.activeElement.id === "principles" && scrollY > 3);
}

test("a real wheel gesture interrupts an explicit smooth jump without blocking the next wheel", async ({
  page,
}) => {
  await beginPrinciplesJump(page);
  await page.mouse.wheel(0, -700);
  await expect.poll(() => page.evaluate(() => window.initialJumpWheels.length)).toBe(1);
  const first = await page.evaluate(() => window.initialJumpWheels[0]);
  expect(first.trusted).toBe(true);
  expect(first.delta).toBeLessThan(0);
  expect(first.y).toBeGreaterThan(0);
  expect(first.targetAhead).toBeGreaterThan(900);
  await page.waitForTimeout(700);
  const stoppedY = await page.evaluate(() => scrollY);
  expect(stoppedY).toBeLessThanOrEqual(first.y + 48);
  expect((await page.locator("#principles").boundingBox()).y).toBeGreaterThan(800);
  await page.mouse.wheel(0, 140);
  await expect.poll(() => page.evaluate(() => window.initialJumpWheels.length)).toBe(2);
  const next = await page.evaluate(() => window.initialJumpWheels[1]);
  expect(next.trusted).toBe(true);
  expect(next.delta).toBeGreaterThan(0);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(stoppedY + 20);
  await expect(page.locator("#principles")).toBeFocused();
});

async function holdPrinciplesJump(page, heldY) {
  await page.addInitScript((heldY) => {
    const nativeScrollTo = window.scrollTo.bind(window);
    const nativeScrollIntoView = HTMLElement.prototype.scrollIntoView;
    window.controlledJump = { requested: [], interrupted: [], observed: [] };

    HTMLElement.prototype.scrollIntoView = function (options) {
      if (this.id === "principles" && options?.behavior === "smooth") {
        window.controlledJump.requested.push({ behavior: options.behavior, target: this.id });
        // Hold the application in the requested phase without relying on native
        // animation speed or the latency of the trusted wheel dispatch.
        nativeScrollTo({ top: heldY, left: scrollX, behavior: "instant" });
        return;
      }
      nativeScrollIntoView.call(this, options);
    };
    window.scrollTo = function (options, ...rest) {
      if (window.controlledJump.observed.length === 1 && options?.behavior === "instant") {
        window.controlledJump.interrupted.push({ top: options.top, left: options.left });
      }
      nativeScrollTo(options, ...rest);
    };

    addEventListener(
      "wheel",
      (event) => {
        const delivered = {
          trusted: event.isTrusted,
          y: scrollY,
          x: scrollX,
          delta: event.deltaY,
          defaultPrevented: null,
        };
        window.controlledJump.observed.push(delivered);
        // After propagation, read whether any app handler swallowed this input.
        setTimeout(() => {
          delivered.defaultPrevented = event.defaultPrevented;
        }, 0);
      },
      { capture: true, passive: true },
    );
  }, heldY);

  await beginPrinciplesJump(page);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(heldY);
  const requested = await page.evaluate(() => window.controlledJump.requested);
  expect(requested).toEqual([{ behavior: "smooth", target: "principles" }]);
}

async function expectTrustedWheelToInterruptHeldJump(page, heldY, delta) {
  await page.mouse.wheel(0, delta);

  await expect
    .poll(() => page.evaluate(() => window.controlledJump.observed[0]?.defaultPrevented))
    .toBe(false);
  const { observed, interrupted } = await page.evaluate(() => window.controlledJump);
  expect(observed).toHaveLength(1);
  const [event] = observed;
  expect(event).toMatchObject({ trusted: true, defaultPrevented: false });
  // Input may be applied by Chromium's compositor before the passive capture
  // callback. Use the position at actual trusted delivery, not a pre-wheel y.
  expect(event.y).toBeLessThanOrEqual(heldY);
  expect(event.delta).toBeLessThan(0);
  expect(interrupted).toEqual([{ top: event.y, left: event.x }]);
  await expect(page.locator("#principles")).toBeFocused();
}

test("trusted wheel releases an explicit jump at its controlled initial position", async ({
  page,
}) => {
  await holdPrinciplesJump(page, 70);
  await expectTrustedWheelToInterruptHeldJump(page, 70, -700);
});

test("Observatory depth follows scroll on desktop, resets, and keeps selection usable", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const readTranslate = (selectors) =>
    page.evaluate(
      (items) =>
        items.map((selector) => {
          const value = getComputedStyle(document.querySelector(selector)).transform;
          return value === "none" ? 0 : new DOMMatrixReadOnly(value).m42;
        }),
      selectors,
    );
  const planes = [".plane-depth-back", ".plane-depth-front"];
  const cap = ['.station[data-active="true"] .station-cap'];
  await expect.poll(() => readTranslate(planes)).toEqual([0, 0]);
  const supported = await page.evaluate(() => CSS.supports("animation-timeline", "view()"));
  await page.locator(".observatory-visual").evaluate((visual) => {
    const rect = visual.getBoundingClientRect();
    window.scrollTo({ top: scrollY + rect.top + rect.height * 0.52, behavior: "instant" });
  });
  if (supported && !isMobile) {
    await expect
      .poll(async () => {
        const [back, front] = await readTranslate(planes);
        return back > 4 && back <= 12 && front < -3 && front >= -9;
      })
      .toBe(true);
  } else {
    await expect.poll(() => readTranslate(planes)).toEqual([0, 0]);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect.poll(() => readTranslate(planes)).toEqual([0, 0]);

  const panel = page.getByRole("complementary", { name: "Del ticket a la revisión humana" });
  const quality = panel.getByRole("button", { name: "Calidad", exact: true });
  await quality.focus();
  await page.keyboard.press("Enter");
  await expect(quality).toBeFocused();
  await expect(quality).toHaveAttribute("aria-pressed", "true");
  await expect(panel.getByRole("status")).toContainText("Calidad");
  await expect.poll(() => readTranslate(cap)).toEqual([-4]);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => readTranslate([...planes, ...cap])).toEqual([0, 0, 0]);
  await expect(quality).toHaveAttribute("aria-pressed", "true");
  await expect(panel.getByRole("status")).toContainText("Calidad");
  await expect(panel.getByRole("link", { name: "Ver el flujo de agentes" })).toBeVisible();
});

test("Continuidad de señal builds real scenes from home to career, lab, and back", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.cinemaJourney = [];
    if (!document.startViewTransition) return;
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (...args) => {
      const transition = start(...args);
      transition.ready
        .then(() => {
          const root = document.documentElement;
          window.cinemaJourney.push({
            direction: root.dataset.portfolioRouteMotion,
            incoming: getComputedStyle(root, "::view-transition-new(root)").animationName,
            clip: getComputedStyle(root, "::view-transition-new(root)").clipPath,
            outgoing: getComputedStyle(root, "::view-transition-old(root)").animationName,
            outgoingFrames: document
              .getAnimations()
              .find((animation) => animation.animationName === "cinema-exit")
              ?.effect?.getKeyframes()
              .map(({ transform, opacity }) => ({ transform, opacity })),
          });
        })
        .catch(() => {});
      return transition;
    };
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const supported = await page.evaluate(() => typeof document.startViewTransition === "function");
  const masthead = page.getByRole("banner");
  const careerLink = page
    .locator(".cinema-home")
    .getByRole("link", { name: "Conocer mi evolución profesional", exact: true });
  await careerLink.click();
  await expect(page).toHaveURL(/evolucion-profesional$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.locator('[data-cinema-scene="career"]')).toBeVisible();
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-route-motion");

  await masthead.getByRole("button", { name: "Abrir navegación: Menú" }).click();
  await masthead
    .getByRole("navigation", { name: "Navegación principal" })
    .getByRole("link", { name: "Engineering Lab" })
    .click();
  await expect(page).toHaveURL(/engineering-lab$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.locator('[data-cinema-scene="lab"]')).toBeVisible();
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-route-motion");

  await masthead.getByRole("link", { name: /Ariel Aguilar/ }).click();
  await expect(page).toHaveURL(/web\.github\.io\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-route-motion");
  if (supported) {
    const journey = await page.evaluate(() => window.cinemaJourney);
    expect(journey).toHaveLength(3);
    expect(journey.map(({ direction }) => direction)).toEqual(["outbound", "outbound", "return"]);
    expect(journey[0].clip).toMatch(/polygon\(0(px|%) /);
    expect(journey[2].clip).toMatch(/polygon\(100% /);
    for (const scene of journey) {
      expect(scene.incoming).toBe("cinema-destination");
      expect(scene.outgoing).toBe("cinema-exit");
      expect(scene.outgoingFrames).toEqual([
        { transform: "none", opacity: "1" },
        { transform: "none", opacity: "1" },
      ]);
      expect(scene.clip).toContain("polygon(");
    }
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await careerLink.click();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-route-motion");
  if (supported) expect(await page.evaluate(() => window.cinemaJourney)).toHaveLength(3);
});

test("Career and Lab retain a native masthead reading rail beyond the header", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const rail = () =>
    page.evaluate(() => {
      const masthead = document.querySelector(".site-masthead");
      const props = getComputedStyle(masthead, "::before");
      return {
        animation: props.animationName,
        progress: props.transform === "none" ? 0 : new DOMMatrixReadOnly(props.transform).m11,
        top: masthead.getBoundingClientRect().top,
      };
    });
  for (const route of ["evolucion-profesional", "engineering-lab"]) {
    await page.goto(route);
    await expect(page.locator("[data-cinema-content]")).toBeVisible();
    if (await page.evaluate(() => CSS.supports("animation-timeline", "scroll()"))) {
      await expect.poll(async () => (await rail()).animation).toBe("cinema-progress");
      const initial = (await rail()).progress;
      await page.evaluate(() => window.scrollTo({ top: 540, behavior: "instant" }));
      await expect.poll(async () => (await rail()).progress).toBeGreaterThan(initial + 0.05);
      expect((await rail()).top).toBe(0);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    expect((await rail()).animation).toBe("none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
});

test("editorial titles write once on all direct routes and keep wrapped geometry", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.addInitScript(() => {
    window.editorialSample = null;
    document.addEventListener("animationstart", (event) => {
      if (event.animationName !== "editorial-glyph" || window.editorialSample) return;
      const heading = event.target.closest("[data-editorial-heading]");
      const hidden = Array.from(heading.querySelectorAll(".editorial-glyph")).filter(
        (glyph) => getComputedStyle(glyph).opacity === "0",
      ).length;
      const { height, width } = heading.getBoundingClientRect();
      window.editorialSample = { hidden, height, width };
    });
  });
  const routes = [
    ["./", homeHeroHeading, 2],
    ["evolucion-profesional", career, 1],
    ["casos/evolucion-spa", study, 1],
    ["arquitectura", "Arquitectura", 1],
    ["proyectos", "Proyectos", 1],
    ["engineering-lab", "Engineering Lab", 1],
    ["playground", "Playground", 1],
    ["ai-engineering", "AI Engineering", 1],
    ["articulos", "Artículos", 1],
    ["pagina-sin-ruta", "Página no encontrada", 1],
  ];
  for (const [route, title, level] of routes) {
    await page.goto(route);
    const heading = page.getByRole("heading", { name: title, level, exact: true });
    await expect(heading).toHaveCount(1);
    await expect(page.locator("[data-editorial-heading]")).toHaveCount(1);
    await expect(heading).toHaveText(title);
    await expect(heading).toHaveAttribute("data-editorial-heading", "ready");
    const sample = await page.evaluate(() => window.editorialSample);
    expect(sample.hidden).toBeGreaterThan(0);
    const { width, height } = await heading.boundingBox();
    expect(width).toBeCloseTo(sample.width);
    expect(height).toBeCloseTo(sample.height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  }
  await page.goto("engineering-lab");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAttribute(
    "data-editorial-heading",
    "ready",
  );
  await page.reload();
  await expect(page.getByRole("heading", { level: 1 })).toHaveAttribute(
    "data-editorial-heading",
    "ready",
  );
  expect(await page.evaluate(() => window.editorialSample.hidden)).toBeGreaterThan(0);
});

test("menu press is independent of the new route's writing and demo selection does not restart it", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.editorialMenu = [];
    const native = document.startViewTransition?.bind(document);
    if (!native) return;
    document.startViewTransition = (...args) => {
      const pick = document.querySelector("[data-cinema-picked]")?.textContent.trim();
      const transition = native(...args);
      transition.ready
        .then(() => {
          window.editorialMenu.push({
            pick,
            effect: getComputedStyle(
              document.documentElement,
              "::view-transition-old(cinema-selection)",
            ).animationName,
          });
        })
        .catch(() => {});
      return transition;
    };
  });
  await page.goto(root);
  const button = page.getByRole("button", { name: "Abrir navegación: Menú" });
  const menu = page.getByRole("navigation", { name: "Navegación principal" });
  if (isMobile) await button.tap();
  else {
    await button.focus();
    await page.keyboard.press("Enter");
  }
  await expect(menu).toBeVisible();
  expect(await menu.evaluate((element) => getComputedStyle(element).animationName)).toBe(
    "editorial-menu-open",
  );
  const labLink = menu.getByRole("link", { name: "Engineering Lab" });
  if (isMobile) await labLink.tap();
  else {
    await labLink.focus();
    await page.keyboard.press("Enter");
  }
  await expect(page).toHaveURL(/engineering-lab$/);
  const heading = page.getByRole("heading", { name: "Engineering Lab", level: 1 });
  await expect(heading).toBeFocused();
  await expect(heading).toHaveAttribute("data-editorial-heading", "writing");
  if (await page.evaluate(() => typeof document.startViewTransition === "function")) {
    await expect
      .poll(() => page.evaluate(() => window.editorialMenu))
      .toEqual([{ pick: "Engineering Lab", effect: "cinema-note" }]);
  }
  await expect(page.locator("[data-cinema-picked]")).toHaveCount(0);
  await expect(heading).toHaveAttribute("data-editorial-heading", "ready");
  await page.getByRole("link", { name: /Flujo de agentes/ }).click();
  await expect(page).toHaveURL(/engineering-lab\?demo=agentes$/);
  await expect(heading).toHaveAttribute("data-editorial-heading", "ready");
  await page.goBack();
  await expect(page).toHaveURL(/engineering-lab$/);
  await expect(heading).toHaveAttribute("data-editorial-heading", "ready");
});

test("reduced motion completes editorial titles and full text stays accessible without native route effects", async ({
  page,
}) => {
  await page.addInitScript(() => {
    document.startViewTransition = undefined;
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("casos/evolucion-spa");
  const heading = page.getByRole("heading", { name: study, level: 1 });
  await expect(heading).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(heading).toHaveAttribute("data-editorial-heading", "ready");
  await expect(heading.locator(".editorial-glyph").first()).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(heading).toHaveAttribute("data-editorial-heading", "ready");
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL(/web\.github\.io\/$/);
  await expect(page.getByRole("heading", { name: "Ariel Aguilar", level: 1 })).toBeFocused();
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-route-motion");
});

test("short chapter labels decode through two visual strings without changing accessible text", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.editorialDecoding = [];
    document.addEventListener("animationstart", (event) => {
      if (event.animationName !== "editorial-chapter-mask") return;
      const element = event.target;
      const chapter = element.closest("[data-editorial-chapter]");
      const rect = chapter.querySelector(".editorial-chapter-final").getBoundingClientRect();
      window.editorialDecoding.push({
        visual: element.textContent,
        semantic: chapter.querySelector(".editorial-chapter-final").textContent,
        ariaHidden: element.closest(".editorial-chapter-masks").getAttribute("aria-hidden"),
        width: rect.width,
      });
    });
  });
  await page.goto("evolucion-profesional");
  const chapter = page.locator("[data-editorial-chapter]");
  await expect(chapter).toHaveAttribute("data-editorial-chapter", "ready");
  await expect(chapter).toHaveText("Trayectoria");
  await expect(chapter.locator(".editorial-chapter-masks")).toHaveCount(0);
  const frames = await page.evaluate(() => window.editorialDecoding);
  expect(frames).toHaveLength(2);
  expect(frames[0].visual).not.toBe(frames[1].visual);
  expect(frames.every((frame) => frame.visual !== frame.semantic)).toBe(true);
  expect(
    frames.every((frame) => frame.semantic === "Trayectoria" && frame.ariaHidden === "true"),
  ).toBe(true);
  expect(frames[0].width).toBe(frames[1].width);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("engineering-lab");
  await expect(chapter).toHaveAttribute("data-editorial-chapter", "ready");
  await expect(chapter).toHaveText("Portafolio");
  await expect(chapter.locator(".editorial-chapter-masks")).toHaveCount(0);
  expect(await page.evaluate(() => window.editorialDecoding)).toEqual([]);
  await page.getByRole("link", { name: /Flujo de agentes/ }).click();
  await expect(chapter).toHaveText("Portafolio");
  expect(await page.evaluate(() => window.editorialDecoding)).toEqual([]);
});

test("a trusted wheel still interrupts mid-jump after an unrelated scrollend", async ({ page }) => {
  const heldY = 580;
  await holdPrinciplesJump(page, heldY);
  const witness = await page.evaluate(() => {
    const target = document.getElementById("principles");
    const scroller = document.scrollingElement;
    const margin = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const padding = Number.parseFloat(getComputedStyle(scroller).scrollPaddingTop) || 0;
    const distance = target.getBoundingClientRect().top - margin - padding;
    const event = new Event("scrollend");
    document.dispatchEvent(event);
    return { y: scrollY, distance, viewport: innerHeight, trusted: event.isTrusted };
  });
  // An unrelated completion occurs well before the requested landing, not
  // when one runner happens to deliver the wheel within a scrollY window.
  expect(witness.y).toBe(heldY);
  expect(witness.distance).toBeGreaterThan(witness.viewport);
  expect(witness.trusted).toBe(false);
  await expectTrustedWheelToInterruptHeldJump(page, heldY, -1200);
});

test("Planos de decisión keeps interactive hitboxes stable during pointer or touch feedback", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const action = page.locator("#about").getByRole("link", { name: "Ver caso real", exact: true });
  const visual = action.locator(".decision-hit-art");
  await expect(action).toHaveAttribute("data-decision-pointer", "magnet");
  if (!isMobile) {
    // A desktop CTA can start below the fold; deliver a real hover to its visible hitbox.
    await action.scrollIntoViewIfNeeded();
    await expect(action).toBeInViewport({ ratio: 1 });
    const hitbox = () =>
      action.evaluate((el) => {
        const { x, y, width, height } = el.getBoundingClientRect();
        return { x: x + scrollX, y: y + scrollY, width, height };
      });
    const before = await hitbox();
    await action.hover({ position: { x: before.width * 0.91, y: before.height * 0.69 } });
    await expect(action).toHaveAttribute("data-decision-over", "");
    await expect
      .poll(() =>
        visual.evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).m41),
      )
      .toBeGreaterThan(2);
    expect(await hitbox()).toEqual(before);
  } else {
    await action.tap();
  }
  if (!isMobile) {
    await action.focus();
    await page.keyboard.press("Enter");
  }
  await expect(page).toHaveURL(/casos\/evolucion-spa$/);
  await expect(page.getByRole("heading", { level: 1, name: study })).toBeFocused();

  // The magnetic action now opens the real case. Reach the Lab separately so
  // its actionable experiment cards retain their independent feedback proof.
  await page.getByRole("button", { name: "Abrir navegación: Menú" }).click();
  await page
    .getByRole("navigation", { name: "Navegación principal" })
    .getByRole("link", { name: "Engineering Lab", exact: true })
    .click();
  await expect(page).toHaveURL(/engineering-lab$/);
  await expect(page.getByRole("heading", { level: 1, name: "Engineering Lab" })).toBeFocused();
  const card = page.getByRole("link", { name: /Flujo de agentes/ });
  await expect(card).toHaveAttribute("data-decision-pointer", "card");
  if (!isMobile) {
    await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-route-motion");
    await page.mouse.move(16, 90);
    await card.scrollIntoViewIfNeeded();
    await expect(card).toBeInViewport({ ratio: 1 });
    const cardHitbox = () =>
      card.evaluate((element) => {
        const { x, y, width, height } = element.getBoundingClientRect();
        return { x: x + scrollX, y: y + scrollY, width, height };
      });
    const rect = await cardHitbox();
    await card.hover({ position: { x: rect.width * 0.88, y: rect.height * 0.68 } });
    await expect(card).toHaveAttribute("data-decision-over", "");
    await expect
      .poll(() =>
        card.locator(".decision-hit-art").evaluate((el) => getComputedStyle(el).transform),
      )
      .toContain("matrix3d(");
    expect(await cardHitbox()).toEqual(rect);
  } else {
    await card.tap();
  }
  if (!isMobile) await card.click();
  await expect(page).toHaveURL(/engineering-lab\?demo=agentes$/);
  await expect(card).toHaveAttribute("aria-current", "page");

  // Reduced motion leaves the same real targets and removes the optional depth.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("[data-decision-over]")).toHaveCount(0);
  expect(
    await card.locator(".decision-hit-art").evaluate((el) => getComputedStyle(el).transform),
  ).toBe("none");
  await expect(card).toHaveAttribute("aria-current", "page");
});

test("Career uses the real existing photo and independent scroll-linked depth planes", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("evolucion-profesional");
  const media = page.locator(".decision-scene-media");
  await expect(media).toBeVisible();
  const mediaSource = await media.evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(mediaSource).toContain("career-evolution-hero.jpg");
  expect((await request.get(root + "images/career-evolution-hero.jpg")).ok()).toBe(true);
  const stage = page.locator("[data-cinema-scene='career']");
  const transforms = () =>
    stage.evaluate((el) => {
      const field = el.querySelector(".decision-space");
      const photo = el.querySelector(".decision-scene-media");
      const values = [
        getComputedStyle(field, "::before"),
        getComputedStyle(field, "::after"),
        getComputedStyle(photo),
      ];
      return values.map(({ transform }) =>
        transform === "none" ? 0 : new DOMMatrixReadOnly(transform).m42,
      );
    });
  const supported = await page.evaluate(() => CSS.supports("animation-timeline", "view()"));
  await expect.poll(transforms).toEqual([0, 0, 0]);
  await stage.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    window.scrollTo({ top: scrollY + rect.top + rect.height * 0.42, behavior: "instant" });
  });
  if (supported) {
    await expect
      .poll(async () => {
        const [texture, accent, photo] = await transforms();
        return (
          texture > 2 &&
          texture <= 8 &&
          accent > texture &&
          accent <= 30 &&
          photo < -3 &&
          photo >= -20
        );
      })
      .toBe(true);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(transforms).toEqual([0, 0, 0]);
  await expect(page.getByRole("heading", { name: career, level: 1 })).toBeVisible();
  await expect(media).toBeVisible();
});

test("editorial cards reveal progressively without becoming controls", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.cardEntrances = 0;
    document.addEventListener("animationstart", (event) => {
      if (event.animationName === "decision-card-appear") window.cardEntrances++;
    });
  });
  await page.goto("evolucion-profesional");
  await page.evaluate(() => document.fonts.ready);
  const card = page.locator('[data-card-reveal="info"]').last();
  await expect(card).toBeAttached();
  await expect(card.getByRole("link")).toHaveCount(0);
  await expect(card.getByRole("button")).toHaveCount(0);
  expect(await card.getAttribute("tabindex")).toBeNull();
  const sample = (edge) =>
    card.evaluate(async (el, edge) => {
      window.scrollBy(0, el.getBoundingClientRect().top - window.innerHeight * edge);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const style = getComputedStyle(el);
      const { height, width } = el.getBoundingClientRect();
      return {
        opacity: Number(style.opacity),
        effect: style.animationName,
        clip: style.clipPath,
        transform: style.transform,
        radius: style.borderRadius,
        height,
        width,
      };
    }, edge);
  const pending = await sample(0.94);
  const geometry = {
    clip: "none",
    transform: "none",
    radius: pending.radius,
    height: pending.height,
    width: pending.width,
  };
  expect(pending).toMatchObject({ ...geometry, effect: "none", opacity: 0.88 });
  await sample(0.7);
  await expect(card).toHaveAttribute("data-reveal-state", "entered");
  const enters = await card.evaluate((el) =>
    el
      .getAnimations()
      .find((a) => a.animationName === "decision-card-appear")
      ?.effect.getKeyframes()
      .map((k) => k.opacity),
  );
  expect(enters).toEqual(["0.88", "1"]);
  await expect.poll(async () => await sample(0.4)).toMatchObject({ ...geometry, opacity: 1 });
  const count = await page.evaluate(() => window.cardEntrances);
  await sample(0.94);
  await sample(0.7);
  expect(await page.evaluate(() => window.cardEntrances)).toBe(count);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(async () => (await sample(0.94)).effect).toBe("none");
  const staticCard = await sample(0.94);
  expect(staticCard).toMatchObject({
    clip: "none",
    transform: "none",
    effect: "none",
    opacity: 1,
    radius: geometry.radius,
    width: geometry.width,
  });
  expect(await sample(0.4)).toEqual(staticCard);
});

test("a featured case pays back touch or keyboard without moving its link", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  const card = page.locator("#case-study").getByRole("link", { name: /Ver caso de evolución/ });
  await card.scrollIntoViewIfNeeded();
  await page.locator("#case-study img").evaluate((image) => image.decode());
  const layoutBox = () =>
    card.evaluate((element) => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return { x: x + scrollX, y: y + scrollY, width, height };
    });
  const before = await layoutBox();
  await expect(card).toHaveAttribute("data-decision-pointer", "card");
  if (isMobile) {
    await card.tap();
  } else {
    await card.evaluate((element) => element.focus({ preventScroll: true }));
    await expect(card).toBeFocused();
    expect(await layoutBox()).toEqual(before);
    expect(await card.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
    await page.keyboard.press("Enter");
  }
  await expect(page).toHaveURL(/casos\/evolucion-spa$/);
});

test("editorial section copy rises without hiding text or moving section anchors", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const section = page.locator("#principles");
  const heading = section.getByRole("heading", { name: "Principios de ingeniería" });
  const sample = (edge) =>
    section.evaluate(async (el, edge) => {
      const h = el.querySelector("h2");
      scrollBy(0, h.getBoundingClientRect().top - innerHeight * edge);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const style = getComputedStyle(h);
      const p = getComputedStyle(el.querySelector("h2 + p"));
      return {
        opacity: +style.opacity,
        y: new DOMMatrixReadOnly(style.transform).m42,
        headingMotion: style.animationName,
        introMotion: p.animationName,
        anchor: getComputedStyle(el).transform,
      };
    }, edge);
  const entering = await sample(0.9);
  expect(entering.headingMotion).toBe("cinema-section-rise");
  const intro = section.locator("h2 + p");
  await intro.evaluate((el) => scrollBy(0, el.getBoundingClientRect().top - innerHeight * 0.65));
  await expect(intro).toHaveAttribute("data-reveal-state", "entered");
  expect(await intro.evaluate((el) => getComputedStyle(el).animationName)).toBe(
    "decision-highlight-enter",
  );
  expect(entering.opacity).toBeGreaterThan(0.85);
  expect(entering.y).toBeGreaterThan(4);
  expect(entering.anchor).toBe("none");
  await expect(heading).toBeVisible();
  await expect.poll(async () => (await sample(0.54)).y).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(async () => (await sample(0.9)).headingMotion).toBe("none");
});

test("Home menu stages Career without a wipe, while preserving focus and other routes", async ({
  page,
  isMobile,
}) => {
  await page.addInitScript(() => {
    const start = document.startViewTransition?.bind(document);
    window.careerPhases = [];
    if (!start) return;
    document.startViewTransition = (...args) => {
      const transition = start(...args);
      void transition.ready
        .then(() => {
          const root = document.documentElement;
          const scene = document.querySelector('[data-cinema-scene="career"]');
          const title = scene?.querySelector("h1");
          const lead = scene?.querySelector("[data-cinema-lead]");
          const photo = scene?.querySelector(".decision-scene-media");
          window.careerPhases.push({
            special: root.hasAttribute("data-career-entry"),
            outgoing: getComputedStyle(root, "::view-transition-old(root)").animationName,
            incoming: getComputedStyle(root, "::view-transition-new(root)").animationName,
            clip: getComputedStyle(root, "::view-transition-new(root)").clipPath,
            masthead: getComputedStyle(root, "::view-transition-new(cinema-masthead)")
              .animationName,
            title: title?.getAttribute("aria-label"),
            glyphs: title?.querySelectorAll(".editorial-glyph").length,
            atStart:
              title &&
              Array.from(title.querySelectorAll(".editorial-glyph")).filter(
                (glyph) => getComputedStyle(glyph).opacity === "0",
              ).length,
            lead: lead && getComputedStyle(lead).animationDelay,
            leadAnimation: lead && getComputedStyle(lead).animationName,
            photo: photo && getComputedStyle(photo).animationDelay,
            written: title?.dataset.editorialHeading,
            focused: title === document.activeElement,
          });
        })
        .catch(() => {});
      return transition;
    };
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const menu = page.getByRole("button", { name: "Abrir navegación: Menú" });
  await menu.click();
  const career = page.locator("#main-navigation a[href$='/evolucion-profesional']");
  if (isMobile) await career.tap();
  else {
    await career.focus();
    await page.keyboard.press("Enter");
  }
  await expect(page).toHaveURL(/evolucion-profesional$/);
  await expect(page.getByRole("heading", { name: "Mi evolución profesional" })).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.careerPhases.length)).toBe(1);
  const phase = await page.evaluate(() => window.careerPhases[0]);
  expect(phase).toMatchObject({
    special: true,
    outgoing: "career-recede",
    incoming: "career-field",
    clip: "none",
    masthead: "none",
    title: "Mi evolución profesional",
    glyphs: 22,
    lead: "0.155s",
    leadAnimation: "editorial-lead",
    photo: "0.225s",
    written: "writing",
    focused: true,
  });
  expect(phase.atStart).toBeGreaterThan(12);
  await expect(page.locator("html")).not.toHaveAttribute("data-career-entry");
  await page
    .getByRole("banner")
    .getByRole("link", { name: /Ariel Aguilar/ })
    .click();
  await expect(page).toHaveURL(/web\.github\.io\/$/);
  await expect.poll(() => page.evaluate(() => window.careerPhases.length)).toBe(2);
  expect(await page.evaluate(() => window.careerPhases[1])).toMatchObject({
    special: false,
    incoming: "cinema-destination",
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await menu.click();
  await career.click();
  await expect(page.getByRole("heading", { name: "Mi evolución profesional" })).toBeFocused();
  await expect(page.locator("html")).not.toHaveAttribute("data-career-entry");
  expect(await page.evaluate(() => window.careerPhases.length)).toBe(2);
});

test("each main title types and its introduction rises independently", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.leadArrivals = [];
    document.addEventListener("animationstart", (event) => {
      if (event.animationName !== "editorial-lead") return;
      const title = event.target.parentElement.querySelector("[data-editorial-heading]");
      const glyphs = Array.from(title.querySelectorAll(".editorial-glyph"));
      const { transform, clipPath, opacity, height } = getComputedStyle(event.target);
      const animation = event.target
        .getAnimations()
        .find((item) => item.animationName === event.animationName);
      const initial = animation?.effect?.getKeyframes().find((frame) => frame.computedOffset === 0);
      window.leadArrivals.push({
        startOpacity: Number(initial?.opacity),
        title: title.getAttribute("aria-label"),
        visible: glyphs.filter((glyph) => getComputedStyle(glyph).opacity === "1").length,
        total: glyphs.length,
        offset: new DOMMatrixReadOnly(transform).m42,
        clip: clipPath,
        opacity: Number(opacity),
        // Compare the exact layout height, not the floating-point transformed rectangle.
        height,
      });
    });
  });
  await page.goto(root);
  const menu = page.getByRole("button", { name: "Abrir navegación: Menú" });
  async function select(path) {
    await menu.click();
    const link = page.locator(`#main-navigation a[href$="/${path}"]`);
    if (isMobile) await link.tap();
    else {
      await link.focus();
      await page.keyboard.press("Enter");
    }
  }
  async function verify(title, level = 1) {
    const heading = page.getByRole("heading", { name: title, level, exact: true });
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(heading).toHaveText(title);
    await expect(heading).toHaveAttribute("data-editorial-heading", "writing");
    await expect
      .poll(() =>
        page.evaluate(
          (name) => window.leadArrivals.filter((entry) => entry.title === name).length,
          title,
        ),
      )
      .toBe(1);
    const proof = await page.evaluate(
      (name) => window.leadArrivals.find((entry) => entry.title === name),
      title,
    );
    expect(proof.visible).toBeLessThan(proof.total / 2);
    expect(proof.visible).toBeLessThan(proof.total);
    expect(proof.offset).toBeGreaterThan(0);
    expect(proof.clip).toBe("none");
    // The event can arrive after the first rendered frame. Assert the initial
    // opacity on the actual animation, while the live sample still proves motion.
    expect(proof.startOpacity).toBeLessThan(0.94);
    expect(proof.opacity).toBeLessThan(1);
    const paragraph = heading.locator("..").locator("[data-editorial-lead]");
    await expect
      .poll(() =>
        paragraph.evaluate((el) => ({
          opacity: Number(getComputedStyle(el).opacity),
          height: getComputedStyle(el).height,
          clip: getComputedStyle(el).clipPath,
        })),
      )
      .toEqual({ opacity: 1, height: proof.height, clip: "none" });
    await expect(heading).toHaveAttribute("data-editorial-heading", "ready");
    return heading;
  }
  const homeTitle = homeHeroHeading;
  await verify(homeTitle, 2);
  for (const [path, title] of [
    ["arquitectura", "Arquitectura"],
    ["proyectos", "Proyectos"],
    ["engineering-lab", "Engineering Lab"],
    ["playground", "Playground"],
    ["ai-engineering", "AI Engineering"],
    ["articulos", "Artículos"],
  ]) {
    await select(path);
    await expect(page).toHaveURL(new RegExp(`/${path}$`));
    const heading = await verify(title);
    await expect(heading).toBeFocused();
    if (path === "engineering-lab") {
      await page.getByRole("link", { name: /Flujo de agentes/ }).click();
      await expect(page).toHaveURL(/demo=agentes$/);
      await expect(heading).toHaveAttribute("data-editorial-heading", "ready");
      expect(
        await page.evaluate(
          () => window.leadArrivals.filter((entry) => entry.title === "Engineering Lab").length,
        ),
      ).toBe(1);
    }
  }
  await page.goto("arquitectura");
  await page.getByRole("link", { name: /Ver caso de evolución/ }).click();
  await expect(await verify(study)).toBeFocused();

  await page.evaluate(() => {
    document.startViewTransition = undefined;
  });
  await select("proyectos");
  await expect(await verify("Proyectos")).toBeFocused();
  await expect(page.locator("html")).not.toHaveAttribute("data-portfolio-route-motion");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("articulos");
  await expect(page.getByRole("heading", { name: "Artículos", level: 1 })).toHaveAttribute(
    "data-editorial-heading",
    "ready",
  );
  expect(
    await page
      .locator("[data-editorial-lead]")
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none");
});

test("case images and selected reading blocks rise in the viewport without shifting anchors", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("casos/evolucion-spa");
  const media = page.locator(".decision-media-frame > img");
  const highlight = page.locator("[data-case-copy]").first();
  const sample = (target, at) =>
    target.evaluate(async (element, edge) => {
      scrollBy(0, element.getBoundingClientRect().top - innerHeight * edge);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const style = getComputedStyle(element);
      return {
        mode: style.animationName,
        dy: new DOMMatrixReadOnly(style.transform).m42,
        clipping: style.clipPath,
        parent: getComputedStyle(element.parentElement).transform,
      };
    }, at);
  for (const [target, mode] of [
    [media, "decision-image-enter"],
    [highlight, "case-reading-copy-enter"],
  ]) {
    const entering = await sample(target, mode === "decision-image-enter" ? 0.94 : 0.7);
    expect(entering.mode).toBe(mode);
    expect(entering.dy).toBeGreaterThan(2);
    if (mode === "decision-image-enter") {
      expect(Number.parseFloat(entering.clipping.slice("inset(".length))).toBeGreaterThan(0);
    } else {
      expect(entering.clipping).toBe("none");
    }
    expect(entering.parent).toBe("none");
    await expect.poll(async () => (await sample(target, 0.08)).dy).toBe(0);
    await expect(target).toBeVisible();
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const target of [media, highlight]) {
    const reduced = await sample(target, 0.94);
    expect(reduced).toMatchObject({ mode: "none", dy: 0, clipping: "none" });
    await expect(target).toBeVisible();
  }
});

test("all seven SPA reading cards reveal on real scroll and touch stays decorative", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.caseCardAnimations = [];
    document.addEventListener("animationstart", (event) => {
      const card = event.target.closest?.('[data-card-reveal="info"]');
      if (!card) return;
      const animation = event.target
        .getAnimations()
        .find((item) => item.animationName === event.animationName);
      const start = animation?.effect?.getKeyframes()[0];
      const moving = getComputedStyle(event.target);
      window.caseCardAnimations.push({
        card: card.querySelector("h2").textContent,
        name: event.animationName,
        pseudo: event.pseudoElement,
        startOpacity: start?.opacity,
        opaqueAt: animation?.effect?.getKeyframes().find((frame) => Number(frame.opacity) === 1)
          ?.computedOffset,
        startTransform: start?.transform,
        duration: animation?.effect?.getTiming().duration,
        layoutTop:
          event.target.getBoundingClientRect().top - new DOMMatrixReadOnly(moving.transform).m42,
        boundary: innerHeight,
      });
    });
  });
  expect((await page.goto("casos/evolucion-spa")).status()).toBe(200);
  const cards = page.locator('main section[data-card-reveal="info"]');
  await expect(cards).toHaveCount(7);
  const prose = cards.locator("[data-case-copy]");
  await expect(prose).toHaveCount(9);
  await expect(cards.locator("a,button,[tabindex],[role=button]")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Prueba qué se recarga al cambiar de módulo" }),
  ).toHaveCount(1);
  const geometry = () =>
    cards.evaluateAll((items) =>
      items.map((item) => {
        const { x, y, width, height } = item.getBoundingClientRect();
        const style = getComputedStyle(item);
        return {
          x: x + scrollX,
          y: y + scrollY,
          width,
          height,
          clip: style.clipPath,
          transform: style.transform,
          opacity: style.opacity,
        };
      }),
    );
  const before = await geometry();
  expect(
    before.every(
      ({ clip, transform, opacity }) => clip === "none" && transform === "none" && opacity === "1",
    ),
  ).toBe(true);
  await expect(cards.first()).toHaveAttribute("data-reveal-state", "pending");

  const animationsBeforeEntry = () => page.evaluate(() => window.caseCardAnimations);
  const viewport = page.viewportSize();
  const cdp = isMobile ? await page.context().newCDPSession(page) : null;
  async function scrollByWheelOrTouch(delta) {
    if (!cdp) {
      await page.mouse.move(viewport.width / 2, viewport.height / 2);
      await page.mouse.wheel(0, delta);
      return;
    }
    const x = Math.round(viewport.width / 2);
    const y = Math.round(viewport.height / 2 + delta / 2);
    const sendTouch = (type, position) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: position === undefined ? [] : [{ x, y: position }],
      });
    await sendTouch("touchStart", y);
    for (let step = 1; step <= 5; step++) {
      await sendTouch("touchMove", Math.round(y - (delta * step) / 5));
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }
    await sendTouch("touchEnd");
  }

  const progress = () =>
    page.evaluate(() => ({ y: scrollY, max: document.documentElement.scrollHeight - innerHeight }));
  const firstCopy = prose.first();
  await firstCopy.evaluate((paragraph) => {
    window.scrollBy(0, paragraph.getBoundingClientRect().top - innerHeight - 8);
  });
  await expect(firstCopy).toHaveAttribute("data-case-copy-state", "pending");
  await expect(firstCopy).toHaveCSS("opacity", "0");
  await page.emulateMedia({ media: "print" });
  await expect(firstCopy).toHaveCSS("opacity", "1");
  await expect(firstCopy).toHaveCSS("animation-name", "none");
  await expect(cards.first()).toHaveCSS("opacity", "1");
  await expect(cards.first()).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ media: "screen" });
  await expect(firstCopy).toHaveCSS("opacity", "0");
  expect(
    (await animationsBeforeEntry()).filter(({ name }) => name === "case-reading-copy-enter"),
  ).toHaveLength(0);
  await scrollByWheelOrTouch(75);
  await expect(firstCopy).toHaveAttribute("data-case-copy-state", "entered");
  for (let attempt = 0; attempt < 20; attempt++) {
    // Copy enters at the viewport edge; the card accent uses an inset boundary.
    const lastCopyEntered = (await prose.last().getAttribute("data-case-copy-state")) === "entered";
    const lastCardEntered = (await cards.last().getAttribute("data-reveal-state")) === "entered";
    if (lastCopyEntered && lastCardEntered) break;
    const start = await progress();
    if (start.y >= start.max - 2) break;
    await scrollByWheelOrTouch(300);
    await expect.poll(async () => (await progress()).y).toBeGreaterThan(start.y);
  }
  await expect(cards.and(page.locator('[data-reveal-state="entered"]'))).toHaveCount(7);
  const animations = () => page.evaluate(() => window.caseCardAnimations);
  await expect
    .poll(async () => (await animations()).filter(({ name }) => name === "decision-card-edge"))
    .toHaveLength(7);
  await expect
    .poll(async () => (await animations()).filter(({ name }) => name === "case-reading-copy-enter"))
    .toHaveLength(9);
  const edge = await cards.last().evaluate((card) => {
    const box = getComputedStyle(card);
    const accent = getComputedStyle(card, "::before");
    return {
      radius: box.borderTopLeftRadius,
      accentRadius: accent.borderTopLeftRadius,
      pointer: accent.pointerEvents,
      animation: accent.animationName,
    };
  });
  expect(edge).toEqual({
    radius: "16px",
    accentRadius: "16px",
    pointer: "none",
    animation: "decision-card-edge",
  });
  expect(await geometry()).toEqual(before);
  const bodyStarts = (await animations()).filter(({ name }) => name === "case-reading-copy-enter");
  for (const event of bodyStarts) {
    expect(Number(event.startOpacity)).toBe(0);
    expect(event.opaqueAt).toBeCloseTo(0.48);
    expect(event.startTransform).toBe("translateY(28px)");
    expect(event.duration).toBe(590);
    expect(event.layoutTop).toBeLessThanOrEqual(event.boundary + 2);
  }
  const colors = await cards.evaluateAll((items) =>
    items.map((card) => ({
      ink: getComputedStyle(card.querySelector("h2 + p")).color,
      background: getComputedStyle(card).backgroundColor,
    })),
  );
  const rgb = (color) => color.match(/[0-9]+/g).map(Number);
  const luminance = (channels) =>
    channels.reduce((sum, channel, i) => {
      const c = channel / 255;
      return (
        sum +
        [0.2126, 0.7152, 0.0722][i] * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
      );
    }, 0);
  for (const { ink, background } of colors) {
    const bg = rgb(background);
    // Contrast applies after text has reached full opacity, not during a reveal.
    const fg = rgb(ink);
    expect((luminance(bg) + 0.05) / (luminance(fg) + 0.05)).toBeGreaterThanOrEqual(4.5);
  }
  if (isMobile) {
    await cards.last().tap();
    await expect(cards.last()).toHaveAttribute("data-decision-pressed", "");
    expect(
      await cards.last().evaluate((card) => getComputedStyle(card, "::after").animationName),
    ).toBe("decision-info-light");
    expect(await geometry()).toEqual(before);
    await expect(page).toHaveURL(/casos\/evolucion-spa$/);
    await expect(cards.last()).not.toHaveAttribute("data-decision-pressed");
    expect((await animations()).filter(({ name }) => name === "decision-card-edge")).toHaveLength(
      7,
    );
  }
  await scrollByWheelOrTouch(-350);
  await scrollByWheelOrTouch(350);
  await expect(cards.last()).toBeInViewport();
  expect((await animations()).filter(({ name }) => name === "decision-card-edge")).toHaveLength(7);
  expect(
    (await animations()).filter(({ name }) => name === "case-reading-copy-enter"),
  ).toHaveLength(9);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(cards.and(page.locator("[data-reveal-state]"))).toHaveCount(0);
  await expect(cards.last()).toHaveCSS("animation-name", "none");
  await expect(page.locator("[data-case-copy-state]")).toHaveCount(0);
  await expect(prose.last()).toHaveCSS("opacity", "1");
  if (isMobile) {
    await cards.last().tap();
    await expect(cards.last()).not.toHaveAttribute("data-decision-pressed");
  }
  expect(await geometry()).toEqual(before);
});

test("SPA reading cards keep their full copy without IntersectionObserver", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.IntersectionObserver = undefined;
  });
  await page.goto("casos/evolucion-spa");
  const cards = page.locator('main section[data-card-reveal="info"]');
  await expect(cards).toHaveCount(7);
  await expect(cards.and(page.locator("[data-reveal-state]"))).toHaveCount(0);
  await expect(page.locator("[data-case-copy-state]")).toHaveCount(0);
  await cards.last().scrollIntoViewIfNeeded();
  await expect(cards.last()).toHaveCSS("opacity", "1");
  await expect(cards.last().locator("h2 + p")).toHaveCSS("transform", "none");
  await expect(cards.last().locator("h2 + p")).toBeVisible();
});

test("return to Home exposes the first glyphs while the whole lead rises", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("proyectos");
  await page.getByRole("button", { name: "Abrir navegación: Menú" }).click();
  await page.locator("#main-navigation").getByRole("link", { name: "Inicio", exact: true }).click();
  const title = page.getByRole("heading", {
    name: homeHeroHeading,
    level: 2,
  });
  await expect(title).toHaveAttribute("data-editorial-heading", "writing");
  const clock = await title.evaluate(
    (el) =>
      new Promise((resolve) => {
        const lead = el.parentElement.querySelector("[data-editorial-lead]");
        const samples = [];
        const glyphs = [...el.querySelectorAll(".editorial-glyph")];
        const begin = performance.now();
        function sample(now) {
          samples.push({
            now,
            visible: glyphs.filter((glyph) => getComputedStyle(glyph).opacity === "1").length,
            moving:
              getComputedStyle(lead).transform !== "none" && getComputedStyle(lead).opacity !== "1",
          });
          if (el.dataset.editorialHeading === "ready" || now - begin > 3000)
            resolve({ samples, count: glyphs.length, clip: getComputedStyle(lead).clipPath });
          else requestAnimationFrame(sample);
        }
        requestAnimationFrame(sample);
      }),
  );
  expect(clock.clip).toBe("none");
  expect(clock.samples.at(-1).visible).toBe(clock.count);
  const changes = clock.samples.filter(
    (sample, i) => i > 0 && sample.visible !== clock.samples[i - 1].visible,
  );
  expect(changes.filter((sample) => sample.moving).length).toBeGreaterThan(5);
  // Only test pauses for intervals in which Chromium delivered frequent frames.
  // A skipped frame under load must not count as an on-screen animation plateau.
  const writingFrames = clock.samples.filter(({ visible }) => visible > 0 && visible < clock.count);
  let freshTime = 0;
  for (let index = 1; index < writingFrames.length; index++) {
    const previous = writingFrames[index - 1];
    const current = writingFrames[index];
    const elapsed = current.now - previous.now;
    if (current.visible !== previous.visible || elapsed > 90) freshTime = 0;
    else freshTime += elapsed;
    expect(freshTime).toBeLessThan(180);
  }
  await expect(title).toHaveAttribute("data-editorial-heading", "ready");
  await expect(page.getByRole("heading", { name: "Ariel Aguilar", level: 1 })).toBeFocused();
});

test("every title glyph is visible from its own scheduled beat", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  const heading = page.getByRole("heading", {
    level: 2,
    name: homeHeroHeading,
  });
  const steps = await heading.evaluate((element) => {
    const glyphs = [...element.querySelectorAll(".editorial-glyph")];
    return glyphs.map((glyph) => {
      const animation = glyph
        .getAnimations()
        .find((item) => item.animationName === "editorial-glyph");
      if (!animation) return null;
      animation.pause();
      const { delay } = animation.effect.getTiming();
      animation.currentTime = delay + 0.25;
      const after = getComputedStyle(glyph).opacity;
      animation.currentTime = delay - 0.25;
      return { delay, before: getComputedStyle(glyph).opacity, after };
    });
  });
  expect(steps.length).toBeGreaterThan(30);
  for (const [index, step] of steps.entries()) {
    expect(step).not.toBeNull();
    expect(step).toMatchObject({ before: "0", after: "1" });
    if (index >= 2)
      expect(step.delay - steps[index - 1].delay).toBeCloseTo(steps[1].delay - steps[0].delay, 5);
  }
});

test("without an intersection observer card content is visible and static", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    window.IntersectionObserver = undefined;
  });
  await page.goto("proyectos");
  const card = page.locator('[data-card-reveal="info"]').first();
  await card.scrollIntoViewIfNeeded();
  await expect(card).toBeVisible();
  expect(
    await card.evaluate((el) => {
      const style = getComputedStyle(el);
      return { opacity: style.opacity, transform: style.transform, animation: style.animationName };
    }),
  ).toEqual({ opacity: "1", transform: "none", animation: "none" });
});

test("real touch or keyboard presses an actionable card without moving its hitbox", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("engineering-lab");
  const card = page.getByRole("link", { name: /Flujo de agentes/ });
  await card.scrollIntoViewIfNeeded();
  const box = () =>
    card.evaluate((el) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      return { x: x + scrollX, y: y + scrollY, width, height };
    });
  const before = await box();
  if (isMobile) await card.tap();
  else {
    await card.focus();
    await page.keyboard.press("Enter");
  }
  await expect(page).toHaveURL(/demo=agentes$/);
  await expect(card).toHaveAttribute("data-decision-pressed", "");
  expect(await card.evaluate((el) => getComputedStyle(el, "::after").animationName)).toBe(
    "decision-card-press",
  );
  expect(await box()).toEqual(before);
  await expect(card).not.toHaveAttribute("data-decision-pressed");

  await page.emulateMedia({ reducedMotion: "reduce" });
  const next = page.getByRole("link", { name: /Circuit Breaker/ });
  if (isMobile) await next.tap();
  else await next.press("Enter");
  await expect(page).toHaveURL(/demo=circuit-breaker$/);
  await expect(next).not.toHaveAttribute("data-decision-pressed");
});

test("Lab explanations expand and collapse without replacing their native controls", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    window.labDisclosureHeights = [];
    Element.prototype.animate = function (keyframes, options) {
      if (this.parentElement?.tagName === "DETAILS") {
        window.labDisclosureHeights.push(keyframes.map(({ height }) => Number.parseFloat(height)));
      }
      return animate.call(this, keyframes, options);
    };
  });

  const cases = [
    ["eventos", "¿Por qué limitar los reintentos?"],
    ["agentes", "¿Qué se está simulando?"],
    ["circuit-breaker", "¿Qué sucede si la prueba también falla?"],
    ["microfrontends", "¿Qué queda fuera del modelo?"],
  ];
  for (const [demo, label] of cases) {
    await page.goto(`engineering-lab?demo=${demo}`);
    const summary = page.locator("summary").filter({ hasText: label });
    const details = page.locator("details").filter({ has: summary });
    const explanation = details.locator("p");
    await expect(explanation).toBeHidden();

    await summary.focus();
    await page.keyboard.press("Enter");
    await expect
      .poll(() =>
        details.locator(":scope > div").evaluate((element) => element.getAnimations().length),
      )
      .toBe(0);
    await expect(explanation).toBeVisible();
    await page.keyboard.press("Space");
    await expect(explanation).toBeHidden();
    await expect(summary).toBeFocused();
    const heights = await page.evaluate(() => window.labDisclosureHeights);
    expect(heights).toHaveLength(2);
    const [opening, closing] = heights;
    expect(opening[0]).toBe(0);
    expect(opening[1]).toBeGreaterThan(0);
    expect(closing[0]).toBeGreaterThan(0);
    expect(closing[1]).toBe(0);
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("engineering-lab?demo=eventos");
  const summary = page.locator("summary").filter({ hasText: cases[0][1] });
  const explanation = page.locator("details").filter({ has: summary }).locator("p");
  await summary.click();
  await expect(explanation).toBeVisible();
  await summary.click();
  await expect(explanation).toBeHidden();
  expect(await page.evaluate(() => window.labDisclosureHeights)).toEqual([]);
});

test("Lab rail belongs to the catalog frame, not the inactive first experiment", async ({
  page,
  isMobile,
}) => {
  await page.goto("engineering-lab?demo=microfrontends");
  const shelf = page.getByRole("navigation", { name: "Experimentos" });
  const first = shelf.getByRole("link", { name: /Entrega de eventos/ });
  const current = shelf.getByRole("link", { name: /Microfrontends/ });
  await expect(current).toHaveAttribute("aria-current", "page");
  await expect(first).not.toHaveAttribute("aria-current");
  const rail = await shelf.evaluate((nav) => {
    const host = nav.getBoundingClientRect();
    const first = nav.querySelector("a").getBoundingClientRect();
    const paint = getComputedStyle(nav, "::before");
    const railBottom = host.top + nav.clientTop + parseFloat(paint.top) + parseFloat(paint.height);
    return {
      stray: getComputedStyle(nav.parentElement, "::after").content,
      frame: paint.content,
      pointerEvents: paint.pointerEvents,
      railBottom,
      firstTop: first.top,
    };
  });
  expect(rail).toMatchObject({ stray: "none", frame: '""', pointerEvents: "none" });
  expect(rail.railBottom).toBeLessThan(rail.firstTop);
  if (isMobile) await first.tap();
  else {
    await first.focus();
    await page.keyboard.press("Enter");
    await expect(first).toBeFocused();
  }
  await expect(first).toHaveAttribute("aria-current", "page");
  await expect(current).not.toHaveAttribute("aria-current");
});

test("Home info card paints a rounded edge and touch remains decorative", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("./");
  const card = page.locator('[data-card-reveal="info"]').filter({
    has: page.getByRole("heading", { name: "Respaldar decisiones con evidencia" }),
  });
  const shape = () =>
    card.evaluate((el) => {
      const { width, height } = el.getBoundingClientRect();
      const box = getComputedStyle(el);
      const edge = getComputedStyle(el, "::after");
      return {
        width,
        height,
        radius: box.borderTopLeftRadius,
        clip: box.clipPath,
        edgeRadius: edge.borderTopLeftRadius,
        edgePointer: edge.pointerEvents,
        edgeWidth: parseFloat(edge.width),
        edgeClip: edge.clipPath,
        edgeMask: edge.maskImage,
        edgeAnimation: edge.animationName,
      };
    });
  const before = await shape();
  await card.evaluate((el) => {
    window.scrollBy(0, el.getBoundingClientRect().top - window.innerHeight * 0.71);
  });
  await expect(card).toHaveAttribute("data-reveal-state", "entered");
  const edge = await shape();
  expect(edge).toMatchObject({
    width: before.width,
    height: before.height,
    clip: "none",
    edgeRadius: before.radius,
    edgePointer: "none",
    edgeAnimation: "decision-card-edge",
  });
  expect(parseFloat(edge.radius)).toBeGreaterThan(0);
  expect(edge.edgeWidth).toBeGreaterThan(100);
  expect(edge.edgeClip).toMatch(/^inset\(/);
  expect(edge.edgeMask).not.toBe("none");
  await expect(card).not.toHaveAttribute("tabindex");
  await expect(card).not.toHaveAttribute("role");
  await expect(card.getByRole("link")).toHaveCount(0);
  if (isMobile) {
    const url = page.url();
    await card.tap();
    await expect(card).toHaveAttribute("data-decision-pressed", "");
    expect(await shape()).toMatchObject({
      width: before.width,
      height: before.height,
      edgeAnimation: "decision-info-light",
      edgeRadius: before.radius,
    });
    expect(page.url()).toBe(url);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await card.tap();
    await expect(card).not.toHaveAttribute("data-decision-pressed");
    expect((await shape()).edgeAnimation).toBe("none");
  }
});

test("Buscaminas has a safe opening, supports flags and keyboard/touch, and handles wins and losses", async ({
  page,
  isMobile,
}, testInfo) => {
  // Deterministic random sampling at the browser boundary, not a game-state hook.
  // On the 6 × 6 board, revealing cell 0 excludes its neighbours and places
  // mines at indices 4, 5, 8, 9, 10 and 11 with the fixed sample below.
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    Math.random = () => 0.1;
  });
  expect((await page.goto("playground?juego=buscaminas")).status()).toBe(200);

  const games = page.getByRole("navigation", { name: "Juegos clásicos" });
  const game = page.getByRole("region", { name: "Buscaminas" });
  const board = game.getByRole("group", { name: "Tablero de Buscaminas" });
  const cells = board.getByRole("button");
  const status = game.getByRole("status");
  const hidden = board.getByRole("button", { name: /: oculta$/ });
  const revealed = board.getByRole("button", { name: /: (?:vacía|[1-8])$/ });
  const cell = (index, content) =>
    board.getByRole("button", {
      name: `Fila ${Math.floor(index / 6) + 1}, columna ${(index % 6) + 1}: ${content}`,
      exact: true,
    });
  const flagCount = (count) => game.getByText(new RegExp(`^Banderas disponibles: ?${count}$`));
  const mode = (name) => game.getByRole("radio", { name, exact: true });
  const select = async (locator) => (isMobile ? locator.tap() : locator.click());
  const reset = game.getByRole("button", { name: "Reiniciar partida" });
  const assertReady = async () => {
    await expect(status).toHaveText("Listo para jugar.");
    await expect(cells).toHaveCount(36);
    await expect(hidden).toHaveCount(36);
    await expect(flagCount(6)).toBeVisible();
    await expect(mode("Descubrir")).toBeChecked();
  };
  const openFirst = async () => {
    const first = cell(0, "oculta");
    if (isMobile) await first.tap();
    else {
      await first.focus();
      await first.press("Enter");
    }
    await expect(status).toHaveText("En juego.");
    await expect(cell(0, "vacía")).toBeVisible();
    await expect(revealed).toHaveCount(28);
    await expect(hidden).toHaveCount(8);
  };

  await expect(games.getByRole("link", { name: /Buscaminas/ })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await assertReady();
  await openFirst();
  if (!isMobile) {
    const third = cell(2, "oculta");
    await third.focus();
    await third.press("ArrowRight");
    await expect(cell(3, "oculta")).toBeFocused();
    await cell(3, "oculta").press("ArrowLeft");
    await expect(third).toBeFocused();
    await third.press("f");
    await expect(cell(2, "bandera")).toBeFocused();
    await expect(flagCount(5)).toBeVisible();
    await expect(mode("Descubrir")).toBeChecked();
    await cell(2, "bandera").press("f");
    await expect(third).toBeFocused();
    await expect(flagCount(6)).toBeVisible();
  }

  await select(mode("Marcar"));
  await expect(mode("Marcar")).toBeChecked();
  await select(cell(2, "oculta"));
  await expect(cell(2, "bandera")).toBeVisible();
  await expect(flagCount(5)).toBeVisible();
  await expect(revealed).toHaveCount(28);
  await expect(status).toHaveText("En juego.");
  await testInfo.attach("buscaminas-jugable", {
    body: await game.screenshot({ animations: "disabled" }),
    contentType: "image/png",
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );

  await select(mode("Descubrir"));
  await select(cell(2, "bandera"));
  await expect(cell(2, "bandera")).toBeVisible();
  await expect(revealed).toHaveCount(28);
  await expect(flagCount(5)).toBeVisible();
  await select(mode("Marcar"));
  await select(cell(2, "bandera"));
  await expect(cell(2, "oculta")).toBeVisible();
  await expect(flagCount(6)).toBeVisible();
  await select(mode("Descubrir"));
  if (isMobile) await cell(2, "oculta").tap();
  else {
    const third = cell(2, "oculta");
    await third.focus();
    await third.press("Enter");
  }
  await expect(cell(2, "2")).toBeVisible();
  await expect(status).toHaveText("En juego.");
  if (isMobile) await cell(3, "oculta").tap();
  else {
    const fourth = cell(3, "oculta");
    await fourth.focus();
    await fourth.press("Enter");
  }
  await expect(cell(3, "4")).toBeVisible();
  await expect(revealed).toHaveCount(30);
  await expect(status).toHaveText("¡Ganaste!");
  await expect(board.getByRole("button", { disabled: true })).toHaveCount(36);
  await expect(board.getByRole("button", { name: /: mina$/ })).toHaveCount(6);

  await select(reset);
  await assertReady();
  await openFirst();
  await select(mode("Marcar"));
  await select(cell(2, "oculta"));
  await select(mode("Descubrir"));
  await select(cell(4, "oculta"));
  await expect(cell(4, "mina detonada")).toBeVisible();
  await expect(cell(2, "bandera incorrecta")).toBeVisible();
  await expect(status).toHaveText("Partida terminada.");
  await expect(board.getByRole("button", { disabled: true })).toHaveCount(36);
  await expect(board.getByRole("button", { name: /: mina(?: detonada)?$/ })).toHaveCount(6);
  if (!isMobile) {
    await cell(3, "oculta").press("Enter");
    await cell(3, "oculta").press("f");
    await expect(cell(3, "oculta")).toBeVisible();
    await expect(flagCount(5)).toBeVisible();
    await expect(status).toHaveText("Partida terminada.");
  }

  await select(games.getByRole("link", { name: /Gato/ }));
  await expect(page.getByRole("group", { name: "Tablero de Gato" })).toBeVisible();
  await select(games.getByRole("link", { name: /Snake/ }));
  await expect(page.getByRole("group", { name: "Tablero de Snake" })).toBeVisible();
  await select(games.getByRole("link", { name: /Buscaminas/ }));
  await expect(page).toHaveURL(/playground\?juego=buscaminas$/);
  await assertReady();
  await openFirst();
  await page.reload();
  await assertReady();
  expect(errors).toEqual([]);
});

const retrospectiveHeading = "Lo que aprendí al construir mi portafolio con IA";
const retrospectivePath = root + "articulos/evolucionar-portafolio-con-ia";
const retrospectiveCanonical = "https://arielaguilarit.github.io" + retrospectivePath + "/";

test("portfolio retrospective is directly accessible with its own static and hydrated metadata", async ({
  page,
  request,
}) => {
  const entry = require("../src/content/portfolioRetrospectiveArticle.json");
  expect(entry.title).toBe(retrospectiveHeading);
  expect(entry.slug).toBe("evolucionar-portafolio-con-ia");
  const title = retrospectiveHeading + " | Ariel Aguilar";
  const description = entry.summary;
  const htmlResponse = await request.get(retrospectivePath + "/", { maxRedirects: 0 });
  expect(htmlResponse.status()).toBe(200);
  expect(htmlResponse.headers()["content-type"]).toContain("text/html");
  const html = await htmlResponse.text();
  expect(html).toContain(`<title>${title}</title>`);
  expect(html).toContain(`<link rel="canonical" href="${retrospectiveCanonical}"`);
  expect(html).toContain(`<meta property="og:url" content="${retrospectiveCanonical}"`);
  expect(html).toContain(`<meta property="og:title" content="${title}"`);
  expect(html).toContain(`<meta name="twitter:title" content="${title}"`);
  expect(html).toContain(`<meta name="description" content="${description}"`);
  expect(html).toContain(`<meta property="og:description" content="${description}"`);
  expect(html).toContain(`<meta name="twitter:description" content="${description}"`);
  expect(html).toContain('name="robots" content="index, follow"');

  const imageResponse = await request.get(root + "images/portafolio-ia-evolucion.svg");
  expect(imageResponse.status()).toBe(200);
  expect(imageResponse.headers()["content-type"]).toContain("image/svg+xml");
  const svg = await imageResponse.text();
  expect(svg).toContain("<svg");
  expect(svg).toContain("<title");

  const assertMetadata = async () => {
    await expect(page.getByRole("heading", { level: 1, name: retrospectiveHeading })).toBeVisible();
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      retrospectiveCanonical,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      retrospectiveCanonical,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
      "content",
      description,
    );
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute(
      "content",
      description,
    );
  };
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto(retrospectivePath + "?origen=prueba#fuentes");
  expect(response.status()).toBe(200);
  expect(response.request().redirectedFrom()?.url()).toContain(
    retrospectivePath + "?origen=prueba",
  );
  expect(response.request().redirectedFrom()?.redirectedFrom()).toBeNull();
  expect(new URL(page.url()).pathname).toBe(retrospectivePath);
  expect(new URL(page.url()).search + new URL(page.url()).hash).toBe("?origen=prueba#fuentes");
  await assertMetadata();
  expect((await page.reload()).status()).toBe(200);
  await assertMetadata();
});

test("retrospective card and article are accessible by keyboard and touch without replacing the first article", async ({
  page,
  isMobile,
}, testInfo) => {
  const entry = require("../src/content/portfolioRetrospectiveArticle.json");
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  if (isMobile) await page.setViewportSize({ width: 320, height: 720 });
  expect((await page.goto(root + "articulos")).status()).toBe(200);
  const retrospectiveCard = page.getByRole("link", { name: retrospectiveHeading, exact: true });
  const originalCard = page.getByRole("link", { name: articleHeading, exact: true });
  await expect(retrospectiveCard).toHaveAttribute("href", retrospectivePath);
  await expect(retrospectiveCard).toHaveAccessibleDescription(entry.summary);
  await expect(originalCard).toHaveAttribute("href", articlePath);
  await expect(originalCard).toHaveAccessibleDescription(articleSummary);

  if (isMobile) await retrospectiveCard.tap();
  else {
    // Normal tab navigation, not a programmatic click on the article.
    for (
      let attempt = 0;
      attempt < 16 && !(await retrospectiveCard.evaluate((el) => el === document.activeElement));
      attempt++
    ) {
      await page.keyboard.press("Tab");
    }
    await expect(retrospectiveCard).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page).toHaveURL(new RegExp(retrospectivePath + "$"));
  const heading = page.getByRole("heading", { level: 1, name: retrospectiveHeading });
  await expect(heading).toBeFocused();
  await expect(page).toHaveTitle(retrospectiveHeading + " | Ariel Aguilar");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    retrospectiveCanonical,
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", entry.summary);

  const article = page.getByRole("article", { name: retrospectiveHeading });
  const figure = article.getByRole("figure");
  const image = figure.getByRole("img", { name: entry.figure.alt, exact: true });
  await expect(image).toHaveAttribute("src", root + "images/portafolio-ia-evolucion.svg");
  await expect(image).toHaveAttribute("width", String(entry.figure.width));
  await expect(image).toHaveAttribute("height", String(entry.figure.height));
  await expect(figure.locator("figcaption")).toHaveText(entry.figure.caption);
  expect(entry.figure.alt.trim().length).toBeGreaterThan(20);
  await expect.poll(() => image.evaluate((element) => element.naturalWidth)).toBeGreaterThan(0);
  const figureBox = await image.boundingBox();
  expect(figureBox.width).toBeGreaterThan(200);
  expect(figureBox.width).toBeLessThanOrEqual(page.viewportSize().width);
  expect(figureBox.height / figureBox.width).toBeCloseTo(
    entry.figure.height / entry.figure.width,
    2,
  );

  const coverageParagraph = article.getByText(/En una primera medición de cobertura/);
  await expect(coverageParagraph).toBeVisible();
  for (const reported of [
    "50,52 % de líneas",
    "44,07 % de ramas",
    "52,55 % de funciones",
    "48,67 % de instrucciones",
  ]) {
    await expect(coverageParagraph).toContainText(reported);
  }
  await expect(coverageParagraph).toContainText("No tengo un corte anterior comparable");
  await expect(article.getByText(/decidí tomar el 85 % como una meta progresiva/)).toBeVisible();

  const sources = article.locator("#fuentes");
  await expect(sources.getByRole("heading", { name: "Fuentes" })).toBeVisible();
  expect(entry.sources.length).toBeGreaterThan(0);
  await expect(sources.getByRole("link")).toHaveCount(entry.sources.length);
  for (const source of entry.sources) {
    // Verify the actual published href without depending on third-party network availability.
    const url = new URL(source.url);
    expect(url.protocol).toBe("https:");
    expect(["github.com", "pagespeed.web.dev"]).toContain(url.host);
    if (url.host === "github.com") {
      expect(url.pathname).toMatch(
        /^\/arielaguilarit\/web\.github\.io\/(?:actions\/runs\/\d+|pull\/\d+|actions\/workflows\/pr-ci\.yml)$/,
      );
    } else {
      expect(url.pathname).toMatch(/^\/analysis\/https-arielaguilarit-github-io-web-github-io\//);
    }
    await expect(sources.getByRole("link", { name: source.label, exact: true })).toHaveAttribute(
      "href",
      source.url,
    );
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  await testInfo.attach("retrospectiva-articulo", {
    body: await page.screenshot({ fullPage: true, animations: "disabled" }),
    contentType: "image/png",
  });

  const back = page.getByRole("link", { name: /Volver a Artículos/ });
  if (isMobile) await back.tap();
  else {
    await back.focus();
    await back.press("Enter");
  }
  await expect(page.getByRole("heading", { level: 1, name: "Artículos" })).toBeFocused();
  await expect(page).toHaveTitle("Artículos | Ariel Aguilar");
  await expect(retrospectiveCard).toBeVisible();
  await expect(originalCard).toBeVisible();
  if (isMobile) await originalCard.tap();
  else await originalCard.press("Enter");
  await expect(page.getByRole("heading", { level: 1, name: articleHeading })).toBeFocused();
  await expect(page).toHaveTitle(articleHeading + " | Ariel Aguilar");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", articleSummary);
  await expect(
    page.getByRole("article", { name: articleHeading }).getByRole("listitem"),
  ).toHaveCount(6);
  await expect(
    page.getByRole("article", { name: articleHeading }).getByRole("figure").getByRole("img"),
  ).toHaveAttribute("src", root + "images/rutas-directas-antes-despues.svg");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  expect(errors).toEqual([]);
});

test("home makes the professional identity and real case primary while keeping the Lab accessible", async ({
  page,
  isMobile,
}) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: "reduce" });
  const viewports = isMobile
    ? [
        { width: 320, height: 568 },
        { width: 390, height: 844 },
        { width: 412, height: 915 },
      ]
    : [page.viewportSize()];
  const intro = page.locator("#about");
  const actions = intro.locator(".hero-actions-cinema");
  const primary = actions.getByRole("link", { name: "Ver caso real", exact: true });
  const lab = actions.getByRole("link", { name: "Engineering Lab", exact: true });

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    expect((await page.goto(root)).status()).toBe(200);
    await expect(
      intro.getByRole("heading", { level: 1, name: "Ariel Aguilar", exact: true }),
    ).toBeVisible();
    await expect(
      intro.getByRole("heading", { level: 2, name: homeHeroHeading, exact: true }),
    ).toBeVisible();
    await expect(intro.locator(".hero-copy .hero-kicker")).toHaveText("Technical Lead · IA");
    await expect(intro.locator(".hero-lead")).toContainText(/arquitectura, ingeniería y negocio/i);
    await expect(actions.locator(".hero-primary")).toHaveCount(1);
    await expect(primary).toHaveClass(/\bhero-primary\b/);
    await expect(primary).toHaveAttribute("href", root + "casos/evolucion-spa");
    await expect(actions.getByRole("link").first()).toHaveAccessibleName("Ver caso real");
    await expect(lab).toHaveAttribute("href", root + "engineering-lab");
    await expect(lab).not.toHaveClass(/\bhero-primary\b/);
    await expect(lab).toBeVisible();
    await expect(
      actions.getByRole("link", { name: "Conocer mi evolución profesional" }),
    ).toBeVisible();
    if (isMobile) {
      await expect(primary).toBeInViewport({ ratio: 1 });
      await expect(lab).toBeInViewport({ ratio: 1 });
    }
    expect((await primary.boundingBox()).height).toBeGreaterThanOrEqual(44);
    expect((await lab.boundingBox()).height).toBeGreaterThanOrEqual(44);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      viewport.width,
    );
  }

  if (isMobile) await primary.tap();
  else {
    await primary.focus();
    await primary.press("Enter");
  }
  await expect(page).toHaveURL(/casos\/evolucion-spa$/);
  await expect(page.getByRole("heading", { level: 1, name: study })).toBeFocused();
  expect(errors).toEqual([]);
});

test("the single global Conversemos link reaches the home contact section from an interior route", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  if (isMobile) await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("proyectos");
  const menuButton = page.getByRole("button", { name: "Abrir navegación: Menú" });
  const menu = page.getByRole("navigation", { name: "Navegación principal" });
  const conversation = menu.getByRole("link", { name: "Conversemos", exact: true });
  const target = page.locator("#conversation");
  const open = async () => {
    if (isMobile) await menuButton.tap();
    else {
      await menuButton.focus();
      await menuButton.press("Enter");
    }
    await expect(menu).toBeVisible();
    await expect(conversation).toHaveCount(1);
    await expect(conversation).toHaveAttribute("href", root + "#conversation");
  };
  const follow = async () => {
    if (isMobile) await conversation.tap();
    else {
      await conversation.focus();
      await conversation.press("Enter");
    }
  };

  await open();
  await follow();
  await expect(page).toHaveURL(/web\.github\.io\/#conversation$/);
  await expect(target).toBeFocused();
  await expect(target).toBeInViewport();
  await expect(
    target.getByRole("heading", { name: "¿Qué cambio estás evaluando?" }),
  ).toBeInViewport();
  await expect(target.getByRole("link", { name: "Iniciar una conversación" })).toHaveAttribute(
    "href",
    /^mailto:/,
  );
  await expect(menu).toHaveCount(0);
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );

  // The same anchor is not duplicated in the Home-only section links.
  await open();
  await expect(menu.getByRole("link", { name: "Capacidades técnicas" })).toBeVisible();
  await follow();
  await expect(target).toBeFocused();
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  // Re-selecting the current hash must not create another history entry.
  await page.goBack();
  await expect(page).toHaveURL(/proyectos$/);
  await expect(page.getByRole("heading", { level: 1, name: "Proyectos" })).toBeVisible();
});

const reviewWorkflowHeading = "Del ticket a producción: cómo trabajo con agentes de IA";
const reviewWorkflowPath = root + "articulos/del-ticket-a-produccion-con-ia";
const reviewWorkflowCanonical = "https://arielaguilarit.github.io" + reviewWorkflowPath + "/";

test("agent review workflow article has a direct HTTP 200 and complete metadata on load and reload", async ({
  page,
  request,
}) => {
  const entry = require("../src/content/reviewWorkflowArticle.json");
  expect(entry.title).toBe(reviewWorkflowHeading);
  expect(entry.slug).toBe("del-ticket-a-produccion-con-ia");
  const title = reviewWorkflowHeading + " | Ariel Aguilar";
  const description = entry.summary;
  expect(description.trim().length).toBeGreaterThan(20);
  const htmlResponse = await request.get(reviewWorkflowPath + "/", { maxRedirects: 0 });
  expect(htmlResponse.status()).toBe(200);
  expect(htmlResponse.headers()["content-type"]).toContain("text/html");
  const html = await htmlResponse.text();
  for (const tag of [
    `<title>${title}</title>`,
    `<link rel="canonical" href="${reviewWorkflowCanonical}"`,
    `<meta property="og:url" content="${reviewWorkflowCanonical}"`,
    `<meta property="og:title" content="${title}"`,
    `<meta name="twitter:title" content="${title}"`,
    `<meta name="description" content="${description}"`,
    `<meta property="og:description" content="${description}"`,
    `<meta name="twitter:description" content="${description}"`,
    'name="robots" content="index, follow"',
  ]) {
    expect(html).toContain(tag);
  }
  const imageResponse = await request.get(root + "images/flujo-revision-agentes.svg");
  expect(imageResponse.status()).toBe(200);
  expect(imageResponse.headers()["content-type"]).toContain("image/svg+xml");
  const svg = await imageResponse.text();
  expect(svg).toContain("<svg");
  expect(svg).toContain("<title");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto(reviewWorkflowPath + "?origen=prueba#fuentes");
  expect(response.status()).toBe(200);
  expect(response.request().redirectedFrom()?.url()).toContain(
    reviewWorkflowPath + "?origen=prueba",
  );
  expect(response.request().redirectedFrom()?.redirectedFrom()).toBeNull();
  const assertMetadata = async () => {
    expect(new URL(page.url()).pathname).toBe(reviewWorkflowPath);
    expect(new URL(page.url()).search + new URL(page.url()).hash).toBe("?origen=prueba#fuentes");
    await expect(
      page.getByRole("heading", { level: 1, name: reviewWorkflowHeading }),
    ).toBeVisible();
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      reviewWorkflowCanonical,
    );
    for (const [selector, content] of [
      ['meta[property="og:url"]', reviewWorkflowCanonical],
      ['meta[property="og:title"]', title],
      ['meta[name="twitter:title"]', title],
      ['meta[name="description"]', description],
      ['meta[property="og:description"]', description],
      ['meta[name="twitter:description"]', description],
    ]) {
      await expect(page.locator(selector)).toHaveAttribute("content", content);
    }
  };
  await assertMetadata();
  expect((await page.reload()).status()).toBe(200);
  await assertMetadata();
});

test("agent review workflow is accessible from the article index with keyboard or touch and preserves earlier articles", async ({
  page,
  isMobile,
}) => {
  const entry = require("../src/content/reviewWorkflowArticle.json");
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect((await page.goto(root + "articulos")).status()).toBe(200);
  const card = page.getByRole("link", { name: reviewWorkflowHeading, exact: true });
  const retrospectiveCard = page.getByRole("link", { name: retrospectiveHeading, exact: true });
  const originalCard = page.getByRole("link", { name: articleHeading, exact: true });
  const assertIndex = async () => {
    await expect(card).toHaveAttribute("href", reviewWorkflowPath);
    await expect(card).toHaveAccessibleDescription(entry.summary);
    await expect(retrospectiveCard).toHaveAttribute("href", retrospectivePath);
    await expect(originalCard).toHaveAttribute("href", articlePath);
    for (const articleCard of [card, retrospectiveCard, originalCard]) {
      await expect(articleCard).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
  };
  await assertIndex();
  if (isMobile) await card.tap();
  else {
    for (
      let attempt = 0;
      attempt < 16 && !(await card.evaluate((el) => el === document.activeElement));
      attempt++
    ) {
      await page.keyboard.press("Tab");
    }
    await expect(card).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page).toHaveURL(new RegExp(reviewWorkflowPath + "$"));
  await expect(page.getByRole("heading", { level: 1, name: reviewWorkflowHeading })).toBeFocused();
  await expect(page).toHaveTitle(reviewWorkflowHeading + " | Ariel Aguilar");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    reviewWorkflowCanonical,
  );
  const article = page.getByRole("article", { name: reviewWorkflowHeading });
  const figure = article.getByRole("figure");
  const image = figure.getByRole("img", { name: entry.figure.alt, exact: true });
  expect(entry.figure.alt.trim().length).toBeGreaterThan(20);
  await expect(image).toHaveAttribute("src", root + "images/flujo-revision-agentes.svg");
  await expect(image).toHaveAttribute("width", "640");
  await expect(image).toHaveAttribute("height", "720");
  await expect(figure.locator("figcaption")).toHaveText(entry.figure.caption);
  await expect
    .poll(() => image.evaluate((el) => el.complete && el.naturalWidth === 640))
    .toBe(true);
  const imageBox = await image.boundingBox();
  expect(imageBox.width).toBeGreaterThan(200);
  expect(imageBox.width).toBeLessThanOrEqual(page.viewportSize().width);
  expect(imageBox.height / imageBox.width).toBeCloseTo(720 / 640, 2);
  await expect(article.getByRole("heading", { level: 2 })).toHaveText([
    ...entry.sections.map((section) => section.heading),
    "Fuentes",
  ]);
  const sectionNamed = (heading) =>
    article
      .locator("section")
      .filter({ has: page.getByRole("heading", { level: 2, name: heading, exact: true }) });
  const roles = sectionNamed("Distribuir responsabilidades con un resultado esperado");
  await expect(roles.getByRole("listitem")).toHaveCount(5);
  for (const role of ["Orquestador", "UX y edición", "Desarrollo", "QA", "Auditor independiente"]) {
    await expect(
      roles.getByRole("listitem").filter({ hasText: new RegExp("^" + role + ":") }),
    ).toBeVisible();
  }
  const integration = sectionNamed("Integrar los cambios antes de comprobarlos");
  await expect(integration).toContainText("pruebas unitarias");
  await expect(integration).toContainText("La cobertura de líneas y ramas de decisión");
  await expect(integration).toContainText("no mide la calidad absoluta");
  const controls = sectionNamed("Una propuesta que pueda revisarse con evidencia");
  await expect(controls).toContainText("Mantengo el PR en borrador");
  await expect(controls).toContainText("revisión exacta del código (su SHA)");
  await expect(controls).toContainText(
    "Cada PR dirigido a la rama principal activa automáticamente la validación completa del navegador",
  );
  await expect(controls).toContainText("alteración visual deliberada");
  await expect(controls).toContainText(
    "Las ejecuciones manuales quedan para investigar o repetir una validación",
  );
  await expect(controls).toContainText(
    "Una diferencia visual no debe convertirse automáticamente en una nueva referencia",
  );
  const realExample = sectionNamed("Un ejemplo: mejorar la primera impresión del sitio");
  for (const claim of [
    "PR #87",
    "dos fallos funcionales y cuatro diferencias visuales esperadas",
    "selector de prueba que encontraba más de un elemento",
    "se actualizaron únicamente esas cuatro referencias",
    "172 pruebas: 164 funcionales y ocho visuales",
    "Las ocho capturas coincidieron exactamente con sus referencias",
    "el control negativo detectó la alteración deliberada",
  ]) {
    await expect(realExample).toContainText(claim);
  }
  const delivery = sectionNamed("De una aprobación a un cambio publicado");
  for (const claim of [
    "decido si corresponde integrar el PR",
    "GitHub Pages",
    "Después compruebo la versión publicada y el cumplimiento del objetivo",
    "registro la aceptación y la evidencia en el tablero antes de cerrar la historia",
    "rebase, con un commit final por funcionalidad",
    "no demuestran un ahorro de tiempo",
    "ni una validación completa en dispositivos físicos",
    "La responsabilidad de decidir y comprobar la entrega sigue siendo mía",
  ]) {
    await expect(delivery).toContainText(claim);
  }
  const sources = article.locator("#fuentes");
  expect(entry.sources.length).toBeGreaterThan(0);
  await expect(sources.getByRole("link")).toHaveCount(entry.sources.length);
  for (const source of entry.sources) {
    const url = new URL(source.url);
    expect(url.protocol).toBe("https:");
    expect(url.host).toBe("github.com");
    expect(url.pathname).toMatch(
      /^\/arielaguilarit\/web\.github\.io\/(?:actions\/runs\/\d+|pull\/\d+|actions\/workflows\/[a-z-]+\.yml)$/,
    );
    await expect(sources.getByRole("link", { name: source.label, exact: true })).toHaveAttribute(
      "href",
      source.url,
    );
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
    true,
  );
  const back = page.getByRole("link", { name: /Volver a Artículos/ });
  if (isMobile) await back.tap();
  else {
    await back.focus();
    await back.press("Enter");
  }
  await expect(page.getByRole("heading", { level: 1, name: "Artículos" })).toBeFocused();
  await expect(page).toHaveTitle("Artículos | Ariel Aguilar");
  await assertIndex();
  expect(errors).toEqual([]);
});

test("sitemap contains exactly every published canonical route, excluding aliases, errors and fictional dates", async ({
  page,
  request,
}) => {
  const response = await request.get(root + "sitemap.xml", { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/(?:application|text)\/xml/);
  const xml = await response.text();
  const parsed = await page.evaluate((xml) => {
    const doc = new DOMParser().parseFromString(xml, "application/xml");
    const ns = "http://www.sitemaps.org/schemas/sitemap/0.9";
    return {
      parseErrors: doc.getElementsByTagName("parsererror").length,
      root: doc.documentElement.localName,
      namespace: doc.documentElement.namespaceURI,
      children: [...doc.documentElement.children].map((child) => ({
        namespace: child.namespaceURI,
        tag: child.localName,
        fields: [...child.children].map((field) => [
          field.localName,
          field.namespaceURI,
          field.textContent,
        ]),
      })),
      dates: doc.getElementsByTagNameNS(ns, "lastmod").length,
    };
  }, xml);
  expect(parsed.parseErrors).toBe(0);
  expect(parsed.root).toBe("urlset");
  expect(parsed.namespace).toBe("http://www.sitemaps.org/schemas/sitemap/0.9");
  expect(parsed.dates).toBe(0);
  expect(parsed.children).toHaveLength(Object.keys(seoTitles).length);
  const urls = parsed.children.map(({ tag, namespace, fields }) => {
    expect(tag).toBe("url");
    expect(namespace).toBe(parsed.namespace);
    expect(fields).toHaveLength(1);
    expect(fields[0].slice(0, 2)).toEqual(["loc", parsed.namespace]);
    return fields[0][2];
  });
  expect(urls.sort()).toEqual(Object.keys(seoTitles).map(seoCanonical).sort());
});

test("SPA navigation keeps metadata synchronized with the screen and recovers fully after a direct 404", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const metadata = new Map();
  const assertRoute = async (route, heading) => {
    await expect(page.getByRole("heading", { level: 1, name: heading, exact: true })).toBeVisible();
    if (!metadata.has(route)) {
      const response = await request.get(root + (route ? route + "/" : ""));
      expect(response.status()).toBe(200);
      metadata.set(
        route,
        assertStaticSeo(await response.text(), seoTitles[route], seoCanonical(route)),
      );
    }
    await expect(page).toHaveTitle(seoTitles[route]);
    const selectors = [
      ['meta[name="description"]', metadata.get(route)],
      ['meta[name="robots"]', "index, follow"],
      ['meta[property="og:title"]', seoTitles[route]],
      ['meta[property="og:description"]', metadata.get(route)],
      ['meta[property="og:url"]', seoCanonical(route)],
      ['meta[name="twitter:title"]', seoTitles[route]],
      ['meta[name="twitter:description"]', metadata.get(route)],
    ];
    for (const [selector, content] of selectors) {
      await expect(page.locator(selector)).toHaveCount(1);
      await expect(page.locator(selector)).toHaveAttribute("content", content);
    }
    await expect(page.locator("title")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      seoCanonical(route),
    );
  };
  await page.goto(root);
  await assertRoute("", "Ariel Aguilar");
  await page.locator("#about").getByRole("link", { name: "Ver caso real", exact: true }).click();
  await assertRoute("casos/evolucion-spa", study);
  await page.getByRole("button", { name: "Abrir navegación" }).click();
  await page
    .getByRole("navigation", { name: "Navegación principal" })
    .getByRole("link", { name: "Artículos", exact: true })
    .click();
  await assertRoute("articulos", "Artículos");
  await page.getByRole("link", { name: reviewWorkflowHeading, exact: true }).click();
  await assertRoute("articulos/del-ticket-a-produccion-con-ia", reviewWorkflowHeading);
  await page.goBack();
  await assertRoute("articulos", "Artículos");
  await page.goBack();
  await assertRoute("casos/evolucion-spa", study);
  await page.goForward();
  await assertRoute("articulos", "Artículos");

  expect((await page.goto(root + "articulos/no-publicado/?origen=prueba")).status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Página no encontrada", exact: true }),
  ).toBeVisible();
  await expect(page).toHaveTitle("Página no encontrada | Ariel Aguilar");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "La dirección no corresponde a una página del portafolio.",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  for (const selector of [
    'link[rel="canonical"]',
    'meta[property="og:url"]',
    'meta[property="og:title"]',
    'meta[property="og:description"]',
    'meta[name="twitter:title"]',
    'meta[name="twitter:description"]',
  ])
    await expect(page.locator(selector)).toHaveCount(0);
  await page.getByRole("link", { name: /Volver al inicio/ }).click();
  await assertRoute("", "Ariel Aguilar");
});

// WEB-29/30: the default build must never initialize analytics, even with a valid grant.
const consentStorageKey = "portfolio.analytics-consent";
const analyticsHost = /(?:^|\.)(?:google-analytics\.com|googletagmanager\.com|doubleclick\.net)$/;

test("analytics remains inactive by default and on localhost with a valid consent record", async ({
  page,
  context,
}) => {
  const requests = [];
  await context.route("**/*", (route) => {
    if (analyticsHost.test(new URL(route.request().url()).hostname)) {
      requests.push(route.request().url());
      return route.abort();
    }
    return route.continue();
  });
  await page.addInitScript((key) => {
    localStorage.setItem(key, '{"version":2,"decision":"accepted"}');
  }, consentStorageKey);
  await page.goto("./");
  await expect(page.getByRole("heading", { name: "Ariel Aguilar", level: 1 })).toBeVisible();
  await expect(page.getByRole("region", { name: "Privacidad y preferencias" })).toHaveCount(0);
  await page
    .getByRole("link", { name: /Conocer mi evolución profesional/ })
    .first()
    .click();
  await expect(page.getByRole("heading", { name: career, level: 1 })).toBeVisible();
  await page.goBack();
  await page.locator('a.hero-primary[data-analytics-action="case-spa"]').click();
  await expect(page.getByRole("heading", { name: study, level: 1 })).toBeVisible();
  expect(requests).toEqual([]);
  expect(
    (await context.cookies()).filter((cookie) => /^portfolio_web_ga/.test(cookie.name)),
  ).toEqual([]);
});

// Explicit test-only mode: all browser requests are intercepted, the Pages
// origin is served from the local build, the GA script is a harmless fake.
// With a real measurement ID this test fails before opening any page.
if (process.env.WEB29_FAKE_ANALYTICS === "1") {
  test("analytics mocked Pages: opt-in, canonical SPA views, professional actions, revocation", async ({
    page,
    context,
  }, testInfo) => {
    expect(process.env.VITE_GA_MEASUREMENT_ID).toBe("G-TEST000001");
    expect(process.env.VITE_ANALYTICS_ENABLED).toBe("true");
    const origin = "https://arielaguilarit.github.io";
    const tagRequests = [];
    const otherRequests = [];
    await context.route("**/*", async (route) => {
      const url = new URL(route.request().url());
      if (url.origin === origin && url.pathname.startsWith(root)) {
        const response = await page.request.get(
          "http://127.0.0.1:4173" + url.pathname + url.search,
        );
        return route.fulfill({ response });
      }
      if (
        url.origin === "https://www.googletagmanager.com" &&
        url.pathname === "/gtag/js" &&
        url.searchParams.get("id") === "G-TEST000001"
      ) {
        tagRequests.push(url.href);
        return route.fulfill({
          contentType: "application/javascript",
          body: "/* fake tag: no network */",
        });
      }
      if (analyticsHost.test(url.hostname)) otherRequests.push(url.href);
      return route.abort();
    });
    const commands = () =>
      page.evaluate(() => (window.dataLayer || []).map((entry) => Array.from(entry)));
    // The browser clicks are trusted (pointer/touch/Enter); suppress external
    // navigation only in this fixture, after the app's capture listener.
    await page.addInitScript(() => {
      document.addEventListener("click", (event) => {
        const link =
          event.target instanceof Element && event.target.closest("a[data-analytics-action]");
        if (link && (link.protocol === "mailto:" || link.origin !== location.origin))
          event.preventDefault();
      });
    });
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
    expect(tagRequests).toHaveLength(1);
    expect(otherRequests).toEqual([]);
    expect(
      (await context.cookies()).filter((cookie) => /^portfolio_web_ga/.test(cookie.name)),
    ).toEqual([]);
  });
}
