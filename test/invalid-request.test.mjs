import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const entry = fileURLToPath(new URL("../dist/index.js", import.meta.url));

// Run the proxy with no API key (so nothing touches the network), feed it
// `lines`, then a valid request, and collect stdout replies and the exit code.
function run(lines) {
  return new Promise((resolve) => {
    const env = { ...process.env };
    for (const k of ["API_KEY", "TWENTY_FIRST_API_KEY", "API_KEY_21ST"]) delete env[k];
    const child = spawn(process.execPath, [entry], { env });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.resume();
    child.on("close", (code) => {
      const replies = out.split("\n").filter(Boolean).map((l) => JSON.parse(l));
      resolve({ code, replies });
    });
    const probe = { jsonrpc: "2.0", id: 7, method: "tools/list" };
    child.stdin.write([...lines, JSON.stringify(probe)].join("\n") + "\n");
    child.stdin.end();
  });
}

for (const line of ["null", "42", '"hi"', "true"]) {
  test(`non-object JSON ${line} gets -32600 and the proxy keeps serving`, async () => {
    const { code, replies } = await run([line]);
    assert.equal(code, 0, "proxy must not crash");
    assert.equal(replies.length, 2);
    assert.deepEqual(replies[0], {
      jsonrpc: "2.0",
      id: null,
      error: { code: -32600, message: "Invalid Request" },
    });
    assert.equal(replies[1].id, 7);
    assert.equal(replies[1].error.code, -32001);
  });
}

test("batch containing null does not crash the proxy", async () => {
  const { code, replies } = await run(["[null]"]);
  assert.equal(code, 0, "proxy must not crash");
  assert.equal(replies.at(-1).id, 7);
});
