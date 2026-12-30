/** One marker per explicit user action; payloads are reconstructed from this catalog. */
type ProfessionalLink = Readonly<{
  name: "professional_link_click";
  params: Readonly<{ destination: "linkedin" | "github"; placement: "avatar" | "contact" }>;
}>;
type Contact = Readonly<{
  name: "contact_click";
  params: Readonly<{ channel: "email"; placement: "avatar" | "contact" | "conversation" }>;
}>;
type Content = Readonly<{
  name: "content_select";
  params: Readonly<
    | { category: "project"; content_id: "spa" | "portfolio" }
    | {
        category: "article";
        content_id:
          | "probar-rutas-directas"
          | "evolucionar-portafolio-con-ia"
          | "del-ticket-a-produccion-con-ia";
      }
    | { category: "case"; content_id: "spa" | "ia" }
    | { category: "demo"; content_id: "eventos" | "microfrontends" | "circuit-breaker" | "agentes" }
  >;
}>;
export type InterestEvent = ProfessionalLink | Contact | Content;
type CatalogEntry = Readonly<{ routes: readonly string[]; event: InterestEvent }>;

function profile(
  destination: ProfessionalLink["params"]["destination"],
  placement: ProfessionalLink["params"]["placement"],
): CatalogEntry {
  return {
    routes: ["home"],
    event: { name: "professional_link_click", params: { destination, placement } },
  };
}
function email(placement: Contact["params"]["placement"]): CatalogEntry {
  return {
    routes: ["home"],
    event: { name: "contact_click", params: { channel: "email", placement } },
  };
}
function content(params: Content["params"], routes: readonly string[]): CatalogEntry {
  return { routes, event: { name: "content_select", params } };
}

const catalog = {
  "avatar-github": profile("github", "avatar"),
  "avatar-linkedin": profile("linkedin", "avatar"),
  "contact-github": profile("github", "contact"),
  "contact-linkedin": profile("linkedin", "contact"),
  "avatar-email": email("avatar"),
  "contact-email": email("contact"),
  "conversation-email": email("conversation"),
  "project-spa": content({ category: "project", content_id: "spa" }, ["proyectos"]),
  "project-portfolio": content({ category: "project", content_id: "portfolio" }, ["proyectos"]),
  "article-probar-rutas-directas": content(
    { category: "article", content_id: "probar-rutas-directas" },
    ["articulos"],
  ),
  "article-evolucionar-portafolio-con-ia": content(
    { category: "article", content_id: "evolucionar-portafolio-con-ia" },
    ["articulos"],
  ),
  "article-del-ticket-a-produccion-con-ia": content(
    { category: "article", content_id: "del-ticket-a-produccion-con-ia" },
    ["articulos"],
  ),
  "case-spa": content({ category: "case", content_id: "spa" }, ["home", "arquitectura"]),
  "case-ai": content({ category: "case", content_id: "ia" }, ["home", "ai_engineering"]),
  "demo-eventos": content({ category: "demo", content_id: "eventos" }, ["engineering_lab"]),
  "demo-microfrontends": content({ category: "demo", content_id: "microfrontends" }, [
    "engineering_lab",
    "arquitectura",
    "casos_evolucion_spa",
  ]),
  "demo-circuit-breaker": content({ category: "demo", content_id: "circuit-breaker" }, [
    "engineering_lab",
  ]),
  "demo-agentes": content({ category: "demo", content_id: "agentes" }, [
    "home",
    "engineering_lab",
    "ai_engineering",
    "casos_ingenieria_asistida_por_ia",
  ]),
} satisfies Record<string, CatalogEntry>;

export function resolveInterestEvent(action: unknown, routeId: string): InterestEvent | null {
  if (typeof action !== "string" || !Object.hasOwn(catalog, action)) return null;
  const entry = catalog[action as keyof typeof catalog];
  if (!entry.routes.includes(routeId)) return null;
  return { name: entry.event.name, params: { ...entry.event.params } } as InterestEvent;
}

function equalEvent(value: unknown, expected: InterestEvent): boolean {
  if (
    !value ||
    typeof value !== "object" ||
    Object.keys(value).length !== 2 ||
    !Object.hasOwn(value, "name") ||
    !Object.hasOwn(value, "params") ||
    !("name" in value) ||
    !("params" in value) ||
    value.name !== expected.name ||
    !value.params ||
    typeof value.params !== "object"
  )
    return false;
  const params = value.params;
  return (
    Object.keys(params).length === Object.keys(expected.params).length &&
    Object.entries(expected.params).every(
      ([key, expectedValue]) =>
        Object.hasOwn(params, key) && (params as Record<string, unknown>)[key] === expectedValue,
    )
  );
}

/** Reject unknown keys/values, and return only trusted catalog data, never caller data. */
export function validatedInterestEvent(value: unknown, routeId: string): InterestEvent | null {
  try {
    return (
      Object.values(catalog).find(
        (entry) => entry.routes.includes(routeId) && equalEvent(value, entry.event),
      )?.event ?? null
    );
  } catch {
    return null;
  }
}

/** One native click covers mouse, touch and anchor Enter activation. */
export function interestActionFromTarget(target: EventTarget | null): string | null {
  return target instanceof Element
    ? (target.closest("a[data-analytics-action]")?.getAttribute("data-analytics-action") ?? null)
    : null;
}
