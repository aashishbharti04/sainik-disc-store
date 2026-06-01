# 🏛️ Architecture

How Sainik Disc Store is put together, and the reasoning behind the main
decisions. For a file-by-file map see [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md);
for the action-level contract see [API.md](./API.md).

## At a glance

```
Browser
  │  request a route  ▲  HTML + RSC payload
  ▼                   │
┌─────────────────────────────────────────────────────────────┐
│ Next.js App Router (src/app)                                  │
│   • Server Components read data with Prisma directly          │
│   • Client Components render forms & interactive UI           │
└───────────────┬───────────────────────────────▲──────────────┘
                │  form submit / action call      │  FormState
                ▼                                  │
┌─────────────────────────────────────────────────────────────┐
│ Server Actions (src/server/actions)                           │
│   1. getCurrentUser()        ── authenticate                  │
│   2. zodSchema.safeParse()   ── validate                      │
│   3. isOwnerOrAdmin()        ── authorize (mutations)         │
│   4. prisma.*.create/update  ── persist                       │
│   5. revalidatePath()        ── refresh affected routes       │
└───────────────┬───────────────────────────────────────────────┘
                ▼
┌──────────────────────────┐      ┌──────────────────────────┐
│ Auth (src/lib/auth)       │      │ Prisma Client (src/lib)   │
│  session · password · dal │      │  → SQLite (dev) / Postgres │
└──────────────────────────┘      └──────────────────────────┘
```

The guiding principle: **the server is the only trusted boundary.** Every
mutation re-authenticates, re-validates and re-authorizes on the server — the
client UI is a convenience, never the gatekeeper.

## Layers

### 1. Routes & pages — `src/app`

The App Router. Pages are **React Server Components** by default; they read data
straight from Prisma (e.g. `prisma.cd.findMany(...)`) with no API layer in
between. This keeps reads fast and colocated with the page that needs them.

- `(auth)/` — a [route group](https://nextjs.org/docs/app/building-your-application/routing/route-groups)
  for `login` and `signup`. The parentheses mean it adds no URL segment but lets
  those pages share a minimal, header-less layout.
- `cds/`, `dvds/`, `orders/`, `dashboard/`, `careers/` — the feature routes. Each
  list route has a `loading.tsx` that renders skeletons while the server renders.
- SEO/PWA endpoints live as code: `sitemap.ts`, `robots.ts`, `manifest.ts`,
  `opengraph-image.tsx`.
- `error.tsx` and `not-found.tsx` provide friendly error/404 boundaries.

Interactive pieces (forms, the theme toggle, the mobile nav) are **Client
Components** (`"use client"`) kept as small as possible and composed into the
server-rendered pages.

### 2. Mutations — Server Actions (`src/server/actions`)

All writes go through `"use server"` actions: `auth.ts`, `cds.ts`, `dvds.ts`,
`orders.ts`. Every action follows the same disciplined pipeline:

1. **Authenticate** — `getCurrentUser()`; bail early if not signed in.
2. **Validate** — parse the `FormData` with the matching Zod schema. HTML forms
   submit strings, so numeric fields use `z.coerce`.
3. **Authorize** (mutations on existing rows) — `isOwnerOrAdmin(user, ownerId)`
   so one user can't edit/delete another's records by guessing an `id`.
4. **Persist** — a single Prisma call, wrapped in `try/catch` so a database error
   becomes a friendly message instead of a crash.
5. **Revalidate** — `revalidatePath()` for every affected route so the UI
   reflects the change immediately.

Form-facing actions return a shared [`FormState`](../src/lib/form.ts)
(`status` + optional `message` / `errors` / `values`), consumed on the client
with React's `useActionState`. This makes every form behave identically: a banner
for `message`, inline text for `errors[field]`, and repopulated inputs from
`values` (passwords are deliberately stripped before echoing back).

### 3. Authentication & authorization — `src/lib/auth`

- **`password.ts`** — bcrypt hashing/verification (via `bcryptjs`, pure JS so it
  needs no native build step).
- **`session.ts`** — a signed **JWT** (HS256, `jose`) stored in an **httpOnly**,
  `sameSite=lax` cookie, `secure` in production, 7-day expiry. The cookie holds
  only the user id; everything else is looked up fresh.
- **`dal.ts`** — the data-access layer for the current user:
  - `getCurrentUser()` — wrapped in React `cache()` so repeated calls in one
    render hit the database only once. Returns `null` when logged out.
  - `requireUser()` — same, but redirects to `/login` when absent.
  - `isOwnerOrAdmin()` — the single source of truth for row-level permissions.

Both `auth` and `prisma` modules import [`server-only`](https://www.npmjs.com/package/server-only),
so a stray client import fails the build rather than leaking secrets to the browser.

### 4. Validation — `src/lib/validations.ts`

One Zod schema per form (`signupSchema`, `loginSchema`, `cdSchema`, `dvdSchema`,
`orderSchema`). These are the **single source of truth** for valid input, shared
by the server actions (runtime safety) and the unit tests. Enums are pulled from
`src/lib/constants.ts` so the schema, the database and the UI agree on the same
allowed values.

### 5. Data — Prisma + SQLite (`prisma/`, `src/lib/prisma.ts`)

`schema.prisma` defines four models — **User, Cd, Dvd, Order** — that preserve
every field from the original MySQL tables while adding ids, timestamps,
relations, indexes and constrained enums. `src/lib/prisma.ts` exports a single
`PrismaClient` (memoised in dev to survive HMR). SQLite keeps clone-and-run
friction at zero; swapping the `provider` to Postgres/MySQL needs no app code
changes (see [DEPLOYMENT.md](./DEPLOYMENT.md)).

### 6. UI system — `src/components`, `src/app/globals.css`

- **`components/ui/`** — unstyled-ish primitives (`button`, `input`, `card`,
  `badge`, `select`…) built with `class-variance-authority` + `tailwind-merge`.
- **`components/layout/`** — header, footer, nav, theme toggle/provider.
- **Feature components** — `components/cds`, `dvds`, `orders`, `auth`.
- **Design tokens** are oklch CSS variables in `globals.css`, exposed to Tailwind
  v4 through `@theme`. Dark mode is a `.dark` class toggled by `next-themes`
  (`attribute="class"`, system-aware, no flash).

## Cross-cutting concerns

- **Security headers** — a strict CSP plus `X-Frame-Options`, `nosniff`, HSTS,
  `Referrer-Policy` and `Permissions-Policy` are set for every route in
  [`next.config.ts`](../next.config.ts); `X-Powered-By` is disabled. See
  [SECURITY.md](../SECURITY.md).
- **Environment** — [`src/lib/env.ts`](../src/lib/env.ts) validates env vars with
  Zod at startup and fails fast with a readable message if anything is missing.
- **SEO** — metadata, Open Graph image, sitemap, robots and JSON-LD are generated
  from `src/config/site.ts`.

## Request lifecycle examples

**Reading the CD catalog** (`GET /cds`): the server component calls
`prisma.cd.findMany()`, renders the list, and streams HTML; `loading.tsx` shows
skeletons until it's ready.

**Adding a CD** (form submit): the `cd-form` client component calls
`createCdAction` → authenticate → `cdSchema.safeParse` → `prisma.cd.create` →
`revalidatePath('/cds')` and `/dashboard` → returns `{ status: 'success' }`,
which the form turns into a toast while the new row appears.

**Deleting a CD**: `deleteCdAction(id)` re-fetches the row's `createdById` and
calls `isOwnerOrAdmin` before deleting — a request for someone else's record is a
silent no-op.
