import { ROUTES } from "../app/routes";
import type { AppRoute } from "../app/routes";

export const projectCategories = [
  "Aplicaciones",
  "Integraciones",
  "Arquitectura",
  "Ingeniería",
] as const;

type ProjectCategory = (typeof projectCategories)[number];

export type Project = Readonly<{
  id: string;
  title: string;
  category: ProjectCategory;
  status: string;
  description: string;
  technologies: string;
  contribution: string;
  evidence: string;
  route?: AppRoute;
  linkLabel?: string;
}>;

export const projects: readonly Project[] = [
  {
    id: "fleet",
    title: "Monitoreo y control de flotas",
    category: "Aplicaciones",
    status: "Proyecto realizado",
    description:
      "Control y monitoreo de vehículos mediante una plataforma web conectada a dispositivos GPS.",
    technologies: "Aplicaciones web y geolocalización GPS.",
    contribution:
      "Lideré el diseño, desarrollo y puesta en marcha; coordiné alcance, estimaciones y recursos.",
    evidence:
      "Solución implementada para apoyar la operación de flotas. La validación iterativa permitió incorporar mejoras.",
  },
  {
    id: "integrations",
    title: "Integración de plataformas",
    category: "Integraciones",
    status: "Experiencia realizada",
    description:
      "Digitalización de procesos mediante firma electrónica e intercambio de datos entre aplicaciones y sistemas empresariales.",
    technologies: "APIs REST, middleware, SAP, UML y C4.",
    contribution: "Diseñé e implementé integraciones y documenté sus contratos y dependencias.",
    evidence:
      "Se habilitaron flujos digitales e interoperabilidad; no dispongo de indicadores históricos comparables.",
  },
  {
    id: "logistics",
    title: "Seguimiento y automatización logística",
    category: "Integraciones",
    status: "Experiencia realizada",
    description:
      "Integración del CRM con el seguimiento de encomiendas, además de notificaciones asíncronas.",
    technologies: "JavaScript, CRM, servicios en la nube y colas.",
    contribution:
      "Diseñé la integración y colaboré en la estabilización del envío concurrente mediante colas.",
    evidence:
      "Información centralizada y mejor trazabilidad comercial y operacional. No dispongo de cifras comparables.",
  },
  {
    id: "authorizations",
    title: "Autorizaciones transversales",
    category: "Aplicaciones",
    status: "Desarrollo realizado",
    description: "Gestión de autorizaciones transversal para diferentes procesos de negocio.",
    technologies: "Frontend, APIs y gestión de permisos.",
    contribution:
      "Participé en el rediseño junto con especialistas en frontend, servicios y operación.",
    evidence:
      "La solución incorporó una arquitectura de permisos más flexible y trazable para futuras capacidades.",
  },
  {
    id: "spa",
    title: "Evolución de arquitectura Frontend",
    category: "Arquitectura",
    status: "Evolución implementada",
    description: "La navegación entre hosts repetía llamadas a servicios y recargaba la interfaz.",
    technologies: "SPA, módulos remotos y Lighthouse.",
    contribution:
      "Lideré el diseño, implementación junto al equipo y salida a producción de un shell persistente.",
    evidence:
      "Speed Index aproximado de 12 a 4 s; primer contenido después del cambio en menos de 3 s. El caso explica los límites de la medición.",
    route: ROUTES.spaCase,
    linkLabel: "Ver caso de evolución de plataforma",
  },
  {
    id: "portfolio",
    title: "Portafolio profesional",
    category: "Ingeniería",
    status: "Sitio publicado",
    description:
      "Esta página personal en React evolucionó hasta incluir un laboratorio interactivo.",
    technologies: "React, TypeScript, Vite, Vitest, Playwright y GitHub Actions.",
    contribution: "Incorporé revisiones por PR, pruebas automáticas y desarrollo asistido por IA.",
    evidence:
      "El sitio incorpora CI, pruebas de regresión y un laboratorio de simulaciones de integración, navegación y agentes.",
    route: ROUTES.lab,
    linkLabel: "Explorar Engineering Lab",
  },
];
