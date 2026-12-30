import { findPublicRoute, getPublicPageMetadata, publicPageUrl } from "../../app/pageLocations";
import { ROUTES } from "../../app/routes";
import { findClassicGame } from "../games/gameCatalog";
import { ANALYTICS_BASE, ANALYTICS_ORIGIN } from "./config";

export type AnalyticsPage = Readonly<{
  page_location: string;
  page_title: string;
  route_id: string;
}>;
export type PageContext = AnalyticsPage & Readonly<{ page_referrer: string }>;
export type AnalyticsRoute = AnalyticsPage | "redirect" | null;

export function analyticsPage(pathname: string, search = ""): AnalyticsRoute {
  const route = findPublicRoute(pathname === "/" ? "/" : pathname.replace(/\/$/, ""));
  if (!route) return null;
  if (route === ROUTES.lab && findClassicGame(new URLSearchParams(search).get("juego"))) {
    return "redirect";
  }
  return {
    page_location: publicPageUrl(route, ANALYTICS_BASE),
    page_title: getPublicPageMetadata(route).title,
    route_id:
      route === ROUTES.home ? "home" : route.slice(1).replaceAll("/", "_").replaceAll("-", "_"),
  };
}

// Do not transmit arbitrary referrer paths, subdomains, parameters or fragments.
// Known professional/search sources retain origin-level attribution only.
const referralOrigins = new Set([
  "https://www.linkedin.com",
  "https://www.google.com",
  "https://www.google.cl",
  "https://github.com",
  "https://www.bing.com",
]);

export function sanitizeReferrer(raw: string): string {
  try {
    const url = new URL(raw);
    if (url.username || url.password) return "";
    if (url.origin === ANALYTICS_ORIGIN && url.pathname.startsWith(ANALYTICS_BASE)) {
      const page = analyticsPage("/" + url.pathname.slice(ANALYTICS_BASE.length), url.search);
      return page && page !== "redirect" ? page.page_location : "";
    }
    return referralOrigins.has(url.origin) ? url.origin + "/" : "";
  } catch {
    return "";
  }
}
