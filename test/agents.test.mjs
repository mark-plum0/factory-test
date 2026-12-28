import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const agentsPath = join(root, "agents.md");

test("agents.md exists at the repository root", () => {
  assert.equal(existsSync(agentsPath), true);
});

test("agents.md contains agent instructions", () => {
  const body = readFileSync(agentsPath, "utf8");
  assert.match(body, /agent/i);
  assert.ok(body.trim().length > 0);
});
