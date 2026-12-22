import { authorizeAdmin } from "@/lib/supabase-admin";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function parseJob(value: unknown) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { response: Response.json({ error: "Provide a job opening." }, { status: 400 }) };
  }
  const input = value as Record<string, unknown>;
  const title = typeof input.title === "string" ? input.title.trim() : "";
  const slug = typeof input.slug === "string" ? input.slug.trim() : "";
  const summary = typeof input.summary === "string" ? input.summary.trim() : "";
  const requirements =
    typeof input.requirements === "string" ? input.requirements.trim() : "";
  const location =
    typeof input.location === "string" ? input.location.trim() : "Dar es Salaam, Tanzania";
  const deadline =
    typeof input.application_deadline === "string"
      ? input.application_deadline.trim()
      : "";
  const status = input.status === "Open" ? "Open" : input.status === "Closed" ? "Closed" : "";
  const id = typeof input.id === "string" ? input.id : "";

  if (
    !title ||
    title.length > 180 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
    slug.length > 180 ||
    !summary ||
    summary.length > 1000 ||
    requirements.length > 5000 ||
    !location ||
    location.length > 180 ||
    !status ||
    (id && !UUID_PATTERN.test(id)) ||
    (deadline &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(deadline) ||
        Number.isNaN(new Date(`${deadline}T00:00:00Z`).getTime()) ||
        new Date(`${deadline}T00:00:00Z`).toISOString().slice(0, 10) !== deadline))
  ) {
    return {
      response: Response.json(
        { error: "Check the job title, slug, summary, requirements, location, status, and deadline." },
        { status: 400 }
      ),
    };
  }

  return {
    job: {
      ...(id ? { id } : {}),
      title,
      slug,
      summary,
      requirements,
      location,
      application_deadline: deadline || null,
      status,
    },
  };
}

export async function GET(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  const { data, error } = await access.client
    .from("career_jobs")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("Could not load career jobs:", error);
    return Response.json({ error: "Could not load career listings." }, { status: 500 });
  }
  return Response.json({ jobs: data });
}

export async function POST(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "The request body must be valid JSON." }, { status: 400 });
  }
  const parsed = parseJob(input);
  if ("response" in parsed) return parsed.response;

  const { data, error } = await access.client
    .from("career_jobs")
    .upsert(parsed.job, { onConflict: "id" })
    .select("*")
    .single();
  if (error) {
    console.error("Could not save career listing:", error);
    return Response.json(
      { error: "Could not save this listing. Check that its slug is unique." },
      { status: 500 }
    );
  }
  return Response.json({ job: data });
}

export async function DELETE(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!UUID_PATTERN.test(id)) {
    return Response.json({ error: "A valid job ID is required." }, { status: 400 });
  }

  const { error } = await access.client.from("career_jobs").delete().eq("id", id);
  if (error) {
    console.error("Could not delete career listing:", error);
    return Response.json({ error: "Could not delete this listing." }, { status: 500 });
  }
  return Response.json({ success: true });
}
