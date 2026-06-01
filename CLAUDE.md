# CLAUDE.md

Guidance for working in this repository.

## What this is

Sainik Disc Store — a full-stack CD & DVD store + inventory app. It is a modern
rewrite of an original Python CLI project (preserved in `legacy/`), built with
Next.js 16 (App Router), TypeScript (strict), Tailwind v4, Prisma + SQLite.

## Commands

- `npm run dev` — dev server
- `npm run lint` / `npm run typecheck` / `npm test` — the checks CI enforces
- `npm run build` — production build (runs `prisma generate` first)
- `npm run db:push` / `npm run db:seed` / `npm run db:studio` — database

Run `lint`, `typecheck`, `test`, and `build` before considering a change done.

## Architecture

- **Routes** live in `src/app`. Pages read data with Prisma directly and mutate
  through **Server Actions** in `src/server/actions`.
- **Auth** is in `src/lib/auth`: `password.ts` (bcrypt), `session.ts` (jose JWT
  cookie), `dal.ts` (`getCurrentUser` / `requireUser`).
- **Validation** is centralized in `src/lib/validations.ts` (Zod). Forms use
  `useActionState` + the shared `FormState` shape from `src/lib/form.ts`.
- **UI primitives** are in `src/components/ui`; layout/nav in
  `src/components/layout`. Design tokens are CSS variables in
  `src/app/globals.css`, exposed to Tailwind via `@theme`.
- **Data model** is `prisma/schema.prisma` (User, Cd, Dvd, Order).

## Conventions

- TypeScript strict; no raw SQL (Prisma only); validate input with Zod.
- Keep components small and reusable; comment only where it adds value.
- Preserve existing features — accounts, CD/DVD catalog, online orders.
