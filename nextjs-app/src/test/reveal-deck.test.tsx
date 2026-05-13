import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { RevealDeck } from "@/components/reveal-deck";

describe("RevealDeck", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders without crashing", () => {
    render(<RevealDeck markdown="# Hello" theme="night" />);
    expect(screen.queryByTestId("reveal-error")).toBeNull();
  });

  it("renders with different themes", () => {
    const { rerender } = render(<RevealDeck markdown="# Hello" theme="night" />);
    expect(screen.queryByTestId("reveal-error")).toBeNull();

    rerender(<RevealDeck markdown="# Hello" theme="sky" />);
    expect(screen.queryByTestId("reveal-error")).toBeNull();
  });
});