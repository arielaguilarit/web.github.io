export const aiCase = {
  title: "De asistente de código a equipo de ingeniería",
  summary:
    "Cómo evolucioné este portafolio con IA, pasando de conversaciones aisladas a un proceso con responsabilidades, pruebas y aprobación humana.",
  intro:
    "Este sitio es también un laboratorio real. Mi objetivo ha sido aprender a trabajar con IA más allá de escribir código: organizar el trabajo, verificar los cambios y mantener el control de cada entrega.",
} as const;

export const aiApproaches = [
  {
    title: "IA como asistente",
    question: "¿Cómo resolver mejor una tarea concreta?",
    description:
      "Un asistente puede explorar un repositorio, explicar código, proponer una solución o preparar casos de prueba. La persona aporta el contexto, decide qué hacer y comprueba el resultado.",
    experience:
      "Comencé usando IA para analizar código y explorar alternativas. El problema aparece cuando las instrucciones y los criterios se repiten en cada conversación: el resultado puede depender demasiado de cómo formule la petición.",
  },
  {
    title: "Agentes con responsabilidades",
    question: "¿Cómo organizar el trabajo sin perder criterio técnico?",
    description:
      "Un agente recibe un objetivo, contexto autorizado, herramientas y criterios de aceptación. Separar análisis, desarrollo y revisión permite contrastar propuestas. El nombre de un rol, por sí solo, no demuestra que se haya ejecutado de manera independiente.",
    experience:
      "En este portafolio fui definiendo estándares y habilidades reutilizables para orientar cambios de frontend, contenido, calidad y entrega. Busco que cada tarea deje una evidencia comprobable y que la revisión no dependa únicamente de la explicación de quien hizo el cambio.",
  },
  {
    title: "Orquestación y autonomía",
    question: "¿Cuándo puede avanzar una tarea y cuándo debe detenerse?",
    description:
      "La coordinación de agentes requiere ordenar dependencias, respetar permisos, recuperar avances y comprobar resultados. Un fallo técnico debe llevar a investigar o recuperar el flujo; una aprobación humana obligatoria debe mantenerse.",
    experience:
      "Me interesa construir equipos capaces de ejecutar trabajo acotado con menos intervenciones. En el portafolio ya utilizo tickets, ramas, pruebas y revisión del PR; la automatización integral de la coordinación sigue siendo una línea de evolución, no una capacidad que doy por demostrada.",
  },
] as const;

export const deliveryStages = [
  {
    title: "Ticket",
    action: "Definir problema, alcance y aceptación.",
    evidence: "Objetivo y límites acordados.",
  },
  {
    title: "Planificación",
    action: "Leer reglas y evaluar alternativas.",
    evidence: "Cambio acotado, riesgos explícitos.",
  },
  {
    title: "Implementación",
    action: "Preparar código en una rama, con apoyo de IA.",
    evidence: "Cambios y pruebas locales.",
  },
  {
    title: "Revisión",
    action: "Contrastar propuesta con requisitos y estándares.",
    evidence: "Hallazgos y correcciones.",
  },
  {
    title: "CI",
    action: "Comprobar calidad, pruebas, compilación y seguridad.",
    evidence: "Controles sobre la propuesta.",
  },
  {
    title: "Playwright",
    action: "Comprobar rutas, navegación y regresión visual.",
    evidence: "Resultados y capturas.",
  },
  {
    title: "Aprobación humana",
    action: "Revisar impacto y decidir si se integra.",
    evidence: "Decisión del titular.",
  },
  {
    title: "Rebase y publicación",
    action: "Integrar un commit y desplegar desde master.",
    evidence: "Versión y publicación verificables.",
  },
  {
    title: "Cierre",
    action: "Verificar el sitio publicado y registrar el resultado.",
    evidence: "Aceptación y trazabilidad.",
  },
] as const;

export const aiEvidence = [
  {
    title: "Estándares y habilidades",
    result: "Reglas y cinco habilidades iniciales",
    detail:
      "Se documentaron en el repositorio las reglas del trabajo y habilidades reutilizables. Así las tareas podían partir de criterios compartidos.",
    href: "https://github.com/arielaguilarit/web.github.io/pull/26",
    link: "PR #26 · Gobernanza",
  },
  {
    title: "Controles antes de integrar",
    result: "CI separado del despliegue",
    detail:
      "Se añadieron validaciones de calidad, seguridad y secretos; la publicación permaneció separada de la revisión de propuestas.",
    href: "https://github.com/arielaguilarit/web.github.io/pull/27",
    link: "PR #27 · Integración continua",
  },
  {
    title: "Dependencias y seguridad",
    result: "33 → 0 hallazgos",
    detail:
      "Las auditorías de npm registraron ese cambio el 13/12/2026 tras actualizar dependencias de forma controlada. Es evidencia de ese análisis, no garantía de ausencia de vulnerabilidades.",
    href: "https://github.com/arielaguilarit/web.github.io/actions/runs/49168268063",
    link: "PR #29 · Auditoría de dependencias",
  },
  {
    title: "Pruebas de experiencia real",
    result: "10/10 escenarios iniciales",
    detail:
      "La primera suite de Playwright validó navegación, rutas, recursos y teclado en Chromium de escritorio y móvil emulado.",
    href: "https://github.com/arielaguilarit/web.github.io/actions/runs/49169438923",
    link: "PR #28 · Regresión de navegador",
  },
  {
    title: "Reproducibilidad del repositorio",
    result: "Orden sin cambiar versiones",
    detail:
      "Se organizó cómo se instalaban las dependencias y se retiraron archivos que no debían formar parte del proyecto.",
    href: "https://github.com/arielaguilarit/web.github.io/pull/30",
    link: "PR #30 · Higiene del repositorio",
  },
  {
    title: "Evolución del portafolio",
    result: "150/150 pruebas",
    detail:
      "Al introducir los fundamentos de arquitectura el 29/12/2026, el Full CI aprobó 142 pruebas funcionales y ocho visuales. El control negativo detectó el cambio visual deliberado.",
    href: "https://github.com/arielaguilarit/web.github.io/actions/runs/52629339486",
    link: "WEB-15 · Validación integral",
  },
] as const;
