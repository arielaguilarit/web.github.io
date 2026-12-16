---
name: quality-security
description: Validar pruebas, dependencias, secretos y seguridad de un sitio público estático.
---
# Calidad y seguridad
1. Revisar datos públicos, secretos, permisos, dependencias y licencias. No copiar secretos a reportes.
2. Completar la prevalidación local obligatoria. Ejecutar npm audit --audit-level=high y npm audit --omit=dev --audit-level=moderate; revisar artefactos por información sensible.
3. Ejecutar la suite funcional Playwright en Fast CI y la suite completa en Full CI según README y verificar auditoría del paquete aislado. Agregar regresiones, pruebas negativas y accesibilidad según cambio; no desactivar controles ni ocultar vulnerabilidades.
4. Registrar comandos, resultados, limitaciones y hallazgos. Bloquear ante secretos o fallas críticas; solicitar rotación si corresponde.
5. Al cambiar dependencias o recursos, revisar docs/LICENSES.md, licencias de colecciones de iconos y avisos originales. Comprobar que el build publique third-party-notices.txt; no tratar la licencia del paquete agregador como licencia de todos sus iconos.
6. Respetar el alcance de LICENSE y CONTENT_RIGHTS.md: MIT solo para software propio; contenido editorial, identidad visual y recursos personales excluidos. No extender esta licencia a recursos de terceros o de procedencia no verificada.
7. Revisar dependencias directas y transitivas, imports, configuración, scripts, pruebas y peers antes de retirar paquetes. Justificar incorporaciones, regenerar lockfile con npm sin force ni legacy-peer-deps y verificar versiones conservadas. Comparar entradas del lockfile, bytes JS/CSS raw y gzip y tiempos de build en condiciones comparables; declarar variabilidad y no equiparar menos paquetes con un bundle necesariamente menor. Actualizar inventario de licencias y ejecutar todos los controles de CI/E2E.
8. Typecheck bloqueante en prebuild; mantener ESLint JS/TS, strict y noEmit. No confundir compilación Vite con validación de tipos ni declarar que checkJs está activo sobre legado.
9. Mantener Prettier independiente de ESLint, eslint-config-prettier al final del flat config y format:check bloqueante en el check obligatorio Lint, test and build. No instalar plugins redundantes de formato ni formatear lockfiles o avisos de terceros.
10. WEB-03D: Fast CI omite temporalmente comparaciones visuales; declarar pendiente, no aprobada. Ejecutar regresión visual Playwright en Full CI manual antes de releases importantes (e2e/README.md), comparar capturas y diffs de escritorio/móvil y revisar errores y layout. Referencias faltantes o diferencias inesperadas bloquean entrega. No regenerar referencias ni relajar tolerancia sin autorización explícita y evidencia. No declarar inspección visual sin haber abierto las imágenes.

## Prevalidación local obligatoria

Antes de cada commit (incluido `--amend`), ejecutar desde la raíz y conservar evidencia de los resultados reales.

```sh
npm ci && npm run format && npm run format:check && npm run lint && npm run typecheck && npm test && npm run build
```

Revisar el diff tras el formato y completar las auditorías y Playwright funcional de AGENTS.md. Si falla algún control, corregir la causa y repetir la validación. No hacer commit ni push hasta que todos los controles locales aprueben sobre los cambios finales. Si hay un bloqueo, informarlo sin atribuir resultados sin evidencia.
