import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";

const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");

describe("README", () => {
  it("is more than a one-line stub", () => {
    const lines = readme.trim().split("\n").filter(Boolean);
    assert.ok(lines.length > 1, "README.md should include more than a single line");
  });

  it("describes agents", () => {
    assert.match(readme, /agent/i);
  });

  it("describes multiple agents in a factory", () => {
    assert.match(readme, /factory/i);
    assert.match(readme, /multiple agents/i);
  });

  it("documents the npm test command", () => {
    assert.match(readme, /npm test/);
  });
});
