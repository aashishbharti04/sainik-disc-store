import Link from "next/link";
import {
  ArrowRight,
  Disc3,
  Film,
  Moon,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth/dal";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

const features = [
  {
    icon: Disc3,
    title: "CD catalog",
    description:
      "Track movie titles by genre, language and release year with instant validation.",
  },
  {
    icon: Film,
    title: "DVD inventory",
    description:
      "Manage models, companies, versions and pricing in a clean, searchable list.",
  },
  {
    icon: ShoppingCart,
    title: "Online orders",
    description:
      "Capture customer orders and track them from pending to delivered.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by default",
    description:
      "Hashed passwords, signed sessions and parameterized queries throughout.",
  },
  {
    icon: Moon,
    title: "Dark & light",
    description:
      "A premium, accessible interface that adapts to your system theme.",
  },
  {
    icon: Sparkles,
    title: "Fast & responsive",
    description:
      "Built on Next.js with skeleton loading states and smooth interactions.",
  },
];

export default async function HomePage() {
  const [user, cdCount, dvdCount, orderCount] = await Promise.all([
    getCurrentUser(),
    prisma.cd.count(),
    prisma.dvd.count(),
    prisma.order.count(),
  ]);

  const stats = [
    { label: "CDs", value: cdCount },
    { label: "DVDs", value: dvdCount },
    { label: "Orders", value: orderCount },
    { label: "Genres", value: 5 },
  ];

  const primary = user
    ? { href: "/dashboard", label: "Go to dashboard" }
    : { href: "/signup", label: "Get started free" };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Structured data helps search engines understand the app (SEO).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-border relative overflow-hidden border-b">
        <div
          className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black,transparent_60%)]"
          aria-hidden="true"
        />
        <Container className="flex flex-col items-center py-20 text-center sm:py-28">
          <Badge className="animate-fade-in">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Sainik Disc Store · v1.0
          </Badge>
          <h1 className="animate-fade-up mt-6 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
            The modern way to run your{" "}
            <span className="text-gradient">CD &amp; DVD store</span>
          </h1>
          <p className="text-muted-foreground animate-fade-up mt-5 max-w-xl text-lg text-pretty">
            Browse the catalog, capture online orders, and manage everything
            from one fast, accessible dashboard — in light or dark mode.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={primary.href}
              className={buttonVariants({ size: "lg" })}
            >
              {primary.label}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/cds"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Browse catalog
            </Link>
          </div>
        </Container>
      </section>

      <Container className="py-12">
        <h2 className="sr-only">Store at a glance</h2>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-border bg-card rounded-xl border p-6 text-center"
            >
              <dt className="text-muted-foreground text-sm">{stat.label}</dt>
              <dd className="mt-1 text-3xl font-bold tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>

      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight">
              Everything the store needs
            </h2>
            <p className="text-muted-foreground mt-3">
              A focused toolset that replaces the old command-line program with
              a polished, production-ready web app.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group border-border bg-card rounded-xl border p-6 transition-shadow hover:shadow-md"
              >
                <div className="bg-primary/10 text-primary flex size-11 items-center justify-center rounded-lg transition-transform group-hover:scale-110">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="text-muted-foreground mt-1.5 text-sm">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
