export const sections = {
  architecture: {
    title: "Arquitectura",
    description:
      "¿Qué conviene compartir entre módulos y qué debería resolver cada uno por separado?",
  },
  lab: {
    title: "Engineering Lab",
    description:
      "Elige un experimento y sigue cada operación en el diagrama. Los contadores reflejan la simulación local, sin tráfico real.",
  },
  ai: {
    title: "AI Engineering",
    description:
      "En este portafolio uso IA para analizar código, proponer cambios y escribir pruebas. Las instrucciones del repositorio definen el alcance de cada tarea.",
  },
  articles: {
    title: "Artículos",
    description: "Notas sobre liderazgo técnico, arquitectura y experiencia de desarrollo.",
  },
} as const;

export type SectionKey = keyof typeof sections;
