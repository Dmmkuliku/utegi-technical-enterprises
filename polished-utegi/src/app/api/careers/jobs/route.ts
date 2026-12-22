import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return Response.json(
      { error: "Career listings are not configured yet." },
      { status: 503 }
    );
  }

  const client = createClient(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
  const { data, error } = await client
    .from("career_jobs")
    .select("id,title,slug,summary,requirements,location,application_deadline")
    .eq("status", "Open")
    .or(`application_deadline.is.null,application_deadline.gte.${new Date().toISOString().slice(0, 10)}`)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Could not load open career listings:", error);
    return Response.json(
      { error: "Career listings could not be loaded." },
      { status: 500 }
    );
  }

  return Response.json({ jobs: data });
}
