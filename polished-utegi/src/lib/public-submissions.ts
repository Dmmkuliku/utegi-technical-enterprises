import { createHmac } from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export function getSubmissionClient():
  | { client: SupabaseClient; key: string }
  | { response: Response } {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return {
      response: Response.json(
        { error: "Form submissions are not configured. Please contact the company directly." },
        { status: 503 }
      ),
    };
  }

  return {
    key,
    client: createClient(url, key, {
      auth: {
        autoRefreshToken: false,
        detectSessionInUrl: false,
        persistSession: false,
      },
    }),
  };
}

export async function checkSubmissionRateLimit(
  request: Request,
  client: SupabaseClient,
  key: string
) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",").pop()?.trim() || "unavailable";
  const ipHash = createHmac("sha256", key).update(clientIp).digest("hex");
  const { data, error } = await client.rpc("allow_public_submission", {
    p_ip_hash: ipHash,
  });

  if (error) {
    console.error("Could not check the public submission rate limit:", error);
    return { allowed: false, unavailable: true };
  }

  return { allowed: data === true, unavailable: false };
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function cleanText(value: unknown, maximum: number) {
  return typeof value === "string" ? value.trim().slice(0, maximum) : "";
}

export function isHoneypotFilled(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}
