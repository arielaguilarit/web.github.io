# Browser regression tests · WEB-03A

Playwright 1.66.0 runs Chromium without a visible window, on desktop and mobile viewports. The tests use a production build served at /web.github.io/ with the real generated 404.html, emulating direct-link recovery on GitHub Pages. No live site changes, third-party credentials or paid infrastructure.

From the repository root:

```sh
npm ci
npm run build
npm install --prefix e2e --ignore-scripts --no-audit --no-fund
npm --prefix e2e run install:browsers
npm --prefix e2e test
```

The isolated test package pins @playwright/test; the initial lockfile is to be generated and reviewed with npm before making this a reproducible npm ci installation. The CI install does not modify the root lockfile. Reports, traces and screenshots on failure are kept only in the CI artifact for seven days. Tests cover existing routes, direct links/reloads, menu, keyboard activation, images and layout. Mobile uses Chromium emulation, not real hardware or Safari. A failing test must be investigated, not removed to pass a security update. Do not merge until quality, security and E2E checks are reviewed.
