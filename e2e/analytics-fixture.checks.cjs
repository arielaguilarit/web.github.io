const { test } = require("node:test");
const assert = require("node:assert/strict");
const {
  fulfillPages,
  origin,
  root,
  isSyntheticCollect,
  parseCollectEvents,
} = require("./analytics-fixture.cjs");
const path = require("node:path");

test("preserves each GA4 batched POST event, common URL fields and overrides", () => {
  const records = parseCollectEvents({
    phase: "accepted",
    url: "https://www.google-analytics.com/g/collect?tid=G-TEST000001&dl=common",
    body: "en=page_view&dl=first&_ss=1\nen=page_view&dl=second\nen=user_engagement",
  });
  assert.deepEqual(
    records.map(({ params }) => params.get("en")),
    ["page_view", "page_view", "user_engagement"],
  );
  assert.deepEqual(
    records.map(({ params }) => params.get("dl")),
    ["first", "second", "common"],
  );
  assert.ok(
    records.every(
      ({ phase, params }) => phase === "accepted" && params.get("tid") === "G-TEST000001",
    ),
  );
  assert.deepEqual(
    records.map(({ params }) => params.has("_ss")),
    [true, false, false],
  );
});

test("GET collect has exactly one event even with no POST body", () => {
  const records = parseCollectEvents({
    phase: "accepted",
    url: "https://www.google-analytics.com/g/collect?en=page_view&dl=canonical",
    body: "",
  });
  assert.equal(records.length, 1);
  assert.equal(records[0].params.get("en"), "page_view");
  assert.equal(records[0].params.get("dl"), "canonical");
});

test("local Pages replay serves both directory URL forms directly, including reload queries", async () => {
  const urls = ["proyectos/", "proyectos", "proyectos?qa=reload#hash"];
  const responses = [];
  for (const suffix of urls) {
    await fulfillPages(
      { fulfill: (response) => responses.push(response) },
      new URL(origin + root + suffix),
    );
  }
  assert.equal(responses.length, 3);
  for (const response of responses) {
    assert.equal(response.status, 200);
    assert.equal(response.path, path.resolve(__dirname, "../dist/proyectos/index.html"));
    assert.equal(response.contentType, "text/html; charset=utf-8");
    assert.equal(response.headers.location, undefined);
    assert.equal(response.headers["cache-control"], "no-store");
  }
});

test("204 local receipt only matches the primary HTTPS endpoint and exact single synthetic destination", () => {
  const base = "https://www.google-analytics.com/g/collect?tid=G-TEST000001";
  assert.equal(isSyntheticCollect(new URL(base), "POST"), true);
  assert.equal(isSyntheticCollect(new URL(base), "GET"), true);
  for (const url of [
    base + "&tid=G-OTHER00000",
    base.replace("G-TEST000001", "G-OTHER00000"),
    base.replace("www.google-analytics.com", "www.google.com"),
    base.replace("https:", "http:"),
    base.replace("/g/collect", "/ads/collect"),
    base.replace("www.google-analytics.com", "www.google-analytics.com.example.test"),
    base.split("?")[0],
  ]) {
    assert.equal(isSyntheticCollect(new URL(url), "POST"), false);
  }
  assert.equal(isSyntheticCollect(new URL(base), "OPTIONS"), false);
});
