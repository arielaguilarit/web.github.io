# Estándares iniciales · WEB-01

Estado: estándares vigentes y evolución incremental.

## Arquitectura actual
React 18 + Vite, TypeScript/TSX estricto con JavaScript/JSX legado, React Router, styled-components. Entrada src/main.tsx; rutas src/App.tsx; contenido src/content/landing.ts. Base /web.github.io/. LANDING_CHANGELOG.md documenta 404.html y pruebas históricas. El workflow .github/workflows/deploy.yml publica en push a master o ejecución manual y ejecuta npm ci, test, lint y build. WEB-03 incorpora .github/workflows/pr-ci.yml con lint, unit tests, build, auditoría npm y Gitleaks. WEB-03A incorpora .github/workflows/e2e.yml con Playwright Chromium headless (escritorio y móvil emulado), build real, rutas Pages y lockfile independiente. WEB-02 saneó dependencias manteniendo React 18, con React Router 7.18.7, Vite 7.3.8, Vitest 5.1.2 y ESLint 9.39.5. Al 13/12/2026 la auditoría general y de producción reportó 0 vulnerabilidades y la suite integrada 10/10 escenarios aprobados; no equivale a ausencia absoluta de riesgos.

## Decisiones
- Mantener SPA y despliegue estático gratuito; proyecto independiente del laboratorio AWS. No backend ni servicios pagos sin aprobación.
- Evolución incremental, componentes reutilizables, separación de contenido y presentación. Migración TS estricta bajo WEB-04: obligatoria en código nuevo o migrado; JS legado se mantiene hasta su ticket.
- PR con validaciones independientes del despliegue (WEB-03 y WEB-03A), incluida auditoría del paquete E2E. Revisar permisos por job y pinning de acciones. No modificar CI para saltar controles; aplicar la [política Full CI vigente (WEB-22)](../e2e/README.md#full-ci-automático--web-22); confirmar checks exitosos sobre el HEAD vigente.
- Auditar dependencias, licencias, secretos, accesibilidad, rutas directas y rendimiento bajo WEB-02/12. No presentar puntajes ni pruebas sin evidencia.
- Fuente editorial: README, CAREER_STORY.md, BRAND_CONTEXT.md y LANDING_CHANGELOG.md cuando existan; BRAND_CONTEXT.md devolvió 404. Confirmar fechas, alcance y resultados con el autor.

## Definition of Ready
ID, objetivo, alcance y exclusiones, dependencias resueltas, criterios verificables y autorización explícita.

## Definition of Done
Criterios satisfechos, diff revisado, tests/lint/build, seguridad y Playwright E2E aprobados con evidencia, documentación actualizada, PR aprobado por el usuario, integración lineal con un commit final por feature, despliegue comprobado si aplica y Trello sincronizado.

## Despliegue y reglas de integración · WEB-03B
- Las acciones del workflow de publicación se fijan por SHA de sus tags oficiales. Checkout no conserva credenciales.
- El build tiene solo contents:read y pages:read; únicamente deploy obtiene pages:write e id-token:write. La publicación está condicionada a master; un PR que modifica deploy.yml valida build y artefacto, pero nunca publica. La concurrencia por ref evita cancelar producción desde un PR.
- Verificar en Settings > Rules o Branches que master exija PR y los checks Lint, test and build; Dependency security; Secret scanning; Playwright headless regression. No afirmar que son obligatorios hasta comprobar la configuración. La protección de ramas requiere permisos administrativos y aprobación del propietario; no se modifica desde este workflow.
- Rollback por revert aprobado; no force push a master.

## Optimización de dependencias · WEB-02G
- Retiradas tres declaraciones directas: react-router (sigue transitiva a través de react-router-dom), @testing-library/user-event (sin uso actual) y vite-plugin-svgr (sin importaciones SVG como componentes). Se mantienen tipos React para futura migración TS. Sin cambios de versión de las entradas conservadas.
- Benchmark en el mismo runner ubuntu-latest, Node v22.23.5, tres ejecuciones de npm run build por versión incluyendo postbuild; medición de tiempo de pared y suma de archivos JS/CSS, gzip nivel 9 por archivo. No incluye tiempo de instalación, imágenes, HTML ni avisos. Evidencia: https://github.com/arielaguilarit/web.github.io/actions/runs/49182631402.

| Indicador | Antes | Después |
|---|---:|---:|
| Dependencias directas | 23 | 20 |
| Entradas lockfile raíz (sin raíz) | 465 | 425 |
| Entradas no dev | 26 | 26 |
| JS raw (bytes) | 248885 | 248885 |
| JS gzip (bytes) | 83590 | 83590 |
| CSS separado (bytes) | 0 | 0 |
| Build mediana (ms) | 1997 | 1946 |

Tiempos individuales: antes 2063/1907/1997 ms; después 1979/1946/1917 ms. Diferencia pequeña, no demuestra aceleración estable. CSS se conserva generado por styled-components; no hay archivo CSS separado. Optimización reduce complejidad de instalación, no tamaño JS distribuido. Lockfile E2E independiente sin cambios.

## Arquitectura · WEB-04
Ver [ADR-001](adr/001-frontend-architecture.md). Typecheck bloqueante en prebuild, ESLint para JS y TS, rutas y contenido tipados, componentes de página migrados sin cambio editorial. React 18 y Vite se conservan.
- Lockfile regenerado con npm: 425 → 445 entradas (20 nuevas de desarrollo, 0 eliminadas); 26 entradas runtime idénticas. Dos actualizaciones transitivas de desarrollo justificadas: debug 4.3.4 → 4.4.3 (requerido por typescript-eslint) y ms 2.1.2 → 2.1.3 (requerido por debug). Resto de versiones conservadas. TypeScript 5.9.3 y typescript-eslint 8.74.0. Validación previa con typecheck/lint/unit/build y auditorías sin hallazgos: https://github.com/arielaguilarit/web.github.io/actions/runs/49183680230. E2E y CI obligatorios sobre HEAD final antes del merge.

## Formato de código · WEB-04
Prettier y eslint-config-prettier como devDependencies con versiones exactas; .prettierrc.json, .prettierignore y .editorconfig documentan el estándar. npm run format:check se ejecuta antes del lint en el check obligatorio existente; no se modifica el ruleset. ESLint mantiene calidad y TypeScript verifica tipos.
- Formato inicial aplicado por Prettier 3.10.2 con eslint-config-prettier 10.2.0. Lockfile 445→447, dos entradas nuevas dev, sin cambios en las conservadas. Validación de formato, lint, typecheck, unit, build y auditorías aprobada en https://github.com/arielaguilarit/web.github.io/actions/runs/49185871941. Pendientes checks finales del PR.

## Regresión visual · WEB-03C
Ver e2e/README.md y .agents/skills/visual-regression/SKILL.md. Ocho referencias iniciales tomadas de la versión desplegada 256ce7a, comparación originalmente en el check Playwright obligatorio, capturas y diferencias en artefactos por siete días. CI no actualiza referencias. Cambios visuales intencionales requieren aprobación del propietario y evidencia antes/después. No equivale a cobertura de todos los navegadores ni inspección visual sin abrir imágenes.

## Prevalidación de navegador · WEB-03E

AGENTS.md define la ruta local preferente y la contingencia CI canónica ante impedimento de infraestructura acreditado. El preflight ejecuta Chromium real con Playwright fijado; sus pruebas unitarias son sintéticas y no acreditan el producto. Los checks, la revisión de evidencia y las aprobaciones de integración mantienen su alcance. No se agrega infraestructura.

## Full CI automático · WEB-22

Se restaura la regresión visual automática en cada PR con autorización del propietario, dando por terminada la excepción temporal de WEB-03D. El check Playwright headless regression conserva su identidad y reúne las pruebas funcionales, visuales y el control negativo; Fast conserva utilidad local, no un job duplicado en cada PR. La ejecución manual queda como contingencia explícita. La política de comandos, evidencia y aceptación se mantiene en [e2e/README.md](../e2e/README.md#full-ci-automático--web-22). No se modifican las protecciones administrativas ni la aprobación humana de integración.

## Cobertura Vitest · WEB-24

`npm run test:coverage` ejecuta la misma suite Vitest y mide statements, branches, functions y lines según la configuración de cobertura versionada. No equivale a cobertura funcional de Playwright, validación visual, cobertura de todos los navegadores ni ausencia de defectos. No sumar porcentajes de suites distintas ni convertir número de pruebas en porcentaje.

El check existente Lint, test and build reemplaza `npm test` por esa medición (una ejecución de la suite por corrida del job); conserva sus demás controles y publica `coverage/` como artefacto `portfolio-vitest-coverage` por siete días, con reporte HTML y resumen JSON. El reporte es evidencia de CI, no se publica en Pages ni se versiona. Para prevalidación local se conserva la ruta de AGENTS.md. Registrar resultados reales con SHA, alcance y método; no comparar porcentajes si cambia el alcance medido. No se introduce umbral porcentual inicial: los fallos de las pruebas y los checks obligatorios siguen bloqueando la integración. No rebajar controles ni añadir servicios para obtener un porcentaje.

## WEB-08F · Actualización en GitHub Pages

Cada build publica el mismo identificador aleatorio en el HTML y en `version.json`. El script de comprobación se integra en el HTML antes de cargar React para poder recuperar una referencia obsoleta al bundle. El navegador solicita el identificador sin caché y con una URL nueva al entrar, al volver a una pestaña visible, al restaurar el historial desde memoria y cada cinco minutos en primer plano.

Si la versión difiere durante los primeros tres segundos y no hubo interacción, se solicita una vez la raíz con `?__release=<id>`. La recuperación existente de Pages restaura la ruta, la consulta y el fragmento desde `spa-path`. El marcador interno evita recargas automáticas sucesivas si distintos nodos todavía sirven versiones diferentes. Tras una interacción o una comprobación tardía, la persona decide cuándo recargar con el botón de actualización. «Más tarde» oculta el aviso para esa versión mientras dure la página. El estado en memoria se pierde al recargar. Un fallo de red deja la aplicación en funcionamiento.

La comprobación no purga la CDN ni otras cachés del navegador. El primer despliegue requiere que el usuario reciba el HTML con el comprobador. Los bundles de Vite mantienen sus nombres con hash. Al revertir, volver a compilar y desplegar desde master. No publicar versiones a mano.

## SEO técnico e indexación · WEB-25

`src/app/routes.ts` y `src/app/pageLocations.ts` mantienen el manifiesto de rutas públicas y su metadata. Cada ruta tiene título y descripción únicos; se reutilizan los resúmenes de contenido editorial aplicables. Vite genera la entrada HTML de cada ruta y `sitemap.xml` desde ese manifiesto. Las URL canónicas absolutas conservan la base de Pages y la barra final, sin consultas ni fragmentos. No se inventan fechas de modificación.

La navegación SPA actualiza título, descripción, canonical, robots y los campos URL/título/descripción de Open Graph y Twitter mediante un único escritor en App. Los metadatos sociales usan los mismos textos que el HTML. Para rutas desconocidas, se conserva el 404 del alojamiento, se aplica `noindex` y se retiran canonical, og:url y título/descripción social; al volver a una ruta válida se restablecen. El marcado Person existente identifica al autor sin añadir entidades ni datos nuevos.

La autoridad de robots.txt corresponde a la raíz del origen, no al subdirectorio `/web.github.io/`; no se publica un robots.txt del proyecto como sustituto de esa política. El sitemap se sirve en `/web.github.io/sitemap.xml`. La entrega acredita metadata y descubribilidad técnica, no la verificación de una propiedad de Search Console ni indexación efectiva. La propiedad, su verificación y el envío/seguimiento del sitemap requieren autorización y evidencias propias. Analytics corresponde a WEB-20 y no se incorpora aquí.

## WEB-31 · Consentimiento y privacidad (preparación)

Se implementa `src/features/privacy/` como módulo de elección local, sin instalar Google Analytics ni enviar mediciones. El componente de preferencias no se monta si `VITE_ANALYTICS_ENABLED` está ausente o es distinto de `true`. La vista previa explícita del componente con la variable habilitada tampoco instala etiquetas, cookies de Analytics ni interfaces de red. No cambiar el flag de despliegue en WEB-31.

La única clave propia almacena un objeto `{ version, decision }` sin identificadores. Solo se interpreta el esquema/versionado exacto; ausencia, versión obsoleta, dato inválido o acceso a almacenamiento fallido no habilitan un colector. El cambio se notifica en el mismo documento y otras pestañas; cada lectura consulta el dato actual. Si falla una escritura, el documento falla cerrado e intenta eliminar únicamente su clave previa; el navegador puede impedir persistencia incluso de una revocación, por lo que se informa la limitación. No se borra almacenamiento de otros proyectos del mismo origen. La UI ofrece aceptar y rechazar con el mismo tratamiento, cambiar la decisión y continuar sin bloqueo.

La política versión 1 es solo una vista previa sin medición; no otorga consentimiento reutilizable para producción. `hasAnalyticsConsent()` mantiene la autorización de medición explícitamente cerrada (política activa nula) aunque se haya elegido aceptar. Antes de habilitar la recolección, WEB-29/30/33 deben incrementar la versión y activar únicamente una política aprobada, validar flag/origen/identificador, consultar el gate antes de cualquier carga y envío, cerrar el gate inmediatamente al revocar, evitar eventos en cola o reenvío y limpiar solo las cookies propias mediante nombre, dominio y ruta configurados. No borrar cookies genéricas del origen compartido. Probar cero peticiones antes de aceptar y después de revocar en el colector real; la vista previa no acredita ese comportamiento futuro.

Evaluación de alcance (30/12/2026): la Ley chilena 19.628 vigente exige consentimiento informado en los casos aplicables; la Ley 21.719 (art. primero transitorio modificado por Ley 21.855 según versión BCN) entra en vigor el 15/10/2027. El diseño adopta desde ya una decisión voluntaria y revocable, minimización y un aviso comprensible. La revisión técnica no constituye asesoría ni certificación jurídica; la eventual aplicación de reglas de otras jurisdicciones depende del público objetivo y tratamiento real. El aviso de vista previa describe finalidad, proveedor, categorías previstas, cookies, posible procesamiento fuera de Chile, contacto público, revocación y conservación propuesta de dos meses para datos a nivel de usuario/evento (no equivale a conservación de informes agregados).

Pendiente antes de habilitar la etiqueta: aprobación del titular del aviso definitivo, período de conservación (propuesto dos meses, reinicio al realizar actividad desactivado), contrastar compartición de datos, Google Signals, datos proporcionados por usuarios, publicidad y ámbito del flujo. No afirmar verificación independiente de la propiedad. Evaluar obligaciones territoriales y revisión profesional si corresponde; no utilizar medición avanzada con pings sin consentimiento. Fuentes oficiales: [Ley 19.628](https://www.bcn.cl/leychile/navegar?idNorma=141599), [Ley 21.719 y vigencia](https://www.bcn.cl/leychile/navegar?f=2026-12-01&i=1209272), [Google consentimiento básico](https://developers.google.com/tag-platform/security/concepts/consent-mode), [términos de Analytics](https://marketingplatform.google.com/about/analytics/terms/es/), [datos de sitios asociados](https://policies.google.com/privacy/partners?hl=es), [retención](https://support.google.com/analytics/answer/7667196).

La prueba de navegador canónica comprueba que el build habitual no muestra ni instala analítica incluso con una aceptación preliminar existente. La suite Vitest prueba preferencias, revocación local, pestañas, errores de almacenamiento y la UI. Para ejecutar la vista previa en un entorno con navegador disponible (sin medición real):

```sh
VITE_ANALYTICS_ENABLED=true npm run build
VITE_ANALYTICS_ENABLED=true npm --prefix e2e run test:functional -- --grep "analytics consent preview"
npm run build
```

Los builds de PR y Pages conservan la configuración habitual desactivada. No cambiar referencias visuales sin evidencia y aprobación.
