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
    description: "Sistema web para monitorear y controlar flotas mediante GPS.",
    technologies: "Web, GPS; stack específico no documentado.",
    contribution:
      "Participé en el desarrollo y la coordinación de alcance, proveedores y recursos.",
    evidence: "Experiencia profesional documentada; sin indicadores cuantitativos publicados.",
  },
  {
    id: "integrations",
    title: "Integración de plataformas",
    category: "Integraciones",
    status: "Experiencia realizada",
    description: "Integración de sistemas y procesos con distintas dependencias.",
    technologies: "ERP, gestores documentales, APIs y middleware.",
    contribution: "Participé en iniciativas de integración, análisis y documentación.",
    evidence: "Alcance y resultados cuantitativos pendientes de validación.",
  },
  {
    id: "logistics",
    title: "Seguimiento y automatización logística",
    category: "Integraciones",
    status: "Experiencia realizada",
    description: "Integraciones para seguimiento logístico y procesamiento asíncrono.",
    technologies: "JavaScript, cloud, CRM y colas.",
    contribution:
      "Trabajé en integraciones y en la estabilización del envío concurrente de correos.",
    evidence: "Mejora cualitativa documentada; sin métricas verificadas de rendimiento.",
  },
  {
    id: "authorizations",
    title: "Autorizaciones transversales",
    category: "Aplicaciones",
    status: "Desarrollo realizado",
    description: "Módulo de autorizaciones con requisitos de control y trazabilidad.",
    technologies: "Integración Frontend y servicios; stack específico no publicado.",
    contribution: "Desarrollé el módulo y colaboré con otras especialidades técnicas.",
    evidence: "Desarrollo documentado; sin detalles internos ni métricas publicados.",
  },
  {
    id: "spa",
    title: "Evolución de arquitectura Frontend",
    category: "Arquitectura",
    status: "Propuesta arquitectónica",
    description: "Evolución desde múltiples hosts hacia una SPA con Shell persistente.",
    technologies: "SPA, módulos remotos y Lighthouse.",
    contribution: "Analicé deuda técnica y propuse una evolución de capacidades compartidas.",
    evidence: "Caso documentado; alcance de implementación y resultados aún sin confirmar.",
    route: ROUTES.spaCase,
    linkLabel: "Ver caso de evolución de plataforma",
  },
  {
    id: "portfolio",
    title: "Portafolio profesional",
    category: "Ingeniería",
    status: "Sitio publicado",
    description: "Evolución incremental de un sitio estático y sus prácticas de ingeniería.",
    technologies: "React, TypeScript, Vite, Vitest, Playwright y GitHub Actions.",
    contribution: "Arquitectura modular, pruebas automatizadas y flujo de integración por PR.",
    evidence: "Sitio navegable y entregas versionadas; sin métricas de negocio atribuidas.",
    route: ROUTES.home,
    linkLabel: "Explorar portafolio",
  },
];
