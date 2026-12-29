export const sections = {
  architecture: {
    title: "Arquitectura",
    description:
      "Del monolito a los servicios, microfrontends y SPA: fundamentos, decisiones y aprendizajes que conectan arquitectura con la experiencia real del usuario.",
  },
  lab: {
    title: "Engineering Lab",
    description:
      "Explora de forma controlada ideas que aparecen en los casos y artículos. Los diagramas y contadores muestran simulaciones locales, no tráfico real.",
  },
  ai: {
    title: "AI Engineering",
    description:
      "En este portafolio uso IA para analizar código, proponer cambios y escribir pruebas. El objetivo es mejorar el ciclo de ingeniería sin perder el control sobre decisiones, calidad y evidencia.",
  },
  articles: {
    title: "Artículos",
    description: "Notas sobre liderazgo técnico, arquitectura y experiencia de desarrollo.",
  },
} as const;

export type SectionKey = keyof typeof sections;
