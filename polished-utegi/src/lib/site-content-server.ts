import { createClient } from "@supabase/supabase-js";
import { SITE_CONTENT_KEYS } from "@/data/site-content";

export async function getEditableSiteContent(): Promise<Record<string, string>> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) return {};

  const supabase = createClient(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
  const { data, error } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", "main")
    .maybeSingle();

  if (error) {
    throw new Error("Editable company information could not be loaded.");
  }

  if (!data?.content || typeof data.content !== "object") return {};

  return Object.fromEntries(
    Object.entries(data.content).filter(
      ([key, value]) => SITE_CONTENT_KEYS.has(key) && typeof value === "string"
    )
  ) as Record<string, string>;
}
