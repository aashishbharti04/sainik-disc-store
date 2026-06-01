# ☁️ Deployment

Sainik Disc Store is a standard Next.js 16 app and runs anywhere Next does.
**Vercel** is the smoothest path, but any Node host (Render, Railway, Fly.io, a
container) works too. The only production change you'll make is pointing it at a
**hosted database** instead of the local SQLite file.

## 1. Choose a production database

SQLite is perfect for local development but isn't a good fit for most serverless/
multi-instance production hosts. Switch the Prisma provider to **PostgreSQL**
(recommended) or MySQL — **no application code changes are needed**, only the
schema's datasource and your `DATABASE_URL`.

In [`prisma/schema.prisma`](../prisma/schema.prisma):

```prisma
datasource db {
  provider = "postgresql"   // was: "sqlite"
  url      = env("DATABASE_URL")
}
```

Then set `DATABASE_URL` to your hosted connection string (Neon, Supabase, Vercel
Postgres, RDS, PlanetScale for MySQL, etc.).

## 2. Environment variables

Set these in your host's dashboard (validated at startup by
[`src/lib/env.ts`](../src/lib/env.ts)):

| Variable | Required | Notes |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | Your production connection string |
| `SESSION_SECRET` | ✅ | **Long & random**, ≥ 32 chars. Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `NEXT_PUBLIC_SITE_URL` | recommended | Public URL (e.g. `https://store.example.com`) used for canonical/OG tags and the sitemap |

Never reuse the development `SESSION_SECRET` in production — rotating it instantly
invalidates all existing sessions.

## 3. Apply the schema to the production database

`npm run build` runs `prisma generate` automatically, but you still need to
create the tables in your production database. Either:

```bash
# Simple (no migration history):
npx prisma db push

# Or, with migrations (recommended for real deployments):
npx prisma migrate deploy
```

Run this against the production `DATABASE_URL` as part of your release step.
**Do not** run the development seed in production unless you actually want the
demo `admin/admin123` account — create real accounts via the sign-up flow
instead, or seed an admin with a strong password.

## 4. Build & start

```bash
npm run build      # prisma generate + next build
npm run start      # serves the production build
```

## Deploying to Vercel

1. Push the repo to GitHub and **Import Project** in Vercel.
2. Add the environment variables from step 2 in **Project → Settings →
   Environment Variables**.
3. Add the schema step to your build. Either set the **Build Command** to
   `prisma migrate deploy && next build`, or run the migration as a separate
   release step against your database.
4. Deploy. Vercel auto-detects Next.js; no extra config needed.

The security headers and CSP in [`next.config.ts`](../next.config.ts) (including
`upgrade-insecure-requests` and HSTS, which only switch on outside development)
apply automatically in production.

## Go-live checklist

- [ ] `provider` switched to Postgres/MySQL and `DATABASE_URL` set
- [ ] `SESSION_SECRET` is long, random and **not** the dev value
- [ ] `NEXT_PUBLIC_SITE_URL` set to the real domain
- [ ] Schema applied to the production DB (`migrate deploy` / `db push`)
- [ ] `npm run lint && npm run typecheck && npm test && npm run build` all green
- [ ] Served over HTTPS (so the `secure` session cookie and HSTS work)
- [ ] Verified login, catalog, inventory and order flows on the deployed URL

## Notes

- **Sessions** are stateless JWTs in an httpOnly cookie — there's no session store
  to provision; just keep `SESSION_SECRET` stable and secret.
- **Connection pooling**: on serverless Postgres, use a pooled connection string
  (e.g. PgBouncer / Neon pooler) to avoid exhausting connections.
- **Scaling**: the app is stateless apart from the database, so it scales
  horizontally without extra work.
