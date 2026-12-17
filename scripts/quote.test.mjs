import test from "node:test";
import assert from "node:assert/strict";
import { handle } from "../worker/index.mjs";
const data = {
  services: ["web-development"],
  description: "Test project",
  objectives: "Review",
  website: "",
  timeline: "Next month",
  name: "Test",
  company: "",
  email: "tester@example.com",
  phone: "",
  notes: "",
  privacy: true,
  companyFax: "",
};
const env = {
  QUOTE_LIMIT: { limit: async () => ({ success: true }) },
  QUOTE_TO: "test@example.com",
  QUOTE_FROM: "site@example.com",
  RESEND_API_KEY: "local-placeholder",
};
async function submit(
  body,
  bindings = env,
  send = async () => Response.json({ id: "test-only" }),
) {
  return handle(
    new Request("https://preview.test/api/quote", {
      method: "POST",
      headers: {
        origin: "https://preview.test",
        "content-type": "application/json",
      },
      body: JSON.stringify(body),
    }),
    bindings,
    send,
  );
}
test("acceptance requires provider confirmation", async () => {
  assert.equal((await submit(data)).status, 200);
  assert.equal(
    (await submit(data, env, async () => Response.json({}))).status,
    502,
  );
  assert.equal((await submit(data, { ...env, QUOTE_TO: "" })).status, 503);
});
test("validation and abuse limits", async () => {
  for (const change of [
    { email: "bad" },
    { privacy: false },
    { companyFax: "bot" },
    { services: [] },
    { description: "" },
  ])
    assert.equal((await submit({ ...data, ...change })).status, 422);
  assert.equal(
    (await submit({ ...data, notes: "x".repeat(34000) })).status,
    413,
  );
  assert.equal(
    (
      await submit(data, {
        ...env,
        QUOTE_LIMIT: { limit: async () => ({ success: false }) },
      })
    ).status,
    429,
  );
});
