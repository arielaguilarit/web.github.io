---
name: quality-security
description: Validar pruebas, dependencias, secretos y seguridad de un sitio público estático.
---
# Calidad y seguridad
1. Revisar datos públicos, secretos, permisos, dependencias y licencias. No copiar secretos a reportes.
2. Ejecutar npm ci, npm run lint, npm test, npm run build; ejecutar npm audit --audit-level=high y npm audit --omit=dev --audit-level=moderate; revisar artefactos por información sensible.
3. Ejecutar la suite Playwright en e2e/ según README y verificar auditoría del paquete aislado. Agregar regresiones, pruebas negativas y accesibilidad según cambio; no desactivar controles ni ocultar vulnerabilidades.
4. Registrar comandos, resultados, limitaciones y hallazgos. Bloquear ante secretos o fallas críticas; solicitar rotación si corresponde.
