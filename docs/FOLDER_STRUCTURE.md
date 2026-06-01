# 📂 Folder structure

An annotated tour of the repository. For *why* it's shaped this way, read
[ARCHITECTURE.md](./ARCHITECTURE.md).

```
.
├─ src/
│  ├─ app/                      # App Router: routes, layouts, loading/error UI
│  │  ├─ (auth)/                # Route group (no URL segment) — auth screens
│  │  │  ├─ layout.tsx          #   minimal, header-less shell for auth pages
│  │  │  ├─ login/page.tsx
│  │  │  └─ signup/page.tsx
│  │  ├─ cds/                   # CD catalog  (page.tsx + loading.tsx skeleton)
│  │  ├─ dvds/                  # DVD inventory
│  │  ├─ orders/                # Online orders
│  │  ├─ dashboard/page.tsx     # Live counts + recent activity
│  │  ├─ careers/page.tsx       # Static marketing page
│  │  ├─ layout.tsx             # Root layout: fonts, theme, header/footer, toaster
│  │  ├─ globals.css            # Tailwind v4 + oklch design tokens (@theme)
│  │  ├─ loading.tsx            # Top-level loading fallback
│  │  ├─ error.tsx              # Error boundary
│  │  ├─ not-found.tsx          # 404 page
│  │  ├─ opengraph-image.tsx    # Dynamically generated OG image
│  │  ├─ sitemap.ts             # SEO: sitemap.xml
│  │  ├─ robots.ts              # SEO: robots.txt
│  │  └─ manifest.ts            # PWA web app manifest
│  │
│  ├─ components/
│  │  ├─ ui/                    # Primitives: button, input, card, badge, select…
│  │  │                         #   (incl. *.test.tsx unit tests)
│  │  ├─ layout/                # site-header, site-footer, nav-links, mobile-nav,
│  │  │                         #   theme-provider, theme-toggle, user-menu, logo
│  │  ├─ auth/                  # login-form, signup-form
│  │  ├─ cds/                   # cd-form, cd-list
│  │  ├─ dvds/                  # dvd-form, dvd-list
│  │  ├─ orders/                # order-form, order-list, status badge & select
│  │  ├─ icons.tsx              # Local icon set
│  │  └─ skeletons.tsx          # Shared loading skeletons
│  │
│  ├─ lib/
│  │  ├─ auth/
│  │  │  ├─ password.ts         # bcrypt hash / verify
│  │  │  ├─ session.ts          # signed JWT httpOnly cookie (jose)
│  │  │  └─ dal.ts              # getCurrentUser / requireUser / isOwnerOrAdmin
│  │  ├─ prisma.ts              # Singleton PrismaClient (HMR-safe)
│  │  ├─ validations.ts         # Zod schemas (single source of truth) + tests
│  │  ├─ constants.ts           # Domain enums & labels (client-safe)
│  │  ├─ env.ts                 # Zod-validated environment variables
│  │  ├─ form.ts                # Shared FormState type + helpers
│  │  ├─ use-resource-form.ts   # Hook shared by the create-resource forms
│  │  └─ utils.ts               # cn() + small helpers (+ tests)
│  │
│  ├─ server/
│  │  └─ actions/               # "use server" mutations
│  │     ├─ auth.ts             #   signup / login / logout
│  │     ├─ cds.ts              #   create / delete CD
│  │     ├─ dvds.ts             #   create / delete DVD
│  │     └─ orders.ts           #   create order / update status
│  │
│  └─ config/
│     └─ site.ts                # Site metadata + main navigation
│
├─ prisma/
│  ├─ schema.prisma             # Data model: User, Cd, Dvd, Order
│  ├─ seed.ts                   # Demo admin + sample catalog/orders
│  └─ dev.db                    # Local SQLite database (gitignored)
│
├─ scripts/
│  └─ screenshots.mjs           # Playwright capture for the README gallery
│
├─ docs/                        # You are here
│  ├─ ARCHITECTURE.md  FOLDER_STRUCTURE.md  API.md
│  ├─ DEVELOPMENT.md   DEPLOYMENT.md        USER_MANUAL.md
│  └─ screenshots/              # Committed PNGs used by the README
│
├─ legacy/                      # Original Python CLI project (reference only)
├─ public/                      # Static assets (icon.svg)
├─ .github/workflows/ci.yml     # CI: lint · typecheck · test · build
│
├─ CLAUDE.md  README.md  CHANGELOG.md  CONTRIBUTING.md
├─ CODE_OF_CONDUCT.md  SECURITY.md  LICENSE
├─ .env.example                 # Template for your local .env
├─ next.config.ts               # Security headers, CSP, build tuning
├─ tsconfig.json  eslint.config.mjs  .prettierrc.json
├─ vitest.config.ts  vitest.setup.ts
└─ package.json
```

## Conventions worth knowing

- **`@/` alias** maps to `src/` (see `tsconfig.json`), so imports read
  `@/lib/auth/dal` rather than long relative paths.
- **Tests sit next to code** as `*.test.ts(x)` and run under Vitest.
- **`loading.tsx`** next to a route renders instantly while the server component
  fetches data — that's where the skeletons come from.
- **`server-only`** is imported by modules that must never reach the browser
  (`lib/prisma.ts`, everything in `lib/auth`, `lib/env.ts`).
- **Generated/local files are gitignored**: `prisma/dev.db`, `.env`, `.next/`,
  `node_modules/`. The screenshots in `docs/screenshots/` *are* committed so they
  render on GitHub.
