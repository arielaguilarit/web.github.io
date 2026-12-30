# Evolución integral de la landing

## WEB-36 · Narrativa profesional de inicio (candidato)

- Conecta la propuesta del Technical Lead con un caso real desde la apertura, y diferencia método, áreas de aporte, criterios, trayectoria, caso, herramientas y contacto profesional. Lenguaje breve en primera persona, sin métricas nuevas ni promesas de disponibilidad.
- Conserva la estructura, navegación, identidad visual, ilustraciones, animaciones, metadatos SEO, marcadores de analítica y páginas de detalle. Ajusta únicamente las expectativas semánticas afectadas; las referencias visuales se mantienen hasta la revisión explícita del propietario.

## WEB-34 · Optimización de imágenes (candidato)

- Las dos ilustraciones originales se sirven en WebP con dimensiones intrínsecas idénticas; se conserva el JPEG de trayectoria como imagen Open Graph y Twitter. La ilustración del caso conserva sus proporciones y encuadre mediante los estilos que ya existían. No se altera el contenido, el diseño, el consentimiento ni las dependencias.
- La comparación de activos registra 176.469 → 88.362 bytes (trayectoria) y 192.574 → 81.610 bytes (caso); el ahorro de transferencia común es 199.071 bytes (53,9 %). No equivale a una mejora de Lighthouse medida. El JPEG social permanece publicado.
- Pruebas de rutas, tipo MIME, decodificación y metadatos sociales; se conservan las referencias visuales hasta revisión explícita.

## WEB-33 · Estabilidad visual de consentimiento (candidato)

- Montaje síncrono del panel con el contenido inicial, sin cambiar texto, lugar, controles ni consentimiento; colector lazy sin DOM.
- Regresión sintética con carga del puente retrasada y medición de estabilidad. No cambiar snapshots de referencia ni desactivar protección; repetir PSI posdespliegue.

## WEB-33 · Activación controlada (candidato)

- La activación autorizada se limita al build de publicación de master; CI, PR y desarrollo mantienen el modo desactivado. Interruptor de reconstrucción por variable de repositorio, sin nuevas dependencias ni cambios de controles visuales.
- Conserva consentimiento opcional y todos los límites de privacidad. El diagnóstico de SDK sintético tiene `user_engagement` no observado; la recepción en propiedad, las dimensiones y el rendimiento real deben verificarse después del despliegue.

## WEB-33 · QA integral preactivación (candidato)

- Conserva Full CI habitual y control negativo; matriz browser separada con ID sintético, aislamiento total de red, servicio Pages desde archivos locales y restauración de build desactivado. No cambia publicación ni referencias.
- Pruebas de consentimiento, SPA, acciones profesionales, revocación, fallos y cookies propias; diagnóstico separado del SDK oficial con estado NE/observación parcial/fallo y evidencias de SHA.
- El CI sintético no equivale a validar la propiedad real ni autorizar activación; se mantiene la puerta WEB-33 y no se emiten hits.

## WEB-30 · Interés profesional (candidato, medición desactivada)

- Catálogo cerrado de selecciones reales de proyectos, artículos, casos y experimentos profesionales; enlaces de perfil y contacto con semánticas distintas. Un listener delegado, una acción, contexto canónico, sin payload libre ni replay.
- Los indicadores de profundidad y participación aprovechan vistas/sesiones y engagement GA4. No se instrumentan juego, scroll, CV, fuentes privadas, datos de contacto o supuestos leads. Playground conserva únicamente su vista de página general.
- Default sin colector ni cambios de diseño; WEB-33 debe verificar propiedad, comportamiento real del SDK y privacidad antes de habilitar.

## WEB-29 · Arquitectura desacoplada GA4 (candidato, desactivado)

