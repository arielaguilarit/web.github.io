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

La prueba de navegador canónica comprueba que el build habitual no muestra ni instala analítica incluso con una aceptación preliminar existente. La suite Vitest prueba preferencias, revocación local, pestañas, errores de almacenamiento y la UI. El procedimiento de vista previa WEB-31 se reemplaza por el procedimiento mock de WEB-29 indicado abajo.

Los builds de PR y Pages conservan la configuración habitual desactivada. No cambiar referencias visuales sin evidencia y aprobación.

## WEB-29 · Adaptador SPA de analítica (desactivado)

La política de vista previa WEB-31 se sustituye por la versión 2 con aviso aprobado y retención de eventos/usuarios de dos meses; los permisos v1 no autorizan ninguna medición. El contacto y el rechazo siguen disponibles en igualdad de condiciones. La confirmación del propietario sobre política/retención no activa el despliegue ni certifica la configuración del servicio. No recopilar datos hasta el gate WEB-33.

La arquitectura de `src/features/analytics` separa configuración, manifiesto de páginas, controlador por documento, transporte gtag y puente React. El código se elimina del build habitual: `VITE_ANALYTICS_ENABLED` ausente o distinto de `true` no monta el componente. Si se habilita explícitamente, el módulo debe comprobar producción Vite, ID público de formato `G-XXXXXXXXXX`, origen HTTPS exacto del portafolio, base y ruta bajo `/web.github.io/`. No se configura ningún ID en el repositorio ni en workflows, no se carga GTM, no se añade una dependencia, y tampoco mide localhost o un host de previsualización. Un flag no constituye por sí solo autorización de publicar la medición.

El controlador usa el manifiesto existente para emitir exclusivamente `page_view` manual, sin duplicados por StrictMode, cambio de consulta/fragmento o normalizaciones. Las navegaciones efectivas y POP cuentan; la redirección del Lab a Playground mide solo el destino. No se manda una ruta 404 ni se conservan URL libres; al salir del manifiesto, se suspende un SDK activo y el regreso a una página válida usa un documento limpio. Se usan título y URL canónicos de rutas publicadas. El referrer SPA es la última ruta efectivamente medida; el primer referrer se reduce a una ruta pública conocida o a una lista explícita de orígenes profesionales/buscadores (LinkedIn, Google, GitHub, Bing), nunca path/query/hash/credenciales externas o subdominios arbitrarios. UTM y parámetros de campaña no se instrumentan. Esto limita la atribución frente a datos sin filtrar.

El transporte Basic Consent Mode solo solicita el script tras consentimiento vigente y ruta válida. Durante carga la bandera `ga-disable-ID` sigue cerrada; no se encolan vistas anteriores. Al cargar se vuelve a comprobar el permiso y se inicializa una vez con `send_page_view:false`, almacenamiento publicitario y personalización denegados, Signals desactivados y cookies host-only prefijadas `portfolio_web` bajo la base del proyecto, con expiración 60 días y sin renovación por visita. El contexto global canónico evita que una configuración de destino inicial prevalezca sobre contextos SPA posteriores; cada vista vuelve a comprobar autorización. No se configura User-ID ni propiedades arbitrarias. El script usa referrer-policy no-referrer. Un fallo del script/adblock no rompe la navegación ni provoca intentos repetidos.

Retirar permiso cierra sincrónicamente el gate, activa `ga-disable-ID`, elimina el nodo pendiente e invalida callbacks/cola propia. Se eliminan solo las dos cookies GA previstas de nuestro prefijo, host y ruta exactos, nunca cookies genéricas de otros sitios bajo el origen. Si la biblioteca ya se ejecutó, recargar con denegación durable desmonta listeners. Si persistencia falló y puede permanecer un grant anterior, no recargar: se mantiene bloqueado el documento y se informa al usuario. Reaceptar tras detener un SDK exige documento limpio, sin replay. Las peticiones iniciadas antes de revocar no pueden deshacerse retroactivamente; una prueba mock no acredita el comportamiento interno real del proveedor. Revalidación adicional al cambiar almacenamiento, foco, visibilidad o restauración de página (BFCache).

**Prueba y activación:** las pruebas unitarias usan transportes falsos y simulan el DOM; E2E default bloquea cualquier solicitud a hosts GA y verifica inactividad aun con consentimiento v2. Hay un caso separado para un Pages simulado con **ID sintético** (todas las peticiones interceptadas, tag falso, sin datos a Google):

