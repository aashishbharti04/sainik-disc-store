import { describe, expect, it } from "vitest";
import { cn, formatINR, initials, toTitleCase } from "./utils";

describe("cn", () => {
  it("merges conditional classes", () => {
    expect(cn("a", false && "b", "c")).toBe("a c");
  });

  it("resolves conflicting Tailwind utilities (last wins)", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
  });
});

describe("formatINR", () => {
  it("formats whole rupee amounts", () => {
    expect(formatINR(10000)).toBe("₹10,000");
    expect(formatINR(0)).toBe("₹0");
  });
});

describe("toTitleCase", () => {
  it("converts enum tokens to readable labels", () => {
    expect(toTitleCase("INSPIRATION")).toBe("Inspiration");
    expect(toTitleCase("order_status")).toBe("Order Status");
  });
});

describe("initials", () => {
  it("derives up to two initials from a name", () => {
    expect(initials("Asur Singh")).toBe("AS");
    expect(initials("madonna")).toBe("M");
    expect(initials("  Riya  Sharma  Extra ")).toBe("RS");
  });
});
