/**
 * Shared domain constants. These mirror the Prisma enums but are plain
 * data, so they can be safely imported into client components (the
 * generated Prisma client is server-only).
 */

export const GENRES = [
  "HORROR",
  "COMEDY",
  "ACTION",
  "INSPIRATION",
  "SENTIMENTAL",
] as const;
export type Genre = (typeof GENRES)[number];

export const GENRE_LABELS: Record<Genre, string> = {
  HORROR: "Horror",
  COMEDY: "Comedy",
  ACTION: "Action",
  INSPIRATION: "Inspiration",
  SENTIMENTAL: "Sentimental",
};

export const PRODUCT_TYPES = ["CD", "DVD"] as const;
export type ProductType = (typeof PRODUCT_TYPES)[number];

export const PRODUCT_TYPE_LABELS: Record<ProductType, string> = {
  CD: "CD",
  DVD: "DVD",
};

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

/** Earliest plausible film release year, used to bound the CD year input. */
export const MIN_RELEASE_YEAR = 1900;
