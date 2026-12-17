const respond = (status, accepted = false) =>
  Response.json(
    { accepted },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export function validate(v) {
  if (
    !v ||
    typeof v !== "object" ||
    v.companyFax ||
    v.privacy !== true ||
    !Array.isArray(v.services) ||
    !v.services.length ||
    v.services.length > 4 ||
    !v.services.every((s) =>
      [
        "web-development",
        "custom-software",
        "brand-identity",
        "digital-advertising",
      ].includes(s),
    )
  )
    return false;
  const limits = {
    description: 2000,
    objectives: 2000,
    website: 250,
    timeline: 250,
    name: 250,
    company: 250,
    email: 250,
    phone: 250,
    notes: 2000,
  };
  if (
    !Object.entries(limits).every(
      ([k, max]) => typeof v[k] === "string" && v[k].length <= max,
    )
  )
    return false;
  return (
    ["description", "objectives", "timeline", "name"].every((k) =>
      v[k].trim(),
    ) &&
    /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v.email) &&
    (!v.website || /^https?:\/\/[^\s]+$/i.test(v.website))
  );
}
export async function handle(request, env, send = fetch) {
  if (new URL(request.url).pathname !== "/api/quote")
    return env.ASSETS.fetch(request);
  if (request.method !== "POST") return respond(405);
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return respond(403);
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return respond(415);
  try {
    const rate = await env.QUOTE_LIMIT.limit({
      key: request.headers.get("cf-connecting-ip") || "local",
    });
    if (!rate.success) return respond(429);
    const reader = request.body?.getReader();
    if (!reader) return respond(400);
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 32768) {
        await reader.cancel();
        return respond(413);
      }
      chunks.push(value);
    }
    let v;
    try {
      v = JSON.parse(await new Blob(chunks).text());
    } catch {
      return respond(400);
    }
    if (!validate(v)) return respond(422);
    if (!env.RESEND_API_KEY || !env.QUOTE_FROM || !env.QUOTE_TO)
      return respond(503);
    const text = [
      "services",
      "description",
      "objectives",
      "website",
      "timeline",
      "name",
      "company",
      "email",
      "phone",
      "notes",
    ]
      .map((k) => k.toUpperCase() + "\n" + (v[k] || "—"))
      .join("\n\n");
    const result = await send("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + env.RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.QUOTE_FROM,
        to: [env.QUOTE_TO],
        reply_to: v.email,
        subject: "Nexuel project inquiry",
        text,
      }),
    });
    if (!result.ok || !(await result.json()).id) return respond(502);
    return respond(200, true);
  } catch {
    return respond(503);
  }
}
const worker = { fetch: (request, env) => handle(request, env) };
export default worker;
