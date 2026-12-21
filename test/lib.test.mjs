import { test } from "node:test";
import assert from "node:assert/strict";
import { money, demoAccountFor, computeShares, findUserByUsername, intentShort } from "../lib.js";

test("money trims float dust", () => {
  assert.equal(money(118.999999), "119.00");
  assert.equal(money(6.5), "6.50");
  assert.equal(money(119), "119");
  assert.equal(money("abc"), "0");
});

test("demoAccountFor is deterministic", () => {
  assert.equal(demoAccountFor(12345), demoAccountFor("12345"));
  assert.match(demoAccountFor(1), /^intentspay-[a-z0-9]+\.near$/);
});

test("computeShares sums exactly to the input", () => {
  for (const [amount, n] of [[20, 3], [50, 3], [10, 7], [100, 6], [0.03, 2]]) {
    const shares = computeShares(amount, n);
    const sum = Math.round(shares.reduce((a, b) => a + b, 0) * 100) / 100;
    assert.equal(sum, amount, `${amount} / ${n}`);
    for (const s of shares) assert.ok(s >= 0);
  }
});

test("computeShares rejects bad input", () => {
  assert.throws(() => computeShares(0, 3));
  assert.throws(() => computeShares(-5, 3));
  assert.throws(() => computeShares(10, 0));
  assert.throws(() => computeShares(10, 2.5));
});

test("findUserByUsername is case-insensitive and handles @", () => {
  const state = { users: { "1": { username: "Alice" }, "2": { username: "bob" } } };
  assert.deepEqual(findUserByUsername(state, "@alice"), ["1", state.users["1"]]);
  assert.deepEqual(findUserByUsername(state, "BOB"), ["2", state.users["2"]]);
  assert.equal(findUserByUsername(state, "@ghost"), null);
});

test("intentShort truncates", () => {
  assert.equal(intentShort("0x1234567890abcdef1234567890"), "0x1234567890ab…");
  assert.equal(intentShort(undefined), "…");
});
