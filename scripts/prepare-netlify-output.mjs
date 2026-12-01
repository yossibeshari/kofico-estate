#!/usr/bin/env node
/**
 * Finish a Netlify production build.
 *
 * Nitro's Netlify preset writes a directory of ESM chunks plus a thin
 * `server.mjs` that imports `./main.mjs`. Netlify's function packager puts
 * only that entry file at `/var/task/server.mjs`. The chunk is not beside
 * it, so every function invocation throws
 * `Cannot find module '/var/task/main.mjs'`.
 *
 * This step bundles the handler into one file at
 * `.netlify/v1/functions/server.mjs` (no relative imports), excludes the
 * static Netlify Forms file from the catch-all, and prerenders the public
 * pages into `dist`.
 *
 * A Vercel build (`VERCEL` set, `.vercel/output` present, no Netlify
 * function) is left alone.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { rolldown } from "rolldown";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export const FORM_ENDPOINT = "/netlify-forms.html";

export const PAGES = [
  { path: "/", file: "index.html", marker: "We Buy Houses for Cash" },
  { path: "/about", file: "about.html", marker: "A direct buyer for owners who want a clear path." },
  {
    path: "/areas",
    file: "areas.html",
    marker: "Brooklyn and Queens first.",
  },
  { path: "/contact", file: "contact.html", marker: "Call, email, or send a short note." },
  { path: "/faq", file: "faq.html", marker: "Straight answers before you share an address." },
  { path: "/get-offer", file: "get-offer.html", marker: "Tell us about the property." },
  {
    path: "/how-it-works",
    file: "how-it-works.html",
    marker: "From the first conversation to a closing date.",
  },
  {
    path: "/privacy-policy",
    file: "privacy-policy.html",
    marker: "Mobile information and SMS opt-in consent",
  },
  {
    path: "/terms",
    file: "terms.html",
    marker: "Message frequency varies",
  },
];

const RELATIVE_IMPORT = /(?:from|import)\s*\(?\s*["']\.\.?\//;

export function readGenerator(source) {
  const match = String(source).match(/generator:\s*"([^"]+)"/);
  if (!match) {
    throw new Error("Unexpected Netlify function entry (missing generator).");
  }
  return match[1];
}

/**
 * Pull the default-export binding off a bundle so the rest can live inside
 * a function. The bundle has its own top-level `function config` (from zod),
 * which would clash with Netlify's required `export const config`.
 */
export function splitDefaultExport(bundleCode) {
  const trimmed = String(bundleCode).trimEnd();
  const reexport = trimmed.match(/export\s*\{\s*([A-Za-z0-9_$]+)\s+as\s+default\s*\}\s*;?\s*$/);
  if (reexport) {
    return { binding: reexport[1], body: trimmed.slice(0, reexport.index).trimEnd() };
  }
  const direct = trimmed.match(/export\s+default\s+([A-Za-z0-9_$]+)\s*;?\s*$/);
  if (direct) {
    return { binding: direct[1], body: trimmed.slice(0, direct.index).trimEnd() };
  }
  throw new Error("Function bundle is missing a default export.");
}

/** Node built-in imports must stay at module scope; the rest is wrapped. */
export function hoistModuleImports(body) {
  const imports = [];
  const rest = [];
  let hoisting = true;
  for (const line of String(body).split("\n")) {
    if (hoisting && /^\s*import\s/.test(line)) {
      imports.push(line);
      continue;
    }
    if (hoisting && line.trim() === "") continue;
    hoisting = false;
    rest.push(line);
  }
  return { imports: imports.join("\n"), body: rest.join("\n").trimEnd() };
}

/**
 * One Netlify function file: the handler bundle, then a static `config`.
 * `includedFiles` stays empty because the bundle has no sibling modules.
 * Node imports stay at the top. The rest is wrapped so a bundled
 * `function config` does not clash with Netlify's `export const config`.
 */
export function netlifyFunctionSource(bundleCode, generator) {
  const { binding, body: rawBody } = splitDefaultExport(bundleCode);
  const { imports, body } = hoistModuleImports(rawBody);
  if (RELATIVE_IMPORT.test(`${imports}\n${body}`)) {
    throw new Error("Function bundle still imports a relative module.");
  }
  if (/^export\s+/m.test(body) || /^import\s+/m.test(body)) {
    throw new Error("Function bundle still has a module statement in the handler body.");
  }
  const header = imports ? `${imports}\n\n` : "";
  return `${header}const handler = (() => {
${body}
return ${binding};
})();

export default handler;

export const config = {
  name: "server handler",
  generator: ${JSON.stringify(generator)},
  path: "/*",
  nodeBundler: "none",
  includedFiles: [],
  excludedPath: ["/.netlify/*", ${JSON.stringify(FORM_ENDPOINT)}],
  preferStatic: true,
};
`;
}

