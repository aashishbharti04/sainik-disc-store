# 🛠️ Development guide

Everything you need to work on Sainik Disc Store locally. New here? Skim
[ARCHITECTURE.md](./ARCHITECTURE.md) first, then come back.

## Prerequisites

- **Node.js 18.18+** (Node 20+ recommended) and npm
- Git

No database server is required — development uses a local SQLite file.

## First-time setup

```bash
npm install
cp .env.example .env          # then edit if you like (defaults work for dev)
npm run db:push               # create the SQLite schema
npm run db:seed               # add the demo admin + sample data
npm run dev                   # http://localhost:3000
```

Sign in with the demo account — username `admin`, password `admin123`.

> **`SESSION_SECRET` must be at least 32 characters.** The `.env.example`
> default is fine for local use; generate a real one with
> `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack, HMR) |
| `npm run build` | Production build (runs `prisma generate` first) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Run unit tests once (Vitest) |
| `npm run test:watch` | Vitest in watch mode |
| `npm run format` / `format:check` | Prettier write / check |
| `npm run db:push` | Apply `schema.prisma` to the database |
| `npm run db:seed` | Seed demo data |
| `npm run db:studio` | Open Prisma Studio (browse/edit data) |
| `npm run db:reset` | Drop, recreate and re-seed the database |
| `npm run screenshots` | Capture the README gallery (needs the dev server) |

## The checks CI runs

Before opening a PR, make sure these all pass — they're what
[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) enforces:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run format` keeps diffs clean.

## Conventions

- **TypeScript strict.** No `any` escape hatches; fix the types.
- **No raw SQL.** Use Prisma so queries stay parameterized.
- **Validate at the boundary.** All user input flows through the Zod schemas in
  [`src/lib/validations.ts`](../src/lib/validations.ts) — extend a schema rather
  than validating ad-hoc.
- **Server is the trust boundary.** Re-check auth/validation/authorization inside
  the Server Action; never rely on the client.
- **Small, reusable components.** Comment only where it adds real value.
- **Accessibility.** Keyboard-navigable, visible focus, semantic HTML/ARIA.
- **`server-only`.** Any module that must not reach the browser imports it.

## Project layout

See [FOLDER_STRUCTURE.md](./FOLDER_STRUCTURE.md). The `@/` import alias points at
`src/`.

## Adding a feature — worked example

Say you want to add a **CD price** field end-to-end:

1. **Schema** — add `price Int` to the `Cd` model in
   [`prisma/schema.prisma`](../prisma/schema.prisma), then `npm run db:push`.
2. **Validation** — add `price` to `cdSchema` in
   [`src/lib/validations.ts`](../src/lib/validations.ts) (use `z.coerce.number()`
   for form fields).
3. **Action** — `createCdAction` already spreads `...parsed.data`, so it picks the
   field up automatically; just read it from `FormData` in the `safeParse` call.
4. **Form** — add the input to [`cd-form.tsx`](../src/components/cds/cd-form.tsx)
   with `name="price"` and inline error wiring.
5. **Display** — render it in [`cd-list.tsx`](../src/components/cds/cd-list.tsx).
6. **Test** — add a case to
   [`validations.test.ts`](../src/lib/validations.test.ts).
7. Run the four checks above.

The same flow applies to DVDs and orders — schema → validation → action → form →
list → test.

## Testing

Unit tests use **Vitest** + **Testing Library** and live next to the code as
`*.test.ts(x)`. The current suite covers the validation schemas, utility helpers
and a UI primitive. Add tests alongside the code you change; favour testing the
Zod schemas and pure helpers, which is where the business rules live.

## Database tips

- Inspect or hand-edit data with `npm run db:studio`.
- Got into a weird state? `npm run db:reset` gives you a clean, seeded database.
- The dev database file is `prisma/dev.db` and is gitignored.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `Invalid environment variables` on startup | Copy `.env.example` to `.env`; ensure `SESSION_SECRET` is ≥ 32 chars. |
| `Port 3000 is in use` | Stop the other dev server, or Next will offer the next free port. |
| Types out of date after editing `schema.prisma` | `npm run db:push` (or `db:generate`) to regenerate the Prisma client. |
| `npm run screenshots` can't connect | Start `npm run dev` first; set `BASE_URL` if it's not on port 3000. |
| Login seems to do nothing | Make sure you've run `npm run db:seed` so the `admin` user exists. |
