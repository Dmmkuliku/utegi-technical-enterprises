# UTEGI website hosting package

This folder is the upload-ready Node.js deployment bundle. Create or refresh it
by running `npm ci` and `npm run package:hosting` from `polished-utegi`.

## Requirements

- A web host with Node.js 22 support and a persistent Next.js web process.
- A custom domain registered with a domain registrar. Hosting does not register
  a domain automatically.
- The production Supabase and OpenAI settings listed in `.env.example`.

Static-only hosting (including ordinary PHP-only shared hosting) cannot run the
website's admin portal, news APIs, or Info Desk. On cPanel, use its Node.js
application feature; otherwise choose a Node.js application host or VPS.

## Deploy

1. Upload the contents of this folder to the Node.js app directory on the host.
2. Set the application's startup command to `node server.js`. Use the host's
   assigned `PORT` and bind address; do not hard-code a port.
3. Add the values from `.env.example` in the host's environment-variable
   settings. Never upload `.env.local`, commit real keys, or expose
   `SUPABASE_SERVICE_ROLE_KEY` to the browser.
4. Configure the registered domain's DNS records to the values provided by the
   host, then enable HTTPS in the hosting control panel.
5. In Supabase Authentication → URL Configuration, set the Site URL to the
   production domain and allow redirects for both `https://your-domain/**` and
   `https://www.your-domain/**`. Keep the Vercel redirect until the custom
   domain has been checked.
6. Confirm the news/events database migration has been applied to Supabase.
   The migration is in `polished-utegi/supabase/migrations`.

The admin portal is available at `/admin`. Administrator email addresses must
be listed in `ADMIN_EMAILS` and invited through Supabase Authentication.
