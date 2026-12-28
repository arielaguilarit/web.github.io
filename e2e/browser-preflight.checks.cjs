const assert = require("node:assert/strict");
const { test } = require("node:test");
const { EXIT, classifyLaunchError, probe } = require("./browser-preflight.cjs");

function browserFixture({ title = "portfolio-preflight", closeError = false } = {}) {
  let closed = false;
  let visited = false;
  const browser = {
    async newPage() {
      return {
        async goto(url) {
          assert.equal(url, "data:text/html,<title>portfolio-preflight</title>");
          visited = true;
        },
        async title() {
          return title;
        },
      };
    },
    version() {
      return "160.0.fixture";
    },
    async close() {
      closed = true;
      if (closeError) throw new Error("close failed");
    },
  };
  return {
    type: {
      async launch(options) {
        assert.deepEqual(options, { headless: true });
        return browser;
      },
    },
    closed: () => closed,
    visited: () => visited,
  };
}

test("available only after a successful launch, navigation and close", async () => {
  const fixture = browserFixture();
  assert.deepEqual(await probe(fixture.type), { status: "AVAILABLE", version: "160.0.fixture" });
  assert.equal(fixture.visited(), true);
  assert.equal(fixture.closed(), true);
  assert.equal(EXIT.AVAILABLE, 0);
});

test("missing pinned executable is unavailable, not successful", async () => {
  const failure = new Error("browserType.launch: Executable doesn't exist at /fixture/chrome");
  const result = await probe({
    async launch() {
      throw failure;
    },
  });
  assert.equal(result.status, "UNAVAILABLE");
  assert.equal(EXIT.UNAVAILABLE, 2);
});

test("missing OS dependencies are unavailable", () => {
  assert.equal(
    classifyLaunchError(new Error("Host system is missing dependencies to run browsers")).status,
    "UNAVAILABLE",
  );
});

test("unclassified launch errors cannot enable fallback automatically", async () => {
  const result = await probe({
    async launch() {
      throw new Error("unexpected crash");
    },
  });
  assert.equal(result.status, "ERROR");
  assert.equal(EXIT.ERROR, 1);
});

test("failed real page probe is an error even if launch succeeded", async () => {
  const fixture = browserFixture({ title: "unexpected" });
  assert.equal((await probe(fixture.type)).status, "ERROR");
  assert.equal(fixture.closed(), true);
});

test("failed close cannot produce a successful preflight", async () => {
  const fixture = browserFixture({ closeError: true });
  assert.equal((await probe(fixture.type)).status, "ERROR");
});