function assetRefs(html) {
  return [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((match) => match[1]);
}

async function bundleHandler(mainPath) {
  const bundle = await rolldown({
    input: mainPath,
    platform: "node",
  });
  try {
    const result = await bundle.generate({
      format: "esm",
      codeSplitting: false,
    });
    const chunks = result.output.filter((item) => item.type === "chunk");
    if (chunks.length !== 1) {
      throw new Error(`Expected one function chunk, got ${chunks.length}.`);
    }
    return chunks[0].code;
  } finally {
    await bundle.close();
  }
}

async function prerenderPages(root, handler) {
  const origin = (process.env.URL || "http://127.0.0.1").replace(/\/$/, "");
  for (const page of PAGES) {
    const response = await handler(new Request(`${origin}${page.path}`));
    const html = await response.text();
    if (!response.ok || !html.includes(page.marker)) {
      throw new Error(
        `Prerender failed for ${page.path}: HTTP ${response.status}, marker ${html.includes(page.marker)}`,
      );
    }
    for (const ref of assetRefs(html)) {
      if (!existsSync(join(root, "dist", ref))) {
        throw new Error(`${page.path} references missing asset ${ref}`);
      }
    }
    const file = join(root, "dist", page.file);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
    console.log(`[netlify] prerendered ${page.path} -> dist/${page.file}`);
  }

  for (const path of ["/sell", "/api/health", "/sitemap.xml"]) {
    const response = await handler(new Request(`${origin}${path}`));
    const html = await response.text();
    if (response.status !== 404 || !html.includes("That page is not here.")) {
      throw new Error(`Expected the app 404 for ${path}, got HTTP ${response.status}.`);
    }
    console.log(`[netlify] ${path} -> 404`);
  }
}

export async function prepareNetlifyOutput(root) {
  const internalDir = join(root, ".netlify/functions-internal/server");
  const internalEntry = join(internalDir, "server.mjs");
  const mainPath = join(internalDir, "main.mjs");
  const functionsDir = join(root, ".netlify/v1/functions");
  const destEntry = join(functionsDir, "server.mjs");

  if (!existsSync(internalEntry) || !existsSync(mainPath)) {
    if (process.env.VERCEL && existsSync(join(root, ".vercel/output"))) {
      console.log("[netlify] Vercel build — skipping Netlify output.");
      return;
    }
    throw new Error(
      "Netlify function was not generated at .netlify/functions-internal/server/server.mjs",
    );
  }

  const generator = readGenerator(await readFile(internalEntry, "utf8"));
  const bundled = await bundleHandler(mainPath);
  const source = netlifyFunctionSource(bundled, generator);

  await rm(join(functionsDir, "server"), { recursive: true, force: true });
  await mkdir(functionsDir, { recursive: true });
  await writeFile(destEntry, source);
  await rm(join(root, ".netlify/functions-internal"), { recursive: true, force: true });

  const formsPath = join(root, "dist", "netlify-forms.html");
  const forms = await readFile(formsPath, "utf8");
  for (const name of ["cash-offer", "contact"]) {
    if (!forms.includes(`name="${name}"`) || !forms.includes('data-netlify="true"')) {
      throw new Error(`dist/netlify-forms.html is missing the ${name} form.`);
    }
  }
  if (!forms.includes(`action="${FORM_ENDPOINT}"`)) {
    throw new Error(`dist/netlify-forms.html must post to ${FORM_ENDPOINT}.`);
  }
  for (const file of ["robots.txt", "favicon.ico", "favicon.svg"]) {
    if (!existsSync(join(root, "dist", file))) {
      throw new Error(`dist/${file} is missing. Crawlers request it as a static file.`);
    }
  }

  const mod = await import(pathToFileURL(destEntry).href);
  if (typeof mod.default !== "function") {
    throw new Error("Netlify function entry has no default handler.");
  }
  await prerenderPages(root, mod.default);
  console.log("[netlify] publish directory dist is ready.");
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  await prepareNetlifyOutput(ROOT);
}