- Adaptador TypeScript y puente React bajo flag explícito, entorno/origen/base/ID válidos y consentimiento v2. El build habitual no incorpora la función de medición. No se publica ninguna etiqueta activa.
- Vistas manuales canónicas de rutas autorizadas, deduplicación SPA, control de carga asíncrona y revocación, minimización de referrer y cookies limitadas al proyecto. Sin nuevas dependencias, cambios de CI, eventos WEB-30 ni referencias visuales.
- Contrato y pruebas simuladas; el control de configuración de propiedad, comportamiento real de Google, privacidad y rendimiento queda sujeto a WEB-33 y aprobación antes de habilitar la medición.

## WEB-31 · Privacidad y consentimiento de analítica (candidato)

- Preferencia opcional con persistencia local versionada, rechazo y revocación; decisión ausente, inválida u obsoleta no habilita medición. La versión preliminar no permite cargar un colector, aunque se acepte.
- Componente accesible de vista previa bajo flag explícito, desactivado por defecto; no instala etiquetas, recopila datos ni cambia workflows o dependencias. Aviso definitivo y configuración de conservación/privacidad pendientes de aprobar antes de WEB-29/30/33. Se conservan referencias visuales.
- Pruebas del contrato de consentimiento, controles del build desactivado y vista previa separada sin peticiones de Analytics. No equivale a validar una medición GA4 activa.

## WEB-25 · SEO técnico e indexación

- Centraliza título y descripción de todas las rutas públicas en el manifiesto existente, con metadatos HTML, canonical, Open Graph y Twitter coherentes tanto al acceder directamente como al navegar por la SPA. La ruta desconocida conserva el estado 404/noindex y no anuncia URL canónica ni título o descripción social de otra página.
- Genera sitemap.xml desde las mismas rutas canónicas, sin parámetros ni destinos inexistentes. Mantiene el marcado Person, los textos visibles, los recursos y el comportamiento de navegación.
- No cambia la autoridad del archivo robots.txt en la raíz del dominio GitHub Pages, ni incorpora verificación de propiedad, Analytics o servicios nuevos. El sitemap facilita el descubrimiento, pero no demuestra indexación efectiva.

## WEB-26 · Del ticket a producción con IA

- Añade un artículo profesional sobre el flujo de trabajo con agentes: definición de criterios, delegación cuando las tareas son independientes, integración y prevalidación, verificación del PR y CI, aprobación humana, despliegue y cierre con evidencia. Distingue el proceso aplicado de una ejecución autónoma completa.
- El artículo reutiliza el índice y la generación estática existentes; incorpora una ilustración SVG original, sin recursos de terceros, nuevas dependencias, cambios de UI ni actualización de referencias visuales.

## WEB-27 · Narrativa del caso de evolución SPA

- Refuerza el relato del caso real desde el criterio y aporte del Technical Lead, conectando diagnóstico, decisión de arquitectura, implementación con el equipo, resultado y límites de evidencia.
- El skill editorial existente technical-content incorpora una verificación reutilizable para casos reales; no exige reescrituras generales, enumeraciones de tecnologías ni nuevas afirmaciones no respaldadas. Se conserva la anonimización y el alcance autorizado.
- El titular aprobó las dos referencias del caso SPA (escritorio y móvil) tras revisar las comparativas del Full CI 52665013475. Se copian las PNG exactas del artefacto verificado, sin modificar las seis referencias restantes ni las tolerancias.

## WEB-23 · Posicionamiento de marca profesional

- La portada prioriza el rol y el valor de Ariel como Technical Lead: titular directo y caso real de evolución de plataforma como primera acción; Engineering Lab, trayectoria y exploración siguen disponibles. Se conservan el diseño, los diagramas, el movimiento y el contenido interior.
- Conversemos se incorpora al menú global y reutiliza el salto a la sección existente, incluida la navegación desde otras rutas con foco y comportamiento de desplazamiento accesible. Sin servicios, dependencias ni cambios de contacto.
- El titular aprobó las cuatro referencias afectadas (portada y menú, escritorio y móvil) tras revisar comparativas reales del Full CI. Se incorporan exactamente las PNG actuales del candidato; trayectoria y caso SPA quedan intactos y no se alteran tolerancias. El selector del nuevo test del titular se acota a la copia del hero, evitando el kicker del observatorio sin cambiar la aserción. SEO e indexación y Analytics quedan fuera de esta historia.

