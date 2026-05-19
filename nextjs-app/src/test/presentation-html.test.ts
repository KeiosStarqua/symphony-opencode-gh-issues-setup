import { describe, it, expect } from "vitest";
import { GET as invalidMarkdownHandler } from "@/app/api/presentation-html-invalid-test/route";

describe("presentation-html API error handling", () => {
  it("returns structured error response for invalid markdown", async () => {
    const response = await invalidMarkdownHandler();
    expect(response.status).toBe(500);
    const contentType = response.headers.get("content-type");
    expect(contentType).toContain("application/json");
    const body = await response.json();
    expect(body).toHaveProperty("error");
    expect(body).toHaveProperty("details");
  });
});