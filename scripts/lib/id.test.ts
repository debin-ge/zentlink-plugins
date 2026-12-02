import assert from "node:assert/strict";
import { test } from "node:test";
import { deriveId } from "./id.ts";

test("derives listing ids from npm names", () => {
  assert.equal(deriveId("@acme/zentlink-dracula"), "dracula");
  assert.equal(deriveId("zentlink-defer"), "defer");
  assert.equal(deriveId("@acme/zentlink-base2tone-theme"), "base2tone-theme");
  assert.equal(deriveId("@acme/zentlink-plugin"), "acme");
  assert.equal(deriveId("@acme/review-zentlink-plugin"), "review");
  assert.equal(deriveId("zentlink"), "zentlink");
});

test("strips the upstream paseo prefix from existing packages", () => {
  assert.equal(deriveId("@omercnet/paseo-dracula"), "dracula");
  assert.equal(deriveId("paseo-defer"), "defer");
  assert.equal(deriveId("@sayrio/paseo-plugin"), "sayrio");
  assert.equal(deriveId("@acme/review-paseo-plugin"), "review");
  assert.equal(deriveId("paseo"), "paseo");
});
