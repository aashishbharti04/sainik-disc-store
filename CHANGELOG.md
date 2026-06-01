# Changelog

All notable changes to this project are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

- Nothing yet.

## [1.0.0] — 2026-06-01

The first release: a complete rewrite of the original Python CLI school project
into a modern, production-ready web application that preserves every feature.

### Added

- **Web app** built with Next.js 16 (App Router, Server Actions), React 19,
  TypeScript (strict) and Tailwind CSS v4.
- **Authentication** — sign up / log in / log out with bcrypt password hashing
  and signed, httpOnly JWT session cookies.
- **Row-level authorization** — users can only modify records they own; admins
  can manage everything.
- **CD catalog**, **DVD inventory**, and **online orders** with a status pipeline.
- **Dashboard** with live counts and recent activity.
- **Dark / light mode** (system-aware), skeleton loaders, empty & error states,
  and toast notifications.
- **Accessibility**: skip link, semantic HTML, ARIA, focus rings, reduced-motion.
- **SEO**: metadata, Open Graph image, sitemap, robots, JSON-LD structured data.
- **Security headers** (CSP, X-Frame-Options, HSTS, …) and `server-only` guards.
- **Tooling**: Zod validation, Prisma + SQLite, Vitest tests, Playwright
  screenshots, ESLint, Prettier, and GitHub Actions CI.
- **Docs**: README, architecture, folder structure, API, deployment, development
  and user-manual guides.

### Fixed (vs. the legacy program)

- Login now actually verifies the password (the original never did).
- High-value DVD online orders are no longer silently dropped.
- SQL injection eliminated via parameterized Prisma queries.
- Hard-coded database credentials removed in favour of `.env` configuration.

[Unreleased]: https://github.com/aashishbharti04/sainik-disc-store/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/aashishbharti04/sainik-disc-store/releases/tag/v1.0.0
