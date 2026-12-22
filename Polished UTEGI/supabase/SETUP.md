# Admin portal and chatbot setup

## Supabase

1. Create a Supabase project and run `supabase/migrations/20260601000000_news_and_media.sql` in its SQL editor.
2. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in the deployment environment. Keep the service-role key private.
3. Create the first admin user in Supabase Authentication, then set `ADMIN_EMAILS` to that account's email. Multiple administrator emails can be comma-separated.
4. Deploy the site. Administrators sign in at `/admin`; only emails listed in `ADMIN_EMAILS` can access the content-management API.

The admin portal manages published/draft news and events, plus editable content and images for the brand, Home, About Us, Services, Contact, Careers, News & Events, and footer sections. Uploaded images use the public `site-media` bucket. Public news queries only return published entries.

## Chatbot

Set `OPENAI_API_KEY` in the server deployment environment. `OPENAI_MODEL` is optional and defaults to `gpt-4o-mini`. The key is used only by the server API route and must never be exposed as a `NEXT_PUBLIC_` variable.

The assistant is prompted with the company's approved profile and service data. When it cannot verify an answer or the AI service is unavailable, it directs visitors to the company contact page.

## Seasonal mascot

The mascot changes outfits for fixed-date Tanzanian public holidays, Easter, Christmas, Eid dates estimated with the browser's Islamic calendar, and Customer Service Week. Lunar holiday dates can vary with local moon-sighting announcements.
