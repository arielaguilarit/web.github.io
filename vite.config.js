import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, transformWithEsbuild } from "vite";

const base = "/web.github.io/";
function releaseCheck() {
  const version = randomUUID().replaceAll("-", "");
  return {
    name: "portfolio-release",
    apply: "build",
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "version.json", source: JSON.stringify(version) });
    },
    async transformIndexHtml() {
      const file = new URL("./src/app/checkRelease.ts", import.meta.url);
      const { code } = await transformWithEsbuild(readFileSync(file, "utf8"), file.pathname, {
        loader: "ts",
        minify: true,
        define: { "import.meta.env.BASE_URL": JSON.stringify(base) },
      });
      return [
        { tag: "script", attrs: { "data-release": version }, children: code, injectTo: "head" },
      ];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), releaseCheck()],
    base,
    server: {
      port: `${env.PORT ?? "3000"}`,
    },
    test: {
      environment: "jsdom",
      setupFiles: "./src/test/setup.js",
      globals: true,
    },
  };
});
