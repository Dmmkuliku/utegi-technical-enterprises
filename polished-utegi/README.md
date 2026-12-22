# UTEGI Website Hosting Package

This package contains the Next.js website, public assets, Supabase migration, and deployment configuration.

## Hosting requirements

This is a server-rendered Next.js application with API routes. Use a host that supports Node.js 20 and long-running Node web services; static-only hosting is not sufficient.

From this folder, install dependencies and build the site:

```bash
npm ci
npm run build
npm run start
```

The included `render.yaml` configures the same build and start commands for Render. If connecting the GitHub repository, set the service's root directory to `Polished UTEGI`.

## Required environment settings

Configure these in the hosting provider's environment settings. Do not commit real credentials or copy `.env.local` into this package.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase publishable key)
- `SUPABASE_SERVICE_ROLE_KEY` (server-only secret; never expose it with a `NEXT_PUBLIC_` name)
- `ADMIN_EMAILS` (comma-separated administrator email addresses)
- `OPENAI_API_KEY` (required for AI chatbot responses)
- `OPENAI_MODEL` (optional; defaults to `gpt-4o-mini`)

See `.env.example` for the expected variable names.

## Supabase setup

1. Apply `supabase/migrations/20260601000000_news_and_media.sql` to the production Supabase project.
2. Create or invite the administrator account in Supabase Authentication.
3. Set `ADMIN_EMAILS` to the administrator's email address.
4. The administrator opens the Supabase invitation email. The website verifies the invitation and prompts them to create an admin password. If the invitation was already used or expired, use **Need to set or reset your password?** on `/admin` to request a new password link.
5. After setup, sign in at `/admin` to manage news, events, and website content.

The admin portal and AI chatbot require their corresponding production environment settings to be configured before they can operate.