## WEB-24 · Medición de cobertura Vitest

- El check existente Lint, test and build mide cobertura de la misma suite Vitest, sin una segunda ejecución local al medir. El reporte HTML y resumen JSON se conservan como artefacto CI durante siete días; no se publican en Pages ni se versionan.
- Se mantiene la separación de cobertura de código y regresión funcional/visual Playwright. No se fija un umbral porcentual inicial ni se sustituyen criterios obligatorios; documentar porcentajes reales y su alcance según WEB-24.

## WEB-22 · Restauración de Full CI automático

- Finaliza la excepción temporal WEB-03D: cada PR ejecuta la suite funcional y visual completa de Playwright y su control negativo en el mismo check Playwright headless regression, sin repetir una corrida Fast separada. Fast se conserva como realimentación local; el dispatch manual queda para contingencias.
- Mantiene la revisión de evidencia, referencia visual aprobada y validación del SHA candidato, sin cambiar tests, tolerancias, dependencias ni aprobación humana de integración. Política vigente en e2e/README.md; no altera las entradas históricas.

## WEB-21 · Retrospectiva del portafolio con IA

- Añade un artículo público basado en la retrospectiva de WEB-13. Narra decisiones, organización del trabajo, validaciones, evolución cuantitativa y límites; separa resultados medidos de hipótesis y evita publicar documentación privada.
- Reutiliza el índice y las rutas de Artículos, con una entrada estática propia, metadatos y figura original; sin dependencias, cambios de CI ni referencias visuales.

## WEB-18 · Buscaminas

- Tercer juego del Playground, tablero 6 × 6 y seis minas: generación al revelar por primera vez, primera casilla y sus vecinas seguras, pistas, banderas, expansión de zonas, victoria/derrota y reinicio. Motor puro en TypeScript y vista táctil/teclado; sin reloj, almacenamiento, dependencias, audio ni servicios.
- Acceso directo `/playground?juego=buscaminas`, catálogo y compatibilidad con enlaces anteriores. Pruebas de lógica y navegador, sin modificar las referencias visuales, flujos de CI ni los motores Gato/Snake.

## WEB-19 · Playground independiente

- Separa juegos clásicos de las simulaciones de Engineering Lab. Nueva ruta estática con navegación propia, catálogo lúdico y los motores previos sin cambios. Los enlaces antiguos de juegos redirigen mediante reemplazo al nuevo destino; las demos conservan sus rutas y parámetros.
- Sin dependencias, servicios, almacenamiento ni cambios de CI. Se conservan referencias visuales hasta revisar y aprobar las diferencias intencionales del menú.

## WEB-17 · Snake

- Segundo juego clásico (`?juego=snake`), tablero 12 × 12, desplazamiento por pasos, comida, crecimiento, puntaje, colisión con paredes/cuerpo y victoria al llenar el tablero. Inicio voluntario, pausa, reinicio, teclado y controles táctiles. Detiene reloj al ocultar la pestaña, pausar, terminar o salir de la vista. Estado local, sin servicios, audio ni dependencias nuevas. Gato, demos y referencias existentes se conservan; Buscaminas permanece fuera de alcance.

## WEB-16 · Juegos clásicos: base y Gato

- Engineering Lab conserva las cuatro simulaciones y añade una sección independiente de juegos clásicos. Primer juego: Gato, contra computador o dos jugadores, estado, victoria/empate y reinicio; táctil y teclado. Query `?juego=gato`, estado local sin backend, audio ni dependencias nuevas. Pruebas de reglas y navegador. Snake y Buscaminas quedan fuera de esta entrega.

