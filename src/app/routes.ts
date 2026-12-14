// Stable public paths; BrowserRouter owns the Pages base prefix.
export const ROUTES = {
  home: "/",
  career: "/evolucion-profesional",
  spaCase: "/casos/evolucion-spa",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
