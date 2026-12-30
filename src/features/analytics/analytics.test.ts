import { describe, expect, it, vi } from "vitest";
import { ANALYTICS_BASE, ANALYTICS_ORIGIN, resolveAnalyticsConfig } from "./config";
import { analyticsPage, sanitizeReferrer, type PageContext } from "./pages";
import { AnalyticsController } from "./controller";
import type { InterestEvent } from "./interest";
import { publicRoutes, publicPageUrl, getPublicPageMetadata } from "../../app/pageLocations";

const valid = {
  production: true,
  enabled: "true",
  measurementId: "G-TEST000001",
  origin: ANALYTICS_ORIGIN,
  base: ANALYTICS_BASE,
  pathname: ANALYTICS_BASE,
};

describe("puerta de analítica y rutas públicas", () => {
  it("solo resuelve configuración exacta", () => {
    expect(resolveAnalyticsConfig(valid)).toEqual({ measurementId: "G-TEST000001" });
  });
  it.each([
    { production: false },
    { enabled: undefined },
    { enabled: "false" },
    { enabled: true },
    { measurementId: undefined },
    { measurementId: "AW-TEST000001" },
    { measurementId: "G-foo" },
    { measurementId: "G-TEST000001&x=1" },
    { origin: "https://arielaguilarit.github.io.evil.test" },
    { origin: "http://arielaguilarit.github.io" },
    { origin: "http://localhost:4173" },
    { origin: "https://arielaguilarit.github.io:8443" },
    { base: "/" },
    { pathname: "/other" },
    { pathname: "/web.github.iox/" },
  ])("falla cerrada con %j", (change) => {
    expect(resolveAnalyticsConfig({ ...valid, ...change })).toBeNull();
  });
  it("usa exclusivamente las rutas y títulos del manifiesto", () => {
    for (const route of publicRoutes) {
      expect(analyticsPage(route, "?secret=sensitive&email=fake@example.test")).toEqual({
        page_location: publicPageUrl(route, ANALYTICS_BASE),
        page_title: getPublicPageMetadata(route).title,
        route_id: route === "/" ? "home" : route.slice(1).replaceAll("/", "_").replaceAll("-", "_"),
      });
    }
    expect(analyticsPage("/proyectos/")).toEqual(analyticsPage("/proyectos"));
    expect(analyticsPage("/no-publicado@example.test")).toBeNull();
    expect(analyticsPage("/engineering-lab", "?juego=gato&email=fake@example.test")).toBe(
      "redirect",
    );
    expect(analyticsPage("/engineering-lab", "?juego=no-existe")).not.toBe("redirect");
  });
  it("mantiene un route_id único por cada ruta del manifiesto", () => {
    const ids = publicRoutes.map((route) => {
      const page = analyticsPage(route);
      return page && page !== "redirect" ? page.route_id : null;
    });
    expect(ids).not.toContain(null);
    expect(new Set(ids).size).toBe(publicRoutes.length);
  });
  it("elimina query, hash, rutas libres, credenciales y subdominios arbitrarios del referrer", () => {
    expect(sanitizeReferrer("https://www.linkedin.com/in/fake-person?private=yes#token")).toBe(
      "https://www.linkedin.com/",
    );
    expect(sanitizeReferrer(ANALYTICS_ORIGIN + ANALYTICS_BASE + "proyectos/?email=x#private")).toBe(
      ANALYTICS_ORIGIN + ANALYTICS_BASE + "proyectos/",
    );
    for (const ref of [
      "",
      "unknown",
      "https://user:pass@www.linkedin.com/path",
      "https://person.linkedin.com/path",
      "https://other.test/path",
      ANALYTICS_ORIGIN + ANALYTICS_BASE + "unknown",
    ]) {
      expect(sanitizeReferrer(ref)).toBe("");
    }
  });
});

