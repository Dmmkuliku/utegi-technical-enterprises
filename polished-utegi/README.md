# UTEGI Website

The source for the UTEGI TECHNICAL ENTREPRISES (INTL) LTD website.

## Hosting requirements

This is a server-rendered Next.js application with API routes. Use a host that supports Node.js 22 and long-running Node web services; static-only hosting is not sufficient.

For Vercel or Render, point the service root directory at `polished-utegi`.

To create an upload-ready Node.js package, run:

```bash
npm ci
npm run package:hosting
```

The generated files are placed in the repository's `hosting-package` folder. See its `README.md` for deployment and custom-domain instructions.

## Required environment settings

Configure these in the hosting provider's environment settings. Do not commit real credentials or copy `.env.local` into this package.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase publishable key)
- `SUPABASE_SERVICE_ROLE_KEY` (server-only secret; never expose it with a `NEXT_PUBLIC_` name)
- `ADMIN_EMAILS` (comma-separated administrator email addresses)
- `OPENAI_API_KEY` (required for Utegi Info Desk responses)
- `OPENAI_MODEL` (optional; defaults to `gpt-4o-mini`)

See `.env.example` for the expected variable names.

## Supabase setup

1. Apply `supabase/migrations/20260601000000_news_and_media.sql` to the production Supabase project.
2. Create or invite the administrator account in Supabase Authentication.
3. Set `ADMIN_EMAILS` to the administrator's email address.
4. The administrator opens the Supabase invitation email. The website verifies the invitation and prompts them to create an admin password. If the invitation was already used or expired, use **Need to set or reset your password?** on `/admin` to request a new password link.
5. After setup, sign in at `/admin` to manage news, events, and website content.

The admin portal and Utegi Info Desk require their corresponding production environment settings to be configured before they can operate.
