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
