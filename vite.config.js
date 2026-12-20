import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, transformWithEsbuild } from "vite";
import { notFoundPage, publicPageUrl, publicRoutes } from "./src/app/pageLocations";
import { ROUTES } from "./src/app/routes";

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

function publicPageEntries() {
  return {
    name: "portfolio-page-entries",
    apply: "build",
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const index = bundle["index.html"];
        if (index?.type !== "asset" || typeof index.source !== "string") {
          this.error("Cannot generate static entries without the compiled index.html.");
        }

        const canonical = /<link rel="canonical" href="[^"]*"\s*\/?>/;
        const ogUrl = /<meta property="og:url" content="[^"]*"\s*\/?>/;
        const robots = /<meta name="robots" content="[^"]*"\s*\/?>/;
        const source = index.source;
        if (![canonical, ogUrl, robots].every((pattern) => pattern.test(source))) {
          this.error("Cannot generate static entries: the root page metadata is missing.");
        }

        for (const route of publicRoutes) {
          if (route === ROUTES.home) continue;
          const url = publicPageUrl(route, base);
          this.emitFile({
            type: "asset",
            fileName: `${route.slice(1)}/index.html`,
            source: source
              .replace(canonical, `<link rel="canonical" href="${url}" />`)
              .replace(ogUrl, `<meta property="og:url" content="${url}" />`),
          });
        }

        // Pages serves this shell with status 404; React renders its existing
        // wildcard page at the original URL, without redirecting to a 200.
        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: source
            .replace(canonical, "")
            .replace(ogUrl, "")
            .replace(robots, '<meta name="robots" content="noindex" />')
            .replace(
              /<title>[^<]*<\/title>/,
              `<title>${notFoundPage.title} | Ariel Aguilar</title>`,
            )
            .replace(
              /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
              `<meta name="description" content="${notFoundPage.description}" />`,
            )
            .replace(
              /<meta (?:property="og:(?:title|description)"|name="twitter:(?:title|description)") [^>]*>/g,
              "",
            ),
        });
      },
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), releaseCheck(), publicPageEntries()],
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