## WEB-10 · AI Engineering y caso real del portafolio

- AI Engineering introduce asistencia, responsabilidades de agentes y orquestación desde la experiencia del autor, sin atribuir autonomía completa ni métricas de productividad no verificadas.
- Nueva ruta editorial /casos/ingenieria-asistida-por-ia con acceso desde inicio y AI Engineering, metadatos propios y entrada estática Pages. Presenta flujo de nueve etapas, hitos públicos (PR 26–30, WEB-15) como lectura opcional, lecciones de fallos reales y revisión humana. Mantiene la simulación existente como ejemplo ficticio.
- Se preservan las rutas, motion, controles y dependencias existentes. El enlace adicional en portada modifica el contenido visible; las referencias visuales quedan intactas hasta revisión explícita de la evidencia.

## WEB-15 · Fundamentos y experiencia de arquitectura

- Arquitectura incorpora un recorrido conceptual de monolito modular, microservicios, microfrontends y SPA con shell persistente. Cada enfoque incluye límites, beneficios, compromisos, un esquema sintético y aprendizajes de la trayectoria confirmada. No se atribuye una arquitectura de microservicios o monolito a proyectos sin evidencia.
- Conecta con el caso implementado y la simulación existente; separa teoría de resultados y mantiene las rutas y el movimiento aprobados. No modifica dependencias, workflows ni referencias visuales.

## WEB-06 · Continuidad editorial

- Distingue la función de Inicio, Trayectoria, Proyectos, Arquitectura, Engineering Lab y AI Engineering; conecta casos y simulaciones ya existentes. Reduce las tarjetas de enfoque, aportes y principios de 22 a 11, conserva siete etapas y seis proyectos.
- Contrasta las contribuciones y tecnologías con la trayectoria confirmada por el titular; explicita el liderazgo técnico del caso SPA, preserva los límites de las métricas y distingue simulaciones de producción. No publica organizaciones ni datos privados.
- Conserva componentes, estilos, movimiento, rutas y demos. La regresión de introducciones compara la altura de layout exacta (CSS calculado), no el rectángulo transformado, que introducía diferencia de redondeo de 0,00003 px en móvil. El titular aprobó las ocho referencias afectadas (inicio, trayectoria, caso SPA y menú, escritorio/móvil) tras revisar las capturas del Full CI. Se incorporan exactamente las capturas actuales generadas por el Chromium canónico del candidato; no se alteran tolerancias ni controles. La regresión de lectura de artículos verifica salida y reentrada reales según la geometría y el asentamiento del scroll, sin asumir la distancia de un gesto móvil. La integración requiere un nuevo Full CI sin actualizar referencias y control negativo.

## WEB-03E · Prevalidación de navegador resiliente

- Centraliza el contrato de prevalidación en AGENTS.md. Añade un preflight real y pruebas unitarias de su clasificación; el CI existente verifica el lanzamiento de Chromium fijado. Si un impedimento de infraestructura impide el navegador local, la validación canónica sigue siendo obligatoria en un PR borrador. No se alteran las pruebas funcionales, referencias, umbrales, permisos ni aprobaciones de integración.

## WEB-02 · Corrección de seguridad de dependencias de desarrollo

