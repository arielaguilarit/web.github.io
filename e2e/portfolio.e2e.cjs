const { test, expect } = require("@playwright/test");

const root = "/web.github.io/";
const career = "Mi evolución profesional";
const study = "De múltiples hosts a una experiencia integrada";

test("stale HTML recovers the requested lab once and removes the release marker", async ({
  page,
  request,
}) => {
  const version = await (await request.get(root + "version.json")).json();
  expect(version).toMatch(/^[a-f0-9]{32}$/);
  let reloads = 0;
  await page.route("**/web.github.io/**", async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname !== root) return route.continue();
    if (url.searchParams.has("__release")) {
      reloads++;
      return route.continue();
    }
    const response = await route.fetch();
    const body = (await response.text()).replace(version, "0".repeat(32));
    await route.fulfill({ response, body });
  });
  await page.goto("engineering-lab?demo=circuit-breaker#demo");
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
    if (req.isNavigationRequest() && req.url().includes("__release=")) reloads++;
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
  await page
    .getByRole("link", { name: /Ver caso de evolución de plataforma/ })
    .first()
    .click();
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
    await page.goto(route + "?e2e=1");
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    expect(new URL(page.url()).pathname).toBe(root + route);
    expect(new URL(page.url()).search).toBe("?e2e=1");
    await page.reload();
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
  ["ai-engineering", "AI Engineering"],
  ["articulos", "Artículos"],
  ["ruta-inexistente", "Página no encontrada"],
]) {
  test("direct navigation and reload: " + route, async ({ page }) => {
    await page.goto(route + "?e2e=1");
    const title = page.getByRole("heading", { level: 1, name: heading });
    await expect(title).toBeVisible();
    expect(new URL(page.url()).pathname).toBe(root + route);
    expect(new URL(page.url()).search).toBe("?e2e=1");
    await page.reload();
    await expect(title).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(
      true,
    );
    await page.getByRole("link", { name: /Volver al inicio/ }).click();
    await expect(page).toHaveURL(new RegExp(root + "$"));
  });
}

test("architecture index links to the existing SPA case", async ({ page }) => {
  await page.goto("arquitectura");
  await page.getByRole("link", { name: "Ver caso de evolución de plataforma" }).click();
  await expect(page.getByRole("heading", { level: 1, name: study })).toBeVisible();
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
  await expect(page.getByText("Propuesta arquitectónica", { exact: true })).toBeVisible();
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
