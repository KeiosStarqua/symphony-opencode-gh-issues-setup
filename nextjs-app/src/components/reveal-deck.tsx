"use client";

import { useEffect, useRef } from "react";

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
  /**
   * Processed once from the initial prop. This component does not support
   * dynamic markdown updates — the parent (a Next.js server page) always
   * renders the same content for a given session route.
   */
  const markdownRef = useRef(stripMarpFrontmatter(markdown));
  /**
   * Theme is captured once on mount — changing it after render is not supported
   * since it would require reloading stylesheets and re-initialising Reveal.js.
   */
  const themeRef = useRef(theme);

  useEffect(() => {
    /** Prevents async callbacks from running after this mount is cleaned up. */
    let cancelled = false;

    /** CSS links inserted by this mount — removed on cleanup. */
    const insertedLinks: HTMLLinkElement[] = [];

    const trackCSS = (href: string) => {
      const link = addCSS(href);
      if (link) insertedLinks.push(link);
    };

    // Reveal.js Markdown plugin reads the textContent of textarea[data-template]
    const textarea = deckRef.current?.querySelector<HTMLTextAreaElement>(
      "textarea[data-template]"
    );
    if (textarea) {
      textarea.textContent = markdownRef.current;
    }

    // Load Reveal.js CSS (theme is controlled by the prop)
    trackCSS(`${CDN}/dist/reset.css`);
    trackCSS(`${CDN}/dist/reveal.css`);
    trackCSS(`${CDN}/dist/theme/${themeRef.current}.css`);
    trackCSS(`${CDN}/plugin/highlight/monokai.css`);

    // Load Reveal.js core then plugins, then initialise
    loadScript(`${CDN}/dist/reveal.js`)
      .then(() =>
        Promise.all([
          loadScript(`${CDN}/plugin/markdown/markdown.js`),
          loadScript(`${CDN}/plugin/highlight/highlight.js`),
          loadScript(`${CDN}/plugin/notes/notes.js`),
        ])
      )
      .then(() => {
        if (cancelled) return;
        const w = window as unknown as RevealWindow;
        w.Reveal?.initialize({
          ...REVEAL_CONFIG,
          plugins: [w.RevealMarkdown, w.RevealHighlight, w.RevealNotes],
        });
      })
      .catch((err: unknown) => {
        console.error("Reveal.js load error:", err);
      });

    return () => {
      // Mark this effect invocation as done so the async callbacks skip
      // Reveal.initialize() if they fire after unmount.
      cancelled = true;

      // Remove CSS injected by this mount to avoid style leaks across
      // mount/unmount cycles (e.g. React Strict Mode double-invoke).
      insertedLinks.forEach((link) => link.remove());

      // Destroy the Reveal.js instance if it was fully initialised.
      const w = window as unknown as RevealWindow;
      try {
        w.Reveal?.destroy();
      } catch {
        // destroy() may throw if called before full initialisation; safe to ignore
      }
    };
  }, []); // intentionally empty — React guarantees this runs once per mount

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