- jsdom 24.1.1 → 27.4.0 (parse5 7.3.0 → 8.1.1, [GHSA-wp8c-jm64-5g84](https://github.com/advisories/GHSA-wp8c-jm64-5g84)); semver 6.3.1 → 6.3.2 ([GHSA-rfgr-cjwv-66j6](https://github.com/advisories/GHSA-rfgr-cjwv-66j6)). No existe versión 7.x de parse5 fuera del rango afectado; jsdom 27.4.0 admite Node 22.12 o superior de la rama 22 y parse5 8. No se fuerza auditoría ni se usan overrides. Las 26 entradas runtime y el lockfile E2E permanecen intactos.
- Se actualiza el inventario de licencias. No se modifican producto, workflows ni controles de CI.

## WEB-06 · Revisión del caso SPA

- Aclara qué se repetía al pasar de host y qué conservó el shell que implementó el equipo. El autor confirmó la implementación y la mejora percibida por los clientes. Se distinguen el Speed Index aproximado (12 s a 4 s) y la aparición del primer contenido tras el cambio (menos de 3 s). El informe original no acompaña el caso. El caso enlaza a la simulación existente del Lab, no a datos de producción.

- Las siete tarjetas de lectura del caso reutilizan el contorno y el destello decorativo al toque. Cada párrafo aparece por separado al entrar con scroll. Siguen siendo informativas; el texto y los enlaces no cambian.

## WEB-09 · Primer artículo técnico

- Artículos pasa de página de espera a índice y lectura de una nota técnica, con contenido local y la plantilla editorial existente y un esquema antes/después del estado HTTP. Los bloques de lectura se revelan una sola vez al entrar con scroll y quedan estáticos con movimiento reducido o al imprimir. El índice y la nota tienen metadatos propios; la ruta de lectura participa del contrato estático de WEB-12 y los artículos inexistentes conservan HTTP 404.

- La ficha del índice enlaza desde toda su superficie, con el acento de borde y la respuesta a pulsación de las tarjetas existentes. Conserva un único punto de tabulación.

## WEB-12 · Acceso directo por URL

- El build publica un índice estático por ruta declarada, con el mismo código y versión. Los accesos directos válidos resuelven a 200; la página de error conserva HTTP 404 y no redirige a Inicio.
- El canónico es el directorio con barra de cierre. Una vez cargada la página, el navegador conserva las URL internas de siempre sin recargar ni perder consulta o fragmento. No se cambia el contenido de Artículos.

## WEB-14 · Contornos de tarjetas

- El acento de entrada sigue la curva real de cada tarjeta; en Lab se alinea con el marco del catálogo y no con un experimento que no esté seleccionado. Un toque en las tarjetas informativas enciende brevemente su contorno sin convertirlas en controles.

## WEB-14 · Ritmo paralelo y tarjetas

- El tipeo y el ascenso del texto usan relojes independientes. Las tarjetas se iluminan una vez al entrar en pantalla, sin recortes ni cambios de geometría. Los controles reales de tarjeta responden al toque y las explicaciones de Lab se abren y cierran suavemente.

## WEB-14 · Pulido de lectura y navegación

- Las tarjetas conservan su silueta durante el desplazamiento. Las introducciones suben y ganan opacidad como párrafo completo y la salida del menú cubre la pantalla hasta que llega la nueva vista, sin huecos en el barrido.

## WEB-14 · Prototipo privado de superficies editoriales

- Tarjetas informativas, ilustraciones existentes y párrafos de énfasis seleccionados aparecen hacia arriba al llegar al área de lectura. Los enlaces, los controles de laboratorios y el modo de movimiento reducido mantienen su comportamiento.

## WEB-14 · Prototipo privado de títulos por apartados

- Los títulos principales se escriben a un ritmo editorial más pausado. La introducción sube después como una sola unidad, también en carga directa, sin retrasar la navegación. El movimiento reducido y la jerarquía semántica se conservan.

## WEB-14 · Prototipo privado Inicio → Trayectoria

- Solo desde la navegación principal de Inicio, la portada retrocede y Trayectoria entra sin cortina: título, texto e imagen existente se asientan por separado. Los enlaces internos y el movimiento reducido conservan su comportamiento anterior.

WEB-14: revelado nativo y legible de tarjetas editoriales en Inicio, Trayectoria y Proyectos; respuesta diferenciada de enlaces de caso, proyectos y experimentos con hitboxes fijos.

## WEB-14 · Ritmo de lectura

- Transiciones direccionales algo más largas y con impulso gradual. Los títulos e introducciones editoriales suben al entrar en la zona de lectura sin ocultar contenido, mover destinos de anclaje o repetir el efecto de los títulos de ruta.

## WEB-14 · Planos de decisión

- En las rutas reales, el contenido que entra abre un plano completo sobre el anterior mediante un corte direccional y reversible; no hay cortina opaca ni espera antes de navegar. La cabecera y las áreas de selección permanecen fijas; título, subtítulo y revelados mantienen el contenido y el orden de lectura.
- Trayectoria reaprovecha la fotografía disponible como capa editorial, y las imágenes existentes de Portada y del caso se revelan con una máscara al desplazarse. Los planos ambientales, la imagen y el acento siguen el scroll nativo con desplazamientos acotados y reducidos en móvil, sin interceptar rueda o tacto.
- Las tarjetas que ya son enlaces inclinan e iluminan solo su capa visual. Las llamadas de acción desplazan su etiqueta interior con puntero fino y tienen respuesta de foco o pulsación; el área clicable no cambia. Con movimiento reducido, las mismas imágenes, texto y controles son inmediatamente visibles y las capas quedan quietas.
- Técnica: las transiciones nativas, las líneas temporales CSS y un solo fotograma solicitado por movimiento del puntero bastan; sin librerías, assets nuevos, contenido inventado ni actualización de referencias. Prototipo: requiere revisión artística y Full CI visual canónico antes de integrar.

## WEB-14 · Editorial por pulsos (iteración del prototipo)

- Los enlaces del menú responden al gesto real con una señal breve de selección; la salida no retrasa la ruta. El menú abre desde la cabecera con una entrada breve por opacidad, sin mover el área de interacción de sus enlaces, y la entrada del destino conserva una costura tenue en lugar de una cortina opaca.
- Cada ruta revela una vez su título visible, también al entrar por enlace directo o recargar: el gran titular de Portada y los H1 de las páginas interiores. El texto completo ocupa su sitio y tiene un único nombre accesible desde el principio. No hay cursor, sonido ni bucles; abrir el menú, desplazarse, filtrar proyectos o cambiar demo no repite la escritura. La preferencia de movimiento reducido muestra el texto completo.
- Una microdescodificación de 260 ms sustituye temporalmente uno o dos caracteres en subtítulos introductorios cortos, no en el contenido ni en el menú. El texto real nunca cambia, reserva el ancho desde el inicio y se anuncia una sola vez. Se omite en etiquetas largas o numéricas y en movimiento reducido.
- Decisión técnica: conservar View Transitions y CSS nativo (incluidas líneas temporales de desplazamiento) porque los efectos tienen estados discretos y no requieren controlar la rueda ni el gesto. [Motion para React](https://motion.dev/docs/react-animate-presence) aporta abstracciones para entradas y salidas declarativas; [GSAP Timeline](https://gsap.com/docs/v3/GSAP/Timeline/) para coreografías complejas reutilizables; [Lenis](https://github.com/darkroomengineering/lenis#lenis) para un desplazamiento suavizado administrado por la librería. No se incorpora ninguna: las dos primeras no resuelven una necesidad pendiente y la última sustituiría parte del desplazamiento nativo.
- El salto suave conserva su cancelación por rueda y toque hasta alcanzar la posición del ancla, incluso si el navegador notifica antes el fin de otro desplazamiento. No se atrapan gestos ni se reemplaza el scroll nativo.
- Los enlaces y tarjetas que ya eran utilizables tienen respuesta de foco, puntero y pulsación táctil. Las tarjetas informativas no reciben botones ni focos nuevos. Se conservan el contenido, las demos, el diagrama y las referencias visuales.

## Continuidad de señal · Prototipo de navegación

- En enlaces reales entre Portada, Trayectoria y Engineering Lab, la cabecera queda estable y una cortina direccional en azul noche y menta separa la salida de la llegada escalonada del título y el texto. La transición se invierte al volver al inicio; Atrás/Adelante del navegador conserva su comportamiento nativo. No hay espera artificial de navegación ni bloqueo de controles.
- Las capas de luz se mueven solo con desplazamiento nativo. El primer capítulo de Portada prolonga el escenario oscuro; los capítulos siguientes y los contenidos de Trayectoria y Lab comparten pistas, franjas y una superficie editorial clara. La barra de lectura se mantiene en la cabecera, y las revelaciones nunca ocultan las secciones. El diagrama existente no cambia.
- Interacciones táctiles y de puntero usan respuestas breves en controles reales. Con movimiento reducido o sin soporte se mantienen la navegación, foco y fragmentos, y se presenta la misma información sin el desplazamiento decorativo. No hay librerías, eventos de rueda propios, cambios de demos ni actualización de referencias en este prototipo.
- Evidencia de recorrido continuo y pruebas funcionales normal/reducido; Full CI canónico y aprobación de nuevas referencias pendientes antes de integración.

## WEB-14 · Observatorio de sistemas (prototipo para aprobación)

- Portada en la paleta actual, con un plano isométrico y cuatro estaciones accionables. Cada control anuncia la etapa, actualiza la ruta del ticket y muestra un pulso breve solo cuando se solicita; ninguna animación de fondo queda reproduciéndose. La simulación completa sigue en Engineering Lab.
- Profundidad al empezar a pasar la escena: en escritorio compatible, el contraplano y el circuito se desplazan hasta 12 px y −9 px en sentidos opuestos según el scroll nativo; el halo acompaña el fondo con un máximo de 16 px. Solo se mueve decoración SVG/CSS: los textos, enlaces y controles no usan parallax. En móvil y sin soporte los planos quedan quietos. Al seleccionar una etapa, su pieza se eleva 4 px y el pulso existente sigue el circuito; con movimiento reducido se mantiene la selección, el mensaje y el enlace sin desplazamiento decorativo.
- La navegación principal y los enlaces de la portada mejoran progresivamente los cambios de vista con View Transitions: cabecera estable, entrada escalonada y dirección inversa al volver a inicio. Se mantienen los enlaces nativos convencionales sin la API y con movimiento reducido, los atajos modificados y Atrás/Adelante del navegador. Una navegación más reciente cancela la captura anterior.
- Los saltos explícitos en la portada actualizan el fragmento, llevan el foco a su destino y respetan la altura de la cabecera fija. Solo esos saltos usan el desplazamiento suave del navegador; con movimiento reducido son inmediatos. Una nueva interacción de rueda o táctil cancela ese salto sin bloquear el gesto ni reemplazar el desplazamiento nativo. La línea de progreso y las entradas de sección usan CSS nativo cuando está disponible, sin ocultar texto.
- A 320 px los accesos Engineering Lab y Explorar diagrama tienen una fila propia y áreas táctiles de al menos 44 px. Con movimiento reducido el plano y los estados siguen estáticos y legibles.
- Reutiliza variables de duración/easing, CSS responsive y SVG; no cambia textos editoriales, rutas, arquitectura, dependencias, workflows, demos ni referencias visuales. CSS solo no expresa por sí mismo el recorrido isométrico; SVG ofrece geometría nítida y poco código. Motion para React agregaría runtime para efectos que ya cubren CSS y SVG; Canvas/WebGL exigirían bucle de dibujo, escalado y alternativa accesible sin valor proporcional aquí.
- En revisión de prototipo, no candidato a release. Si se aprueba, preparar evidencia comparativa y Full CI canónico antes de integrar; no actualizar referencias automáticamente. Posponer las animaciones internas del Lab y la extensión editorial hasta validar la portada.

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
- Las siete etapas mantienen su orden, desafíos y aprendizajes. En esta etapa todavía estaba pendiente confirmar la implementación del caso SPA. No se agregan métricas ni experiencias nuevas.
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
