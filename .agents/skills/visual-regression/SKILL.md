---
name: visual-regression
description: Revisar visualmente cambios de UI con Playwright y referencias aprobadas.
---
# Regresión visual
1. Leer AGENTS.md, e2e/README.md y criterios UI del ticket. Durante WEB-03D los PRs de desarrollo no ejecutan comparación automática; activar esta skill en Full CI manual, antes de releases importantes o a solicitud del propietario. Registrar visual diferida en Fast CI, sin modificar referencias. Ejecutar build y suite en el entorno Linux definido.
2. Capturar home, rutas y estados de interacción; extender casos cuando corresponda. Consultar reporte HTML y PNG de actual/expected/diff en test-results o artefactos del workflow. Usar una herramienta con acceso real a imágenes para inspeccionarlas; declarar cualquier limitación.
3. Diagnosticar y corregir diferencias inesperadas; repetir pruebas. No cambiar referencias, umbral, máscaras o asserts para forzar éxito.
4. Ante un cambio de diseño intencional, entregar evidencia anterior y nueva al propietario y solicitar autorización explícita antes de actualizar las referencias afectadas. Versionar cambios y verificar nueva ejecución sin actualización automática.
5. Registrar evidencia, riesgos, entornos no cubiertos y estado de pruebas en PR/Trello. No fusionar sin autorización.
6. Para cambios de movimiento, aplicar los casos `creative-frontend`: separar screenshots deterministas de las verificaciones dinámicas en estados e interacción; usar evidencia real del movimiento normal y reducido. Inspeccionar los artefactos y no inferir fluidez a partir de capturas estáticas.
