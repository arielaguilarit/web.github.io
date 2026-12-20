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
    description: "Seguimiento de vehículos mediante una aplicación web.",
    technologies: "Geolocalización por GPS.",
    contribution: "Participé en el desarrollo y coordiné proveedores y recursos.",
    evidence:
      "Fue mi primer proyecto completo, desde la definición del alcance hasta el desarrollo.",
  },
  {
    id: "integrations",
    title: "Integración de plataformas",
    category: "Integraciones",
    status: "Experiencia realizada",
    description:
      "Intercambio de datos entre aplicaciones de gestión documental y sistemas empresariales.",
    technologies: "ERP, gestores documentales, APIs y middleware.",
    contribution: "Analicé y documenté dependencias entre procesos.",
    evidence: "El análisis permitió identificar qué procesos dependían de cada interfaz.",
  },
  {
    id: "logistics",
    title: "Seguimiento y automatización logística",
    category: "Integraciones",
    status: "Experiencia realizada",
    description: "Seguimiento logístico con notificaciones asíncronas.",
    technologies: "JavaScript, CRM, servicios en la nube y colas.",
    contribution: "Trabajé en el envío concurrente de correos mediante colas.",
    evidence: "Contribuí a estabilizar los envíos. No dispongo de cifras comparables.",
  },
  {
    id: "authorizations",
    title: "Autorizaciones transversales",
    category: "Aplicaciones",
    status: "Desarrollo realizado",
    description: "Autorizaciones compartidas por varios procesos con requisitos de auditoría.",
    technologies: "Interfaz web y servicios de autorización.",
    contribution: "Desarrollé el módulo junto con especialistas en servicios y operación.",
    evidence: "El módulo se desarrolló con requisitos de trazabilidad y control.",
  },
  {
    id: "spa",
    title: "Evolución de arquitectura Frontend",
    category: "Arquitectura",
    status: "Evolución implementada",
    description: "La navegación entre hosts repetía llamadas a servicios y recargaba la interfaz.",
    technologies: "SPA, módulos remotos y Lighthouse.",
    contribution: "Propuse mantener la navegación y la sesión en un shell persistente.",
    evidence: "El caso detalla el diagnóstico y lo observado en las pruebas del proyecto.",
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
    evidence: "Engineering Lab permite reproducir fallos y reintentos en una cola simulada.",
    route: ROUTES.home,
    linkLabel: "Explorar portafolio",
  },
];
