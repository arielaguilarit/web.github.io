---
name: release-engineering
description: Preparar PR, validar CI, despliegue GitHub Pages y trazabilidad con el ticket autorizado.
---
# Release engineering
1. Verificar rama y estado; mantener historial lineal y un commit final por feature.
2. PR con ID, criterios, pruebas reales, riesgos y rollback. CI en PR sin permisos de despliegue; validar calidad, auditorías, secretos y Playwright sobre HEAD vigente. Pages desde master tras aprobación.
3. No autoaprobar, fusionar ni activar gastos. No entregar credenciales a agentes; mínimo privilegio.
4. Verificar ejecución CI y sitio publicado, incluida ruta directa y móvil cuando corresponda. Registrar evidencia en Trello privado; nunca publicar enlaces privados en Git.
5. Si falla, informar estado y bloqueo; rollback por revert aprobado, no force push a master.
6. Durante WEB-03D exigir pruebas funcionales desktop/móvil en cada PR y registrar visual diferida; solicitar Full CI manual sobre el SHA candidato antes de releases importantes con reporte, capturas y diferencias. Confirmar que CI no actualiza referencias. Tras deploy verificar rutas y apariencia cuando haya navegador disponible; distinguir comparación automatizada de inspección real y no delegar QA repetitivo al propietario.

## Prevalidación

Aplicar AGENTS.md como única fuente de verdad para los controles locales y la ruta de navegador WEB-03E. Registrar evidencia real y conservar los requisitos de integración y revisión visual.
