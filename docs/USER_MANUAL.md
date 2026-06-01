# 📖 User manual

A friendly, non-technical guide to using **Sainik Disc Store**. If you just want
to run it locally first, see the [README](../README.md).

## Signing in

Open the app and you'll land on the home page. Use the **Log in** button in the
top-right.

- **Demo account** — username `admin`, password `admin123`.
- **New account** — click **Sign up**, enter your name, a username (letters,
  numbers and underscores, 3–30 characters) and a password (at least 6
  characters). You'll be signed in straight away.

Use **Log out** from the user menu (top-right) when you're done. Sessions last
7 days.

## The dashboard

After signing in you're taken to the **Dashboard** (`/dashboard`). It shows:

- **Live counts** — how many CDs, DVDs and orders exist, plus how many orders are
  still pending.
- **Recent orders** — the latest orders with their customer and current status.

It's the quickest way to see what's happening across the store at a glance.

## CD catalog

Go to **CDs** in the navigation.

**Browse** — every CD shows its title, genre, language and year of release.

**Add a CD** — fill in the form on the left:

| Field | Notes |
| --- | --- |
| Movie name | Required |
| Genre | Horror · Comedy · Action · Inspiration · Sentimental |
| Language | e.g. Hindi, Tamil, Malayalam |
| Year of release | 1900 up to next year |

Click **Add CD** — it appears in the list instantly and you get a confirmation
toast.

**Delete a CD** — use the trash icon on a card. You can delete CDs you added;
admins can delete any.

## DVD inventory

Go to **DVDs**.

**Browse** — each DVD shows its model, company, version and price (in ₹).

**Add a DVD**:

| Field | Notes |
| --- | --- |
| Model | e.g. `SVD-100` |
| Company | The brand, e.g. Sony, LG, Samsung |
| Version | A whole number (1–999) |
| Price (₹) | A whole number |

Click **Add DVD**. Delete works the same way as CDs (owner or admin).

## Online orders

Go to **Orders**.

**Place an order** with the form:

| Field | Notes |
| --- | --- |
| Customer name | Required |
| Age | 1–120 |
| Mobile number | A valid 10-digit number (starting 6–9) |
| Product | CD or DVD |
| Rating | Optional — 1 to 5 stars |

Click **Place order**. **Every valid order is saved**, regardless of product or
amount.

### Order status pipeline

Each order has a status you can change from the dropdown beside it:

```
Pending → Confirmed → Shipped → Delivered
   (any order can also be marked Cancelled)
```

Newly placed orders start as **Pending**. Change the status as the order
progresses; the dashboard and order list update immediately. You can update
orders you placed; admins can update any.

## Light & dark mode

Use the **theme toggle** (sun/moon icon) in the header to switch between light
and dark. The app also follows your system preference by default and remembers
your choice.

## Accounts & permissions

- **You own what you create.** You can delete the CDs/DVDs you added and update
  the orders you placed.
- **Admins** can manage everything.
- Everyone signed in can browse the full catalog, inventory and orders.

## Tips

- The whole app is keyboard-navigable — press <kbd>Tab</kbd> to move between
  controls; there's a "Skip to content" link for screen-reader and keyboard
  users.
- Forms validate as you submit and show clear messages next to each field if
  something needs fixing.

## Common questions

**I see "Invalid username or password."** — Double-check the username and
password. The demo login is `admin` / `admin123`.

**My changes aren't showing.** — Lists refresh automatically after you add,
delete or update something; if not, reload the page.

**Can I use this on my phone?** — Yes. The layout is responsive from mobile to
desktop, with a dedicated mobile navigation menu.
