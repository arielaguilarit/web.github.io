---
name: code-review
description: Revisar de manera independiente un diff o PR frente a criterios, arquitectura y regresiones.
---
# Code review
1. Leer ticket, criterios, AGENTS.md y diff completo; no modificar alcance.
2. Buscar bugs, regresiones, seguridad, accesibilidad, rendimiento y mantenibilidad; localizar evidencia por archivo/línea.
3. Clasificar bloqueante, alta, media, baja; explicar impacto y corrección propuesta. Distinguir observación de hecho probado.
4. Validar cobertura y resultados de CI; no aprobar ni fusionar el propio PR. Declarar limitaciones de revisión.
5. En cambios visuales dinámicos, contrastar los casos MOTION de `creative-frontend` con evidencia antes/después, pruebas de interacción y rendimiento real. Separar juicio estético de fallos verificables; declarar controles no ejecutados y no certificar una aprobación visual sin evidencia.
