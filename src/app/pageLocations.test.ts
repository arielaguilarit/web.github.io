import { describe, expect, it } from "vitest";
import { ROUTES } from "./routes";
import { normalizeDirectoryPath, publicPageUrl, publicRoutes } from "./pageLocations";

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
