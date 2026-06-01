"use client";

import { useTransition } from "react";
import { Loader2 } from "lucide-react";
import { Select } from "@/components/ui/select";
import {
  ORDER_STATUSES,
  ORDER_STATUS_LABELS,
  type OrderStatus,
} from "@/lib/constants";
import { updateOrderStatusAction } from "@/server/actions/orders";

export function OrderStatusSelect({
  id,
  status,
}: {
  id: string;
  status: OrderStatus;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <span className="relative inline-flex items-center">
      {pending && (
        <Loader2
          className="text-muted-foreground absolute -left-6 size-4 animate-spin"
          aria-hidden="true"
        />
      )}
      <Select
        aria-label={`Update status for this order`}
        defaultValue={status}
        disabled={pending}
        className="h-9 w-36 text-xs"
        onChange={(event) => {
          const next = event.target.value as OrderStatus;
          startTransition(() => {
            void updateOrderStatusAction(id, next);
          });
        }}
      >
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>
            {ORDER_STATUS_LABELS[s]}
          </option>
        ))}
      </Select>
    </span>
  );
}
