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
4. Cumplir la prevalidación y la ruta de navegador de la sección siguiente. Los checks CI y E2E deben aprobarse sobre el candidato exacto antes de integrar. Ampliar regresiones para rutas directas, móvil y teclado según alcance; registrar evidencias y límites.
5. Conventional Commits, un commit final por feature, historial lineal (rebase de rama local cuando proceda). PR con ID, criterios, cambios, riesgos, evidencias y rollback. Nunca autoaprobar ni fusionar PR propio. Usuario aprueba. Despliegue a Pages solo desde master mediante CI.
6. Sincronizar estado y evidencia en Trello. Completado solo tras aceptación y verificación del despliegue si aplica; si falta acceso, reportar sin inventar sincronización.

## Prevalidación local obligatoria

Antes de cada commit (incluido `--amend`), ejecutar desde la raíz y conservar evidencia de los resultados reales.

```sh
npm ci && npm run format && npm run format:check && npm run lint && npm run typecheck && npm test && npm run build
```

Revisar el diff y secretos; completar las auditorías `npm audit --audit-level=high`, `npm audit --omit=dev --audit-level=moderate`, `npm ci --prefix e2e --ignore-scripts --no-fund`, `npm audit --prefix e2e --audit-level=low` y `npm --prefix e2e run test:preflight`. Todos estos controles no-browser deben aprobarse antes de commit o push. No confundir una falla de prueba con un impedimento de entorno.

### Ruta de navegador · WEB-03E

- Ejecutar `npm --prefix e2e run check:browser` con el Playwright fijado por el lockfile. El preflight realiza un lanzamiento, navegación y cierre reales: AVAILABLE (0) permite continuar; UNAVAILABLE (2) acredita ejecutable o bibliotecas faltantes; ERROR (1) exige investigar. El preflight no es una prueba de producto.
- Si el navegador está disponible, ejecutar localmente `npm --prefix e2e run test:functional` y la suite completa cuando corresponda. Cualquier fallo debe investigarse y corregirse; no cambiar de ruta para ocultarlo.
- Si falta Chromium o sus bibliotecas, intentar la instalación oficial `npm --prefix e2e run install:browsers` una vez, salvo evidencia vigente del mismo entorno y versión fijada que acredita la imposibilidad. Volver a ejecutar el preflight si la instalación resulta exitosa. Con impedimento de infraestructura comprobado, registrar entorno, versión, comandos, resultado y ausencia de ejecución local. Un ERROR indeterminado no autoriza esta ruta.
- Con los controles no-browser aprobados y el impedimento acreditado, usar la ruta CI canónica existente: un commit final por feature, PR en borrador, Fast CI funcional desktop/móvil y demás checks sobre su SHA vigente; sin excepciones individuales ni aprobación adicional para abrir el borrador. No marcar listo ni fusionar mientras los checks falten o fallen; aplicar Full CI y revisión de evidencia según WEB-03D, y mantener aprobación humana de integración. Al actualizar el SHA, revalidar. No modificar tests, tolerancias, snapshots, permisos ni workflows para obtener verde. No declarar aprobado el navegador local ni una inspección visual que no se realizó.
- Si ni local ni CI pueden ejecutar las pruebas requeridas, bloquear la entrega. Volver a la ruta local cuando el preflight real lo permita. No introducir servicios, privilegios ni costos para resolver un bloqueo de plataforma sin aprobación.

## Seguridad, costos y privacidad
- Repositorio público: no publicar secretos, tokens, PII, datos de clientes, configuraciones internas, nombres de sistemas privados ni detalles de seguridad corporativa. Usar datos sintéticos. No repetir secretos detectados; detener y solicitar rotación.
- Todo código y configuración frontend es público, incluidas variables VITE_*. No implementar autenticación real ni almacenar secretos en navegador. No incluir enlaces privados de Trello en artefactos públicos; usar IDs de tickets.
- No agregar servicios pagos ni aprovisionar infraestructura; verificar límites y licencias antes de incorporar herramientas o dependencias. No eludir controles ni desactivar tests fuera de la excepción temporal de frecuencia visual aprobada en WEB-03D. Permisos mínimos en CI.
- WEB-06: no publicar nombres de empleadores, empresas clientes ni instituciones vinculadas a la trayectoria y casos profesionales. Describir proyectos, problemas, aportes y aprendizajes sin identificar la organización ni dónde se implementaron; revisar texto, metadatos e ilustraciones. Mantener fuentes editoriales privadas y atribuciones técnicas/licencias obligatorias.
- No afirmar experiencias, métricas o resultados no comprobados. Distinguir propuesta, prototipo e implementación. Revisar privacidad, derechos de contenido y accesibilidad.
- Para textos públicos, aplicar el skill technical-content. Escribir para lectores técnicos con ejemplos concretos y revisar la continuidad entre portada, resúmenes y páginas de detalle.
- Aplicar Prettier según .prettierrc.json y .editorconfig; ejecutar npm run format antes de entregar cambios, sin modificar textos, avisos de licencia ni archivos generados por npm. No desactivar el check de formato para integrar un PR.
- WEB-03D: durante desarrollo Fast CI ejecuta Playwright funcional en escritorio/móvil sin snapshots; Full CI visual y control negativo quedan disponibles por workflow_dispatch y son requeridos por procedimiento antes de releases importantes. Registrar visual pendiente, revisar capturas de cambios UI cuando estén disponibles y no declarar aprobación visual por Fast CI. En Full CI inspeccionar imágenes actual/expected/diff y entregar evidencia de escritorio y móvil. Reactivar visual automático cuando se estabilice el diseño mediante PR autorizado. Las referencias visuales aprobadas se versionan; no ejecutar --update-snapshots ni modificar tolerancias para ocultar regresiones. Solo cambios de diseño explícitamente aprobados por el propietario permiten actualizar referencias, con evidencia antes/después. Si no se pueden abrir imágenes, declararlo; un test aprobado no equivale a inspección humana o del agente.
