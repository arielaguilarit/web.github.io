export type CareerStage = Readonly<{
  stage: string;
  title: string;
  context: string;
  challenge: string;
  learning: string;
  transition: string;
}>;
export type EditorialPair = readonly [title: string, description: string];
export type SkillGroup = readonly [category: string, skills: readonly string[]];

export const careerStages: readonly CareerStage[] = [
  {
    stage: "Monitoreo y control de flotas",
    title: "Mi primer proyecto de principio a fin",
    context: "Participé en el desarrollo de una aplicación web para seguir flotas mediante GPS.",
    challenge: "Tuve que definir el alcance, estimar el presupuesto y coordinar proveedores.",
    learning: "Aprendí a estimar el trabajo que rodea al código.",
    transition: "El siguiente reto fue coordinar entregas con otros equipos.",
  },
  {
    stage: "Evolución de sistemas de software",
    title: "Coordinar una entrega",
    context: "Participé en el análisis, desarrollo y mantenimiento de sistemas.",
    challenge: "Una corrección podía afectar tanto a las pruebas como al calendario de entrega.",
    learning: "Aprendí a acordar responsabilidades antes de iniciar un cambio.",
    transition: "Al integrar plataformas, también tuve que rastrear dependencias entre sistemas.",
  },
  {
    stage: "Integración de plataformas",
    title: "Seguir un proceso entre sistemas",
    context: "Trabajé en integraciones entre gestores documentales, ERP y APIs.",
    challenge:
      "Necesitaba entender qué procesos dependían de cada interfaz y a quién afectaría un cambio.",
    learning: "Seguir el recorrido de los datos me ayudó a identificar dependencias.",
    transition: "En logística, ese recorrido incluía tareas asíncronas.",
  },
  {
    stage: "Seguimiento y automatización logística",
    title: "Gestionar tareas concurrentes",
    context:
      "Como desarrollador full stack, trabajé en integraciones de seguimiento logístico con JavaScript y un CRM.",
    challenge: "Colaboré en la estabilización del envío concurrente de correos mediante colas.",
    learning:
      "Aprendí a distinguir los ajustes operativos urgentes de las propuestas de modernización.",
    transition: "Después, el reto pasó de coordinar envíos a hacer trazables las autorizaciones.",
  },
  {
    stage: "Autorizaciones transversales",
    title: "Hacer trazable una autorización",
    context: "Desarrollé un módulo de autorizaciones compartido por distintos procesos.",
    challenge:
      "La interfaz y los servicios debían conservar la información necesaria para auditar cada decisión.",
    learning:
      "Trabajar con especialistas en backend, operaciones y bases de datos me enseñó a revisar el flujo completo.",
    transition: "Empecé a aplicar esa mirada a la plataforma frontend.",
  },
  {
    stage: "Evolución de arquitectura Frontend",
    title: "Detectar el coste de una recarga",
    context: "Además de desarrollar, revisaba código y participaba en despliegues y monitoreo.",
    challenge: "Al navegar entre módulos, la plataforma repetía consultas y recargaba la interfaz.",
    learning:
      "Relacioné las demoras con la separación entre hosts y propuse la SPA con shell persistente que el equipo implementó.",
    transition: "Presentar el análisis me acercó al liderazgo técnico.",
  },
  {
    stage: "Liderazgo técnico y calidad",
    title: "Acompañar las decisiones del equipo",
    context:
      "Asumí la responsabilidad técnica de un equipo y de repositorios que conocía como desarrollador.",
    challenge: "Me correspondía equilibrar entregas, riesgo operativo y deuda técnica.",
    learning:
      "Aprendí a explicar los criterios de una revisión para que el equipo pudiera aplicarlos en otros cambios.",
    transition: "Hoy uso ese mismo criterio al revisar código generado con IA.",
  },
];

export const contributions: readonly EditorialPair[] = [
  [
    "Evolución de plataformas",
    "Divido una migración en entregas que puedan convivir con el sistema actual.",
  ],
  [
    "Arquitectura de soluciones",
    "Reviso los contratos entre servicios y el impacto de cambiar una interfaz.",
  ],
  ["Arquitectura Frontend", "Evalúo qué debe persistir al navegar y qué puede cargar cada módulo."],
  [
    "Developer Experience",
    "Automatizo comprobaciones repetitivas para que las revisiones se centren en el comportamiento.",
  ],
  [
    "Liderazgo técnico",
    "Coordino revisiones entre desarrollo y operaciones cuando un cambio afecta a ambos.",
  ],
  [
    "AI Engineering",
    "Uso asistentes para explorar repositorios, redactar documentación y proponer casos de prueba.",
  ],
];

export const principles: readonly EditorialPair[] = [
  ["Comprender antes de cambiar", "¿Qué restricción explica el diseño actual?"],
  ["Evolucionar antes que reescribir", "¿Podemos sustituir una pieza sin migrar todo el sistema?"],
  ["Medir antes de asumir", "¿Qué dato refutaría nuestra hipótesis?"],
  [
    "Diseñar para quienes mantienen",
    "¿Podrá otro equipo diagnosticar un fallo con la información disponible?",
  ],
  ["Hacer explícitas las decisiones", "¿Dónde quedó registrado el motivo de esta elección?"],
  ["Considerar la operación", "¿Cómo recuperamos la versión anterior?"],
  [
    "Automatizar cuando reduce riesgo",
    "¿Qué error recurrente podría detectar la integración continua?",
  ],
  ["Elegir según el contexto", "¿Compensa la nueva dependencia el coste de mantenerla?"],
  [
    "Tratar la plataforma como producto interno",
    "¿Qué paso de la entrega obliga al equipo a pedir ayuda?",
  ],
  [
    "Verificar las sugerencias de la IA",
    "¿Qué parte de la respuesta del asistente verificamos de forma independiente?",
  ],
];

export const skillGroups: readonly SkillGroup[] = [
  [
    "Arquitectura",
    [
      "Evolución de plataformas",
      "Arquitectura Frontend",
      "SPA y microfrontends",
      "APIs e integraciones",
    ],
  ],
  [
    "Ingeniería Full Stack",
    ["React y TypeScript", "Node.js", "Diseño de componentes", "Testing y revisión de código"],
  ],
  ["Cloud y operación", ["AWS", "Contenedores", "CI/CD", "Observabilidad y confiabilidad"]],
  [
    "AI Engineering",
    ["Análisis de repositorios", "Documentación", "Revisión técnica", "Generación de conocimiento"],
  ],
];
