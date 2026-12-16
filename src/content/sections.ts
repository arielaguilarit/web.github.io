export const sections = {
  architecture: {
    title: "Arquitectura",
    description: "Decisiones y propuestas de evolución de plataformas, con su contexto y límites.",
  },
  lab: {
    title: "Engineering Lab",
    description: "Simula la entrega de un evento y descubre qué ocurre cuando el consumidor falla.",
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
