import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type AdminAccess =
  | { client: SupabaseClient }
  | { response: Response };

export async function authorizeAdmin(
  request: Request
): Promise<AdminAccess> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const adminEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);

  if (!url || !anonKey || !serviceRoleKey || adminEmails.length === 0) {
    return {
      response: Response.json(
        {
          error:
            "Admin services are not configured. Set the Supabase keys and ADMIN_EMAILS on the server.",
        },
        { status: 503 }
      ),
    };
  }

  const token = request.headers
    .get("authorization")
    ?.match(/^Bearer\s+(.+)$/i)?.[1];

  if (!token) {
    return {
      response: Response.json({ error: "Sign in is required." }, { status: 401 }),
    };
  }

  const authClient = createClient(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });
  const { data, error } = await authClient.auth.getUser(token);

  if (error || !data.user) {
    return {
      response: Response.json(
        { error: "Your session is invalid or has expired. Please sign in again." },
        { status: 401 }
      ),
    };
  }

  if (!data.user.email || !adminEmails.includes(data.user.email.toLowerCase())) {
    return {
      response: Response.json(
        { error: "This account is not authorized to manage the website." },
        { status: 403 }
      ),
    };
  }

  const client = createClient(url, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      detectSessionInUrl: false,
      persistSession: false,
    },
  });

  return { client };
}
