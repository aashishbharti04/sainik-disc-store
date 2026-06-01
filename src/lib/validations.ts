import { z } from "zod";
import { GENRES, MIN_RELEASE_YEAR, PRODUCT_TYPES } from "@/lib/constants";

/**
 * Validation schemas — the single source of truth for what valid input
 * looks like. Shared by server actions (runtime safety) and unit tests.
 * `z.coerce` is used for numeric fields because HTML forms submit strings.
 */

const username = z
  .string()
  .trim()
  .min(3, "Username must be at least 3 characters")
  .max(30, "Username must be at most 30 characters")
  .regex(
    /^[a-z0-9_]+$/i,
    "Use only letters, numbers and underscores (no spaces)",
  );

const password = z
  .string()
  .min(6, "Password must be at least 6 characters")
  .max(100, "Password is too long");

export const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your full name")
      .max(80, "Name is too long"),
    username,
    password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export type SignupInput = z.infer<typeof signupSchema>;

export const loginSchema = z.object({
  username,
  password: z.string().min(1, "Password is required"),
});
export type LoginInput = z.infer<typeof loginSchema>;

const currentYear = new Date().getFullYear();

export const cdSchema = z.object({
  movieName: z
    .string()
    .trim()
    .min(1, "Movie name is required")
    .max(120, "Movie name is too long"),
  genre: z.enum(GENRES),
  language: z
    .string()
    .trim()
    .min(1, "Language is required")
    .max(40, "Language is too long"),
  yearOfRelease: z.coerce
    .number()
    .int("Year must be a whole number")
    .min(MIN_RELEASE_YEAR, `Year must be ${MIN_RELEASE_YEAR} or later`)
    .max(currentYear + 1, "Year can't be in the far future"),
});
export type CdInput = z.infer<typeof cdSchema>;

export const dvdSchema = z.object({
  model: z
    .string()
    .trim()
    .min(1, "Model is required")
    .max(80, "Model is too long"),
  company: z
    .string()
    .trim()
    .min(1, "Company is required")
    .max(80, "Company is too long"),
  version: z.coerce
    .number()
    .int("Version must be a whole number")
    .min(1, "Version must be at least 1")
    .max(999, "Version is too large"),
  price: z.coerce
    .number()
    .int("Price must be a whole number")
    .min(0, "Price can't be negative")
    .max(10_000_000, "Price is too large"),
});
export type DvdInput = z.infer<typeof dvdSchema>;

export const orderSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Customer name is required")
    .max(80, "Name is too long"),
  age: z.coerce
    .number()
    .int("Age must be a whole number")
    .min(1, "Please enter a valid age")
    .max(120, "Please enter a valid age"),
  mobileNumber: z
    .string()
    .trim()
    // Indian mobile numbers are 10 digits starting 6–9.
    .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit mobile number"),
  productType: z.enum(PRODUCT_TYPES),
  rating: z.coerce
    .number()
    .int()
    .min(1, "Rating must be between 1 and 5")
    .max(5, "Rating must be between 1 and 5")
    .optional(),
});
export type OrderInput = z.infer<typeof orderSchema>;
