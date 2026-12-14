---
name: quality-security
description: Validar pruebas, dependencias, secretos y seguridad de un sitio público estático.
---
# Calidad y seguridad
1. Revisar datos públicos, secretos, permisos, dependencias y licencias. No copiar secretos a reportes.
2. Ejecutar npm ci, npm run lint, npm test, npm run build; ejecutar npm audit --audit-level=high y npm audit --omit=dev --audit-level=moderate; revisar artefactos por información sensible.
3. Ejecutar la suite Playwright en e2e/ según README y verificar auditoría del paquete aislado. Agregar regresiones, pruebas negativas y accesibilidad según cambio; no desactivar controles ni ocultar vulnerabilidades.
4. Registrar comandos, resultados, limitaciones y hallazgos. Bloquear ante secretos o fallas críticas; solicitar rotación si corresponde.
5. Al cambiar dependencias o recursos, revisar docs/LICENSES.md, licencias de colecciones de iconos y avisos originales. Comprobar que el build publique third-party-notices.txt; no tratar la licencia del paquete agregador como licencia de todos sus iconos.
6. Respetar el alcance de LICENSE y CONTENT_RIGHTS.md: MIT solo para software propio; contenido editorial, identidad visual y recursos personales excluidos. No extender esta licencia a recursos de terceros o de procedencia no verificada.
7. Revisar dependencias directas y transitivas, imports, configuración, scripts, pruebas y peers antes de retirar paquetes. Justificar incorporaciones, regenerar lockfile con npm sin force ni legacy-peer-deps y verificar versiones conservadas. Comparar entradas del lockfile, bytes JS/CSS raw y gzip y tiempos de build en condiciones comparables; declarar variabilidad y no equiparar menos paquetes con un bundle necesariamente menor. Actualizar inventario de licencias y ejecutar todos los controles de CI/E2E.
