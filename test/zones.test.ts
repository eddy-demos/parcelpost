import { test } from "node:test";
import assert from "node:assert/strict";
import { zoneFor } from "../src/zones.ts";

test("same country is domestic", () => {
  assert.equal(zoneFor("us", "US"), "domestic");
});

test("US to Canada or Mexico is regional", () => {
  assert.equal(zoneFor("US", "CA"), "regional");
  assert.equal(zoneFor("US", "MX"), "regional");
});

test("everything else is international", () => {
  assert.equal(zoneFor("US", "JP"), "international");
  assert.equal(zoneFor("CA", "US"), "international");
});
