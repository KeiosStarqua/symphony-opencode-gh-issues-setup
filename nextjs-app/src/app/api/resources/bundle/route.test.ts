import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextResponse } from "next/server";
import fs from "fs";
import JSZip from "jszip";
import { GET } from "@/app/api/resources/bundle/route";

vi.mock("fs", () => ({
  default: {
    ...vi.importActual("fs"),
    existsSync: vi.fn(),
    realpathSync: vi.fn(),
    readdirSync: vi.fn(),
    readFileSync: vi.fn(),
  },
}));

describe("GET /api/resources/bundle", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (fs.existsSync as ReturnType<typeof vi.fn>).mockReturnValue(true);
    (fs.realpathSync as ReturnType<typeof vi.fn>).mockImplementation((p) => p as string);
    (fs.readdirSync as ReturnType<typeof vi.fn>).mockReturnValue([]);
    (fs.readFileSync as ReturnType<typeof vi.fn>).mockReturnValue(Buffer.from(""));
  });

  it("returns 409 when course-book directory does not exist", async () => {
    (fs.existsSync as ReturnType<typeof vi.fn>).mockReturnValue(false);
    const response = await GET();
    expect(response).toBeInstanceOf(NextResponse);
    const json = await response.json();
    expect(response.status).toBe(409);
    expect(json).toHaveProperty("error", "Course book directory not found");
  });

  it("returns 500 with structured error when zip generation fails", async () => {
    vi.spyOn(JSZip.prototype, "generateAsync").mockRejectedValueOnce(
      new Error("simulated zip failure")
    );
    const response = await GET();
    expect(response).toBeInstanceOf(NextResponse);
    expect(response.status).toBe(500);
    const json = await response.json();
    expect(json).toHaveProperty("error", "Bundle generation failed");
    expect(json).toHaveProperty("message", "simulated zip failure");
  });

  it("returns 500 with generic message when zip error is not an Error instance", async () => {
    vi.spyOn(JSZip.prototype, "generateAsync").mockRejectedValueOnce("string error");
    const response = await GET();
    expect(response).toBeInstanceOf(NextResponse);
    expect(response.status).toBe(500);
    const json = await response.json();
    expect(json).toHaveProperty("error", "Bundle generation failed");
    expect(json).toHaveProperty(
      "message",
      "An unexpected error occurred while generating the course resources bundle."
    );
  });
});