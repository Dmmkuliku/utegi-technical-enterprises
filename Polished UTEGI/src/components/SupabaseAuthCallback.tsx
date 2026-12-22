"use client";

import { useEffect } from "react";
import { getSupabaseBrowserClient } from "@/lib/supabase-browser";

const PASSWORD_SETUP_KEY = "utegi-admin-password-setup";
const AUTH_ERROR_KEY = "utegi-admin-auth-error";

export function SupabaseAuthCallback() {
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const type = query.get("type") ?? fragment.get("type");
    const tokenHash = query.get("token_hash") ?? fragment.get("token_hash");
    const hasCallback = Boolean(
      query.get("code") ||
        tokenHash ||
        fragment.get("access_token") ||
        query.get("error") ||
        fragment.get("error")
    );

    if (!hasCallback) return;

    let active = true;

    async function completeAuthentication() {
      try {
        const errorMessage =
          query.get("error_description") ??
          fragment.get("error_description") ??
          query.get("error") ??
          fragment.get("error");

        if (errorMessage) {
          throw new Error(errorMessage);
        }

        const supabase = getSupabaseBrowserClient();
        let sessionExists = false;

        if (tokenHash && type === "invite") {
          const { data, error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type: "invite",
          });
          if (error) throw error;
          sessionExists = Boolean(data.session);
        } else {
          const { data, error } = await supabase.auth.getSession();
          if (error) throw error;
          sessionExists = Boolean(data.session);
        }

        if (!sessionExists) {
          throw new Error(
            "The invitation link could not be completed. Open the latest invitation email and try again."
          );
        }

        if (type === "invite" || type === "recovery") {
          window.sessionStorage.setItem(PASSWORD_SETUP_KEY, "true");
        }
      } catch (authError) {
        const message =
          authError instanceof Error
            ? authError.message
            : "Authentication could not be completed. Please try the invitation link again.";
        window.sessionStorage.setItem(AUTH_ERROR_KEY, message);
      }

      if (active) window.location.replace("/admin");
    }

    void completeAuthentication();

    return () => {
      active = false;
    };
  }, []);

  return null;
}
