# UTEGI Website

The source for the UTEGI TECHNICAL ENTERPRISES (INTL) LTD website.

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
- `RESEND_API_KEY` and `RESEND_FROM_EMAIL` (optional; enable email alerts through a verified Resend sender)
- `INQUIRY_NOTIFICATION_EMAIL` (optional; defaults to the company info address)
- `CAREERS_NOTIFICATION_EMAIL` (optional; defaults to the company HR address)

See `.env.example` for the expected variable names.

## Supabase setup

1. Apply both migrations in order: `supabase/migrations/20260601000000_news_and_media.sql`, then `supabase/migrations/20260602000000_cms_inquiries_jobs.sql`.
2. Create or invite the administrator account in Supabase Authentication.
3. Set `ADMIN_EMAILS` to the administrator's email address.
4. The administrator opens the Supabase invitation email. The website verifies the invitation and prompts them to create an admin password. If the invitation was already used or expired, use **Need to set or reset your password?** on `/admin` to request a new password link.
5. After setup, sign in at `/admin` to manage news/events, careers openings, inquiry statuses and exports, applications, site content, and contact/social settings.

Quote requests and career applications are stored in Supabase and are visible in the admin portal. The public forms include server-side validation, a honeypot, a database-backed limit of five submissions per IP hash per 15 minutes, and idempotency tokens. Email notifications are optional; add the Resend settings above and use a sender address verified by Resend. If notifications are not configured, submissions remain available in the admin inbox but no email alert is sent.

For Vercel, set the project **Root Directory** to `polished-utegi`, add the production environment variables for Preview and Production as appropriate, deploy to a preview first, and verify the preview build, forms, and Supabase admin login before promoting it. Do not copy `.env.local` into Git or the hosting package.

The admin portal and Utegi Info Desk require their corresponding production environment settings to be configured before they can operate. Customer inquiries and applications contain personal data; configure database access, retention, and access controls according to the company’s privacy requirements.
