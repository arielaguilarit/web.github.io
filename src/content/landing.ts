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
    title: "De una necesidad a una solución en operación",
    context:
      "Lideré el diseño y la implementación de una aplicación web de seguimiento de flotas mediante GPS.",
    challenge:
      "Definí el alcance, estimé plazos y presupuesto, coordiné recursos y validé las entregas con el cliente.",
    learning:
      "Aprendí que resolver un problema incluye entender la operación y acordar qué valor debe entregar cada iteración.",
    transition: "Luego profundicé en cómo organizar la evolución de software existente.",
  },
  {
    stage: "Evolución de sistemas de software",
    title: "Hacer que los cambios sean repetibles",
    context:
      "Desarrollé y mantuve plataformas web; participé desde el levantamiento de requerimientos hasta las pruebas y el soporte.",
    challenge:
      "Una corrección debía preservar funcionalidades existentes y atender las necesidades de los usuarios.",
    learning:
      "La documentación del ciclo de software me ayudó a vincular decisiones, casos de uso y validaciones.",
    transition: "Al integrar sistemas, ese mismo criterio pasó a abarcar procesos completos.",
  },
  {
    stage: "Integración de plataformas",
    title: "Seguir el dato más allá de una aplicación",
    context:
      "Diseñé APIs REST, middleware e integraciones con sistemas empresariales y una API de firma electrónica.",
    challenge:
      "Entender qué procesos dependían de cada contrato y cómo sostener su continuidad operacional.",
    learning:
      "Usé UML y C4 para documentar arquitectura y Bash para automatizar tareas repetitivas.",
    transition: "La integración se convirtió en una forma de construir capacidades transversales.",
  },
  {
    stage: "Seguimiento y automatización logística",
    title: "Conectar información para mejorar la operación",
    context:
      "Como desarrollador full stack, integré el CRM con una plataforma de seguimiento logístico y trabajé en notificaciones mediante colas.",
    challenge:
      "Centralizar información comercial y operacional sin perder trazabilidad ni estabilidad de los envíos.",
    learning:
      "Entendí que una integración aporta valor cuando los distintos componentes trabajan como un proceso coordinado.",
    transition: "Después apliqué esa visión a plataformas digitales de mayor criticidad.",
  },
  {
    stage: "Autorizaciones transversales",
    title: "Construir capacidades que otros equipos puedan reutilizar",
    context:
      "Participé en el rediseño del módulo de autorizaciones y en el desarrollo de componentes y librerías compartidos.",
    challenge:
      "Hacer flexible la gestión de permisos, con contratos claros y trazabilidad entre interfaz y servicios.",
    learning:
      "Trabajar con desarrollo, arquitectura, QA y operación reforzó la importancia de diseñar más allá de un módulo.",
    transition: "Esa mirada integral fue decisiva al modernizar la arquitectura frontend.",
  },
  {
    stage: "Evolución de arquitectura Frontend",
    title: "Convertir una hipótesis de rendimiento en una mejora real",
    context:
      "Como Technical Lead, diseñé una evolución hacia una SPA modular y coordiné su implementación con el equipo.",
    challenge:
      "Al navegar entre hosts, la plataforma repetía consultas y recargaba elementos comunes.",
    learning:
      "Medir el recorrido del usuario con Lighthouse permitió orientar la decisión y contrastar el resultado tras implementar y desplegar.",
    transition: "El caso ilustra cómo conecto arquitectura, ejecución y experiencia del cliente.",
  },
  {
    stage: "Liderazgo técnico y calidad",
    title: "Elevar la capacidad de decisión del equipo",
    context:
      "Hoy lidero la evolución técnica de plataformas y acompaño a los equipos desde la definición de arquitectura hasta producción.",
    challenge:
      "Equilibrar evolución del negocio, calidad, rendimiento, seguridad y capacidad de mantenimiento.",
    learning:
      "Acordar criterios de aceptación, revisar alternativas con distintas disciplinas y compartir aprendizajes ayuda a que el equipo decida con autonomía.",
    transition:
      "Exploro IA para potenciar esas capacidades, no para reemplazar el criterio técnico.",
  },
];

export const contributions: readonly EditorialPair[] = [
  [
    "Evolución de plataformas",
    "Diseño estrategias incrementales para modernizar sistemas en uso, considerando contratos, compatibilidad y recuperación.",
  ],
  [
    "Arquitectura y capacidades compartidas",
    "Conecto frontend, backend e integraciones; promuevo componentes reutilizables, observabilidad y estándares de ingeniería.",
  ],
  [
    "Liderazgo y colaboración",
    "Alineo arquitectura, desarrollo, QA y negocio alrededor del problema, las alternativas y la evidencia de aceptación.",
  ],
  [
    "Ingeniería asistida por IA",
    "Automatizo tareas repetitivas, exploro repositorios y propongo pruebas; el equipo conserva la revisión y la decisión.",
  ],
];

export const principles: readonly EditorialPair[] = [
  [
    "Comprender antes de cambiar",
    "¿Qué necesidad, restricción o dependencia explica el diseño actual?",
  ],
  [
    "Evolucionar antes que reescribir",
    "¿Podemos validar una mejora por etapas, preservar contratos y revertirla?",
  ],
  ["Medir antes de asumir", "¿Qué señal, prueba o dato demuestra que el cambio aporta valor?"],
  [
    "Diseñar para quienes mantienen",
    "¿Dejamos decisiones, pruebas y responsabilidades claras para el próximo cambio, incluso si se propuso con IA?",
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
