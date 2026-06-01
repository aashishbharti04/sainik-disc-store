# Contributing to Sainik Disc Store

Thanks for your interest in improving the project! This guide covers everything
you need to get productive quickly.

## Getting set up

```bash
npm install
cp .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

## Before you open a pull request

Please make sure all of the checks pass locally — the same ones CI runs:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

A quick `npm run format` keeps the diff clean.

## Guidelines

- **Keep features working.** This project preserves the behaviour of the
  original store (accounts, CD/DVD catalog, online orders). Don't remove
  functionality without discussion.
- **Validate at the boundary.** All user input flows through the Zod schemas in
  [`src/lib/validations.ts`](./src/lib/validations.ts). Add or extend a schema
  rather than validating ad-hoc.
- **Never write raw SQL.** Use Prisma; it keeps queries parameterized.
- **Accessibility matters.** New UI should be keyboard-navigable, have visible
  focus, and use semantic HTML/ARIA where appropriate.
- **Match the surrounding style.** TypeScript strict, small reusable components,
  comments only where they add real value.

## Commit messages

Short, imperative summaries are appreciated, e.g.
`Add price filter to DVD inventory`. Conventional Commits
(`feat:`, `fix:`, `docs:` …) are welcome but not required.

## Reporting bugs

Open an issue describing what you expected, what happened, and the steps to
reproduce. Screenshots help a lot for UI issues.

Happy hacking! 🎧
