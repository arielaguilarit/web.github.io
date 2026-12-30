# Browser regression tests · WEB-03A

Playwright 1.66.0 runs Chromium without a visible window, on desktop and mobile viewports. The tests use a production build served at /web.github.io/ with real directory indexes and the generated 404.html, emulating static GitHub Pages resolution without an SPA rewrite. The first response may redirect a known slashless directory to its canonical URL; missing paths stay HTTP 404. No live site changes, third-party credentials or paid infrastructure.

From the repository root:

```sh
npm ci
npm run build
npm ci --prefix e2e --ignore-scripts --no-fund
npm --prefix e2e run test:preflight
npm --prefix e2e run check:browser
# If Chromium/dependencies are missing, follow the installation and fallback procedure in AGENTS.md.
# When the browser preflight succeeds:
npm --prefix e2e test
```

The isolated test package pins @playwright/test and commits its npm-generated lockfile. CI uses npm ci and audits the isolated package separately; it does not modify the root lockfile. Reports, traces and screenshots on failure are kept only in the CI artifact for seven days. Tests cover existing routes, direct links/reloads, menu, keyboard activation, images and layout. Mobile uses Chromium emulation, not real hardware or Safari. A failing test must be investigated, not removed to pass a security update. Do not merge until quality, security and E2E checks are reviewed.

## Acceptance checks for motion and input

- Follow AGENTS.md (WEB-03E) for mandatory local checks and the browser capability probe. If local Chromium is genuinely unavailable, the existing canonical GitHub Actions route is allowed with documented infrastructure evidence, on a draft PR. This is not a test pass or a waiver of the acceptance criteria. Mark the PR ready only after automatic Full CI and the other required checks pass on its exact candidate, with the evidence review described below.
- For gestures and motion, assert observable behavior against the position or state at actual input delivery. Runner speed, compositor timing and the delay between API calls are not correctness criteria. Use a controlled fixture to isolate a specific phase, paired with a real end-to-end run on unchanged page geometry.
- When validating that a regression test detects a missing behavior, disable only that behavior in an isolated negative copy, confirm the intended assertion fails, and keep the submitted implementation unchanged.

## Visual regression · WEB-03C

Run the existing commands above or `npm --prefix e2e run test:visual` for visual scenarios only. The full E2E suite includes visual comparisons, never updates snapshots, and fails on missing baselines. Eight initial references (home, career, SPA case, open menu × desktop/mobile Chromium) come from the deployed source commit 256ce7a without changing application code. Full page for routes, viewport for menu. CI uses ubuntu-24.04, pinned Playwright 1.66.0, fixed locale/timezone/light/reduced-motion, waits for fonts and local images, disables animations and masks the externally hosted avatar (not a visual assertion on its pixels). Threshold 0.1 and maxDiffPixelRatio 0.001; inspect intentional differences even within tolerance. Mobile is emulation, not Safari or physical devices. Linux font/browser environment matters; use CI as canonical comparison. Screenshot references contain public portfolio content; original content-rights exclusions still apply.

Evidence: open Actions → Portfolio E2E run → Artifacts → portfolio-playwright-report. Extract ZIP, open playwright-report/index.html or the PNG attachments in test-results; expected/actual/diff on mismatch and actual/expected on pass. With repository checkout a coding agent can run and open local PNG files; a GitHub-connected agent may download the artifact via its supported tool, but must verify it can inspect the extracted images. Do not claim visual interpretation if only logs are accessible. Artifacts expire after seven days.

Baseline policy: normal CI uses --update-snapshots=none and rejects missing references. For intentionally changed UI, obtain explicit owner approval with before/after evidence first, regenerate only affected snapshots in the canonical Linux environment (use Playwright --update-snapshots=changed with a targeted test; VISUAL_BOOTSTRAP=1 is only needed for new references), review the binary diff, commit in the authorized feature and rerun without update flags. Never update references automatically to make a failing test pass. No extra dependencies or services.

Full CI also runs an isolated negative control: it temporarily inverts the home page colors in the browser, requires the screenshot assertion to fail and produce a diff PNG, and verifies tracked baselines remain unchanged. Its output is separate in test-results-negative; it does not modify application source or the regular test report.

## Full CI automático · WEB-22

- Full CI runs automatically on every PR to master through the existing Portfolio E2E workflow and Playwright headless regression check. It runs the entire functional and visual suite once (`npm --prefix e2e test -- --update-snapshots=none`) on both Chromium projects and, if successful, the isolated negative control. No duplicate Fast CI run. The isolated package audit, preflight and pinned browser checks remain. Separate Portfolio PR validation retains lint, format, unit tests, typecheck/build, audits and secret scanning.
- Fast is local feedback: `npm --prefix e2e run test:functional`; full browser suite: `npm --prefix e2e test -- --update-snapshots=none`; visual only: `npm --prefix e2e run test:visual`. Follow AGENTS.md for mandatory prevalidation and browser capability. Local Fast does not replace Full CI or certify visual acceptance. New functional scenarios belong in portfolio.e2e.cjs (or extend the explicit functional selector).
- Manual dispatch (Actions → Portfolio E2E → Run workflow; select the intended branch/ref) remains an exceptional contingency for a justified rerun or investigation, not an additional routine requirement once Full CI has passed for the current candidate. Record the exact intended SHA and verify the run is for that revision; do not use a manual run of a different SHA to waive a PR check.
- Full retains the existing portfolio-playwright-report artifact with the report, regular test results, negative-control evidence and visual baselines for seven days. Review actual/expected/diff and desktop/mobile screenshots for UI changes; record any limitation rather than claiming inspection from logs alone. Missing references or unexpected differences block acceptance. Follow the baseline-approval policy above; never regenerate snapshots just to pass CI.
- Review successful Full CI and the other required checks on the exact current PR candidate before recommending integration; after a candidate changes, revalidate. No autoapproval or automatic merge. WEB-22 ends the temporary WEB-03D exception; no new services or dependencies.
