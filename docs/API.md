# 🔌 API reference — Server Actions

Sainik Disc Store has **no REST/GraphQL API**. Reads happen inside Server
Components (Prisma calls colocated with the page); writes happen through
**Next.js Server Actions** in [`src/server/actions`](../src/server/actions).
This document is the contract for every action.

> All actions run on the server only. Each one **authenticates, validates and
> (for existing rows) authorizes** before touching the database — the client
> never decides who may do what. See [ARCHITECTURE.md](./ARCHITECTURE.md).

## Shared return shape — `FormState`

Form-facing actions return [`FormState`](../src/lib/form.ts) for React's
`useActionState`:

```ts
type FormState = {
  status: "idle" | "success" | "error";
  message?: string;                    // banner / toast text
  errors?: Record<string, string[]>;   // inline errors, keyed by field name
  values?: Record<string, string>;     // echoed-back inputs (passwords stripped)
};
```

Actions that mutate an existing row by id (delete, status change) return `void`
and **fail silently** (no-op) when the caller isn't allowed — they're invoked from
buttons/selects, not forms.

Common outcomes:

| `status` | When | Client shows |
| --- | --- | --- |
| `success` | The write succeeded | Success toast from `message`, list revalidates |
| `error` + `errors` | Validation failed | Inline messages under each field |
| `error` + `message` | Not signed in, or a DB error | Error banner/toast |

---

## Auth — [`src/server/actions/auth.ts`](../src/server/actions/auth.ts)

### `signupAction(prev, formData) → FormState`

Creates an account and starts a session.

| Field | Rules ([`signupSchema`](../src/lib/validations.ts)) |
| --- | --- |
| `name` | 2–80 chars |
| `username` | 3–30 chars, `a–z 0–9 _` only; stored lower-cased; must be unique |
| `password` | 6–100 chars |
| `confirmPassword` | must equal `password` |

On success: hashes the password (bcrypt), creates the `User`, issues a session
cookie, and **redirects to `/dashboard`**. Returns `error` if the username is
taken or validation fails.

### `loginAction(prev, formData) → FormState`

Authenticates and starts a session.

| Field | Rules ([`loginSchema`](../src/lib/validations.ts)) |
| --- | --- |
| `username` | 3–30 chars, `a–z 0–9 _` |
| `password` | required |

On success: verifies the bcrypt hash, issues a session cookie, **redirects to
`/dashboard`**. A wrong username or password both return the same generic
`"Invalid username or password."` message — and the password is verified against
a placeholder hash even when the user doesn't exist, so response timing doesn't
leak which usernames are registered.

### `logoutAction() → void`

Clears the session cookie and redirects to `/`.

---

## CDs — [`src/server/actions/cds.ts`](../src/server/actions/cds.ts)

### `createCdAction(prev, formData) → FormState`

| Field | Rules ([`cdSchema`](../src/lib/validations.ts)) |
| --- | --- |
| `movieName` | 1–120 chars |
| `genre` | one of `HORROR · COMEDY · ACTION · INSPIRATION · SENTIMENTAL` |
| `language` | 1–40 chars |
| `yearOfRelease` | integer, `1900` … current year + 1 |

Requires a signed-in user; stamps `createdById`. Revalidates `/cds` and
`/dashboard`.

### `deleteCdAction(id: string) → void`

Deletes a CD **only** if the caller created it or is an admin
(`isOwnerOrAdmin`). Otherwise a silent no-op. Revalidates `/cds` and
`/dashboard`.

---

## DVDs — [`src/server/actions/dvds.ts`](../src/server/actions/dvds.ts)

### `createDvdAction(prev, formData) → FormState`

| Field | Rules ([`dvdSchema`](../src/lib/validations.ts)) |
| --- | --- |
| `model` | 1–80 chars |
| `company` | 1–80 chars |
| `version` | integer, 1–999 |
| `price` | integer ₹, 0 … 10,000,000 |

Requires a signed-in user; stamps `createdById`. Revalidates `/dvds` and
`/dashboard`.

### `deleteDvdAction(id: string) → void`

Owner-or-admin only; silent no-op otherwise. Revalidates `/dvds` and
`/dashboard`.

---

## Orders — [`src/server/actions/orders.ts`](../src/server/actions/orders.ts)

### `createOrderAction(prev, formData) → FormState`

| Field | Rules ([`orderSchema`](../src/lib/validations.ts)) |
| --- | --- |
| `customerName` | 2–80 chars |
| `age` | integer, 1–120 |
| `mobileNumber` | 10 digits starting 6–9 (Indian mobile format) |
| `productType` | `CD` or `DVD` |
| `rating` | optional integer 1–5 (empty select → omitted) |

Requires a signed-in user; stamps `placedById`. New orders default to status
`PENDING`. **Every valid order is persisted** — this fixes the legacy bug where
high-value DVD orders were silently dropped. Revalidates `/orders` and
`/dashboard`.

### `updateOrderStatusAction(id: string, status: OrderStatus) → void`

Moves an order through the pipeline:
`PENDING → CONFIRMED → SHIPPED → DELIVERED` (or `CANCELLED`). The `status` is
checked against `ORDER_STATUSES`, and the change is allowed only for the person
who placed the order or an admin. Silent no-op otherwise. Revalidates `/orders`
and `/dashboard`.

---

## Authorization summary

| Action | Auth required | Ownership check |
| --- | --- | --- |
| `signupAction`, `loginAction` | – | – |
| `logoutAction` | session cookie | – |
| `create{Cd,Dvd,Order}Action` | ✅ signed in | stamps caller as owner |
| `delete{Cd,Dvd}Action` | ✅ signed in | owner **or** admin |
| `updateOrderStatusAction` | ✅ signed in | owner **or** admin |

`ADMIN` users bypass the ownership check and can manage every record;
see [`isOwnerOrAdmin`](../src/lib/auth/dal.ts).
