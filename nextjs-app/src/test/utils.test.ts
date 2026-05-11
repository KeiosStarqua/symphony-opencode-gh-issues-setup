import { describe, it, expect } from "vitest";
import { cn, truncate } from "@/lib/utils";

describe("cn", () => {
  it("returns a single class unchanged", () => {
    expect(cn("foo")).toBe("foo");
  });

  it("merges multiple classes", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("deduplicates conflicting tailwind classes, keeping the last", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });

  it("ignores falsy values", () => {
    expect(cn("foo", false, undefined, null, "bar")).toBe("foo bar");
  });

  it("handles conditional object syntax", () => {
    expect(cn({ "text-red-500": true, "text-blue-500": false })).toBe(
      "text-red-500"
    );
  });
});

describe("truncate", () => {
  it("returns the original text when it is shorter than max", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("returns the original text when it is exactly max length", () => {
    expect(truncate("hello", 5)).toBe("hello");
  });

  it("truncates at word boundary and appends ellipsis", () => {
    expect(truncate("hello world", 8)).toBe("hello…");
  });

  it("truncates mid-word when no space exists before the cut", () => {
    expect(truncate("helloworld", 5)).toBe("hello…");
  });

  it("handles empty string", () => {
    expect(truncate("", 5)).toBe("");
  });
});
