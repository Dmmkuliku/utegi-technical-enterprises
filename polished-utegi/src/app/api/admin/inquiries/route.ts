import { authorizeAdmin } from "@/lib/supabase-admin";

const STATUSES = ["New", "In Progress", "Quoted", "Closed"] as const;

function csvCell(value: unknown) {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[\s]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  if (status && status !== "All" && !STATUSES.includes(status as (typeof STATUSES)[number])) {
    return Response.json({ error: "The inquiry status filter is invalid." }, { status: 400 });
  }

  let query = access.client
    .from("site_inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1000);
  if (status && status !== "All") query = query.eq("status", status);

  const { data, error } = await query;
  if (error) {
    console.error("Could not load customer inquiries:", error);
    return Response.json(
      { error: "Could not load customer inquiries." },
      { status: 500 }
    );
  }

  if (url.searchParams.get("format") === "csv") {
    const columns = [
      "created_at",
      "form_type",
      "status",
      "full_name",
      "company",
      "email",
      "phone",
      "service",
      "transport_mode",
      "route",
      "message",
    ];
    const rows = [
      columns.join(","),
      ...(data ?? []).map((item) =>
        columns.map((column) => csvCell(item[column as keyof typeof item])).join(",")
      ),
    ];
    return new Response(rows.join("\r\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="utegi-inquiries.csv"',
        "Cache-Control": "no-store",
      },
    });
  }

  return Response.json({ inquiries: data });
}

export async function PATCH(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: "Provide a valid update." }, { status: 400 });
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return Response.json({ error: "Provide a valid update." }, { status: 400 });
  }
  const body = input as Record<string, unknown>;
  const id = typeof body.id === "string" ? body.id : "";
  const status = typeof body.status === "string" ? body.status : "";
  if (
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id) ||
    !STATUSES.includes(status as (typeof STATUSES)[number])
  ) {
    return Response.json({ error: "Provide a valid inquiry ID and status." }, { status: 400 });
  }

  const { data, error } = await access.client
    .from("site_inquiries")
    .update({ status })
    .eq("id", id)
    .select("id,status")
    .maybeSingle();
  if (error) {
    console.error("Could not update inquiry status:", error);
    return Response.json(
      { error: "Could not update this inquiry." },
      { status: 500 }
    );
  }
  if (!data) {
    return Response.json({ error: "This inquiry no longer exists." }, { status: 404 });
  }
  return Response.json({ inquiry: data });
}
