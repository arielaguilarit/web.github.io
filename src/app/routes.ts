import { articlePath, articles } from "../content/articles";

// Stable public paths; BrowserRouter owns the Pages base prefix.
export const ROUTES = {
  home: "/",
  career: "/evolucion-profesional",
  architecture: "/arquitectura",
  spaCase: "/casos/evolucion-spa",
  projects: "/proyectos",
  lab: "/engineering-lab",
  playground: "/playground",
  ai: "/ai-engineering",
  aiCase: "/casos/ingenieria-asistida-por-ia",
  articles: "/articulos",
} as const;

export const articleRoutes = articles.map((article) => ({
  path: articlePath(article.slug),
  article,
}));
export type AppRoute =
  (typeof ROUTES)[keyof typeof ROUTES] | (typeof articleRoutes)[number]["path"];

export const NAVIGATION = [
  { to: ROUTES.home, label: "Inicio" },
  { to: ROUTES.career, label: "Trayectoria profesional" },
  { to: ROUTES.architecture, label: "Arquitectura" },
  { to: ROUTES.projects, label: "Proyectos" },
  { to: ROUTES.lab, label: "Engineering Lab" },
  { to: ROUTES.ai, label: "AI Engineering" },
  { to: ROUTES.articles, label: "Artículos" },
  { to: ROUTES.playground, label: "Playground" },
] as const;