function harness() {
  let allowed = false;
  let durableDenial = true;
  let ready = () => {};
  let error = () => {};
  const views: PageContext[] = [];
  const events: { event: InterestEvent; page: PageContext }[] = [];
  const transport = {
    load: vi.fn((onReady: () => void, onError: () => void) => {
      ready = onReady;
      error = onError;
    }),
    pageView: vi.fn((page: PageContext) => {
      views.push(page);
      return true;
    }),
    event: vi.fn((event: InterestEvent, page: PageContext) => {
      events.push({ event, page });
      return true;
    }),
    stop: vi.fn(),
    clearCookies: vi.fn(),
  };
  const reload = vi.fn();
  const controller = new AnalyticsController({
    transport,
    allowed: () => allowed,
    durableDenial: () => durableDenial,
    initialReferrer: () => "https://www.google.cl/search?q=private",
    reload,
  });
  return {
    controller,
    transport,
    views,
    events,
    reload,
    grant() {
      allowed = true;
      controller.reconcile();
    },
    deny(durable = true) {
      allowed = false;
      durableDenial = durable;
      controller.reconcile();
    },
    ready() {
      ready();
    },
    error() {
      error();
    },
  };
}

describe("orquestación SPA", () => {
  it("sin consentimiento no carga, no conserva historia y solo mide ruta vigente al cargar", () => {
    const h = harness();
    h.controller.route("/", "");
    h.controller.route("/proyectos", "");
    expect(h.transport.load).not.toHaveBeenCalled();
    h.grant();
    h.controller.route("/arquitectura", "?email=private");
    h.ready();
    expect(h.views).toEqual([
      {
        page_location: ANALYTICS_ORIGIN + ANALYTICS_BASE + "arquitectura/",
        page_title: getPublicPageMetadata("/arquitectura").title,
        route_id: "arquitectura",
        page_referrer: "https://www.google.cl/",
      },
    ]);
    h.controller.route("/arquitectura", "?utm_source=private");
    h.controller.reconcile();
    expect(h.views).toHaveLength(1);
  });
  it("deduplica rerender, query, slash y redirect; cuenta A→B→A y referrer previo", () => {
    const h = harness();
    h.controller.route("/", "");
    h.grant();
    h.ready();
    h.controller.route("/", "?secret=true");
    h.controller.route("/engineering-lab", "?juego=gato");
    h.controller.route("/playground", "?juego=gato");
    h.controller.route("/playground/", "?juego=snake");
    h.controller.route("/", "");
    expect(h.views.map((v) => v.page_location)).toEqual([
      ANALYTICS_ORIGIN + ANALYTICS_BASE,
      ANALYTICS_ORIGIN + ANALYTICS_BASE + "playground/",
      ANALYTICS_ORIGIN + ANALYTICS_BASE,
    ]);
    expect(h.views[1]?.page_referrer).toBe(h.views[0]?.page_location);
    expect(h.views[2]?.page_referrer).toBe(h.views[1]?.page_location);
    expect(h.transport.load).toHaveBeenCalledTimes(1);
  });
  it("no emite ruta obsoleta si el SDK termina de cargar durante redirect", () => {
    const h = harness();
    h.controller.route("/", "");
    h.grant();
    h.controller.route("/engineering-lab", "?juego=gato");
    h.ready();
    h.controller.reconcile();
    expect(h.views).toEqual([]);
    h.controller.route("/playground", "?juego=gato");
    expect(h.views.map((view) => view.page_location)).toEqual([
      ANALYTICS_ORIGIN + ANALYTICS_BASE + "playground/",
    ]);
    expect(h.transport.load).toHaveBeenCalledTimes(1);
    expect(h.reload).not.toHaveBeenCalled();
  });
  it("no inicia en 404 o redirección; desactiva SDK en 404 activo y reinicia documento al retornar", () => {
    const h = harness();
    h.grant();
    h.controller.route("/unknown/private", "");
    h.controller.route("/engineering-lab", "?juego=gato");
    expect(h.transport.load).not.toHaveBeenCalled();
    h.controller.route("/playground", "");
    h.ready();
    h.controller.route("/unknown/private", "");
    expect(h.transport.stop).toHaveBeenCalledWith(false);
    h.controller.route("/playground", "");
    expect(h.reload).toHaveBeenCalledTimes(1);
    expect(h.views).toHaveLength(1);
  });
  it("revocar carga pendiente invalida callback e impide replay al reaceptar", () => {
    const h = harness();
    h.controller.route("/", "");
    h.grant();
    h.deny();
    h.ready();
    expect(h.transport.stop).toHaveBeenCalledWith(true);
    expect(h.views).toEqual([]);
    h.grant();
    h.ready();
    expect(h.reload).toHaveBeenCalledTimes(1);
    expect(h.views).toEqual([]);
  });
  it("revoca sesión activa y recarga únicamente con denegación durable", () => {
    const h = harness();
    h.controller.route("/", "");
    h.grant();
    h.ready();
    h.deny(false);
    expect(h.transport.stop).toHaveBeenCalledWith(true);
    expect(h.reload).not.toHaveBeenCalled();
    h.controller.route("/proyectos", "");
    expect(h.views).toHaveLength(1);
    h.grant();
    expect(h.reload).toHaveBeenCalledTimes(1);
  });
  it("revoca consentimiento durable y solicita exactamente una recarga", () => {
    const h = harness();
    h.controller.route("/", "");
    h.grant();
    h.ready();
    h.deny();
    h.controller.reconcile();
    expect(h.reload).toHaveBeenCalledTimes(1);
    expect(h.views).toHaveLength(1);
  });
  it("error/adblock falla cerrado sin reintentos ni vistas", () => {
    const h = harness();
    h.controller.route("/", "");
    h.grant();
    h.error();
    h.controller.route("/proyectos", "");
    h.ready();
    expect(h.transport.load).toHaveBeenCalledTimes(1);
    expect(h.transport.stop).toHaveBeenCalledWith(true);
    expect(h.views).toEqual([]);
  });
});

