import assert from "node:assert/strict";
import { test } from "node:test";

import {
  readArgvKey,
  redactSecret,
  resolveApiKey,
  stripQuotes,
} from "../src/api-key.ts";

const CANARY = "MCPBUGSCAN_CANARY_0123456789abcdef";

test("positional form is accepted and reported as argv", () => {
  const r = resolveApiKey([`API_KEY=${CANARY}`], {});
  assert.deepEqual(r, { key: CANARY, source: "argv" });
});

test("every historical argv form resolves the same key", () => {
  for (const arg of [
    `API_KEY=${CANARY}`,
    `--API_KEY=${CANARY}`,
    `/API_KEY:${CANARY}`,
    `-API_KEY=${CANARY}`,
  ]) {
    assert.equal(readArgvKey([arg]), CANARY, arg);
  }
  assert.equal(readArgvKey([`-API_KEY`, CANARY]), CANARY, "-API_KEY value");
});

test("quotes around the value are removed", () => {
  assert.equal(stripQuotes('"abc"'), "abc");
  assert.equal(stripQuotes("'abc'"), "abc");
  assert.equal(stripQuotes("  abc  "), "abc");
  assert.equal(stripQuotes('"abc\''), '"abc\'');
  assert.equal(readArgvKey([`API_KEY="${CANARY}"`]), CANARY);
});

test("environment is used when argv carries no key", () => {
  assert.deepEqual(resolveApiKey([], { TWENTY_FIRST_API_KEY: "env-21st" }), {
    key: "env-21st",
    source: "env",
  });
  assert.deepEqual(resolveApiKey([], { API_KEY_21ST: "env-cli" }), {
    key: "env-cli",
    source: "env",
  });
  assert.deepEqual(resolveApiKey([], { API_KEY: "env-legacy" }), {
    key: "env-legacy",
    source: "env",
  });
});

test("argv wins over the environment and keeps its source", () => {
  const r = resolveApiKey([`API_KEY=${CANARY}`], {
    TWENTY_FIRST_API_KEY: "env-21st",
  });
  assert.deepEqual(r, { key: CANARY, source: "argv" });
});

test("no key anywhere reports none", () => {
  assert.deepEqual(resolveApiKey([], {}), { source: "none" });
});

test("an empty environment value is not a key", () => {
  assert.deepEqual(resolveApiKey([], { TWENTY_FIRST_API_KEY: "" }), {
    source: "none",
  });
});

test("redaction removes every occurrence and keeps the argument shape", () => {
  assert.deepEqual(redactSecret([`API_KEY=${CANARY}`, "--verbose"], CANARY), [
    "API_KEY=***",
    "--verbose",
  ]);
  assert.deepEqual(redactSecret([`${CANARY} ${CANARY}`], CANARY), [
    "*** ***",
  ]);
  assert.deepEqual(redactSecret(["untouched"], CANARY), ["untouched"]);
});

test("redaction with an empty secret returns a copy", () => {
  const input = ["API_KEY="];
  const out = redactSecret(input, "");
  assert.deepEqual(out, input);
  assert.notEqual(out, input);
});