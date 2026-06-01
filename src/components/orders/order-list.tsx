import { Star } from "lucide-react";
import {
  PRODUCT_TYPE_LABELS,
  type OrderStatus,
  type ProductType,
} from "@/lib/constants";
import { formatDate, initials } from "@/lib/utils";
import { OrderStatusSelect } from "./order-status-select";

export type OrderListItem = {
  id: string;
  customerName: string;
  age: number;
  mobileNumber: string;
  productType: ProductType;
  rating: number | null;
  status: OrderStatus;
  createdAt: Date;
};

export function OrderList({ orders }: { orders: OrderListItem[] }) {
  return (
    <div className="border-border bg-card overflow-hidden rounded-xl border">
      <ul className="divide-border divide-y">
        {orders.map((order) => (
          <li
            key={order.id}
            className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="bg-secondary flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                aria-hidden="true"
              >
                {initials(order.customerName)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-medium">
                  {order.customerName}
                  <span className="text-muted-foreground ml-1 font-normal">
                    · {order.age}y
                  </span>
                </p>
                <p className="text-muted-foreground flex flex-wrap items-center gap-x-2 text-sm">
                  <span className="tabular-nums">{order.mobileNumber}</span>
                  <span aria-hidden="true">•</span>
                  <span>{PRODUCT_TYPE_LABELS[order.productType]}</span>
                  {order.rating != null && (
                    <span className="inline-flex items-center gap-0.5">
                      <Star
                        className="fill-warning text-warning size-3.5"
                        aria-hidden="true"
                      />
                      {order.rating}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:justify-end">
              <time
                dateTime={order.createdAt.toISOString()}
                className="text-muted-foreground hidden text-xs sm:inline"
              >
                {formatDate(order.createdAt)}
              </time>
              <OrderStatusSelect id={order.id} status={order.status} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
