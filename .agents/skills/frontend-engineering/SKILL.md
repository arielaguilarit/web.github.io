---
name: frontend-engineering
description: Implementar cambios React/Vite en el portafolio estático, preservando rutas, componentes y accesibilidad.
---
# Frontend engineering
1. Leer AGENTS.md, docs/ENGINEERING.md y módulos afectados.
2. Reutilizar componentes y separar datos de presentación; respetar estructura y base de Pages.
3. Mantener semántica, foco, teclado, responsive y reduced motion; no introducir dependencias sin justificar.
4. Probar casos normales, vacíos y errores; verificar navegación y enlaces directos.
5. Reportar diff, pruebas reales, riesgos y cambios de documentación.
6. Consultar ADR-001: app concentra rutas y composición; pages compone vistas; features agrupa capacidades de dominio nuevas; components compartidos mantiene Atomic Design donde aporta. Evitar ciclos y dependencias de shared hacia features. Código nuevo o migrado en TS/TSX estricto, props y contratos explícitos; no usar any, ts-ignore ni ts-nocheck para eludir el compilador. Migrar por ticket y conservar JS legado hasta su conversión.
7. Usar Prettier como fuente de formato (2 espacios, 100 columnas orientativas, comillas dobles, punto y coma, trailing commas, LF). Ejecutar npm run format sobre el alcance autorizado y npm run format:check; no mezclar reformateo ajeno al ticket ni modificar contenido editorial o CSS embebido por formato.
8. Durante WEB-03D ejecutar Fast CI funcional desktop/móvil y revisar capturas de cambios UI cuando estén disponibles; registrar comparación visual diferida. En Full CI manual antes de releases importantes, abrir actual/expected/diff y corregir diferencias no intencionales. Solicitar aprobación antes de actualizar referencias; añadir escenarios para nuevas rutas.

9. Para motion design o evolución visual, aplicar `creative-frontend`: reutilizar el sistema de movimiento y validar sus casos MOTION sin reemplazar los checks existentes.

## Prevalidación local obligatoria

Antes de cada commit (incluido `--amend`), ejecutar desde la raíz y conservar evidencia de los resultados reales.

```sh
npm ci && npm run format && npm run format:check && npm run lint && npm run typecheck && npm test && npm run build
```

Revisar el diff tras el formato y completar las auditorías y Playwright funcional de AGENTS.md. Si falla algún control, corregir la causa y repetir la validación. No hacer commit ni push hasta que todos los controles locales aprueben sobre los cambios finales. Si hay un bloqueo, informarlo sin atribuir resultados sin evidencia.
