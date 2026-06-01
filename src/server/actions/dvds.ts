"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { dvdSchema } from "@/lib/validations";
import { getCurrentUser, isOwnerOrAdmin } from "@/lib/auth/dal";
import { formDataToValues, toFieldErrors, type FormState } from "@/lib/form";

export async function createDvdAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Please sign in first." };

  const values = formDataToValues(formData);
  const parsed = dvdSchema.safeParse({
    model: formData.get("model"),
    company: formData.get("company"),
    version: formData.get("version"),
    price: formData.get("price"),
  });

  if (!parsed.success) {
    return { status: "error", errors: toFieldErrors(parsed.error), values };
  }

  try {
    await prisma.dvd.create({ data: { ...parsed.data, createdById: user.id } });
  } catch (error) {
    console.error("createDvdAction failed:", error);
    return {
      status: "error",
      message: "Couldn’t add the DVD. Please try again.",
      values,
    };
  }

  revalidatePath("/dvds");
  revalidatePath("/dashboard");
  return {
    status: "success",
    message: `“${parsed.data.model}” by ${parsed.data.company} was added.`,
  };
}

export async function deleteDvdAction(id: string): Promise<void> {
  const user = await getCurrentUser();
  if (!user || !id) return;

  try {
    const dvd = await prisma.dvd.findUnique({
      where: { id },
      select: { createdById: true },
    });
    // Only the creator or an admin may delete the record.
    if (!dvd || !isOwnerOrAdmin(user, dvd.createdById)) return;

    await prisma.dvd.delete({ where: { id } });
  } catch (error) {
    console.error("deleteDvdAction failed:", error);
    return;
  }

  revalidatePath("/dvds");
  revalidatePath("/dashboard");
}
