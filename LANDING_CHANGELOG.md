# Evolución integral de la landing

## WEB-14 · Portada y navegación

- Portada editorial en azul noche, con foco tipográfico, acceso visible a Engineering Lab y un diagrama SVG ligero que enlaza a la simulación existente. Identidad, ilustración original y enlaces se conservan debajo de la introducción.
- Navegación superior compartida con accesos visibles en escritorio y menú rotulado en móvil; las rutas y anclas anteriores siguen accesibles. El trazo del diagrama responde al foco o puntero y no se ejecuta con movimiento reducido.
- No cambia el contenido de páginas interiores, lógica de demos, dependencias o referencias visuales. Mejora visual sujeta a revisión y Full CI canónico.

## WEB-08F · Detección de despliegues

- El HTML de producción comprueba la versión publicada y recupera la ruta original si necesita renovarse. Una pestaña en uso ofrece actualizar sin descartar automáticamente el estado del laboratorio.
- Pruebas funcionales de actualización automática, sesión activa, divergencia persistente entre versiones y fallo de red. Sin cambios de referencias visuales.

## Diagnóstico

- React 18 con Vite 4, React Router 6 y styled-components.
- Landing sin rutas editoriales ni contenido centralizado.
- Posicionamiento orientado a Technical Lead, pero con poca evidencia narrativa.
- Componentes de proyectos y acordeones sin uso en el flujo principal.
- Sin visuales propios ni recuperación de rutas directas para GitHub Pages.

## Cambios

- Hero orientado a evolución de plataformas, arquitectura, UX, equipos e IA aplicada con criterio.
- Home reorganizada: Hero, enfoque, aporte, principios, evolución, caso, capacidades, CTA y contacto.
- Trayectoria basada exclusivamente en `CAREER_STORY.md`.
- Caso redactado como propuesta, sin afirmar despliegue completo ni resultados no confirmados.
- Narrativa centralizada en `src/content/landing.js`.
- `react-router-dom` añadido para implementar navegación web accesible entre las rutas editoriales.
- Dos ilustraciones originales según `IMAGE_PROMPTS.md`, optimizadas como JPEG.
- Foco visible, movimiento reducido, landmarks, headings, alt y objetivos táctiles revisados.
- SEO, Open Graph, Twitter Card y datos estructurados alineados con Technical Lead.
- Eliminación de componentes sin consumidores.

## Rutas

- `/`: landing principal.
- `/evolucion-profesional`: historia profesional por capítulos.
- `/casos/evolucion-spa`: caso de propuesta multi-host a SPA con Shell.
- `public/404.html`: recuperación de rutas directas en GitHub Pages.

## Componentes principales

- `About`, `Leadership`, `Contribution` y `EngineeringPrinciples`.
- `CareerPreview` y `CasePreview`.
- `CareerPage` y `CaseStudyPage`.
- `PageHeader`: cabecera y metadatos de páginas internas.

## Validación

- `npm run lint`: sin errores.
- `npm test -- --run`: 4 archivos y 6 pruebas aprobadas.
- `npm run build`: build de producción generado correctamente.
- Las pruebas cubren apertura y cierre del menú, enfoque, capacidades y las dos rutas editoriales.

## Pendientes

- Confirmar fechas exactas y nombre del primer proyecto profesional.
- Precisar alcance del proyecto de integración institucional.
- Confirmar qué propuestas de modernización logística se implementaron.
- Confirmar si la SPA se implementó completa, parcialmente o quedó como propuesta.
- Incorporar mediciones Lighthouse reales antes y después.
- Confirmar fechas de ascenso a Senior y Technical Lead.
- Generar ilustraciones individuales si la historia larga necesita más apoyo visual.

## Riesgos

- GitHub Pages requiere publicar `404.html` para recuperar accesos directos.
- Algunas redes sociales solo leerán los metadatos de `index.html`, no los actualizados en cliente.
- No se declaran puntajes Lighthouse hasta medir la versión desplegada.

## WEB-05 · Navegación (candidato)

