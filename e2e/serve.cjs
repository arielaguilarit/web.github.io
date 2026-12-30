// Serve the production bundle under the actual Pages prefix.
// Resolve directory indexes as Pages does; no SPA rewrite for missing paths.
const http = require("node:http");
const path = require("node:path");
const fs = require("node:fs");

const root = path.resolve(__dirname, "../dist");
const prefix = "/web.github.io/";
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};
if (!fs.existsSync(path.join(root, "index.html")) || !fs.existsSync(path.join(root, "404.html"))) {
  throw new Error("Run npm run build before E2E; index.html and 404.html must exist.");
}

http
  .createServer((req, res) => {
    try {
      const url = new URL(req.url, "http://127.0.0.1");
      const pathname = decodeURIComponent(url.pathname);
      if (!pathname.startsWith(prefix)) {
        res.writeHead(404).end();
        return;
      }
      const relative = pathname.slice(prefix.length) || "index.html";
      let file = path.resolve(root, relative);
      if (!file.startsWith(root + path.sep)) {
        res.writeHead(403).end();
        return;
      }
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
        const index = path.join(file, "index.html");
        if (fs.existsSync(index) && fs.statSync(index).isFile()) {
          if (!url.pathname.endsWith("/")) {
            res.writeHead(301, { Location: url.pathname + "/" + url.search }).end();
            return;
          }
          file = index;
        }
      }
      let status = 200;
      if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
        file = path.join(root, "404.html");
        status = 404;
      }
      res.writeHead(status, {
        "Content-Type": mime[path.extname(file)] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      if (req.method === "HEAD") res.end();
      else fs.createReadStream(file).pipe(res);
    } catch {
      res.writeHead(400).end();
    }
  })
  .listen(4173, "127.0.0.1");
