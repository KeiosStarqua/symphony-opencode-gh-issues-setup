import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { RevealDeckErrorBoundary } from "@/components/reveal-deck-error-boundary";

describe("RevealDeckErrorBoundary", () => {
  it("renders children when there is no error", () => {
    render(
      <RevealDeckErrorBoundary>
        <div data-testid="child">Content</div>
      </RevealDeckErrorBoundary>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("shows fallback UI when child throws an error", () => {
    const ThrowError = () => {
      throw new Error("Test error");
    };

    render(
      <RevealDeckErrorBoundary>
        <ThrowError />
      </RevealDeckErrorBoundary>
    );

    const errorUI = screen.getByTestId("reveal-error-boundary");
    expect(errorUI).toBeInTheDocument();
    expect(errorUI).toHaveTextContent(/Failed to load slide deck/i);
    expect(errorUI).toHaveTextContent(/Download Slides/i);
  });

  it("renders custom fallback when provided and error occurs", () => {
    const ThrowError = () => {
      throw new Error("Test error");
    };

    render(
      <RevealDeckErrorBoundary fallback={<div data-testid="custom-fallback">Custom Error</div>}>
        <ThrowError />
      </RevealDeckErrorBoundary>
    );

    expect(screen.getByTestId("custom-fallback")).toBeInTheDocument();
  });
});