```sh
VITE_ANALYTICS_ENABLED=true VITE_GA_MEASUREMENT_ID=G-TEST000001 npm run build
WEB33_SYNTHETIC=1 VITE_ANALYTICS_ENABLED=true VITE_GA_MEASUREMENT_ID=G-TEST000001 npm --prefix e2e run test:analytics
npm run build
```

No utilizar el ID real en CI, tests ni preview. WEB-33 debe contrastar las opciones de propiedad y stream (medición mejorada/History desactivadas, retención dos meses, reset OFF, Signals/Ads/user-provided/compartición), probar tráfico real del SDK con interceptación sin emisión de telemetría de prueba, incluidos eventos automáticos, cookies efectivas, PII sintética en query/hash/referrer, revocación y scripts pendientes, validar rendimiento y obtener aprobación antes de habilitar el flujo. No afirmar ausencia de PII en la implementación interna del SDK solo por una cola mock. WEB-30 añadirá eventos específicos; no se incluyen aquí. El rollback es deshabilitar flag/ID y redeploy aprobado, o revertir el PR según reglas.

Fuentes: [Consentimiento básico](https://developers.google.com/tag-platform/security/concepts/consent-mode), [configuración gtag y cookies](https://developers.google.com/analytics/devguides/collection/ga4/reference/config), [deshabilitar Analytics](https://developers.google.com/tag-platform/security/guides/privacy), [vistas manuales](https://developers.google.com/analytics/devguides/collection/ga4/views), [SPA](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications).

## WEB-30 · Diccionario de interés profesional y navegación

La medición está **desactivada** en el build habitual. Se conserva el gate de WEB-29/31 con consentimiento v2, un único controlador por documento y ningún envío en dev, localhost, preview, CI, antes de aceptar, mientras el SDK carga, ni tras revocar. La selección previa no se recupera ni reenvía. WEB-33 deberá comprobar la red con interceptación, registrar dimensiones y obtener aprobación antes de activar.

| Evento | Disparador / ruta de origen | Parámetros discretos | Ejemplo válido | No equivale a / no medir | Métrica y denominador |
|---|---|---|---|---|---|
| `page_view` | Carga o transición canónica efectiva de página pública (incluido POP); no cambios de query/hash ni ruta 404. | `route_id` del manifiesto (home o ruta publicada normalizada con guiones bajos), más contexto canónico WEB-29 | Vista de `arquitectura`, `casos_evolucion_spa`, `articulos_del_ticket_a_produccion_con_ia` | No es lectura completa ni vista individual de una tarjeta; no sumar selección y vista. | Vistas por ruta; proporción de vistas = vistas ruta / vistas totales; profundidad = vistas / sesiones medidas. |
| `professional_link_click` | Anchor de perfil de GitHub o LinkedIn en avatar o sección Contacto (Home); un clic nativo. | `destination`: github, linkedin; `placement`: avatar, contact | LinkedIn en Contacto = un solo evento profesional. | No implica visita confirmada al perfil, conversación, lead o contratación; no incluir fuentes técnicas, repos/PR, licencias. | Sesiones con ≥1 evento / sesiones medidas; distribución por destination/placement. |
| `contact_click` | CTA mailto explícito de conversación, avatar, o sección Contacto (Home). | `channel`: email; `placement`: avatar, contact, conversation | Pulsar Iniciar una conversación. | No implica correo enviado, lead ni contratación. Perfiles LinkedIn/GitHub se cuentan exclusivamente como professional_link_click porque no enlazan a mensajes. No medir contacto de privacidad. | Sesiones con ≥1 intención contacto / sesiones medidas; distribución por placement. |
| `content_select` | Clic real en una selección señalada; no se infiere de leer, filtrar, scroll ni render. | `category` + `content_id`, combinaciones indicadas abajo. | Abrir caso SPA desde catálogo, elegir artículo del índice, cambiar experimento. | No es una vista; el destino tendrá page_view si cambia efectivamente de ruta. No sumar los dos. | Selecciones por categoría/id; sesiones con selección / sesiones medidas. Para un funnel por origen: sesiones con selección desde ruta / sesiones con vista de esa ruta. |

Contexto de **todos** los eventos: URL pública canónica, título fijo, referrer acotado y `route_id`. No se toma la URL, texto, email, teléfono, valor de formulario, query, hash, puntaje o estado de juego del DOM. El identificador de contenido se construye por catálogo cerrado, no por entrada del visitante. Clasificación: interacción técnica de baja cardinalidad, datos de medición seudónimos sujetos a consentimiento y retención; **no** contiene PII directa ni User-ID, publicidad o Signals. La selección de contenido y los clics profesionales no se marcan como `generate_lead` ni como conversiones.

### Combinaciones autorizadas de content_select

- `project`: `spa`, `portfolio`, en los dos enlaces reales del catálogo Proyectos. Las otras cuatro tarjetas informativas no tienen enlace; no inventar selección ni vista individual.
- `article`: `probar-rutas-directas`, `evolucionar-portafolio-con-ia`, `del-ticket-a-produccion-con-ia`, desde Artículos.
- `case`: `spa` desde Home o Arquitectura; `ia` desde Home o AI Engineering.
- `demo`: `eventos`, `microfrontends`, `circuit-breaker`, `agentes`, desde selector de experimentos (únicamente opción distinta de la activa). CTA explícitos de demo: microfrontends desde Arquitectura y caso SPA; agentes desde Home (observatorio), AI Engineering y caso IA. No medir ejecución, inputs, resultados ni pasos del experimento.
- Playground mantiene su page_view de WEB-29 para el agregado global de tráfico; no tiene eventos de juego ni entra en desglose de interés profesional. Tampoco se crea CV ni evento descarga, no hay enlace/archivo comprobado. No se añade scroll custom: páginas por sesión y engagement GA4 son suficientes para esta primera línea base.

Solo un listener delegado de `click` (fase capture), con gesto confiable, botón primario o activación de teclado/táctil sobre anchor. Los SVG y texto anidado se resuelven al mismo anchor. No escucha simultáneamente keydown, touchend o mousedown; no bloquea navegación; no deduplica por reloj (dos acciones reales se cuentan dos veces). No se mide clic de botón central/contexto. El controlador exige SDK listo y vista canónica ya emitida; la capa transporte vuelve a validar la autorización, enum exacto, ruta y contexto. Los eventos malformados, desconocidos, con campos extra o fuera de ruta se descartan. No se registran clics omitidos por no consentir, bloqueo del tag o carga tardía: las tasas tienen denominador **sesiones medidas**, no población total, y no identifican reclutadores.

### Reporte y entrega

WEB-33/32 registrarán dimensiones de evento `route_id`, `destination`, `placement`, `channel`, `category`, `content_id` para análisis; no se modifica la propiedad aquí. La medida de engagement es la métrica estándar de GA4 (sesiones con interacción / sesiones medidas; tiempo activo), no un temporizador propio; no inferir que una visita es lectura efectiva. Mantener enhanced measurement desactivada para no duplicar clics, navegación o scroll.

Pruebas: Vitest de contrato, enum adversarial, click SVG y contexto/gate; Full CI predeterminado confirma no actividad aun con grant válido. El procedimiento de Pages simulado WEB-29 incluye clicks confiables por teclado, mouse y touch, un único evento por acción, cambio de ruta y revocación, exclusivamente ID sintético e interceptación sin Google real. La evidencia de SDK real sigue siendo requisito WEB-33. Fuentes oficiales: [parámetros de eventos](https://developers.google.com/analytics/devguides/collection/ga4/event-parameters), [PII](https://support.google.com/analytics/answer/6366371), [sesiones](https://support.google.com/analytics/answer/9191807), [engagement](https://support.google.com/analytics/answer/12195621).

## WEB-33 · Gate QA previo a medición (sin activar producción)

La puerta de preactivación conserva los controles no-browser, Full CI funcional/visual y control negativo ya obligatorios; se agrega una fase independiente al mismo check de regresión, después del build habitual y las capturas. No cambia la referencia visual, permisos, tolerancias, workflow de publicación ni dependencias. Compila con ID **sintético no configurado** G-TEST000001 y flag únicamente en el runner de pruebas; el trap restaura el build habitual y no se publica ningún artefacto de Pages. El informe de la suite se conserva separado en `e2e/test-results-analytics/`. La reproducción local entrega el índice de los directorios con y sin barra final, sin reproducir el 301 del hosting: la SPA normaliza la URL sin barra y Playwright solo intercepta el primer salto de una redirección. Así se conserva el reload real de consentimiento dentro del proxy cerrado; el comportamiento de hosting se verifica por separado en el flujo habitual.

### Matriz reproducible de browser

Se usa Chromium fijado por lockfile en escritorio y móvil. El contexto bloquea service workers y WebSockets; todas las peticiones son interceptadas, Pages se sirve mediante archivos del build local y cualquier tráfico externo no permitido se aborta; un proxy sin servidor bloquea salidas incluso fuera del interceptor. Únicamente el endpoint HTTPS primario de collect con ID sintético exacto recibe un HTTP 204 generado dentro del interceptor, después de registrar el intento (sin reenviar ninguna petición). Con abort se observó el mismo page_view inicial en dos hosts, compatible con el mecanismo de reintento del SDK; se preserva la aserción estricta de secuencia sin deduplicar intentos y se deja una ventana acotada de batching antes de revocar. Los demás hosts y solicitudes se abortan. Los enlaces externos del fixture se cancelan en la fase de burbuja sin afectar el listener de intención. Jamás se usa el ID del propietario, ni se permite tráfico de collect/publicidad. Los casos son:

| Área | Evidencia requerida |
|---|---|
| Default / origen | Full CI habitual: grant v2 existente no habilita Analytics en localhost; interacción marcada no produce solicitud/cookie. |
| Consentimiento | Estado inicial, v1 obsoleto, denegar, recargar, aceptar, revocar y volver a aceptar; cero peticiones antes de aceptar y tras revocar. Fallo de almacenamiento con grant anterior no recarga ni reabre SDK. |
| SPA | Carga directa, atrás, cambio de query/hash sin duplicado, destino único de redirección Lab→Playground, 404 desconocido sin medición y regreso a ruta válida; contexto canónico y route_id. |
| Eventos | Mouse, teclado y touch sobre marcadores, nested SVG, solo un evento por gesto; sin replay, privacidad y campos sintéticos. |
| Fallos | SDK pausado, revocación antes de onload, callback invalidado, reaceptación en documento limpio, adblock sin reintento ni navegación rota. |
| Cookies | Cookie propia sembrada sintéticamente en path correcto se limpia al revocar incluso en otra pestaña; cookie de otro prefijo/path se conserva. No acredita nombres/flags reales del SDK. |
| SDK auténtico | Obtener solo JS oficial para ID sintético (HTTP/huella/tamaño, no versionar bytes); servirlo desde disco dentro del mismo contexto bloqueado. Capturar intentos de collect GET/POST y sus campos, auto-eventos por separado de flags de sesión/primera visita, PII sintética y cookies efectivas; bloquear cualquier recurso adicional no admitido. Ningún hit llega a Google. |

El informe `genuine-sdk-diagnostic` distingue `NE` (SDK no disponible o ID sin configuración, resultados insuficientes), `OBSERVED_PARTIAL` (se observaron elementos reales del SDK en contexto sintético, no equivalentes a la propiedad) y `FAIL` (prueba incompleta/fallida; cualquier fuga/solicitud tras revocación detectada bloquea la fase). El runner puede aprobar la matriz mock aunque el diagnóstico sea NE; **no equivale a aprobar activación**. Sólo se adjuntan diagnósticos agregados (host/path/método, conteos, secuencia numérica y categorías canónicas predefinidas de eventos/comandos, hash/tamaño de SDK), no cuerpos de red ni IDs de cookies. Falta del SDK o bloqueo de recursos adicionales requiere decisión explícita y no autoriza emitir tráfico real. Las ventanas de observación acotadas no prueban ausencia absoluta de eventos posteriores. Se parsean registros batch por separado y se usa la hora del clic confiable de revocación frente al inicio de cada petición; trabajo iniciado antes no equivale a un nuevo hit posterior.

### Puerta adicional de producción

La fase no activa el flujo, ni modifica propiedad o variables de despliegue. El titular confirmó medición mejorada OFF y retención dos meses, reinicio al realizar nueva actividad OFF; conservar evidencia de la confirmación y contrastar Signals/Ads/user-provided/compartición y URL. Antes de habilitar flag/ID se necesita resultado QA completo y evidencia de privacidad; un diagnóstico inconcluso impide afirmar conformidad y exige prueba específica autorizada, resolución de fugas o alternativa segura. Después de un PR de activación aprobado, únicamente una sesión DebugView/Network autorizada, con filtro developer traffic y verificación de rechazo/revocación; distinguir latencia de informes y GSC. Rollback: desactivar flag/ID y redeploy autorizado, o revert aprobado. No inferir aceptación del propietario por un CI verde.

Rendimiento: usar la línea base histórica WEB-12 sólo como referencia de su SHA, y mediciones comparables del candidato con desktop/móvil, tres corridas por escenario/preset y mediana/rango; el estado deny/default es comparable si el bundle y recursos son iguales; accepted mock no equivale a SDK real. Reportar FCP/LCP/TBT/CLS/Speed Index, peso/requests, versiones y límites; no equiparar TBT con INP. Criterios propuestos LCP≤2.5s, CLS≤0.1 y revisar deterioro repetido >10%; exigir aprobación para regresión material. No afirmar resultados no medidos.

### Activación aprobada y rollback · WEB-33

Tras la matriz aislada (182 regresiones habituales y 16 escenarios sintéticos), el SDK auténtico reprodujo en escritorio y móvil las dos vistas canónicas y la selección de caso, dos cookies limitadas al proyecto y ningún intento posterior a revocación ni fuga sintética detectada en la ventana observada. El evento automático `user_engagement` no se observó; el diagnóstico permanece NE, no certifica la propiedad real. El titular, informado de este límite, autorizó preparar la activación y confirmó los ajustes de privacidad de la propiedad (confirmación del titular, no auditoría directa de administración). La recepción real de eventos, engagement, dimensiones e indicadores, comparación de rendimiento y verificación en la propiedad siguen pendientes de autorización y evidencia posdespliegue.

La configuración de publicación vive exclusivamente en el paso **Build portfolio** de `.github/workflows/deploy.yml`. El ID de medición es público; no constituye un secreto. El flag y el ID se exportan únicamente cuando la ref es exactamente `refs/heads/master` y el evento es push o workflow_dispatch. PR, otras ramas, CI y desarrollo permanecen desactivados; sus pruebas conservan el ID sintético aislado, no usan el ID de producción. La aplicación sigue requiriendo HTTPS, origen/base y consentimiento v2; no carga el tag antes de aceptar.

**Interruptor de emergencia:** en GitHub → Settings → Secrets and variables → Actions → Variables, definir la variable de repositorio `PORTFOLIO_ANALYTICS_ENABLED` con valor literal `false`; ejecutar el workflow **Deploy portfolio to GitHub Pages** en la rama master y verificar su publicación y la ausencia del colector. El interruptor funciona al reconstruir/publicar, no retira retroactivamente código de documentos ya abiertos. El valor literal `true` o la variable no definida habilitan el build de producción tras aprobación; cualquier otro valor no vacío lo deshabilita. No borrar la variable como mecanismo de apagado. Alternativa: revertir el PR de activación con aprobación y publicar master. No cambiar el consentimiento almacenado ni borrar datos de la propiedad como parte del rollback.

### Estabilidad visual del consentimiento · WEB-33

El primer despliegue habilitado mostró un CLS reproducible de 0,25 en móvil y 0,09 en escritorio en la portada, frente a 0 de la línea base, sin solicitudes a GA antes de aceptar. El panel montado por el puente lazy aparecía en flujo normal encima del contenido ya pintado. La corrección mantiene la misma posición, texto, controles accesibles y gate de consentimiento, pero renderiza el panel desde el primer frame de React; el puente del colector sigue desacoplado y lazy, sin insertar DOM al cargarse. No se reserva una altura artificial ni se cubren controles con un overlay.

La regresión sintética retrasa deliberadamente el chunk AnalyticsBridge en escritorio y móvil, verifica que el panel completo exista antes de liberarlo, compara posición/altura de panel y contenido/CTA, observa CLS de la ventana acotada (≤0,1, incremento tardío ≤0,01) y confirma el flujo de rechazo/navegación sin solicitudes GA. El estado desactivado sigue eliminando los estilos y el colector en el build. En el build habilitado, el ID público y el estado de consentimiento se incluyen en el chunk inicial para validar el gate; la URL del SDK y el transporte permanecen en el chunk lazy, sin solicitudes antes de un permiso vigente. Se prueban también la aceptación anterior a la carga y la última decisión rechazada antes de que el puente esté listo. Corresponde repetir la medición PSI comparable en producción tras publicación, no extrapolar el resultado sintético a Lighthouse.
