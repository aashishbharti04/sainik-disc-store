"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { orderSchema } from "@/lib/validations";
import { getCurrentUser, isOwnerOrAdmin } from "@/lib/auth/dal";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/constants";
import { formDataToValues, toFieldErrors, type FormState } from "@/lib/form";

export async function createOrderAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Please sign in first." };

  const values = formDataToValues(formData);
  const ratingRaw = formData.get("rating");
  const parsed = orderSchema.safeParse({
    customerName: formData.get("customerName"),
    age: formData.get("age"),
    mobileNumber: formData.get("mobileNumber"),
    productType: formData.get("productType"),
    // Treat an empty rating select as "not provided".
    rating: ratingRaw === "" || ratingRaw === null ? undefined : ratingRaw,
  });

  if (!parsed.success) {
    return { status: "error", errors: toFieldErrors(parsed.error), values };
  }

  try {
    // Unlike the legacy script (which only saved orders in one branch), every
    // valid order is persisted here regardless of product or amount.
    await prisma.order.create({
      data: { ...parsed.data, placedById: user.id },
    });
  } catch (error) {
    console.error("createOrderAction failed:", error);
    return {
      status: "error",
      message: "Couldn’t place the order. Please try again.",
      values,
    };
  }

  revalidatePath("/orders");
  revalidatePath("/dashboard");
  return {
    status: "success",
    message: `Order for ${parsed.data.customerName} was placed.`,
  };
}

export async function updateOrderStatusAction(
  id: string,
  status: OrderStatus,
): Promise<void> {
  const user = await getCurrentUser();
  if (!user || !id) return;
  if (!ORDER_STATUSES.includes(status)) return;

  try {
    const order = await prisma.order.findUnique({
      where: { id },
      select: { placedById: true },
    });
    // Only the person who placed the order or an admin may change its status.
    if (!order || !isOwnerOrAdmin(user, order.placedById)) return;

    await prisma.order.update({ where: { id }, data: { status } });
  } catch (error) {
    console.error("updateOrderStatusAction failed:", error);
    return;
  }

  revalidatePath("/orders");
  revalidatePath("/dashboard");
}
