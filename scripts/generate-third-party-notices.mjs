import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const lock = JSON.parse(readFileSync(join(root, "package-lock.json"), "utf8"));
const out = [
  "Avisos y atribuciones de terceros / Third-party notices",
  "Inventario conservador de dependencias de ejecución del lockfile (no implica que todas se incluyan en el bundle).",
  "Las marcas pertenecen a sus titulares; su uso no implica patrocinio.",
  "",
];
const notices = /^(?:licen[cs]e|copying|notice|copyright)(?:$|[._ -])/i;
const iconSources = [
  [
    "react-icons 5.1.0 (MIT; iconos bajo licencias propias)",
    "https://github.com/react-icons/react-icons/blob/v5.1.0/LICENSE",
    "react-icons-5.1.0.txt",
  ],
  [
    "Font Awesome Free 5.15.4: FaGithub, FaLinkedin; CC BY 4.0. Iconos adaptados a componentes React y renderizados como SVG, con tamaño/color de la interfaz.",
    "https://github.com/FortAwesome/Font-Awesome/blob/5.15.4/LICENSE.txt",
    "font-awesome-5.15.4.txt",
  ],
  [
    "Material Design icons (Google): MdEmail; Apache-2.0. Adaptado a componente React/SVG y tamaño/color de la interfaz.",
    "https://github.com/google/material-design-icons/blob/1ea21d5429/LICENSE",
    "material-design-icons.txt",
  ],
  [
    "css.gg 2.1.1: CgMenuGridO; MIT. Adaptado a componente React/SVG y tamaño/color de la interfaz.",
    "https://github.com/astrit/css.gg/blob/2.1.1/LICENSE",
    "css-gg-2.1.1.txt",
  ],
];
if (lock.packages["node_modules/react-icons"]?.version !== "5.1.0") {
  throw new Error("Actualizar atribuciones de colecciones de iconos antes de cambiar react-icons.");
}
const missing = [];
for (const [location, info] of Object.entries(lock.packages).sort(([a], [b]) =>
  a.localeCompare(b),
)) {
  if (!location || info.dev) continue;
  const name = location.split("node_modules/").at(-1);
  const dir = resolve(root, location);
  out.push(
    "=".repeat(72),
    name + "@" + info.version,
    "License: " +
      (info.license ||
        (name === "react-icons" ? "MIT (wrapper); see icon notices" : "not declared")),
    "",
  );
  if (!existsSync(dir)) {
    if (info.optional) {
      out.push("Optional dependency not installed on this platform.", "");
      continue;
    }
    throw new Error("Missing installed dependency: " + location);
  }
  const files = readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && notices.test(entry.name))
    .map((entry) => entry.name)
    .sort();
  if (!files.length && name !== "react-icons") missing.push(name + "@" + info.version);
  for (const file of files) out.push(file, readFileSync(join(dir, file), "utf8").trimEnd(), "");
}
out.push("=".repeat(72), "Icon collections and original notices", "");
for (const [label, url, file] of iconSources)
  out.push(label, url, readFileSync(join(root, "docs/licenses", file), "utf8").trimEnd(), "");
out.push("Font Awesome icon license: https://creativecommons.org/licenses/by/4.0/", "");
out.push(
  "=".repeat(72),
  "Política del portafolio / Portfolio licensing (separate from third-party notices)",
  "",
  readFileSync(join(root, "LICENSE"), "utf8").trimEnd(),
  "",
  readFileSync(join(root, "CONTENT_RIGHTS.md"), "utf8").trimEnd(),
  "",
);
if (missing.length)
  throw new Error(
    "Missing license or notice files; review upstream sources: " + missing.join(", "),
  );
writeFileSync(join(root, "dist/third-party-notices.txt"), out.join("\n") + "\n", "utf8");
console.log("Generated dist/third-party-notices.txt");
