"use client";

import { Component, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class RevealDeckErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }
      return (
        <div
          data-testid="reveal-error-boundary"
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            background: "#1a1a2e",
            color: "#eee",
            textAlign: "center",
            padding: "32px",
          }}
        >
          <p style={{ margin: 0, fontSize: "16px", fontWeight: 500 }}>
            Failed to load slide deck. Please try again or download the slides.
          </p>
          <a
            href="/api/slides"
            download="slides.md"
            style={{
              color: "#4ade80",
              textDecoration: "underline",
              fontSize: "14px",
            }}
          >
            Download Slides
          </a>
        </div>
      );
    }

    return this.props.children;
  }
}