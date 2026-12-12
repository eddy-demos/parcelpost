import { test } from "node:test";
import assert from "node:assert/strict";
import { billableWeightKg, formatUsd, quoteCents } from "../src/rates.ts";

const small = { weightKg: 1.2, lengthCm: 20, widthCm: 15, heightCm: 10 };
const bulky = { weightKg: 1, lengthCm: 60, widthCm: 40, heightCm: 40 };

test("actual weight wins for dense parcels, rounded up to 0.5 kg", () => {
  assert.equal(billableWeightKg(small), 1.5);
});

test("volumetric weight wins for bulky parcels", () => {
  assert.equal(billableWeightKg(bulky), 19.5);
});

test("rejects non-positive weight", () => {
  assert.throws(() => billableWeightKg({ ...small, weightKg: 0 }), RangeError);
});

test("domestic ground quote", () => {
  assert.equal(quoteCents(small, "US", "US"), 599 + 180);
});

test("express costs 1.75x ground", () => {
  assert.equal(quoteCents(small, "US", "CA", "express"), Math.round((1499 + 465) * 1.75));
});

test("formats cents as USD", () => {
  assert.equal(formatUsd(123456), "$1,234.56");
});
