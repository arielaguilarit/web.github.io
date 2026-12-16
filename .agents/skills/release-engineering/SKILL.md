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

## Prevalidación local obligatoria

Antes de cada commit (incluido `--amend`), ejecutar desde la raíz y conservar evidencia de los resultados reales.

```sh
npm ci && npm run format && npm run format:check && npm run lint && npm run typecheck && npm test && npm run build
```

Revisar el diff tras el formato y completar las auditorías y Playwright funcional de AGENTS.md. Si falla algún control, corregir la causa y repetir la validación. No hacer commit ni push hasta que todos los controles locales aprueben sobre los cambios finales. Si hay un bloqueo, informarlo sin atribuir resultados sin evidencia.
