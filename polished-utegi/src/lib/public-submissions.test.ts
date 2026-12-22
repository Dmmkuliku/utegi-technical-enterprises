import assert from "node:assert/strict";
import { test } from "node:test";
import { POST as submitInquiry } from "@/app/api/inquiries/route";
import { POST as applyForJob } from "@/app/api/careers/apply/route";

function jsonRequest(path: string, value: unknown) {
  return new Request(`http://localhost${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(value),
  });
}

test("inquiry route rejects unsupported service values", async () => {
  const response = await submitInquiry(
    jsonRequest("/api/inquiries", {
      fullName: "Example User",
      email: "example@example.com",
      phone: "+255 712 345 678",
      service: "unexpected-service",
      message: "Please contact me.",
      submissionToken: "00000000-0000-4000-8000-000000000001",
    })
  );

  assert.equal(response.status, 400);
});

test("inquiry route rejects a filled honeypot", async () => {
  const response = await submitInquiry(
    jsonRequest("/api/inquiries", { website: "bot-filled" })
  );

  assert.equal(response.status, 400);
});

test("career application route rejects missing required fields", async () => {
  const response = await applyForJob(
    jsonRequest("/api/careers/apply", { fullName: "Example User" })
  );

  assert.equal(response.status, 400);
});

test("valid inquiry is not reported accepted without submission storage", async () => {
  const names = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
  ] as const;
  const previous = names.map((name) => process.env[name]);
  names.forEach((name) => delete process.env[name]);

  try {
    const response = await submitInquiry(
      jsonRequest("/api/inquiries", {
        fullName: "Example User",
        email: "example@example.com",
        phone: "+255 712 345 678",
        service: "freight-forwarding",
        message: "Please contact me.",
        submissionToken: "00000000-0000-4000-8000-000000000002",
      })
    );

    assert.equal(response.status, 503);
  } finally {
    names.forEach((name, index) => {
      if (previous[index] === undefined) delete process.env[name];
      else process.env[name] = previous[index];
    });
  }
});
