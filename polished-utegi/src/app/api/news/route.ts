import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return Response.json(
      { error: "News publishing is not configured yet." },
      { status: 503 }
    );
  }

  const supabase = createClient(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
  const { data, error } = await supabase
    .from("news_events")
    .select("id,title,slug,summary,body,image_url,published_at,category,event_date,event_location")
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  if (error) {
    return Response.json(
      { error: "News and events could not be loaded." },
      { status: 500 }
    );
  }

  return Response.json({ items: data });
}
