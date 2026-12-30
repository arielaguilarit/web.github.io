---
name: creative-frontend
description: Dirigir y ejecutar experiencias visuales originales, motion design e interacciones avanzadas del portafolio y Engineering Lab, con evidencia de uso, accesibilidad y rendimiento.
---
# Creative frontend y motion design

## Activación y responsabilidades

Usar cuando el ticket incluya evolución visual, transiciones, animaciones, creative coding, microinteracciones o visualizaciones dinámicas. Complementa `frontend-engineering` (implementación), `visual-regression` (referencias y evidencia) y `code-review` (revisión independiente); AGENTS.md conserva precedencia. No autoriza trabajo adicional ni sustituye los controles existentes.

- Dirección de arte y UX/UI: definir jerarquía, composición, identidad y propósito de cada interacción. Conservar la paleta aprobada, la narrativa y la navegación. Buscar una estética tecnológica, sofisticada y original; evitar ornamentación que distraiga o dificulte leer.
- Motion design y creative coding: diseñar movimiento perceptible, coherente y funcional (p. ej., cambios de vista, profundidad, luz, interacción o flujo de eventos). No tratar cambios exclusivamente estáticos de color, borde o tamaño como entrega de motion. Las demos deben representar sus estados simulados reales, no sugerir procesos que no ocurren.
- Frontend: implementar un sistema reutilizable de movimiento (duración, curvas, amplitud, estados y variantes reducidas), respetando arquitectura y tokens existentes. Evitar duplicar estilos, animaciones o estado entre features.
- Revisión: el agente distinto del implementador contrasta los criterios con evidencia; no se atribuye una revisión independiente si no se ejecutó. El propietario aprueba dirección y alcance; el implementador no aprueba su propio PR.

## Método de trabajo

1. Auditar la experiencia vigente: portada o flujo afectado, escritorio, móvil, jerarquía, interacción y restricciones. Registrar baseline y hallazgos con SHA, rutas y entorno.
2. Proponer dirección artística y mapa de movimiento: por efecto, declarar propósito, disparador, inicio/fin, respuesta al teclado/touch y versión de movimiento reducido. Priorizar unos efectos bien ejecutados; no exigir todas las tecnologías ni efectos posibles.
3. Elegir técnica proporcional: CSS y capacidades nativas primero; evaluar librería, Canvas o WebGL solo si el beneficio no se consigue de manera razonable con lo existente. Justificar tamaño, compatibilidad, licencia, mantenimiento y fallback; no contratar servicios ni añadir infraestructura. Evitar depender de hover, GPU o una API particular para acceder al contenido.
4. Implementar primero un prototipo navegable acotado al ticket. Mostrar antes/después con igual ruta y viewport y evidencia de interacción real. Esperar aprobación explícita antes de extender el nuevo diseño a otras vistas o actualizar referencias. No confundir aprobación artística con autorización de publicación.
5. Validar la rama candidata con los casos siguientes y los controles de AGENTS.md. Corregir hallazgos y registrar el resultado; mantener el resto del backlog fuera del alcance.

## Calidad y evaluación local

| Caso | Criterio de aceptación | Evidencia mínima |
| --- | --- | --- |
| MOTION-01 · Experiencia | Cambio perceptible durante uso, propósito comprensible, identidad cromática conservada y contenido legible. | Capturas comparables más video, trace o secuencia de estados inspeccionada; no basta una captura estática para afirmar que existe movimiento fluido. |
| MOTION-02 · Inclusión | Con prefers-reduced-motion se conserva información y funcionalidad sin movimiento no esencial; ofrecer control sobre animación prolongada cuando corresponda. Sin destellos peligrosos ni bloqueo de lectura. | Prueba de comportamiento normal y reducido, contraste y teclado/touch según alcance. |
| MOTION-03 · Navegación | Interacciones no bloquean foco, scroll, historial, rutas directas ni uso móvil; estados finales son alcanzables aun si se interrumpe una animación. | Casos funcionales Playwright para las rutas/controles afectados, incluyendo foco y tamaños relevantes. |
| MOTION-04 · Rendimiento | Efectos no introducen degradación material no justificada; evitar trabajo fuera de pantalla y liberar listeners, timers y loops. Declarar presupuesto y medir antes/después en condiciones comparables. | Perfil real de interacción/renderizado y peso de bundles cuando aplique; declarar equipo, viewport, método, límites y regresiones. No inventar FPS, Lighthouse ni compatibilidad. |
| MOTION-05 · Regresión | Estado visual reproducible para screenshots; comportamiento dinámico verificado aparte. No encubrir diferencias alterando máscaras, tolerancias, asserts o referencias. | Pruebas funcionales y evidencia dinámica; Full CI canónico según e2e/README.md con referencias aprobadas, y revisión de actual/expected/diff. |

Estos casos son específicos del repositorio, no reemplazan EVALS global ni añaden infraestructura. Calificar cada caso como conforme, no conforme, no ejecutado o no aplicable (con motivo). Un efecto sin prueba dinámica no puede declararse aprobado; una prueba funcional local verde no equivale a aprobación visual. El prototipo puede presentarse con pendientes explícitos, pero no declararse listo para integrar si hay controles obligatorios pendientes o fallidos.

## Entregables

- Mapa de movimiento y propuesta, prototipo navegable, decisión técnica y diferencias respecto de baseline.
- Evidencia antes/después, interacción, modo reducido, resultados de validaciones, riesgos y límites del entorno; revisión independiente cuando corresponda.
- PR con ticket, cambios, rollback y enlace a evidencia pública admisible; mantener evidencias privadas y métricas operativas en los registros correspondientes según el enrutamiento vigente. Reportar solo medidas reales. No publicar datos privados ni cambiar workflows o referencias sin autorización.
