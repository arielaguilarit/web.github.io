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

Para las pruebas de navegador, consultar `e2e/README.md`.

La narrativa se mantiene en `src/content/landing.ts`. Las fuentes editoriales son `BRAND_CONTEXT.md` y `CAREER_STORY.md`; la dirección visual está en `IMAGE_PROMPTS.md`.

Consulta `LANDING_CHANGELOG.md` para conocer rutas, decisiones y pendientes.

## Licencias y atribuciones

Consulta [el inventario y las fuentes](docs/LICENSES.md). `npm run build` genera `dist/third-party-notices.txt` con avisos de las dependencias de ejecución instaladas y las colecciones de iconos. El archivo se publica junto al sitio y se enlaza desde Contacto. No sustituye la revisión de derechos sobre contenido propio y marcas.

El código propio se ofrece bajo [MIT](LICENSE), con el alcance explícito de esa licencia. El contenido profesional, la narrativa, las fotografías e identidad visual quedan fuera de esa autorización; consultar [CONTENT_RIGHTS.md](CONTENT_RIGHTS.md). Los materiales de terceros conservan sus licencias. El campo MIT de package.json describe el software, no la licencia de todos los contenidos del sitio.

La migración incremental usa TypeScript estricto para archivos nuevos y migrados; el código JS/JSX existente sigue operativo. Ver [ADR-001](docs/adr/001-frontend-architecture.md). El build ejecuta typecheck antes de Vite.

## Formato de código

`npm run format` aplica Prettier; `npm run format:check` verifica sin modificar archivos. Estándar: 2 espacios, 100 columnas orientativas, comillas dobles, punto y coma, trailing commas, LF. `.prettierrc.json` y `.editorconfig` son fuentes de verdad. ESLint conserva reglas de calidad y usa eslint-config-prettier al final para evitar conflictos. CI exige formato en el check existente Lint, test and build. Se formatean fuentes, scripts, pruebas y configuraciones; se excluyen lockfiles, licencias, Markdown, HTML/recursos públicos y artefactos generados para preservar contenidos y avisos. El formato de CSS embebido se desactiva para preservar los estilos actuales.