- Navegación compartida entre Home y páginas internas; conserva anchors de Home y rutas previas. Menú desplazable, indicador de ruta activa, retorno de foco al cerrar con Escape y foco en encabezado al navegar.
- Nuevos índices: /arquitectura (enlaza el caso existente), /proyectos, /engineering-lab, /ai-engineering y /articulos. Secciones sin contenido validado muestran "En preparación"; no se incorporan afirmaciones profesionales nuevas.
- Fallback de ruta desconocida en el cliente con vuelta a Inicio; GitHub Pages conserva su recuperación de rutas directas. No implica status HTTP 404 de la vista cliente.
- Pruebas unitarias/E2E agregadas; resultados pendientes de CI. Cambios visuales intencionales en menú y páginas internas; referencias previas sin modificar hasta aprobación y evidencia. No se publica desde PR.

## WEB-06 · Trayectoria anonimizada

- Por decisión del autor, la narrativa pública presenta proyectos, problemas, aportes y aprendizajes sin identificar dónde se desarrollaron o implementaron, ni empleadores, clientes o instituciones.
- Las siete etapas mantienen su orden, desafíos y aprendizajes. El caso SPA sigue identificado como propuesta, con resultado de implementación pendiente de confirmación. No se agregan métricas ni experiencias nuevas.
- Las marcas de herramientas y atribuciones técnicas se conservan cuando corresponda. Fuentes editoriales privadas fuera del repositorio.
- Pruebas de etiquetas y navegación actualizadas. Fast CI funcional en PR; referencias visuales históricas sin actualizar automáticamente, revisión visual pendiente en checkpoint de cierre.

## WEB-07 · Catálogo de proyectos

- Ruta /proyectos con seis entradas, filtrado por categoría y contador accesible; tarjetas responsivas con descripción, tecnología, aporte y evidencia. Enlaces internos solo cuando existe contenido asociado.
- Proyectos anonimizados; estado explícito de propuesta frente a experiencia realizada. Sin nombres de organizaciones, enlaces privados ni resultados cuantitativos sin validar. El portafolio publicado es evidencia propia.
- Datos tipados separados de presentación en src/content/projects.ts; feature de catálogo y página dedicada. Sin dependencias nuevas ni cambios de workflows.
- Pruebas de filtros, conteo, navegación y teclado. Fast CI en PR; regresión visual diferida al checkpoint.

## WEB-08 · Engineering Lab

- La ruta /engineering-lab permite seguir un pedido sintético desde su publicación hasta la confirmación o el envío a una cola de errores. Cambiar el escenario limpia el registro.
- La simulación local en TypeScript separa las reglas de entrega de la vista React. Pruebas unitarias y funcionales para escritorio y móvil. Regresión visual diferida según WEB-03D.

## WEB-08A · Coherencia editorial

- La portada conecta la evolución del sitio con su desarrollo asistido por IA. La trayectoria recoge aprendizajes y el catálogo resume aportes concretos.
- El caso SPA distingue propuesta e implementación sin notas internas. Se revisaron las introducciones de las secciones y los metadatos, sin cambios de navegación ni de referencias visuales.

## WEB-08B · Catálogo de Engineering Lab

Selector con enlaces directos, diagrama compartido y contadores locales. Se conserva el flujo de pedidos.

## WEB-08C · Microfrontends

Compara el mismo recorrido entre módulos en hosts independientes y en una SPA con shell persistente. Cada entrada solicita datos del módulo. Cada arranque consulta sesión y configuración. El modelo ignora cachés, latencia y costes de descargar código.

## WEB-08D · Circuit Breaker

Provoca una caída y compara solicitudes con y sin protección. Dos fallos consecutivos abren el circuito. Avanza cinco segundos simulados y envía una solicitud de prueba para cerrarlo o abrirlo de nuevo.

## WEB-08E · Flujo de agentes

Recorre un ticket ficticio con roles simulados de análisis, desarrollo y calidad. Introduce un fallo, corrígelo y decide sobre la entrega. No se invocan modelos ni se ejecutan cambios, pruebas o despliegues reales.
