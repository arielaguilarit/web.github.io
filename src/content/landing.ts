export type CareerStage = Readonly<{
  company: string;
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
    company: "ICA Chile",
    title: "Aprender a construir un proyecto, no solo software",
    context:
      "Un sistema web de monitoreo y control de flotas mediante GPS fue mi primer proyecto profesional completo.",
    challenge:
      "Convertir una idea en una solución funcional mientras aprendía sobre alcance, presupuestos, proveedores, contratación y coordinación.",
    learning:
      "Hacerse responsable de un proyecto significa conectar tecnología, personas, alcance y negocio.",
    transition:
      "Esa experiencia instaló una forma de trabajar: involucrarme en el problema completo, no solo en la implementación.",
  },
  {
    company: "Allware",
    title: "Comprender cómo se construye software en grandes organizaciones",
    context:
      "Me integré a una software factory que prestaba servicios tecnológicos a una compañía de gran escala.",
    challenge:
      "Participar de forma estructurada en análisis, desarrollo, pruebas, correcciones y evolución de sistemas.",
    learning:
      "La coordinación, los procesos y los roles son tan importantes como la capacidad técnica individual.",
    transition:
      "Pasé de sacar adelante un proyecto a comprender cómo muchos equipos sostienen una entrega conjunta.",
  },
  {
    company: "Cenabast",
    title: "De aplicaciones aisladas a plataformas críticas",
    context:
      "Trabajé en plataformas internas y en una iniciativa que conectaba sistemas institucionales, servicios gubernamentales, gestores documentales, SAP, APIs y middleware.",
    challenge:
      "Comprender dependencias e impactos entre procesos, integraciones, proveedores y usuarios distintos.",
    learning:
      "La complejidad real de una plataforma está en sus integraciones, procesos, dependencias y usuarios.",
    transition:
      "Comencé a mirar el software como un ecosistema que debía evolucionar sin perder continuidad operacional.",
  },
  {
    company: "WSCargo",
    title: "Cloud, automatización y modernización con contexto",
    context:
      "Llegué como Full Stack Developer y trabajé con JavaScript moderno, AWS, un CRM e integraciones para seguimiento logístico.",
    challenge:
      "Estabilizar flujos —incluido el envío concurrente de correos mediante colas— y proponer mejoras en despliegue y operación.",
    learning:
      "Una propuesta moderna también debe justificarse, priorizarse y responder a la madurez y necesidad reales de la organización.",
    transition:
      "Dejé de preguntar solo cómo implementar y comencé a pensar cómo hacer una plataforma más simple de operar y mantener.",
  },
  {
    company: "Kibernum",
    title: "Incorporar la disciplina de la industria financiera",
    context:
      "Presté servicios en un entorno bancario con controles, trazabilidad, auditorías y pasos a producción rigurosos.",
    challenge:
      "Desarrollar un módulo transversal de autorizaciones y colaborar con Backend, DevOps, CloudOps, DBA y otras especialidades.",
    learning:
      "En sistemas financieros, la calidad también debe ser trazable, controlable, auditable y segura.",
    transition:
      "Amplié mi mirada más allá de Frontend y consolidé una forma de trabajo multidisciplinaria.",
  },
  {
    company: "Itaú · Senior Full Stack Developer",
    title: "De construir funcionalidades a cuidar una plataforma",
    context:
      "Mi participación creció hacia code reviews, despliegues, monitoreo, análisis, diagramas y acompañamiento a otros desarrolladores.",
    challenge:
      "Cuidar el estado general de la plataforma y conectar deuda técnica, experiencia de usuario, servicios y mantenibilidad.",
    learning:
      "Una propuesta arquitectónica gana valor cuando conecta evidencia, experiencia de usuario y efectos operacionales.",
    transition:
      "Detectar y explicar la deuda Frontend abrió espacio para aportar como referente técnico.",
  },
  {
    company: "Technical Lead",
    title: "Multiplicar el impacto a través del equipo",
    context:
      "Asumí la responsabilidad técnica de un equipo y de repositorios en los que antes había trabajado como desarrollador.",
    challenge:
      "Acompañar decisiones, fortalecer revisiones, coordinar especialidades y equilibrar negocio, riesgo y deuda técnica.",
    learning:
      "El mayor impacto de un Technical Lead está en elevar la capacidad técnica del equipo y mejorar su contexto de decisión.",
    transition:
      "Hoy conecto personas, arquitectura, operación e IA aplicada para sostener la evolución del software.",
  },
];

export const contributions: readonly EditorialPair[] = [
  [
    "Evolución de plataformas",
    "Comprender sistemas existentes, detectar deuda y definir una evolución gradual que mantenga la continuidad.",
  ],
  [
    "Arquitectura de soluciones",
    "Acompañar decisiones considerando integración, seguridad, mantenibilidad, operación y restricciones reales.",
  ],
  [
    "Arquitectura Frontend",
    "Evolucionar experiencias hacia SPA, shells, módulos remotos y plataformas modulares cuando el contexto lo justifica.",
  ],
  [
    "Developer Experience",
    "Reducir fricción mediante estándares, automatización, documentación, observabilidad y herramientas internas.",
  ],
  [
    "Liderazgo técnico",
    "Fortalecer revisiones, facilitar conversaciones entre especialidades y elevar la calidad del equipo.",
  ],
  [
    "AI Engineering",
    "Aplicar IA a documentación, análisis de código, conocimiento y revisión técnica sin delegar el criterio humano.",
  ],
];

export const principles: readonly EditorialPair[] = [
  [
    "Comprender antes de cambiar",
    "Una plataforma se mejora entendiendo primero su contexto, restricciones y decisiones previas.",
  ],
  [
    "Evolucionar antes que reescribir",
    "Los cambios graduales conservan conocimiento, reducen riesgo y permiten aprender.",
  ],
  [
    "Medir antes de asumir",
    "La evidencia ayuda a distinguir un síntoma de un problema que realmente importa.",
  ],
  [
    "Diseñar para quienes mantienen",
    "La claridad para el siguiente equipo también es una cualidad de arquitectura.",
  ],
  [
    "Hacer explícitas las decisiones",
    "Documentar alternativas y criterios mejora las conversaciones futuras.",
  ],
  [
    "Considerar la operación",
    "Despliegue, seguridad, monitoreo y recuperación forman parte del diseño.",
  ],
  [
    "Automatizar cuando reduce riesgo",
    "La automatización aporta cuando elimina errores repetibles y mejora la confianza.",
  ],
  [
    "Elegir según el contexto",
    "Una tecnología es adecuada por el problema que resuelve, no por su novedad.",
  ],
  [
    "Tratar la plataforma como producto interno",
    "La experiencia de quienes construyen y operan influye en la capacidad de entregar.",
  ],
  [
    "IA como amplificador del criterio",
    "La IA acelera exploración y trabajo; la responsabilidad sobre la decisión sigue siendo humana.",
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
