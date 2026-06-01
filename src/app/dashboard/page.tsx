import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Disc3,
  Film,
  Plus,
  ShoppingCart,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth/dal";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { OrderStatusBadge } from "@/components/orders/order-status-badge";
import { formatDate } from "@/lib/utils";
import { PRODUCT_TYPE_LABELS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your CD, DVD and order overview at a glance.",
};

const quickStats = [
  { key: "cds", label: "CDs", icon: Disc3, href: "/cds" },
  { key: "dvds", label: "DVDs", icon: Film, href: "/dvds" },
  { key: "orders", label: "Orders", icon: ShoppingCart, href: "/orders" },
  { key: "pending", label: "Pending", icon: Clock, href: "/orders" },
] as const;

export default async function DashboardPage() {
  const user = await requireUser();

  const [cds, dvds, orders, pending, recentOrders] = await Promise.all([
    prisma.cd.count(),
    prisma.dvd.count(),
    prisma.order.count(),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const counts: Record<string, number> = { cds, dvds, orders, pending };

  return (
    <Container className="space-y-8 py-10">
      <PageHeader
        title={`Welcome back, ${user.name.split(" ")[0]}`}
        description="Here’s what’s happening across your store today."
      >
        <Link href="/orders" className={buttonVariants({})}>
          <Plus className="size-4" aria-hidden="true" />
          New order
        </Link>
      </PageHeader>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {quickStats.map(({ key, label, icon: Icon, href }) => (
          <Link
            key={key}
            href={href}
            className="group border-border bg-card rounded-xl border p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground text-sm">{label}</span>
              <Icon
                className="text-muted-foreground group-hover:text-primary size-4 transition-colors"
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 text-3xl font-bold tabular-nums">
              {counts[key]}
            </p>
          </Link>
        ))}
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Recent orders</CardTitle>
          <Link
            href="/orders"
            className="text-primary inline-flex items-center gap-1 text-sm font-medium hover:underline"
          >
            View all
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <EmptyState
              icon={<ShoppingCart />}
              title="No orders yet"
              description="Orders placed in the store will show up here."
            />
          ) : (
            <ul className="divide-border divide-y">
              {recentOrders.map((order) => (
                <li
                  key={order.id}
                  className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{order.customerName}</p>
                    <p className="text-muted-foreground text-sm">
                      {PRODUCT_TYPE_LABELS[order.productType]} ·{" "}
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </Container>
  );
}
