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
  playground: {
    title: "Playground",
    description:
      "Una vuelta a los clásicos que conocí como ejercicios de programación en la universidad. Elige un juego y disfruta del desafío.",
  },
  ai: {
    title: "AI Engineering",
    description:
      "En este portafolio uso IA para analizar código, proponer cambios y escribir pruebas. De la asistencia individual a la coordinación de agentes, exploro cómo mejorar las entregas sin perder el criterio técnico.",
  },
  articles: {
    title: "Artículos",
    description: "Notas sobre liderazgo técnico, arquitectura y experiencia de desarrollo.",
  },
} as const;

export type SectionKey = keyof typeof sections;
