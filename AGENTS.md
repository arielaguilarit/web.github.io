# Instrucciones del repositorio

## Propósito y fuentes de verdad
- Portafolio profesional y laboratorio de ingeniería estático en GitHub Pages, independiente del laboratorio AWS. Trello gobierna alcance y estado; Git es fuente técnica. Un ticket autorizado a la vez; backlog no autoriza ejecución.
- Leer README.md, LANDING_CHANGELOG.md y docs/ENGINEERING.md; consultar fuentes editoriales existentes. Si falta una fuente, registrar la ausencia. Elegir skills de `.agents/skills/` según tarea.
- Para evolución visual, animaciones, transiciones e interacciones avanzadas, activar `.agents/skills/creative-frontend/SKILL.md` junto con las skills de implementación, regresión visual y revisión. Preservar la identidad aprobada; el prototipo visual requiere aceptación del propietario antes de ampliar el alcance.
- Preservar lo existente: React 18, Vite, React Router, styled-components y rutas bajo `/web.github.io/`. No reescribir ni migrar módulos legados fuera de un ticket específico. Usar TypeScript estricto para código nuevo o migrado y consultar docs/adr/001-frontend-architecture.md. Preferir módulos por feature y componentes compartidos; respetar convenciones actuales.

## Flujo
1. Leer ticket, dependencias, criterios y código afectado; declarar alcance, riesgos y plan. Registrar En curso en Trello si hay acceso.
2. Crear rama `feature/WEB-NN-descripcion` desde master. Mantener cambios acotados; no escribir directamente a master.
3. Implementar y probar; actualizar documentación, ADR y changelog cuando corresponda.
4. Completar la prevalidación local obligatoria. Ejecutar `npm audit --audit-level=high` y `npm audit --omit=dev --audit-level=moderate`, revisar diff y secretos. Ejecutar `npm ci --prefix e2e --ignore-scripts --no-fund`, `npm audit --prefix e2e --audit-level=low`, `npm --prefix e2e run install:browsers` y `npm --prefix e2e run test:functional` en desarrollo y `npm --prefix e2e test` para Full CI cuando corresponda. Los checks CI y E2E del PR deben aprobarse antes de la integración. Ampliar regresiones para rutas directas, móvil y teclado según alcance. Reportar comandos y resultados reales; si no se pueden ejecutar, declarar bloqueo.
5. Conventional Commits, un commit final por feature, historial lineal (rebase de rama local cuando proceda). PR con ID, criterios, cambios, riesgos, evidencias y rollback. Nunca autoaprobar ni fusionar PR propio. Usuario aprueba. Despliegue a Pages solo desde master mediante CI.
6. Sincronizar estado y evidencia en Trello. Completado solo tras aceptación y verificación del despliegue si aplica; si falta acceso, reportar sin inventar sincronización.

## Prevalidación local obligatoria

Antes de cada commit (incluido `--amend`), ejecutar desde la raíz y conservar evidencia de los resultados reales.

```sh
npm ci && npm run format && npm run format:check && npm run lint && npm run typecheck && npm test && npm run build
```

Revisar el diff tras el formato y completar las auditorías y Playwright funcional de AGENTS.md. Si falla algún control, corregir la causa y repetir la validación. No hacer commit ni push hasta que todos los controles locales aprueben sobre los cambios finales. Si hay un bloqueo, informarlo sin atribuir resultados sin evidencia.

## Seguridad, costos y privacidad
- Repositorio público: no publicar secretos, tokens, PII, datos de clientes, configuraciones internas, nombres de sistemas privados ni detalles de seguridad corporativa. Usar datos sintéticos. No repetir secretos detectados; detener y solicitar rotación.
- Todo código y configuración frontend es público, incluidas variables VITE_*. No implementar autenticación real ni almacenar secretos en navegador. No incluir enlaces privados de Trello en artefactos públicos; usar IDs de tickets.
- No agregar servicios pagos ni aprovisionar infraestructura; verificar límites y licencias antes de incorporar herramientas o dependencias. No eludir controles ni desactivar tests fuera de la excepción temporal de frecuencia visual aprobada en WEB-03D. Permisos mínimos en CI.
- WEB-06: no publicar nombres de empleadores, empresas clientes ni instituciones vinculadas a la trayectoria y casos profesionales. Describir proyectos, problemas, aportes y aprendizajes sin identificar la organización ni dónde se implementaron; revisar texto, metadatos e ilustraciones. Mantener fuentes editoriales privadas y atribuciones técnicas/licencias obligatorias.
- No afirmar experiencias, métricas o resultados no comprobados. Distinguir propuesta, prototipo e implementación. Revisar privacidad, derechos de contenido y accesibilidad.
- Para textos públicos, aplicar el skill technical-content. Escribir para lectores técnicos con ejemplos concretos y revisar la continuidad entre portada, resúmenes y páginas de detalle.
- Aplicar Prettier según .prettierrc.json y .editorconfig; ejecutar npm run format antes de entregar cambios, sin modificar textos, avisos de licencia ni archivos generados por npm. No desactivar el check de formato para integrar un PR.
- WEB-03D: durante desarrollo Fast CI ejecuta Playwright funcional en escritorio/móvil sin snapshots; Full CI visual y control negativo quedan disponibles por workflow_dispatch y son requeridos por procedimiento antes de releases importantes. Registrar visual pendiente, revisar capturas de cambios UI cuando estén disponibles y no declarar aprobación visual por Fast CI. En Full CI inspeccionar imágenes actual/expected/diff y entregar evidencia de escritorio y móvil. Reactivar visual automático cuando se estabilice el diseño mediante PR autorizado. Las referencias visuales aprobadas se versionan; no ejecutar --update-snapshots ni modificar tolerancias para ocultar regresiones. Solo cambios de diseño explícitamente aprobados por el propietario permiten actualizar referencias, con evidencia antes/después. Si no se pueden abrir imágenes, declararlo; un test aprobado no equivale a inspección humana o del agente.
