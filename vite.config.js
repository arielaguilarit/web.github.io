import { randomUUID } from "node:crypto";
import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, transformWithEsbuild } from "vite";
import {
  getPublicPageMetadata,
  notFoundPageMetadata,
  publicPageUrl,
  publicRoutes,
} from "./src/app/pageLocations";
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

function escapeHtml(text) {
  return text.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character],
  );
}

const htmlTitle = /<title>[^<]*<\/title>/;
const htmlDescription = /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/;
const canonical = /<link rel="canonical" href="[^"]*"\s*\/?>/;
const ogUrl = /<meta property="og:url" content="[^"]*"\s*\/?>/;
const robots = /<meta name="robots" content="[^"]*"\s*\/?>/;
const socialTitle = /<meta (?:property="og:title"|name="twitter:title") [^>]*>/g;
const socialDescription = /<meta (?:property="og:description"|name="twitter:description") [^>]*>/g;

function renderPage(source, metadata, url) {
  const title = escapeHtml(metadata.title);
  const description = escapeHtml(metadata.description);
  const html = source
    .replace(htmlTitle, () => `<title>${title}</title>`)
    .replace(htmlDescription, () => `<meta name="description" content="${description}" />`);
  if (!url) {
    return html
      .replace(canonical, "")
      .replace(ogUrl, "")
      .replace(robots, '<meta name="robots" content="noindex" />')
      .replace(socialTitle, "")
      .replace(socialDescription, "");
  }
  return html
    .replace(canonical, () => `<link rel="canonical" href="${escapeHtml(url)}" />`)
    .replace(ogUrl, () => `<meta property="og:url" content="${escapeHtml(url)}" />`)
    .replace(robots, '<meta name="robots" content="index, follow" />')
    .replace(socialTitle, (tag) => tag.replace(/content="[^"]*"/, () => `content="${title}"`))
    .replace(socialDescription, (tag) =>
      tag.replace(/content="[^"]*"/, () => `content="${description}"`),
    );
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

        const source = index.source;
        if (
          ![
            canonical,
            ogUrl,
            robots,
            htmlTitle,
            htmlDescription,
            /<meta property="og:title" content="[^"]*"\s*\/?>/,
            /<meta property="og:description" content="[^"]*"\s*\/?>/,
            /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
            /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
          ].every((pattern) => pattern.test(source))
        ) {
          this.error("Cannot generate static entries: the root page metadata is missing.");
        }

        if (
          new Set(publicRoutes).size !== publicRoutes.length ||
          publicRoutes.some((route) => !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(route))
        ) {
          this.error("The public route manifest must contain unique static paths.");
        }

        const titles = new Set();
        const descriptions = new Set();
        const sitemapEntries = [];
        for (const route of publicRoutes) {
          const url = publicPageUrl(route, base);
          const metadata = getPublicPageMetadata(route);
          if (
            !metadata.title.trim() ||
            !metadata.description.trim() ||
            titles.has(metadata.title) ||
            descriptions.has(metadata.description)
          ) {
            this.error(`Public page metadata must be nonempty and unique: ${route}`);
          }
          titles.add(metadata.title);
          descriptions.add(metadata.description);
          const html = renderPage(source, metadata, url);
          if (route === ROUTES.home) index.source = html;
          else
            this.emitFile({
              type: "asset",
              fileName: `${route.slice(1)}/index.html`,
              source: html,
            });
          sitemapEntries.push(`  <url><loc>${escapeHtml(url)}</loc></url>`);
        }
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...sitemapEntries,
            "</urlset>",
            "",
          ].join("\n"),
        });

        // Pages serves this shell with status 404; React renders its existing
        // wildcard page at the original URL, without redirecting to a 200.
        this.emitFile({
          type: "asset",
          fileName: "404.html",
          source: renderPage(source, notFoundPageMetadata),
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
      coverage: {
        provider: "v8",
        include: ["src/**/*.{js,jsx,ts,tsx}"],
        exclude: [
          "src/**/*.{test,spec}.{js,jsx,ts,tsx}",
          "src/**/__tests__/**",
          "src/test/**",
          "src/**/*.d.ts",
        ],
        reporter: ["text", "text-summary", "json-summary", "html"],
        reportsDirectory: "coverage",
      },
    },
  };
});
