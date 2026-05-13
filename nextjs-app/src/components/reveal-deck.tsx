"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

/** Supported Reveal.js built-in themes. */
export type RevealTheme =
  | "black"
  | "white"
  | "league"
  | "beige"
  | "sky"
  | "night"
  | "serif"
  | "simple"
  | "solarized"
  | "blood"
  | "moon";

interface RevealDeckProps {
  markdown: string;
  /** Reveal.js built-in theme. Defaults to "night". */
  theme?: RevealTheme;
}

/** Default Reveal.js initialisation options (all overridable via the config prop if needed). */
const REVEAL_CONFIG: Record<string, unknown> = {
  hash: true,
  slideNumber: "c/t",
  transition: "slide",
  transitionSpeed: "fast",
  backgroundTransition: "fade",
  controls: true,
  progress: true,
  center: true,
  margin: 0.06,
};

/** Strip YAML frontmatter that Marp uses (between the first pair of --- delimiters). */
function stripMarpFrontmatter(md: string): string {
  return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "").trim();
}

const CDN = "https://cdn.jsdelivr.net/npm/reveal.js@5.1.0";

interface RevealWindow extends Window {
  Reveal?: {
    initialize: (config: Record<string, unknown>) => void;
    destroy: () => void;
  };
  RevealMarkdown?: unknown;
  RevealHighlight?: unknown;
  RevealNotes?: unknown;
}

/** Check DOM directly so the check survives HMR module reloads. */
function isScriptLoaded(src: string): boolean {
  return Array.from(document.scripts).some((s) => s.src === src);
}

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (isScriptLoaded(src)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

function addCSS(href: string): HTMLLinkElement | null {
  if (document.querySelector(`link[data-reveal-href="${href}"]`)) return null;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.dataset.revealHref = href;
  document.head.appendChild(link);
  return link;
}

export function RevealDeck({ markdown, theme = "night" }: RevealDeckProps) {
  const deckRef = useRef<HTMLDivElement>(null);
  const markdownRef = useRef(stripMarpFrontmatter(markdown));
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let destroyed = false;
    const insertedLinks: HTMLLinkElement[] = [];

    const trackCSS = (href: string) => {
      const link = addCSS(href);
      if (link) insertedLinks.push(link);
    };

    const textarea = deckRef.current?.querySelector<HTMLTextAreaElement>(
      "textarea[data-template]"
    );
    if (textarea) {
      textarea.textContent = markdownRef.current;
    }

    const initReveal = () => {
      trackCSS(`${CDN}/dist/reset.css`);
      trackCSS(`${CDN}/dist/reveal.css`);
      trackCSS(`${CDN}/dist/theme/${theme}.css`);
      trackCSS(`${CDN}/plugin/highlight/monokai.css`);

      loadScript(`${CDN}/dist/reveal.js`)
        .then(() =>
          Promise.all([
            loadScript(`${CDN}/plugin/markdown/markdown.js`),
            loadScript(`${CDN}/plugin/highlight/highlight.js`),
            loadScript(`${CDN}/plugin/notes/notes.js`),
          ])
        )
        .then(() => {
          if (cancelled || destroyed) return;
          const w = window as unknown as RevealWindow;
          w.Reveal?.initialize({
            ...REVEAL_CONFIG,
            plugins: [w.RevealMarkdown, w.RevealHighlight, w.RevealNotes],
          });
          setLoadError(null);
          setIsRetrying(false);
        })
        .catch((err: unknown) => {
          if (cancelled || destroyed) return;
          const message =
            err instanceof Error ? err.message : "Failed to load slide deck. Check your network connection.";
          setLoadError(message);
          setIsRetrying(false);
        });
    };

    const cleanup = () => {
      insertedLinks.forEach((link) => link.remove());
      const w = window as unknown as RevealWindow;
      try {
        w.Reveal?.destroy();
      } catch {
        // destroy() may throw if called before full initialisation; safe to ignore
      }
    };

    cleanup();
    initReveal();

    return () => {
      cancelled = true;
      cleanup();
      destroyed = true;
    };
  }, [theme]);

  const handleRetry = () => {
    const w = window as unknown as RevealWindow;
    try {
      w.Reveal?.destroy();
    } catch {
      // ignore
    }
    setLoadError(null);
    setIsRetrying(true);
    const textarea = deckRef.current?.querySelector<HTMLTextAreaElement>(
      "textarea[data-template]"
    );
    if (textarea) {
      textarea.textContent = markdownRef.current;
    }
    loadScript(`${CDN}/dist/reveal.js`)
      .then(() =>
        Promise.all([
          loadScript(`${CDN}/plugin/markdown/markdown.js`),
          loadScript(`${CDN}/plugin/highlight/highlight.js`),
          loadScript(`${CDN}/plugin/notes/notes.js`),
        ])
      )
      .then(() => {
        const w = window as unknown as RevealWindow;
        w.Reveal?.initialize({
          ...REVEAL_CONFIG,
          plugins: [w.RevealMarkdown, w.RevealHighlight, w.RevealNotes],
        });
        setLoadError(null);
        setIsRetrying(false);
      })
      .catch((err: unknown) => {
        const message =
          err instanceof Error ? err.message : "Failed to load slide deck. Check your network connection.";
        setLoadError(message);
        setIsRetrying(false);
      });
  };

  if (loadError) {
    return (
      <div
        data-testid="reveal-error"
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
        <p style={{ margin: 0, fontSize: "16px", fontWeight: 500 }}>{loadError}</p>
        <Button variant="outline" size="sm" onClick={handleRetry} disabled={isRetrying}>
          {isRetrying ? "Retrying..." : "Retry"}
        </Button>
      </div>
    );
  }

  return (
    <div
      ref={deckRef}
      className="reveal"
      style={{ width: "100%", height: "100%" }}
    >
      <div className="slides">
        {/* Reveal.js Markdown plugin reads textarea[data-template].textContent */}
        <section
          data-markdown=""
          data-separator="^---$"
          data-separator-vertical="^--$"
          data-separator-notes="^Note:"
        >
          {/*
           * Hidden data-holder for the Reveal.js Markdown plugin.
           * Content is injected via textContent in useEffect before Reveal.initialize().
           * display:none removes it from both the visual layout and the accessibility tree.
           */}
          <textarea
            data-template
            readOnly
            defaultValue=""
            style={{ display: "none" }}
          />
        </section>
      </div>
    </div>
  );
}
