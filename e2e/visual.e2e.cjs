const { test, expect } = require("@playwright/test");
const fs = require("node:fs");

const scenes = [
  { name: "home", route: "./", heading: "Ariel Aguilar" },
  { name: "career", route: "evolucion-profesional", heading: "Mi evolución profesional" },
  {
    name: "spa-case",
    route: "casos/evolucion-spa",
    heading: "De múltiples hosts a una experiencia integrada",
  },
  { name: "menu", route: "./", heading: "Ariel Aguilar", menu: true },
];

for (const scene of scenes) {
  test("visual: " + scene.name, async ({ page }, testInfo) => {
    // External avatar is live and not controlled by the repo. Keep its layout, mask only pixels.
    await page.route("https://avatars.githubusercontent.com/**", (route) => route.abort());
    await page.goto(scene.route);
    await expect(page.getByRole("heading", { level: 1, name: scene.heading })).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      const localImages = Array.from(document.images).filter(
        (img) => new URL(img.src, location.href).origin === location.origin,
      );
      await Promise.all(
        localImages.map(async (img) => {
          img.loading = "eager";
          await img.decode();
        }),
      );
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    if (scene.menu) {
      await page.getByRole("button", { name: "Abrir navegación" }).click();
      await expect(page.getByRole("navigation", { name: "Navegación principal" })).toBeVisible();
    }
    const options = {
      fullPage: !scene.menu,
      animations: "disabled",
      caret: "hide",
      scale: "css",
      mask: [page.locator('img[src^="https://avatars.githubusercontent.com/"]')],
      maskColor: "#94a3b8",
    };
    // Negative control is invoked separately in CI; never update baselines.
    if (process.env.VISUAL_NEGATIVE_CONTROL === "1") {
      await page.addStyleTag({ content: "html { filter: invert(1) !important; }" });
    }
    const name = scene.name + ".png";
    const capture = testInfo.outputPath(name);
    await page.screenshot({ ...options, path: capture });
    await testInfo.attach("actual-" + name, { path: capture, contentType: "image/png" });
    if (process.env.VISUAL_BOOTSTRAP !== "1") {
      const baseline = testInfo.snapshotPath(name);
      expect(fs.existsSync(baseline), "Missing approved baseline: " + baseline).toBe(true);
      await testInfo.attach("expected-" + name, {
        path: baseline,
        contentType: "image/png",
      });
    }
    await expect(page).toHaveScreenshot(name, {
      ...options,
      maxDiffPixelRatio: 0.001,
      threshold: 0.1,
    });
  });
}
