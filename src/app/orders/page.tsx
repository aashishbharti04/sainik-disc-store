import type { Metadata } from "next";
import { ShoppingCart } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth/dal";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/ui/page-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { OrderForm } from "@/components/orders/order-form";
import { OrderList } from "@/components/orders/order-list";

export const metadata: Metadata = {
  title: "Online orders",
  description: "Place online orders and track them from pending to delivered.",
};

export default async function OrdersPage() {
  await requireUser();
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
  });
  const pending = orders.filter((o) => o.status === "PENDING").length;

  return (
    <Container className="space-y-8 py-10">
      <PageHeader
        title="Online orders"
        description="Capture customer orders and move them through the fulfilment pipeline."
      >
        <Badge variant="secondary">{orders.length} total</Badge>
        {pending > 0 && <Badge variant="warning">{pending} pending</Badge>}
      </PageHeader>

      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="h-fit lg:col-span-1">
          <CardHeader>
            <CardTitle>Place an order</CardTitle>
            <CardDescription>
              Every valid order is saved — no matter the product or amount.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <OrderForm />
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          {orders.length === 0 ? (
            <EmptyState
              icon={<ShoppingCart />}
              title="No orders yet"
              description="Place your first order using the form to see it appear here."
            />
          ) : (
            <OrderList orders={orders} />
          )}
        </div>
      </div>
    </Container>
  );
}
