const { chromium } = require("@playwright/test");

const EXIT = Object.freeze({ AVAILABLE: 0, UNAVAILABLE: 2, ERROR: 1 });

function classifyLaunchError(error) {
  const detail = error instanceof Error ? error.message : String(error);
  if (
    /Executable doesn't exist at|Host system is missing dependencies to run browsers/i.test(detail)
  ) {
    return { status: "UNAVAILABLE", detail };
  }
  return { status: "ERROR", detail };
}

async function probe(browserType = chromium) {
  let browser;
  try {
    browser = await browserType.launch({ headless: true });
  } catch (error) {
    return classifyLaunchError(error);
  }

  try {
    const page = await browser.newPage();
    await page.goto("data:text/html,<title>portfolio-preflight</title>");
    if ((await page.title()) !== "portfolio-preflight") {
      throw new Error("Browser smoke probe did not load the expected document");
    }
    const version = browser.version();
    await browser.close();
    browser = undefined;
    return { status: "AVAILABLE", version };
  } catch (error) {
    // A browser that launched but failed to operate is not a missing installation.
    return { status: "ERROR", detail: String(error) };
  } finally {
    if (browser) await browser.close().catch(() => {});
  }
}

async function main() {
  const result = await probe();
  console.log(
    JSON.stringify({
      ...result,
      playwright: require("@playwright/test/package.json").version,
      node: process.version,
      platform: process.platform,
      architecture: process.arch,
    }),
  );
  process.exitCode = EXIT[result.status];
}

if (require.main === module) {
  main().catch((error) => {
    console.error(String(error));
    process.exitCode = EXIT.ERROR;
  });
}

module.exports = { EXIT, classifyLaunchError, probe };
