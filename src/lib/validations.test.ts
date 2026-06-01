import { describe, expect, it } from "vitest";
import {
  cdSchema,
  dvdSchema,
  loginSchema,
  orderSchema,
  signupSchema,
} from "./validations";

describe("signupSchema", () => {
  const base = {
    name: "Asur Singh",
    username: "asur_singh",
    password: "secret1",
    confirmPassword: "secret1",
  };

  it("accepts a valid signup", () => {
    expect(signupSchema.safeParse(base).success).toBe(true);
  });

  it("rejects mismatched passwords", () => {
    const result = signupSchema.safeParse({
      ...base,
      confirmPassword: "different",
    });
    expect(result.success).toBe(false);
  });

  it("rejects usernames with spaces or symbols", () => {
    expect(
      signupSchema.safeParse({ ...base, username: "asur singh" }).success,
    ).toBe(false);
    expect(signupSchema.safeParse({ ...base, username: "asur!" }).success).toBe(
      false,
    );
  });

  it("rejects short passwords", () => {
    const result = signupSchema.safeParse({
      ...base,
      password: "123",
      confirmPassword: "123",
    });
    expect(result.success).toBe(false);
  });
});

describe("loginSchema", () => {
  it("requires a username and password", () => {
    expect(loginSchema.safeParse({ username: "", password: "" }).success).toBe(
      false,
    );
    expect(
      loginSchema.safeParse({ username: "admin", password: "x" }).success,
    ).toBe(true);
  });
});

describe("cdSchema", () => {
  const base = {
    movieName: "3 Idiots",
    genre: "COMEDY",
    language: "Hindi",
    yearOfRelease: 2009,
  };

  it("accepts valid CD data", () => {
    expect(cdSchema.safeParse(base).success).toBe(true);
  });

  it("coerces a year provided as a string", () => {
    const result = cdSchema.safeParse({ ...base, yearOfRelease: "2009" });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.yearOfRelease).toBe(2009);
  });

  it("rejects an unknown genre", () => {
    expect(cdSchema.safeParse({ ...base, genre: "DRAMA" }).success).toBe(false);
  });

  it("rejects out-of-range years", () => {
    expect(cdSchema.safeParse({ ...base, yearOfRelease: 1800 }).success).toBe(
      false,
    );
  });
});

describe("dvdSchema", () => {
  const base = { model: "SVD-100", company: "Sony", version: 2, price: 4999 };

  it("accepts valid DVD data", () => {
    expect(dvdSchema.safeParse(base).success).toBe(true);
  });

  it("rejects a negative price", () => {
    expect(dvdSchema.safeParse({ ...base, price: -1 }).success).toBe(false);
  });

  it("rejects a version below 1", () => {
    expect(dvdSchema.safeParse({ ...base, version: 0 }).success).toBe(false);
  });
});

describe("orderSchema", () => {
  const base = {
    customerName: "Riya Sharma",
    age: 24,
    mobileNumber: "9876543210",
    productType: "CD",
    rating: 5,
  };

  it("accepts a valid order", () => {
    expect(orderSchema.safeParse(base).success).toBe(true);
  });

  it("treats rating as optional", () => {
    const withoutRating = {
      customerName: "Riya Sharma",
      age: 24,
      mobileNumber: "9876543210",
      productType: "CD",
    };
    expect(orderSchema.safeParse(withoutRating).success).toBe(true);
  });

  it("rejects a malformed mobile number", () => {
    expect(
      orderSchema.safeParse({ ...base, mobileNumber: "123" }).success,
    ).toBe(false);
    expect(
      orderSchema.safeParse({ ...base, mobileNumber: "98765432ab" }).success,
    ).toBe(false);
  });

  it("rejects ratings outside 1–5", () => {
    expect(orderSchema.safeParse({ ...base, rating: 6 }).success).toBe(false);
  });
});
