# Ariel Aguilar · Technical Lead

Landing profesional construida con React, Vite, React Router y styled-components.

## Desarrollo

```bash
npm ci
npm run dev
```

Validación:

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm audit --audit-level=high
npm audit --omit=dev --audit-level=moderate
```

Las dependencias que usa la aplicación se declaran en `dependencies`; las herramientas de desarrollo y pruebas en `devDependencies`. Regenerar el lockfile con npm y conservarlo en Git. ESLint 9 utiliza exclusivamente `eslint.config.js`; `.vite/` es caché local y no se versiona.

Para la prevalidación local obligatoria, seguir [AGENTS.md](AGENTS.md). La cobertura de la suite Vitest se mide con `npm run test:coverage`; consultar [WEB-24 en los estándares técnicos](docs/ENGINEERING.md#cobertura-vitest--web-24) para alcance y evidencia. La regresión Full CI se ejecuta automáticamente en cada PR; consultar la [política y comandos de navegador](e2e/README.md) (WEB-22).

La narrativa se mantiene en `src/content/landing.ts`. Las fuentes editoriales son `BRAND_CONTEXT.md` y `CAREER_STORY.md`; la dirección visual está en `IMAGE_PROMPTS.md`.

Consulta `LANDING_CHANGELOG.md` para conocer rutas, decisiones y pendientes.

## Licencias y atribuciones

Consulta [el inventario y las fuentes](docs/LICENSES.md). `npm run build` genera `dist/third-party-notices.txt` con avisos de las dependencias de ejecución instaladas y las colecciones de iconos. El archivo se publica junto al sitio y se enlaza desde Contacto. No sustituye la revisión de derechos sobre contenido propio y marcas.

El código propio se ofrece bajo [MIT](LICENSE), con el alcance explícito de esa licencia. El contenido profesional, la narrativa, las fotografías e identidad visual quedan fuera de esa autorización; consultar [CONTENT_RIGHTS.md](CONTENT_RIGHTS.md). Los materiales de terceros conservan sus licencias. El campo MIT de package.json describe el software, no la licencia de todos los contenidos del sitio.

La migración incremental usa TypeScript estricto para archivos nuevos y migrados; el código JS/JSX existente sigue operativo. Ver [ADR-001](docs/adr/001-frontend-architecture.md). El build ejecuta typecheck antes de Vite.

## Formato de código

`npm run format` aplica Prettier; `npm run format:check` verifica sin modificar archivos. Estándar: 2 espacios, 100 columnas orientativas, comillas dobles, punto y coma, trailing commas, LF. `.prettierrc.json` y `.editorconfig` son fuentes de verdad. ESLint conserva reglas de calidad y usa eslint-config-prettier al final para evitar conflictos. CI exige formato en el check existente Lint, test and build. Se formatean fuentes, scripts, pruebas y configuraciones; se excluyen lockfiles, licencias, Markdown, HTML/recursos públicos y artefactos generados para preservar contenidos y avisos. El formato de CSS embebido se desactiva para preservar los estilos actuales.

## Engineering Lab

El caso editorial [Ingeniería asistida por IA](https://arielaguilarit.github.io/web.github.io/casos/ingenieria-asistida-por-ia/) documenta la evolución real del portafolio y sus controles; las demos siguen siendo simulaciones locales.

Con `npm run dev`, abre `/web.github.io/engineering-lab`. Elige un escenario, pulsa **Publicar evento** y avanza con **Siguiente paso**. Compara el registro con el recorrido del mensaje.

| Escenario | Resultado simulado |
| --- | --- |
| Entrega normal | El consumidor confirma la reserva al primer intento. |
| Fallo temporal | El segundo intento tiene éxito tras una espera simulada de 2 segundos. |
| Fallo persistente | Tras dos esperas de 2 y 4 segundos y tres intentos fallidos, el mensaje pasa a la cola de errores (DLQ). |

`src/features/events/simulation.ts` genera una secuencia determinista para un único evento sintético. La interfaz revela un paso por interacción, lo que permite examinar las esperas sin temporizadores. Reiniciar conserva el escenario y borra el registro. Todo el estado vive en memoria. La demo no realiza reservas reales ni implementa un intermediario de mensajes, persistencia o deduplicación.

## Playground

Ruta independiente `/web.github.io/playground`. Gato (`?juego=gato`) permite jugar tres en línea contra el computador o localmente a dos. Snake (`?juego=snake`) comienza al pulsar Comenzar: 12 × 12, comida, puntuación, colisiones con muros/cuerpo, flechas o WASD y controles táctiles. Pausa manual o al ocultar la pestaña; reinicio o navegación descartan la partida y detienen el reloj. Buscaminas (`?juego=buscaminas`) utiliza un tablero de 6 × 6 con seis minas y primera revelación segura, pistas, banderas y expansión de zonas vacías. Descubrir o Marcar se seleccionan directamente, con teclado o toque. Se gana revelando las 30 casillas seguras; el reinicio genera una nueva partida. Todas las partidas viven en memoria. Los enlaces anteriores con un juego reconocido en Engineering Lab redirigen a Playground, conservando el juego y los parámetros ajenos a la demo.

## Catálogo de Engineering Lab

En `/web.github.io/engineering-lab`, selecciona un experimento. El parámetro `?demo=eventos` identifica la demo inicial. Recargar o cambiar de experimento descarta el estado local. Los diagramas marcan la etapa actual y respetan la preferencia de movimiento reducido.

### Microfrontends · ?demo=microfrontends

Compara el mismo recorrido entre módulos en hosts independientes y en una SPA con shell persistente. Cada entrada solicita datos del módulo. Cada arranque consulta sesión y configuración. El modelo ignora cachés, latencia y costes de descargar código.

### Circuit Breaker · ?demo=circuit-breaker

Provoca una caída y compara solicitudes con y sin protección. Dos fallos consecutivos abren el circuito. Avanza cinco segundos simulados y envía una solicitud de prueba para cerrarlo o abrirlo de nuevo.

### Flujo de agentes · ?demo=agentes

Recorre un ticket ficticio con roles simulados de análisis, desarrollo y calidad. Introduce un fallo, corrígelo y decide sobre la entrega. No se invocan modelos ni se ejecutan cambios, pruebas o despliegues reales.
