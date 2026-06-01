"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { loginSchema, signupSchema } from "@/lib/validations";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { createSession, destroySession } from "@/lib/auth/session";
import { formDataToValues, toFieldErrors, type FormState } from "@/lib/form";

export async function signupAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = formDataToValues(formData);
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    username: formData.get("username"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return { status: "error", errors: toFieldErrors(parsed.error), values };
  }

  const username = parsed.data.username.toLowerCase();
  const existing = await prisma.user.findUnique({ where: { username } });
  if (existing) {
    return {
      status: "error",
      message: "That username is already taken.",
      errors: { username: ["That username is already taken."] },
      values,
    };
  }

  const user = await prisma.user.create({
    data: {
      name: parsed.data.name,
      username,
      passwordHash: await hashPassword(parsed.data.password),
    },
    select: { id: true },
  });

  await createSession(user.id);
  redirect("/dashboard");
}

export async function loginAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = formDataToValues(formData);
  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { status: "error", errors: toFieldErrors(parsed.error), values };
  }

  const user = await prisma.user.findUnique({
    where: { username: parsed.data.username.toLowerCase() },
  });

  // Verify the password even when the user is missing — keeps the response
  // time uniform so we don't leak which usernames exist (timing attack).
  const placeholderHash =
    "$2b$10$abcdefghijklmnopqrstuv0123456789012345678901234567890ab";
  const passwordMatches = await verifyPassword(
    parsed.data.password,
    user?.passwordHash ?? placeholderHash,
  );

  if (!user || !passwordMatches) {
    return {
      status: "error",
      message: "Invalid username or password.",
      values,
    };
  }

  await createSession(user.id);
  redirect("/dashboard");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/");
}
