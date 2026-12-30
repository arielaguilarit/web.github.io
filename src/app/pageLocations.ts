import { aiCase } from "../content/aiEngineering";
import { sections } from "../content/sections";
import { articleRoutes, ROUTES } from "./routes";
import type { AppRoute } from "./routes";

export const publicRoutes: readonly AppRoute[] = [
  ...Object.values(ROUTES),
  ...articleRoutes.map(({ path }) => path),
];
const siteOrigin = "https://arielaguilarit.github.io";

export const notFoundPage = {
  title: "Página no encontrada",
  description: "La dirección no corresponde a una página del portafolio.",
} as const;

const homePage = {
  title: "Ariel Aguilar | Technical Lead y evolución de plataformas",
  description:
    "Ariel Aguilar, Technical Lead. Proyectos de integración, arquitectura frontend y experimentos de ingeniería de software con IA.",
} as const;

export function getEditorialPageMetadata(route: AppRoute) {
  if (route === ROUTES.aiCase) return { title: aiCase.title, description: aiCase.summary };
  if (route === ROUTES.articles) return sections.articles;
  if (route === ROUTES.playground) return sections.playground;
  const entry = articleRoutes.find(({ path }) => path === route);
  return entry ? { title: entry.article.title, description: entry.article.summary } : undefined;
}

export function findPublicRoute(pathname: string) {
  return publicRoutes.find((route) => route === pathname);
}

export function publicPageUrl(route: AppRoute, base: string) {
  const directory = route === ROUTES.home ? "" : `${route.slice(1)}/`;
  return new URL(base + directory, siteOrigin).href;
}

// Static hosts serve the directory index with a slash. Keep the existing
// router paths (including active NavLinks) without a second network request.
export function normalizeDirectoryPath(pathname: string, base: string) {
  if (!pathname.startsWith(base)) return pathname;
  const local = pathname
    .slice(base.length)
    .replace(/(?:\/|^)index\.html$/, "")
    .replace(/\/$/, "");
  const route = findPublicRoute("/" + local);
  return route ? base + route.slice(1) : pathname;
}

// An older cached 404 or release refresher may still load Home before
// handing back a same-site route. Consume the legacy value only once.
export function takeLegacyReleasePath(base: string) {
  try {
    const saved = sessionStorage.getItem("spa-path");
    if (!saved) return undefined;
    sessionStorage.removeItem("spa-path");
    if (location.pathname !== base || !saved.startsWith(base)) return undefined;
    const target = new URL(saved, location.origin);
    if (target.origin !== location.origin) return undefined;
    const pathname = normalizeDirectoryPath(target.pathname, base);
    if (!pathname.startsWith(base) || !findPublicRoute("/" + pathname.slice(base.length))) {
      return undefined;
    }
    return pathname + target.search + target.hash;
  } catch {
    return undefined;
  }
}

export function setPageLocationMetadata(pathname: string, base: string) {
  const route = findPublicRoute(pathname);
  const currentCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  const currentOgUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');

  if (robots) robots.content = route ? "index, follow" : "noindex";
  if (route === ROUTES.home) {
    document.title = homePage.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = homePage.description;
  }
  if (!route) {
    currentCanonical?.remove();
    currentOgUrl?.remove();
    return;
  }

  const url = publicPageUrl(route, base);
  const canonical = currentCanonical ?? document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = url;
  if (!currentCanonical) document.head.append(canonical);

  const ogUrl = currentOgUrl ?? document.createElement("meta");
  ogUrl.setAttribute("property", "og:url");
  ogUrl.content = url;
  if (!currentOgUrl) document.head.append(ogUrl);
}
