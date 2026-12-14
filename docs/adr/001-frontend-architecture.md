# ADR-001 · Arquitectura frontend y migración TypeScript

Estado: adoptado bajo WEB-04, sujeto a aprobación del PR.

## Contexto
React 18, Vite, React Router y styled-components; SPA estática en GitHub Pages bajo /web.github.io/. Atomic Design existente (atoms, organism y templates) y componentes shared, pages y content. Evitar reescritura, cambios visuales y dependencias runtime nuevas.

## Decisión
- Mantener Atomic Design para componentes reutilizables de UI, sin imponer niveles artificiales. Los componentes ligados a un dominio nuevo se agrupan por capacidad en src/features/<feature>/ cuando tengan consumidores reales, no crear carpetas vacías. Migrar los existentes por ticket, sin moverlos masivamente.
- src/app contiene contratos de rutas y futura composición global; src/pages compone vistas de rutas; src/components/shared contiene UI transversal; src/content contiene datos editoriales tipados, separados de presentación. Dependencias: app/pages pueden consumir features y shared; features pueden consumir shared y contratos de dominio; shared no importa pages/features. Evitar ciclos y exportaciones globales indiscriminadas.
- Archivos nuevos/migrados .ts/.tsx, tipos de props explícitos cuando hay props, tipos de dominio en su módulo; preferir inferencia segura y uniones discriminadas, no any ni supresiones de errores para pasar CI. strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes, noEmit. allowJs=true/checkJs=false habilita transición; no declarar que JS legado está verificado por tsc. skipLibCheck omite chequeo de declaraciones de terceros, no de código TS propio.
- Mantener ESLint JS y TS; prebuild ejecuta npm run typecheck en todos los workflows existentes (conserva nombres requeridos). Vite transpila; tsc valida. Tests unitarios y navegador se mantienen.
- Conservar rutas y base, fallbacks, contenido, estilos y licencias. Constantes de ruta en app/routes.ts; consumidores nuevos deben importarlas, convertir enlaces legados al tocar sus módulos. No cambiar permisos de CI ni publicar desde PR.

## Primera migración
main, App, PageHeader, CareerPage, CaseStudyPage y content/landing pasan a TS/TSX; rutas tipadas. PageHeader conserva PropTypes para consumidores JS durante transición. Los estilos y componentes restantes siguen JS/JSX. Textos editoriales sin cambios; su exclusión de MIT permanece vigente pese al cambio de extensión.

## Alternativas
Reescritura completa: descartada por riesgo de regresión y diff grande. Solo transpilación Vite: descartada porque no verifica tipos. Reorganización masiva de Atomic Design: descartada mientras no exista una necesidad de dominio concreta.

## Consecuencias
Herramientas de desarrollo justificadas: typescript, typescript-eslint, prettier y eslint-config-prettier (sin runtime nuevo). Mayor control de contratos, con coste de typecheck/lint y mantenimiento de coexistencia temporal. Futuras iteraciones migran UI y estilos al cambiar cada capacidad; retirar allowJs solo cuando no existan consumidores legados. Validar CI, E2E, inventario de licencias y lockfile en cada paso.

## Estándar de formato
Prettier independiente de ESLint, con eslint-config-prettier al final de la configuración. .prettierrc.json fija 2 espacios, ancho 100, comillas dobles, punto y coma, trailing commas y LF; .editorconfig alinea editores. npm run format aplica; npm run format:check es obligatorio dentro de Lint, test and build. No se formatean lockfiles, licencias, Markdown ni HTML público; se preserva CSS embebido. El primer reformateo es exclusivamente mecánico, sin cambios funcionales.
