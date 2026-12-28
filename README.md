# Satish Morya portfolio

## Run and publish

Use Node 24 and npm. Install with `npm ci`, run `npx next dev` locally, then `npm run test`, `npm run build` and `node tests/routes.mjs`. Serve dist/ at the domain root with directory indexes enabled. For Cloudflare Pages, set NEXT_PUBLIC_SITE_URL to the deployment origin without a trailing slash before building. Use npm run build and dist as the output directory. Local builds use http://localhost:3000.

## Data and publishing

src/data/content.ts contains the initial public portfolio and route slugs. Without Supabase the exported pages work with these records. The contact page shows GitHub, the admin area is unavailable and no inbox submissions are accepted. Only include public material in the seed and frontend source. Existing project routes are statically generated. New database projects use /projects/view/?id= followed by the record UUID. Add static slugs and rebuild for dedicated indexed URLs. Rebuild to remove historic metadata or embedded seed text. GitHub uses a one-hour client cache and local links on failure.

## Connect Supabase

1. Use a dedicated approved project. Apply supabase/migrations/001_portfolio.sql and 002_seed.sql in order. The content table stores typed JSON documents with publication flags and display order. Settings include profile, résumé, skill list and SEO description. Experience includes education. Project documents include one cover image, category and comma-separated technologies. The first four published projects by display order are featured.
2. Disable public signups. Create an owner in Supabase Auth using its dashboard. From a trusted SQL session, insert the verified UUID with `insert into public.owners(user_id) values ('<owner UUID>');`. Never grant browser roles write access to owners. The server checks auth.uid() through RLS. The admin page shell is static. Only the authorized session can access protected data.
3. Copy .env.example to .env.local. Supply the project URL and publishable key at build time. Never place a service-role key in client code. Rebuild and deploy. Open /admin/login/ and sign in. Test the inbox with a non-sensitive message, check draft visibility from a signed-out browser and confirm owner-only updates before public release.
4. The portfolio bucket serves public files up to 5 MiB. Upload only public PDFs and PNG, JPEG or WebP images. Replacing a URL leaves the old object in storage. Remove superseded objects in the storage console. Use the résumé viewer’s print action for printing.

## Tests

The route check inspects internal references and admin noindex tags. For a disposable local PostgreSQL check install @electric-sql/pglite in a test environment and run node tests/database.mjs from this directory. It simulates auth IDs and storage schema. It does not emulate live Supabase sessions or object transfers. The contact RPC checks field limits, a hidden field, three messages per sender per ten minutes and a global twenty per minute. Review traffic and add abuse controls as needed before expanding access.
