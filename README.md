# Ariel Aguilar · Technical Lead

Landing profesional construida con React, Vite, React Router y styled-components.

## Desarrollo

```bash
npm ci
npm run dev
```

Validación:

```bash
npm run lint
npm test
npm run build
npm audit --audit-level=high
npm audit --omit=dev --audit-level=moderate
```

Las dependencias que usa la aplicación se declaran en `dependencies`; las herramientas de desarrollo y pruebas en `devDependencies`. Regenerar el lockfile con npm y conservarlo en Git. ESLint 9 utiliza exclusivamente `eslint.config.js`; `.vite/` es caché local y no se versiona.

Para las pruebas de navegador, consultar `e2e/README.md`.

La narrativa se mantiene en `src/content/landing.js`. Las fuentes editoriales son `BRAND_CONTEXT.md` y `CAREER_STORY.md`; la dirección visual está en `IMAGE_PROMPTS.md`.

Consulta `LANDING_CHANGELOG.md` para conocer rutas, decisiones y pendientes.

## Licencias y atribuciones

Consulta [el inventario y las fuentes](docs/LICENSES.md). `npm run build` genera `dist/third-party-notices.txt` con avisos de las dependencias de ejecución instaladas y las colecciones de iconos. El archivo se publica junto al sitio y se enlaza desde Contacto. No sustituye la revisión de derechos sobre contenido propio y marcas.

El código propio se ofrece bajo [MIT](LICENSE), con el alcance explícito de esa licencia. El contenido profesional, la narrativa, las fotografías e identidad visual quedan fuera de esa autorización; consultar [CONTENT_RIGHTS.md](CONTENT_RIGHTS.md). Los materiales de terceros conservan sus licencias. El campo MIT de package.json describe el software, no la licencia de todos los contenidos del sitio.
