import { Badge, type BadgeProps } from "@/components/ui/badge";
import { ORDER_STATUS_LABELS, type OrderStatus } from "@/lib/constants";

const variantByStatus: Record<OrderStatus, BadgeProps["variant"]> = {
  PENDING: "warning",
  CONFIRMED: "default",
  SHIPPED: "secondary",
  DELIVERED: "success",
  CANCELLED: "destructive",
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={variantByStatus[status]}>
      {ORDER_STATUS_LABELS[status]}
    </Badge>
  );
}
