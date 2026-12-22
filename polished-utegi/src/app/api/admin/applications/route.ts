import { authorizeAdmin } from "@/lib/supabase-admin";

export async function GET(request: Request) {
  const access = await authorizeAdmin(request);
  if ("response" in access) return access.response;

  const { data, error } = await access.client
    .from("job_applications")
    .select("id,position_title,full_name,email,phone,resume_url,cover_letter,created_at")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) {
    console.error("Could not load career applications:", error);
    return Response.json(
      { error: "Could not load career applications." },
      { status: 500 }
    );
  }
  return Response.json({ applications: data });
}
