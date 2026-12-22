import { SITE_CONTENT_FIELDS, SITE_CONTENT_KEYS } from "@/data/site-content";
import { authorizeAdmin } from "@/lib/supabase-admin";

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function validateContent(value: unknown): Record<string, string> | Response {
  if (!isRecord(value) || Object.keys(value).length > SITE_CONTENT_FIELDS.length) {
    return Response.json(
      { error: "Provide valid website content fields." },
      { status: 400 }
    );
  }

  const fields = new Map(
    SITE_CONTENT_FIELDS.map((contentField) => [contentField.key, contentField])
  );
  const content: Record<string, string> = {};

  for (const [key, rawValue] of Object.entries(value)) {
    const field = fields.get(key);
    if (!SITE_CONTENT_KEYS.has(key) || !field || typeof rawValue !== "string") {
      return Response.json(
        { error: `The content field “${key}” is not editable.` },
        { status: 400 }
      );
    }

    const text = rawValue.trim();
    const maxLength = field.kind === "textarea" ? 10_000 : 1_000;
    if (text.length > maxLength) {
      return Response.json(
        { error: `${field.label} must be ${maxLength} characters or fewer.` },
        { status: 400 }
      );
    }

    if (field.kind === "image" && text) {
      if (text.startsWith("/") && !text.startsWith("//") && !text.includes("..")) {
        content[key] = text;
        continue;
      }

      try {
        const url = new URL(text);
        if (url.protocol !== "https:" && url.protocol !== "http:") {
          throw new Error("Unsupported protocol");
        }
        content[key] = url.toString();
      } catch {
        return Response.json(
          { error: `${field.label} must be a valid HTTP or HTTPS image URL.` },
          { status: 400 }
        );
      }
    } else {
      content[key] = text;
    }
  }

  return content;
}

export async function GET(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  const { data, error } = await access.client
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .maybeSingle();

  if (error) {
    return Response.json(
      { error: "Could not load editable site content." },
      { status: 500 }
    );
  }

  return Response.json({
    content: isRecord(data?.content) ? data.content : {},
  });
}

export async function PUT(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The request body must be valid JSON." }, { status: 400 });
  }

  if (!isRecord(payload) || !("content" in payload)) {
    return Response.json(
      { error: "The request must include a content object." },
      { status: 400 }
    );
  }

  const validated = validateContent(payload.content);
  if (validated instanceof Response) return validated;

  const { data: current, error: readError } = await access.client
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .maybeSingle();

  if (readError) {
    return Response.json(
      { error: "Could not read the current site content." },
      { status: 500 }
    );
  }

  const mergedContent = {
    ...(isRecord(current?.content) ? current.content : {}),
    ...validated,
  };
  const { error: saveError } = await access.client
    .from("site_content")
    .upsert(
      { id: "main", content: mergedContent, updated_at: new Date().toISOString() },
      { onConflict: "id" }
    );

  if (saveError) {
    return Response.json(
      { error: "Could not save editable site content." },
      { status: 500 }
    );
  }

  return Response.json({ content: mergedContent });
}
