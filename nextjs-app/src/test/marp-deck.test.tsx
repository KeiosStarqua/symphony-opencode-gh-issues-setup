import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MarpDeck } from "@/components/marp-deck";

vi.mock("@/lib/marp", () => ({
  renderMarpMarkdown: vi.fn(),
}));

describe("MarpDeck", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders without crashing", async () => {
    const { renderMarpMarkdown } = await import("@/lib/marp");
    vi.mocked(renderMarpMarkdown).mockResolvedValue({
      html: "<p>Hello</p>",
      css: "",
    });

    render(<MarpDeck markdown="# Hello" />);
    expect(screen.queryByTestId("marp-loading")).not.toBeNull();
  });

  it("renders loading skeleton initially", async () => {
    const { renderMarpMarkdown } = await import("@/lib/marp");
    vi.mocked(renderMarpMarkdown).mockResolvedValue({
      html: "<p>Hello</p>",
      css: "",
    });

    render(<MarpDeck markdown="# Hello" />);
    expect(screen.getByTestId("marp-loading")).toBeInTheDocument();
  });

  it("re-renders when markdown prop changes", async () => {
    const { renderMarpMarkdown } = await import("@/lib/marp");
    vi.mocked(renderMarpMarkdown)
      .mockResolvedValueOnce({ html: "<p>First</p>", css: "" })
      .mockResolvedValueOnce({ html: "<p>Second</p>", css: "" });

    const { rerender } = render(<MarpDeck markdown="# First" />);

    expect(screen.getByTestId("marp-loading")).toBeInTheDocument();

    await vi.waitFor(() => {
      expect(screen.queryByTestId("marp-loading")).toBeNull();
    });

    rerender(<MarpDeck markdown="# Second" />);

    expect(screen.getByTestId("marp-loading")).toBeInTheDocument();

    await vi.waitFor(() => {
      expect(screen.queryByTestId("marp-loading")).toBeNull();
    });
  });
});