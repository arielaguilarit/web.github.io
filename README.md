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
