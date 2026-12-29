# Deployment and maintenance

[Live site](https://satish-morya-portfolio-production.up.railway.app/) · [Project overview](../README.md)

## Update the portfolio

1. Edit [content.ts](../src/data/content.ts) for the public profile, experience or projects. The first four entries appear on the homepage. Preserve existing slugs to keep shared links working.
2. Update the [project artwork](../src/components/Preview.tsx) if adding a new cover. Use an approved HTTPS image for screenshots.
3. Run `npm ci` and `npm run check`. Start `npm run dev` to review the mobile menu, light and dark themes, filters and case studies.
4. Push a branch and review the changes before merging. Railway watches `main`. A push to that branch can trigger a deployment immediately.

## Environment

For local configuration, copy [the example](../.env.example) to `.env.local`. On Railway, set variables on the portfolio service. These values are embedded in the client at build time. Rebuild when they change.

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Origin without a trailing slash. Use `https://satish-morya-portfolio-production.up.railway.app` in production. |
| `NEXT_PUBLIC_PORTRAIT` | Optional HTTPS image URL. With no image, the homepage displays the interactive artwork. |
| `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Optional pair for [database mode](supabase.md). Leave both blank for static content. |

## Production

The [Dockerfile](../Dockerfile) uses Node.js 24 to install the locked dependencies, export Next.js pages and check the output. The final Nginx image serves only the static export. Route the Railway domain to port **8080**. The app needs no persistent disk in static mode.

To test the container locally, run these commands from the repository root.

```sh
docker build --build-arg NEXT_PUBLIC_SITE_URL=http://localhost:8080 -t satish-portfolio .
docker run --rm -p 8080:8080 satish-portfolio
```

After a release, open the homepage, a nested project page, and `/sitemap.xml`. Confirm the canonical origin matches the deployed domain. If a build fails, inspect the Railway build logs and reproduce with `npm run check`. If the site stops responding after deployment, check the runtime logs, target port and workspace credits.

## Verification commands

| Command | Scope |
| --- | --- |
| `npm test` | Strict TypeScript validation |
| `npm run test:db` | Local PostgreSQL simulation using PGlite |
| `npm run build` | Export to `dist/` using portable Node.js filesystem operations |
| `npm run test:routes` | Check generated HTML, static references, canonical URLs, robots and sitemap |
| `npm run check` | Run all four steps in order |
