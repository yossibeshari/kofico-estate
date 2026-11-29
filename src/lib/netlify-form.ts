/**
 * Posts a form in the shape Netlify Forms expects.
 *
 * The static detector is `public/netlify-forms.html`, copied into the
 * publish directory at build time. Submissions go to that file, not `/`:
 * the SSR function owns `/*`, and Netlify does not store a submission
 * whose POST is handled by a function. The function config excludes
 * `/netlify-forms.html` so the static file receives the post.
 *
 * On a host that is not Netlify, the request may fail. Callers should
 * show a phone / email fallback instead of pretending the lead was stored.
 */
export const NETLIFY_FORM_PATH = "/netlify-forms.html";

export async function postNetlifyForm(
  form: HTMLFormElement,
): Promise<"ok" | "error"> {
  const data = new FormData(form);
  if (String(data.get("bot-field") || "").trim() !== "") return "ok";

  const body = new URLSearchParams();
  data.forEach((value, key) => {
    if (typeof value === "string") body.append(key, value);
  });

  try {
    const response = await fetch(NETLIFY_FORM_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    return response.ok ? "ok" : "error";
  } catch {
    return "error";
  }
}
