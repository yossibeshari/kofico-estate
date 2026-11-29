/**
 * Posts a form in the shape Netlify Forms expects.
 *
 * Netlify reads `application/x-www-form-urlencoded` bodies sent to `/`
 * when the form name matches a form it detected at deploy time.
 * The static detector lives in `public/netlify-forms.html`.
 *
 * On a host that is not Netlify, the request may fail. Callers should
 * show a phone / email fallback instead of pretending the lead was stored.
 */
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
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    return response.ok ? "ok" : "error";
  } catch {
    return "error";
  }
}
