# Browser regression tests · WEB-03A

Playwright 1.66.0 runs Chromium without a visible window, on desktop and mobile viewports. The tests use a production build served at /web.github.io/ with the real generated 404.html, emulating direct-link recovery on GitHub Pages. No live site changes, third-party credentials or paid infrastructure.

From the repository root:

```sh
npm ci
npm run build
npm ci --prefix e2e --ignore-scripts --no-fund
npm --prefix e2e run install:browsers
npm --prefix e2e test
```

The isolated test package pins @playwright/test and commits its npm-generated lockfile. CI uses npm ci and audits the isolated package separately; it does not modify the root lockfile. Reports, traces and screenshots on failure are kept only in the CI artifact for seven days. Tests cover existing routes, direct links/reloads, menu, keyboard activation, images and layout. Mobile uses Chromium emulation, not real hardware or Safari. A failing test must be investigated, not removed to pass a security update. Do not merge until quality, security and E2E checks are reviewed.

## Visual regression · WEB-03C

Run the existing commands above or `npm --prefix e2e run test:visual` for visual scenarios only. The normal E2E suite includes visual comparisons, never updates snapshots, and fails on missing baselines. Eight initial references (home, career, SPA case, open menu × desktop/mobile Chromium) come from the deployed source commit 256ce7a without changing application code. Full page for routes, viewport for menu. CI uses ubuntu-24.04, pinned Playwright 1.66.0, fixed locale/timezone/light/reduced-motion, waits for fonts and local images, disables animations and masks the externally hosted avatar (not a visual assertion on its pixels). Threshold 0.1 and maxDiffPixelRatio 0.001; inspect intentional differences even within tolerance. Mobile is emulation, not Safari or physical devices. Linux font/browser environment matters; use CI as canonical comparison. Screenshot references contain public portfolio content; original content-rights exclusions still apply.

Evidence: open Actions → Portfolio E2E run → Artifacts → portfolio-playwright-report. Extract ZIP, open playwright-report/index.html or the PNG attachments in test-results; expected/actual/diff on mismatch and actual/expected on pass. With repository checkout a coding agent can run and open local PNG files; a GitHub-connected agent may download the artifact via its supported tool, but must verify it can inspect the extracted images. Do not claim visual interpretation if only logs are accessible. Artifacts expire after seven days.

Baseline policy: normal CI uses --update-snapshots=none and rejects missing references. For intentionally changed UI, obtain explicit owner approval with before/after evidence first, regenerate only affected snapshots in the canonical Linux environment (use Playwright --update-snapshots=changed with a targeted test; VISUAL_BOOTSTRAP=1 is only needed for new references), review the binary diff, commit in the authorized feature and rerun without update flags. Never update references automatically to make a failing test pass. No extra dependencies or services.

CI also runs an isolated negative control: it temporarily inverts the home page colors in the browser, requires the screenshot assertion to fail and produce a diff PNG, and verifies tracked baselines remain unchanged. Its output is separate in test-results-negative; it does not modify application source or the regular test report.
