import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, unlinkSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const tmp = join(root, "test", ".state-tmp");
try { mkdirSync(tmp, { recursive: true }); } catch {}

// Round-trip the demo state file shape (users keyed by id, txs appended)
test("state file round-trips", () => {
  const f = join(tmp, "state.json");
  const state = { users: { "42": { account: "intentspay-x.near", username: "tester", balance: 100, createdAt: new Date().toISOString() } }, txs: [], requests: [] };
  writeFileSync(f, JSON.stringify(state, null, 2));
  const back = JSON.parse(readFileSync(f, "utf8"));
  assert.equal(back.users["42"].username, "tester");
  assert.deepEqual(back.requests, []);
  unlinkSync(f);
});
