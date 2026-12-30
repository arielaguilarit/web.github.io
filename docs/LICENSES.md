# Inventario de licencias y atribuciones · WEB-02F

Inventario original WEB-02F, actualizado por WEB-02G y WEB-04 sobre master 6cd6714; revisado en la corrección de seguridad sobre master 18545e7 con lockfile regenerado con npm. El inventario refleja las entradas de los lockfiles, no paquetes únicos ni contenido exacto del bundle.

| Licencia declarada | Lockfile principal | Lockfile E2E |
|---|---:|---:|
| Apache-2.0 | 19 | 3 |
| BlueOak-1.0.0 | 5 | 0 |
| BSD-2-Clause | 8 | 0 |
| BSD-3-Clause | 3 | 0 |
| CC-BY-4.0 | 1 | 0 |
| CC0-1.0 | 1 | 0 |
| ISC | 13 | 0 |
| MIT | 398 | 0 |
| MIT-0 | 2 | 0 |
| Sin metadata (react-icons) | 1 | 0 |
| Python-2.0 | 1 | 0 |
| Total | 452 | 3 |

26 entradas del lockfile principal no están marcadas como dev. El paquete react-icons 5.1.0 declara licencia MIT del wrapper en su [LICENSE](https://github.com/react-icons/react-icons/blob/v5.1.0/LICENSE), pero los iconos mantienen las licencias de sus proyectos originales. El [README de esa versión](https://github.com/react-icons/react-icons/blob/v5.1.0/README.md) identifica las colecciones y versiones. caniuse-lite declara CC-BY-4.0 y pertenece a la cadena de desarrollo.

## Iconos utilizados

| Import | Colección | Licencia | Fuente |
|---|---|---|---|
| FaGithub, FaLinkedin | Font Awesome Free 5 | CC BY 4.0 para iconos | [Aviso 5.15.4](https://github.com/FortAwesome/Font-Awesome/blob/5.15.4/LICENSE.txt) |
| MdEmail | Material Design icons | Apache-2.0 | [Licencia de la revisión usada](https://github.com/google/material-design-icons/blob/1ea21d5429/LICENSE) |
| CgMenuGridO | css.gg 2.1.1 | MIT | [Licencia 2.1.1](https://github.com/astrit/css.gg/blob/2.1.1/LICENSE) |

Copias de los avisos originales en docs/licenses/. El postbuild recoge los archivos LICENSE, LICENCE, NOTICE, COPYING y COPYRIGHT presentes en las dependencias de ejecución instaladas, con sus versiones; añade los avisos de iconos y sus fuentes, y publica un enlace accesible desde Contacto. La conversión a componentes React y el tamaño/color de los SVG se indican en la atribución. No se declara que todos los paquetes inventariados estén realmente en el bundle; la cobertura es conservadora. Cambios en iconos o versiones requieren revisar el inventario. WEB-04 agrega únicamente herramientas de desarrollo TypeScript, typescript-eslint, Prettier y eslint-config-prettier, con sus dependencias transitivas; no introduce dependencias de ejecución. Las dos nuevas entradas BlueOak-1.0.0 son dependencias de desarrollo (minimatch y nonrecursive-glob-match), no recursos distribuidos por el sitio.

La corrección de seguridad actualiza jsdom y sus dependencias transitivas de desarrollo. Las nuevas entradas BlueOak-1.0.0 corresponden a lru-cache; mdn-data declara CC0-1.0 y @csstools/css-syntax-patches-for-csstree declara MIT-0. Las 26 entradas de ejecución permanecen idénticas. Los avisos publicados no cambian por esta actualización.

WEB-24 incorpora el proveedor de cobertura Vitest V8 5.1.2 únicamente en desarrollo. El lockfile agrega nueve entradas MIT y consolida una entrada MIT preexistente de estree-walker 3.0.3 sin cambio de versión: incremento neto de ocho. Las 26 entradas de ejecución y los avisos publicados se mantienen intactos.

## Política de licencia del portafolio

El propietario autorizó el 13/12/2026 una política de alcance mixto: [MIT para software propio](../LICENSE) y [derechos reservados para contenido propio](../CONTENT_RIGHTS.md), sin alterar los derechos de terceros. El manifest conserva MIT para el software. Los avisos del build distinguen explícitamente ambos alcances.

## Recursos y derechos pendientes

- Dos ilustraciones en WebP en public/images/ (una también en JPEG para metadatos sociales), descritas como ilustraciones originales en LANDING_CHANGELOG.md. IMAGE_PROMPTS.md no está versionado; confirmar procedencia y autorización de publicación con el propietario.
- public/favicon.svg: recurso del sitio; confirmar autoría con el propietario.
- src/assets/github-mark.svg: marca GitHub, sin origen documentado; no se detectó referencia en la búsqueda de código (resultado incompleto). Revisar procedencia o retirar si se confirma que no tiene consumidores. Las marcas de GitHub y LinkedIn se usan para identificar perfiles, no implican patrocinio.
- Avatar remoto de GitHub: confirmar autorización de uso del titular. No copiarlo ni aplicar una licencia de terceros a la foto.
- package.json conserva "license": "MIT" y existe LICENSE raíz con alcance explícito para software propio. La política de contenido no presume autoría ni permisos sobre recursos no confirmados.
- El inventario no es una certificación legal ni prueba de todos los derechos sobre contenido. Confirmar los puntos anteriores antes de declarar el cierre integral de licencias.

## Validación y mantenimiento

npm run build debe generar dist/third-party-notices.txt. Si falta un aviso en un paquete de ejecución, el build se detiene para revisar la fuente. La prueba E2E verifica acceso desde home y contenido de atribuciones. Mantener avisos originales y referencias con cada cambio de dependencia o recurso; no sustituirlos por el identificador SPDX solamente.
