<div align="center">

# 💿 Sainik Disc Store

**A modern, full-stack CD & DVD store and inventory management system.**

Browse the catalog, capture online orders, and manage everything from one fast,
accessible dashboard — in light or dark mode.

[![CI](https://github.com/aashishbharti04/sainik-disc-store/actions/workflows/ci.yml/badge.svg)](https://github.com/aashishbharti04/sainik-disc-store/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-6d3bef.svg)](./LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![React](https://img.shields.io/badge/React-19-149eca)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8)

[Features](#-features) · [Screenshots](#-screenshots) · [Installation](#-installation) · [Usage](#-usage) · [Deployment](#-deployment) · [Docs](./docs) · [Contributing](#-contributing) · [FAQ](#-faq)

</div>

---

## 📖 Overview

Sainik Disc Store began life as a small command-line **Python + MySQL** school
project. This repository is a complete, production-ready re-imagining of it as a
modern web application — **while preserving every original feature**: user
accounts, login, a CD catalog, a DVD inventory, and online orders.

The original scripts are preserved untouched in [`legacy/`](./legacy) to document
where the project came from.

### What changed from the original

| Area | Original (Python CLI) | Now |
| --- | --- | --- |
| Interface | Terminal prompts | Responsive web app (mobile → desktop) |
| Auth | Password fetched but **never checked** | Real auth with **bcrypt** hashing + signed sessions |
| Database access | String-concatenated SQL (injectable) | **Prisma ORM** with parameterized queries |
| Authorization | None | Row-level **owner-or-admin** checks |
| Credentials | Hard-coded in every file | `.env` configuration, validated at startup |
| Order bug | High-value DVD orders silently dropped | Every valid order is persisted |
| Hardening | None | CSP + security headers, `server-only` guards |
| UX | Plain text | Dark/light themes, skeletons, empty/error states, toasts |
| Quality | No types, tests, or docs | TypeScript strict, unit tests, CI, full docs |

## ✨ Features

- 🔐 **Authentication** — sign up, log in, log out with hashed passwords and JWT session cookies.
- 🛡️ **Authorization** — users can only modify records they own; admins can manage everything.
- 💿 **CD catalog** — add and browse titles by genre, language and release year.
- 🎬 **DVD inventory** — manage models, companies, versions and pricing (₹).
- 🛒 **Online orders** — place orders and move them through a status pipeline.
- 📊 **Dashboard** — live counts and recent activity at a glance.
- 🌗 **Dark & light mode** — system-aware, with no flash of incorrect theme.
- ♿ **Accessible** — semantic HTML, keyboard navigation, focus rings, reduced-motion support.
- 🔎 **SEO-ready** — metadata, Open Graph image, sitemap, robots and JSON-LD structured data.
- ⚡ **Fast & polished** — skeleton loaders, empty/error states, smooth animations and toasts.

## 🖼️ Screenshots

> Generate these locally any time with `npm run screenshots` (see [Usage](#-usage)).

|  |  |
| --- | --- |
| **Landing (dark)** | **Landing (light)** |
| ![Landing — dark](./docs/screenshots/home-dark.png) | ![Landing — light](./docs/screenshots/home-light.png) |
| **Dashboard** | **CD catalog** |
| ![Dashboard](./docs/screenshots/dashboard.png) | ![CD catalog](./docs/screenshots/cds.png) |
| **Online orders** | **DVD inventory** |
| ![Orders](./docs/screenshots/orders.png) | ![DVD inventory](./docs/screenshots/dvds.png) |

## 🧱 Tech stack

- **[Next.js 16](https://nextjs.org/)** (App Router, Server Actions) + **React 19**
- **[TypeScript](https://www.typescriptlang.org/)** in `strict` mode
- **[Tailwind CSS v4](https://tailwindcss.com/)** design system (oklch tokens)
- **[Prisma](https://www.prisma.io/)** ORM with **SQLite** (swappable for Postgres/MySQL)
- **[Zod](https://zod.dev/)** validation · **[bcryptjs](https://github.com/dcodeIO/bcrypt.js)** · **[jose](https://github.com/panva/jose)** sessions
- **[next-themes](https://github.com/pacocoursey/next-themes)** · **[lucide-react](https://lucide.dev/)** · **[sonner](https://sonner.emilkowal.ski/)**
- **[Vitest](https://vitest.dev/)** + **Testing Library** · **[Playwright](https://playwright.dev/)** (screenshots)

## 🚀 Installation

### Prerequisites

- **Node.js 18.18+** (Node 20+ recommended)
- npm

### Steps

```bash
# 1. Clone
git clone https://github.com/aashishbharti04/sainik-disc-store.git
cd sainik-disc-store

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env
#   (optional) generate a strong session secret:
#   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# 4. Create the database schema and seed demo data
npm run db:push
npm run db:seed

# 5. Start the dev server
npm run dev
```

Open <http://localhost:3000>.

**Demo account** — username `admin`, password `admin123`.

## 🕹️ Usage

1. **Sign in** with the demo account (or create your own at `/signup`).
2. **Dashboard** (`/dashboard`) shows live counts and recent orders.
3. **CDs** (`/cds`) and **DVDs** (`/dvds`) — add items with the form; they appear instantly. Delete items you own.
4. **Orders** (`/orders`) — place an order and change its status (Pending → Delivered).
5. Toggle **dark/light mode** from the header.

### Regenerating screenshots

With the dev server running (`npm run dev`) in one terminal:

```bash
npm run screenshots   # captures real screenshots into docs/screenshots/
```

## ⚙️ Configuration

All configuration is via environment variables (validated at startup in
[`src/lib/env.ts`](./src/lib/env.ts)). See [`.env.example`](./.env.example).

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | Prisma connection string. Default: `file:./dev.db` (SQLite). |
| `SESSION_SECRET` | ✅ | Secret for signing session JWTs. **Min 32 characters.** |
| `NEXT_PUBLIC_SITE_URL` | – | Public URL used for SEO canonical/OG tags and the sitemap. |

## ☁️ Deployment

The app runs anywhere Next.js does (e.g. **Vercel**). See
[`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) for the full guide. In short:

1. Switch the database to a hosted one (Postgres recommended): change the
   `provider` in [`prisma/schema.prisma`](./prisma/schema.prisma) and set
   `DATABASE_URL`.
2. Set `SESSION_SECRET` (long & random) and `NEXT_PUBLIC_SITE_URL`.
3. `npm run build` runs `prisma generate` automatically; run `prisma migrate deploy` (or `prisma db push`) against your production database.

## 📂 Project structure

```
src/
├─ app/                 # Routes (App Router): pages, layouts, loading/error states
│  ├─ (auth)/           # Login & sign-up (grouped, no URL segment)
│  ├─ cds/ dvds/ orders/  dashboard/  careers/
│  ├─ opengraph-image.tsx  sitemap.ts  robots.ts  manifest.ts   # SEO
│  └─ layout.tsx globals.css
├─ components/          # ui/ (primitives), layout/, feature components, icons
├─ lib/                 # prisma, auth (session/password/dal), validation, hooks, utils
├─ server/actions/      # Server Actions (auth, cds, dvds, orders)
└─ config/              # Site config & navigation
prisma/                 # schema.prisma + seed.ts
docs/                   # Architecture, deployment, development & user docs
legacy/                 # The original Python CLI project (for reference)
```

Full breakdown in [`docs/FOLDER_STRUCTURE.md`](./docs/FOLDER_STRUCTURE.md) and
architecture in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

## 🧪 Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build (runs `prisma generate` first) |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with `tsc` |
| `npm test` | Run unit tests once |
| `npm run db:push` / `db:seed` / `db:studio` / `db:reset` | Database tasks |
| `npm run screenshots` | Capture README screenshots (needs dev server running) |
| `npm run format` | Format with Prettier |

## 🔐 Security

Security practices and the responsible-disclosure policy are documented in
[`SECURITY.md`](./SECURITY.md). Highlights: bcrypt password hashing, signed
httpOnly session cookies, parameterized Prisma queries, row-level authorization,
Zod input validation, and a strict set of HTTP security headers (CSP,
`X-Frame-Options`, HSTS, …).

## ❓ FAQ

<details>
<summary><b>Is this the original school project?</b></summary>

It's a full rewrite of one. The original Python CLI lives in [`legacy/`](./legacy);
this app preserves all of its features with a modern, secure web stack.
</details>

<details>
<summary><b>Why SQLite?</b></summary>

So you can clone and run instantly with zero database setup. For production,
swap the Prisma `provider` to Postgres/MySQL — no app code changes needed.
</details>

<details>
<summary><b>I get an "Invalid environment variables" error on startup.</b></summary>

Copy `.env.example` to `.env` and fill in the values. `SESSION_SECRET` must be at
least 32 characters.
</details>

<details>
<summary><b>How are the README screenshots produced?</b></summary>

They live in [`docs/screenshots/`](./docs/screenshots) and are captured with
Playwright. To regenerate them, run `npm run dev` in one terminal and
`npm run screenshots` in another.
</details>

<details>
<summary><b>How do I reset the database?</b></summary>

`npm run db:reset` recreates the schema and re-seeds the demo data.
</details>

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and
our [Code of Conduct](./CODE_OF_CONDUCT.md). See the [`docs/`](./docs) folder for
architecture and development guides.

## 📝 License

[MIT](./LICENSE) © [Aashish Bharti](https://github.com/aashishbharti04) and contributors.
This project is open source and free for educational, learning, and community use.

---

<div align="center">

Built with ❤️ by **[Aashish Bharti](https://github.com/aashishbharti04)**

[Email](mailto:aashish@marketdoctorsonline.com) ·
[LinkedIn](https://in.linkedin.com/in/aashana1012) ·
[GitHub](https://github.com/aashishbharti04) ·
[YouTube](https://www.youtube.com/@CodeWithAsur) ·
[Instagram](https://www.instagram.com/asurwave1012?igsh=ZDBlY2NtczJ5cmMw)

</div>
