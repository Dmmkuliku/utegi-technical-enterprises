import { authorizeAdmin } from "@/lib/supabase-admin";

interface NewsPayload {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  body: string;
  image_url: string | null;
  published_at: string;
  is_published: boolean;
  category: "Company News" | "Industry Updates" | "Upcoming Events" | "Press Release";
  event_date: string | null;
  event_location: string | null;
}

const NEWS_CATEGORIES = [
  "Company News",
  "Industry Updates",
  "Upcoming Events",
  "Press Release",
] as const;

function parseNewsPayload(value: unknown): NewsPayload | Response {
  if (!value || typeof value !== "object") {
    return Response.json({ error: "A news item is required." }, { status: 400 });
  }

  const input = value as Record<string, unknown>;
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const slug = typeof input.slug === "string" ? input.slug.trim() : "";
  const summary = typeof input.summary === "string" ? input.summary.trim() : "";
  const body = typeof input.body === "string" ? input.body.trim() : "";
  const imageUrl =
    typeof input.image_url === "string" ? input.image_url.trim() : "";
  const publishedAt =
    typeof input.published_at === "string" ? input.published_at : "";
  const isPublished = input.is_published === true;
  const category =
    typeof input.category === "string" &&
    NEWS_CATEGORIES.includes(input.category as (typeof NEWS_CATEGORIES)[number])
      ? input.category
      : "";
  const eventDate =
    typeof input.event_date === "string" ? input.event_date.trim() : "";
  const eventLocation =
    typeof input.event_location === "string" ? input.event_location.trim() : "";

  if (
    !title ||
    title.length > 180 ||
    !summary ||
    summary.length > 600 ||
    body.length > 8000 ||
    !category ||
    eventLocation.length > 180 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
    slug.length > 180
  ) {
    return Response.json(
      {
        error:
          "Provide a title, summary, and lowercase hyphenated slug. Text limits: title 180, summary 600, body 8000 characters.",
      },
      { status: 400 }
    );
  }

  if (
    eventDate &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) ||
      Number.isNaN(new Date(`${eventDate}T00:00:00Z`).getTime()) ||
      new Date(`${eventDate}T00:00:00Z`).toISOString().slice(0, 10) !== eventDate)
  ) {
    return Response.json({ error: "Provide a valid event date." }, { status: 400 });
  }

  const date = new Date(publishedAt);
  if (!publishedAt || Number.isNaN(date.getTime())) {
    return Response.json(
      { error: "Provide a valid publication date." },
      { status: 400 }
    );
  }

  let normalizedImageUrl: string | null = null;
  if (imageUrl) {
    try {
      const parsed = new URL(imageUrl);
      if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
        throw new Error("Unsupported protocol");
      }
      normalizedImageUrl = parsed.toString();
    } catch {
      return Response.json(
        { error: "The image URL must be a valid HTTP or HTTPS URL." },
        { status: 400 }
      );
    }
  }

  if (
    input.id !== undefined &&
    (typeof input.id !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        input.id
      ))
  ) {
    return Response.json({ error: "The news item ID is invalid." }, { status: 400 });
  }

  return {
    ...(typeof input.id === "string" ? { id: input.id } : {}),
    title,
    slug,
    summary,
    body,
    image_url: normalizedImageUrl,
    published_at: date.toISOString(),
    is_published: isPublished,
    category: category as NewsPayload["category"],
    event_date: eventDate || null,
    event_location: eventLocation || null,
  };
}

export async function GET(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  const { data, error } = await access.client
    .from("news_events")
    .select("*")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Could not load admin news and events:", error);
    return Response.json(
      { error: "Could not load news and events from Supabase." },
      { status: 500 }
    );
  }

  return Response.json({ items: data });
}

export async function POST(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "The request body must be valid JSON." }, { status: 400 });
  }

  const parsed = parseNewsPayload(payload);
  if (parsed instanceof Response) return parsed;

  const { data, error } = await access.client
    .from("news_events")
    .upsert(
      { ...parsed, updated_at: new Date().toISOString() },
      { onConflict: "id" }
    )
    .select("*")
    .single();

  if (error) {
    console.error("Could not save admin news and events:", error);
    return Response.json(
      { error: "Could not save this news item. Check that its slug is unique." },
      { status: 500 }
    );
  }

  return Response.json({ item: data });
}

export async function DELETE(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  const id = new URL(request.url).searchParams.get("id");
  if (
    !id ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      id
    )
  ) {
    return Response.json({ error: "A valid news item ID is required." }, { status: 400 });
  }

  const { error } = await access.client.from("news_events").delete().eq("id", id);
  if (error) {
    console.error("Could not delete admin news and events:", error);
    return Response.json(
      { error: "Could not delete this news item." },
      { status: 500 }
    );
  }

  return Response.json({ success: true });
}
