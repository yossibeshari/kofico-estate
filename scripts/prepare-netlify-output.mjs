#!/usr/bin/env node
/**
 * Finish a Netlify production build.
 *
 * Nitro's Netlify preset (this app's pinned Nitro) writes the server to
 * `.netlify/functions-internal`. Current Netlify deploys framework functions
 * from `.netlify/v1/functions` and serves the publish directory `dist`.
 * This step:
 *
 * - moves the generated function onto the Frameworks API path
 * - keeps the static form file out of that function so Netlify Forms can
 *   accept posts to `/netlify-forms.html`
 * - prerenders the public pages into `dist` so those URLs are real files
 *
 * A Vercel build (`VERCEL` set, `.vercel/output` present, no Netlify
 * function) is left alone.
 */
import { existsSync } from "node:fs";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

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
];

/**
 * Turn Nitro's generated entry into a function Netlify's Frameworks API
 * will accept: a local default export, a static config object, the form
 * endpoint excluded from the catch-all, and included files limited to the
 * function directory.
 */
export function rewriteFunctionEntry(source) {
  const marker = 'export { default } from "./main.mjs";';
  if (!source.includes(marker)) {
    throw new Error("Unexpected Netlify function entry (missing default re-export).");
  }
  if (!source.includes('includedFiles: ["**"]')) {
    throw new Error("Unexpected Netlify function entry (missing includedFiles).");
  }
  if (!source.includes('excludedPath: ["/.netlify/*"]')) {
    throw new Error("Unexpected Netlify function entry (missing excludedPath).");
  }

  const rewritten = source
    .replace(marker, 'import handler from "./main.mjs";\n\nexport default handler;')
    .replace(
      'includedFiles: ["**"],',
      'includedFiles: [".netlify/v1/functions/server/**"],',
    )
    .replace(
      'excludedPath: ["/.netlify/*"],',
      `excludedPath: ["/.netlify/*", "${FORM_ENDPOINT}"],`,
    );

  if (!rewritten.includes("export default handler;")) {
    throw new Error("Netlify function entry is missing a default export.");
  }
  if (!rewritten.includes(`"${FORM_ENDPOINT}"`)) {
    throw new Error("Netlify function entry does not exclude the form endpoint.");
  }
  return rewritten.endsWith("\n") ? rewritten : `${rewritten}\n`;
}

function assetRefs(html) {
  return [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((match) => match[1]);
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
}

export async function prepareNetlifyOutput(root) {
  const internalDir = join(root, ".netlify/functions-internal/server");
  const internalEntry = join(internalDir, "server.mjs");
  const destDir = join(root, ".netlify/v1/functions/server");
  const destEntry = join(destDir, "server.mjs");

  if (!existsSync(internalEntry)) {
    if (process.env.VERCEL && existsSync(join(root, ".vercel/output"))) {
      console.log("[netlify] Vercel build — skipping Netlify output.");
      return;
    }
    throw new Error(
      "Netlify function was not generated at .netlify/functions-internal/server/server.mjs",
    );
  }

  await rm(destDir, { recursive: true, force: true });
  await mkdir(dirname(destDir), { recursive: true });
  await cp(internalDir, destDir, { recursive: true });
  const source = await readFile(destEntry, "utf8");
  await writeFile(destEntry, rewriteFunctionEntry(source));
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
