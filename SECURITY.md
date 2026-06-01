# Security Policy

## Supported versions

| Version | Supported |
| ------- | --------- |
| 1.x     | ✅        |
| < 1.0   | ❌        |

## Reporting a vulnerability

**Please do not open a public issue for security vulnerabilities.**

Instead, report it privately:

- **Email:** [aashish@marketdoctorsonline.com](mailto:aashish@marketdoctorsonline.com)
- Or use **[GitHub Security Advisories](https://github.com/aashishbharti04/sainik-disc-store/security/advisories/new)** (preferred).

Please include:

- A description of the vulnerability and its impact.
- Steps to reproduce (proof-of-concept if possible).
- Affected version/commit.

### What to expect

- **Acknowledgement** within **48 hours**.
- An assessment and remediation plan, with progress updates.
- Credit in the release notes once a fix ships (unless you prefer to remain anonymous).

## Security practices in this project

This application follows defense-in-depth:

- **Passwords** are hashed with **bcrypt** (work factor 12) — never stored in plain text.
- **Sessions** are signed JWTs (jose, HS256) stored in **httpOnly**, `SameSite=Lax`
  cookies; `Secure` is enabled in production.
- **Database access** uses **Prisma** with parameterized queries (no string-built SQL).
- **Authorization** is enforced at the row level (owner-or-admin) on every mutation.
- **Input validation** is centralized with **Zod** and applied in every Server Action.
- **Secrets** are validated at startup and guarded with `server-only` so they can
  never be bundled into client code.
- **HTTP security headers** are set globally: Content-Security-Policy,
  `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
  `Permissions-Policy`, and HSTS.
- **CSRF** is mitigated by Next.js Server Actions' built-in same-origin checks and
  `form-action 'self'` in the CSP.

## Hardening checklist for deployments

- Set a long, random `SESSION_SECRET` (≥ 32 characters).
- Serve over HTTPS so `Secure` cookies and HSTS take effect.
- Use a managed database with least-privilege credentials.
- Keep dependencies up to date (`npm audit`).
