# Estándares iniciales · WEB-01

Estado: propuesta de gobernanza para revisión mediante PR.

## Arquitectura actual
React 18 + Vite, JavaScript/JSX, React Router, styled-components. Entrada src/main.jsx; rutas src/App.jsx; contenido src/content/landing.js. Base /web.github.io/. LANDING_CHANGELOG.md documenta 404.html y pruebas históricas. El workflow .github/workflows/deploy.yml publica en push a master o ejecución manual y ejecuta npm ci, test, lint y build. WEB-03 incorpora .github/workflows/pr-ci.yml con lint, unit tests, build, auditoría npm y Gitleaks. WEB-03A incorpora .github/workflows/e2e.yml con Playwright Chromium headless (escritorio y móvil emulado), build real, rutas Pages y lockfile independiente. WEB-02 saneó dependencias manteniendo React 18, con React Router 7.18.7, Vite 7.3.8, Vitest 5.1.2 y ESLint 9.39.5. Al 13/12/2026 la auditoría general y de producción reportó 0 vulnerabilidades y la suite integrada 10/10 escenarios aprobados; no equivale a ausencia absoluta de riesgos.

## Decisiones
- Mantener SPA y despliegue estático gratuito; proyecto independiente del laboratorio AWS. No backend ni servicios pagos sin aprobación.
- Evolución incremental, componentes reutilizables, separación de contenido y presentación. Migración TS estricta bajo WEB-04, no obligatoria aún.
- PR con validaciones independientes del despliegue (WEB-03 y WEB-03A), incluida auditoría del paquete E2E. Revisar permisos por job y pinning de acciones. No modificar CI para saltar controles; confirmar checks exitosos sobre el HEAD vigente.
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
