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

type PageMetadata = Readonly<{ title: string; description: string }>;

const interiorPages = {
  [ROUTES.career]: {
    title: "Mi evolución profesional",
    description:
      "La trayectoria de Ariel Aguilar desde el desarrollo de software y la integración de sistemas hasta la arquitectura y el liderazgo técnico.",
  },
  [ROUTES.architecture]: sections.architecture,
  [ROUTES.spaCase]: {
    title: "De múltiples hosts a una experiencia integrada",
    description:
      "Caso real de evolución frontend hacia una SPA modular: diagnóstico, arquitectura compartida, implementación con el equipo y resultados de rendimiento.",
  },
  [ROUTES.projects]: {
    title: "Proyectos",
    description:
      "Problemas, decisiones de arquitectura, aportes y aprendizajes de proyectos implementados por Ariel Aguilar en integración y evolución de plataformas.",
  },
  [ROUTES.lab]: sections.lab,
  [ROUTES.playground]: sections.playground,
  [ROUTES.ai]: sections.ai,
  [ROUTES.aiCase]: { title: aiCase.title, description: aiCase.summary },
  [ROUTES.articles]: sections.articles,
} satisfies Record<Exclude<(typeof ROUTES)[keyof typeof ROUTES], typeof ROUTES.home>, PageMetadata>;

const withBrand = ({ title, description }: PageMetadata): PageMetadata => ({
  title: `${title} | Ariel Aguilar`,
  description,
});

export function getPublicPageMetadata(route: AppRoute): PageMetadata {
  if (route === ROUTES.home) return homePage;
  const entry = articleRoutes.find(({ path }) => path === route);
  if (entry) return withBrand({ title: entry.article.title, description: entry.article.summary });
  if (Object.hasOwn(interiorPages, route))
    return withBrand(interiorPages[route as keyof typeof interiorPages]);
  throw new Error(`Missing metadata for public route: ${route}`);
}

export const notFoundPageMetadata = withBrand(notFoundPage);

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
  const metadata = route ? getPublicPageMetadata(route) : notFoundPageMetadata;
  const currentCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  document.title = metadata.title;
  setMeta("name", "description", metadata.description);
  setMeta("name", "robots", route ? "index, follow" : "noindex");
  setMeta("property", "og:title", route ? metadata.title : undefined);
  setMeta("property", "og:description", route ? metadata.description : undefined);
  setMeta("name", "twitter:title", route ? metadata.title : undefined);
  setMeta("name", "twitter:description", route ? metadata.description : undefined);
  setMeta("property", "og:url", route ? publicPageUrl(route, base) : undefined);

  if (!route) {
    currentCanonical?.remove();
    return;
  }

  const canonical = currentCanonical ?? document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = publicPageUrl(route, base);
  if (!currentCanonical) document.head.append(canonical);
}

function setMeta(attribute: "name" | "property", key: string, value?: string) {
  const current = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (value === undefined) {
    current?.remove();
    return;
  }
  const tag = current ?? document.createElement("meta");
  tag.setAttribute(attribute, key);
  tag.content = value;
  if (!current) document.head.append(tag);
}
