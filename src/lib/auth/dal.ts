import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth/session";

export type SessionUser = {
  id: string;
  name: string;
  username: string;
  role: "USER" | "ADMIN";
};

/**
 * Data Access Layer for the current user.
 * Wrapped in React `cache` so multiple calls within one request/render
 * hit the database only once.
 */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const userId = await getSessionUserId();
  if (!userId) return null;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, username: true, role: true },
  });

  return user;
});

/** Require an authenticated user, redirecting to /login otherwise. */
export async function requireUser(redirectTo = "/login"): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect(redirectTo);
  return user;
}

/**
 * Row-level authorization: a user may mutate a record if they created it,
 * or if they are an admin. Prevents one user from editing/deleting another
 * user's records by guessing IDs.
 */
export function isOwnerOrAdmin(
  user: SessionUser,
  ownerId: string | null,
): boolean {
  return user.role === "ADMIN" || ownerId === user.id;
}