describe("acciones profesionales condicionadas", () => {
  it("omite clics preconsentimiento y durante carga, sin replay", () => {
    const h = harness();
    h.controller.route("/", "");
    h.controller.trackAction("avatar-email");
    h.grant();
    h.controller.trackAction("avatar-github");
    h.ready();
    expect(h.events).toEqual([]);
    h.controller.trackAction("avatar-github");
    h.controller.trackAction("avatar-github");
    expect(h.events).toHaveLength(2);
    expect(h.events[0]).toEqual({
      event: {
        name: "professional_link_click",
        params: { destination: "github", placement: "avatar" },
      },
      page: h.views[0],
    });
  });
  it("rechaza acciones fuera de la ruta y mantiene contexto canónico de origen", () => {
    const h = harness();
    h.controller.route("/", "?fake=private");
    h.grant();
    h.ready();
    h.controller.trackAction("article-probar-rutas-directas");
    h.controller.trackAction("__proto__");
    h.controller.trackAction({ name: "contact_click" });
    h.controller.trackAction("contact-email");
    h.controller.route("/proyectos", "?test=private");
    h.controller.trackAction("avatar-email");
    h.controller.trackAction("project-portfolio");
    expect(h.events).toEqual([
      {
        event: { name: "contact_click", params: { channel: "email", placement: "contact" } },
        page: h.views[0],
      },
      {
        event: { name: "content_select", params: { category: "project", content_id: "portfolio" } },
        page: h.views[1],
      },
    ]);
  });
  it("descarta acciones durante redirect, 404 y después de revocar", () => {
    const h = harness();
    h.controller.route("/", "");
    h.grant();
    h.ready();
    h.controller.route("/engineering-lab", "?juego=gato");
    h.controller.trackAction("avatar-email");
    h.controller.route("/playground", "?juego=gato");
    h.controller.trackAction("demo-agentes");
    h.controller.route("/unknown/private", "");
    h.controller.trackAction("contact-email");
    h.deny(false);
    h.controller.trackAction("avatar-github");
    expect(h.events).toEqual([]);
  });
  it("no emite después de revocar en sesión lista", () => {
    const h = harness();
    h.controller.route("/", "");
    h.grant();
    h.ready();
    h.controller.trackAction("contact-github");
    h.deny();
    h.controller.trackAction("contact-email");
    expect(h.events).toHaveLength(1);
    expect(h.reload).toHaveBeenCalledTimes(1);
  });
});
