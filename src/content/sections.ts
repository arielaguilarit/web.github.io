export const sections = {
  architecture: {
    title: "Arquitectura",
    description: "Decisiones y propuestas de evolución de plataformas, con su contexto y límites.",
  },
  projects: {
    title: "Proyectos",
    description: "Un espacio para reunir proyectos y sus evidencias de ingeniería.",
  },
  lab: {
    title: "Engineering Lab",
    description: "Un espacio para experimentos, prototipos y aprendizajes técnicos.",
  },
  ai: {
    title: "AI Engineering",
    description: "Un espacio para explorar el uso de IA en el ciclo de desarrollo de software.",
  },
  articles: {
    title: "Artículos",
    description: "Un espacio para documentar decisiones, prácticas y aprendizajes de ingeniería.",
  },
} as const;

export type SectionKey = keyof typeof sections;
