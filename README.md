# Dookoła Koła

A responsive website for a university student science club, featuring an events calendar, a complaints and ideas inbox, a gallery, and a mini blog.

## GitHub Pages

1. Commit and push the files to the `main` branch.
2. In the repository settings, select **Settings → Pages**.
3. In the **Build and deployment** section, set the source to **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder.

The website is static and does not require a build process or additional dependencies.

## Supabase

The events calendar and suggestions form can use Supabase:

1. In the Supabase SQL Editor, run `sql/supabase.sql`, then `sql/supabase_seed.sql`.
2. Set your project's URL and public anon/publishable key in `js/supabaseConfig.js`.
   Never put a `service_role` key in this browser app.
3. Serve the project over HTTP, then open the page. If Supabase is not configured
   or the events request fails, the calendar keeps its built-in example events.

The SQL enables row-level security: events are publicly readable and suggestions
can be submitted but not read through the public API. The seed script is safe to
run repeatedly and inserts example events.
