import { afterEach, describe, expect, it } from "vitest";
import { ROUTES } from "./routes";
import {
  getPublicPageMetadata,
  normalizeDirectoryPath,
  notFoundPage,
  publicPageUrl,
  publicRoutes,
  setPageLocationMetadata,
} from "./pageLocations";

const base = "/web.github.io/";

describe("public directory locations", () => {
  it("uses the directory URL for canonical metadata on root and nested routes", () => {
    expect(publicPageUrl(ROUTES.home, base)).toBe(
      "https://arielaguilarit.github.io/web.github.io/",
    );
    expect(publicPageUrl(ROUTES.spaCase, base)).toBe(
      "https://arielaguilarit.github.io/web.github.io/casos/evolucion-spa/",
    );
  });

  it("normalizes only known directory and index aliases without changing router paths", () => {
    for (const route of publicRoutes) {
      const path = base + route.slice(1);
      const directory = route === ROUTES.home ? path : path + "/";
      expect(normalizeDirectoryPath(path, base)).toBe(path);
      expect(normalizeDirectoryPath(directory, base)).toBe(path);
      expect(normalizeDirectoryPath(directory + "index.html", base)).toBe(path);
    }
    for (const path of [
      "/otro/",
      base + "inexistente/",
      base + "Proyectos/",
      base + "otro/index.html",
      base + "articulos/no-publicado/index.html",
    ]) {
      expect(normalizeDirectoryPath(path, base)).toBe(path);
    }
  });
});

const expectedTitles = {
  "/": "Ariel Aguilar | Technical Lead y evolución de plataformas",
  "/evolucion-profesional": "Mi evolución profesional | Ariel Aguilar",
  "/arquitectura": "Arquitectura | Ariel Aguilar",
  "/casos/evolucion-spa": "De múltiples hosts a una experiencia integrada | Ariel Aguilar",
  "/proyectos": "Proyectos | Ariel Aguilar",
  "/engineering-lab": "Engineering Lab | Ariel Aguilar",
  "/playground": "Playground | Ariel Aguilar",
  "/ai-engineering": "AI Engineering | Ariel Aguilar",
  "/casos/ingenieria-asistida-por-ia":
    "De asistente de código a equipo de ingeniería | Ariel Aguilar",
  "/articulos": "Artículos | Ariel Aguilar",
  "/articulos/probar-rutas-directas":
    "Por qué mi portafolio devolvía 404 aunque la página cargaba | Ariel Aguilar",
  "/articulos/evolucionar-portafolio-con-ia":
    "Lo que aprendí al construir mi portafolio con IA | Ariel Aguilar",
  "/articulos/del-ticket-a-produccion-con-ia":
    "Del ticket a producción: cómo trabajo con agentes de IA | Ariel Aguilar",
} as const;

const socialFields = [
  'meta[property="og:title"]',
  'meta[property="og:description"]',
  'meta[property="og:url"]',
  'meta[name="twitter:title"]',
  'meta[name="twitter:description"]',
] as const;

describe("one metadata authority for all indexable routes and errors", () => {
  const initialHead = document.head.innerHTML;
  afterEach(() => {
    document.head.innerHTML = initialHead;
  });

  function singleContent(selector: string) {
    const elements = document.head.querySelectorAll<HTMLMetaElement>(selector);
    expect(elements).toHaveLength(1);
    return elements[0]?.content;
  }

  it("has exact current titles and distinct non-empty descriptions for every published route", () => {
    expect([...publicRoutes].sort()).toEqual(Object.keys(expectedTitles).sort());
    const descriptions = publicRoutes.map((route) => {
      const metadata = getPublicPageMetadata(route);
      expect(metadata.title).toBe(expectedTitles[route as keyof typeof expectedTitles]);
      expect(metadata.description.trim().length).toBeGreaterThan(20);
      return metadata.description;
    });
    expect(new Set(descriptions).size).toBe(publicRoutes.length);
  });

  it("writes each valid route exactly once, removes indexable/social error metadata and restores it on recovery", () => {
    // Start with a real-like stale Home head, including unrelated image metadata.
    document.head.innerHTML =
      '<title>Stale</title><meta name="description" content="Stale"><meta name="robots" content="noindex"><link rel="canonical" href="https://example.invalid/"><meta property="og:image" content="kept">';
    const assertValid = (route: (typeof publicRoutes)[number]) => {
      const expected = getPublicPageMetadata(route);
      const url = publicPageUrl(route, base);
      expect(document.title).toBe(expected.title);
      expect(document.head.querySelectorAll("title")).toHaveLength(1);
      expect(singleContent('meta[name="description"]')).toBe(expected.description);
      expect(singleContent('meta[name="robots"]')).toBe("index, follow");
      expect(singleContent('meta[property="og:title"]')).toBe(expected.title);
      expect(singleContent('meta[property="og:description"]')).toBe(expected.description);
      expect(singleContent('meta[property="og:url"]')).toBe(url);
      expect(singleContent('meta[name="twitter:title"]')).toBe(expected.title);
      expect(singleContent('meta[name="twitter:description"]')).toBe(expected.description);
      const canonicals = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
      expect(canonicals).toHaveLength(1);
      expect(canonicals[0]?.href).toBe(url);
      expect(singleContent('meta[property="og:image"]')).toBe("kept");
    };
    for (const route of publicRoutes) {
      setPageLocationMetadata(route, base);
      // Repeated calls (e.g. StrictMode) must not accumulate tags.
      setPageLocationMetadata(route, base);
      assertValid(route);
    }
    for (const unknown of ["/desconocida", "/articulos/no-publicado", "/Proyectos"]) {
      setPageLocationMetadata(unknown, base);
      setPageLocationMetadata(unknown, base);
      expect(document.title).toBe("Página no encontrada | Ariel Aguilar");
      expect(document.head.querySelectorAll("title")).toHaveLength(1);
      expect(singleContent('meta[name="description"]')).toBe(notFoundPage.description);
      expect(singleContent('meta[name="robots"]')).toBe("noindex");
      for (const selector of [...socialFields, 'link[rel="canonical"]']) {
        expect(document.head.querySelectorAll(selector)).toHaveLength(0);
      }
      expect(singleContent('meta[property="og:image"]')).toBe("kept");
      setPageLocationMetadata(ROUTES.home, base);
      assertValid(ROUTES.home);
      setPageLocationMetadata(ROUTES.spaCase, base);
      assertValid(ROUTES.spaCase);
    }
  });
});
