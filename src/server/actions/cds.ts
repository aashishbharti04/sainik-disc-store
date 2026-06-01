"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { cdSchema } from "@/lib/validations";
import { getCurrentUser, isOwnerOrAdmin } from "@/lib/auth/dal";
import { formDataToValues, toFieldErrors, type FormState } from "@/lib/form";

export async function createCdAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) return { status: "error", message: "Please sign in first." };

  const values = formDataToValues(formData);
  const parsed = cdSchema.safeParse({
    movieName: formData.get("movieName"),
    genre: formData.get("genre"),
    language: formData.get("language"),
    yearOfRelease: formData.get("yearOfRelease"),
  });

  if (!parsed.success) {
    return { status: "error", errors: toFieldErrors(parsed.error), values };
  }

  try {
    await prisma.cd.create({ data: { ...parsed.data, createdById: user.id } });
  } catch (error) {
    console.error("createCdAction failed:", error);
    return {
      status: "error",
      message: "Couldn’t add the CD. Please try again.",
      values,
    };
  }

  revalidatePath("/cds");
  revalidatePath("/dashboard");
  return {
    status: "success",
    message: `“${parsed.data.movieName}” was added to the catalog.`,
  };
}

export async function deleteCdAction(id: string): Promise<void> {
  const user = await getCurrentUser();
  if (!user || !id) return;

  try {
    const cd = await prisma.cd.findUnique({
      where: { id },
      select: { createdById: true },
    });
    // Only the creator or an admin may delete the record.
    if (!cd || !isOwnerOrAdmin(user, cd.createdById)) return;

    await prisma.cd.delete({ where: { id } });
  } catch (error) {
    console.error("deleteCdAction failed:", error);
    return;
  }

  revalidatePath("/cds");
  revalidatePath("/dashboard");
}
