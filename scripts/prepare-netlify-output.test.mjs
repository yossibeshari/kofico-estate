import assert from "node:assert/strict";
import test from "node:test";
import { FORM_ENDPOINT, netlifyFunctionSource, readGenerator } from "./prepare-netlify-output.mjs";

const ENTRY = `export { default } from "./main.mjs";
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

const BUNDLE = `const handler = () => new Response("ok");
export default handler;
`;

test("readGenerator reads the Nitro generator string", () => {
  assert.equal(readGenerator(ENTRY), "nitro@3.0.260610-beta");
});

test("netlifyFunctionSource is one file with no relative imports", async () => {
  const source = netlifyFunctionSource(BUNDLE, "nitro@3.0.260610-beta");
  assert.match(source, /export default handler;/);
  assert.doesNotMatch(source, /from\s+["']\.\/main\.mjs["']/);
  assert.match(source, /nodeBundler: "none"/);
  assert.match(source, /includedFiles: \[\]/);
  assert.match(source, /preferStatic: true/);
  assert.match(source, /path: "\/\*"/);
  assert.match(source, new RegExp(`excludedPath: \\["/\\.netlify/\\*", "${FORM_ENDPOINT}"\\]`));
  assert.match(source, /generator: "nitro@3\.0\.260610-beta"/);

  const withZodConfig = netlifyFunctionSource(
    `import { createRequire } from "node:module";\nfunction config() { return createRequire ? 1 : 0; }\nconst handler = () => config();\nexport { handler as default };\n`,
    "nitro@1",
  );
  const mod = await import(`data:text/javascript,${encodeURIComponent(withZodConfig)}`);
  assert.equal(mod.config.nodeBundler, "none");
  assert.equal(mod.default(), 1);
});

test("netlifyFunctionSource refuses a bundle that still imports siblings", () => {
  assert.throws(
    () => netlifyFunctionSource(`import handler from "./main.mjs";\nexport default handler;\n`, "nitro@1"),
    /relative module/,
  );
});
