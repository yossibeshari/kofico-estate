import assert from "node:assert/strict";
import test from "node:test";
import { FORM_ENDPOINT, rewriteFunctionEntry } from "./prepare-netlify-output.mjs";

const SAMPLE = `export { default } from "./main.mjs";
export const config = {
  name: "server handler",
  generator: "nitro@3.0.260610-beta",
  path: "/*",
  nodeBundler: "none",
  includedFiles: ["**"],
  excludedPath: ["/.netlify/*"],
  preferStatic: true,
};
`;

test("rewriteFunctionEntry publishes a static config and skips the form file", () => {
  const rewritten = rewriteFunctionEntry(SAMPLE);
  assert.match(rewritten, /import handler from "\.\/main\.mjs";/);
  assert.match(rewritten, /export default handler;/);
  assert.doesNotMatch(rewritten, /export \{ default \}/);
  assert.match(rewritten, /export const config = \{/);
  assert.match(rewritten, /path: "\/\*"/);
  assert.match(rewritten, /preferStatic: true/);
  assert.match(rewritten, /includedFiles: \["\.netlify\/v1\/functions\/server\/\*\*"\]/);
  assert.match(rewritten, new RegExp(`excludedPath: \\["/\\.netlify/\\*", "${FORM_ENDPOINT}"\\]`));
  assert.equal(rewritten.includes('includedFiles: ["**"]'), false);
});

test("rewriteFunctionEntry refuses an unfamiliar Nitro entry", () => {
  assert.throws(() => rewriteFunctionEntry("export default function () {}\n"), /Unexpected Netlify function entry/);
});
