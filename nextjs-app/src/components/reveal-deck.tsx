"use client";

import { useEffect, useRef } from "react";

interface RevealDeckProps {
  markdown: string;
}

/** Strip YAML frontmatter that Marp uses (between the first pair of --- delimiters). */
function stripMarpFrontmatter(md: string): string {
  return md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "").trim();
}

const CDN = "https://cdn.jsdelivr.net/npm/reveal.js@5.1.0";

/** Scripts already inserted into the document to avoid duplicates. */
const loadedScripts = new Set<string>();

interface RevealWindow extends Window {
  Reveal?: {
    initialize: (config: Record<string, unknown>) => void;
    destroy: () => void;
  };
  RevealMarkdown?: unknown;
  RevealHighlight?: unknown;
  RevealNotes?: unknown;
}

function addCSS(href: string) {
  if (document.querySelector(`link[data-reveal-href="${href}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.dataset.revealHref = href;
  document.head.appendChild(link);
}

function addScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (loadedScripts.has(src)) {
      resolve();
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => {
      loadedScripts.add(src);
      resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

export function RevealDeck({ markdown }: RevealDeckProps) {
  const deckRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
  /**
   * Processed once from the initial prop. This component does not support
   * dynamic markdown updates — the parent (a Next.js server page) always
   * renders the same content for a given session route.
   */
  const markdownRef = useRef(stripMarpFrontmatter(markdown));

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    // Reveal.js Markdown plugin reads the textContent of textarea[data-template]
    const textarea = deckRef.current?.querySelector<HTMLTextAreaElement>(
      "textarea[data-template]"
    );
    if (textarea) {
      textarea.textContent = markdownRef.current;
    }

    // Load Reveal.js CSS
    addCSS(`${CDN}/dist/reset.css`);
    addCSS(`${CDN}/dist/reveal.css`);
    addCSS(`${CDN}/dist/theme/night.css`);
    addCSS(`${CDN}/plugin/highlight/monokai.css`);

    // Load Reveal.js core then plugins, then initialise
    addScript(`${CDN}/dist/reveal.js`)
      .then(() =>
        Promise.all([
          addScript(`${CDN}/plugin/markdown/markdown.js`),
          addScript(`${CDN}/plugin/highlight/highlight.js`),
          addScript(`${CDN}/plugin/notes/notes.js`),
        ])
      )
      .then(() => {
        const w = window as unknown as RevealWindow;
        w.Reveal?.initialize({
          hash: true,
          slideNumber: "c/t",
          transition: "slide",
          transitionSpeed: "fast",
          backgroundTransition: "fade",
          controls: true,
          progress: true,
          center: true,
          margin: 0.06,
          plugins: [w.RevealMarkdown, w.RevealHighlight, w.RevealNotes],
        });
      })
      .catch((err: unknown) => {
        console.error("Reveal.js load error:", err);
      });

    return () => {
      // Destroy the Reveal.js instance when the component unmounts so that
      // re-mounting (e.g. React Strict Mode double-invoke) works correctly.
      initializedRef.current = false;
      const w = window as unknown as RevealWindow;
      try {
        w.Reveal?.destroy();
      } catch {
        // destroy() may throw if called before full initialisation; safe to ignore
      }
    };
  }, []); // intentionally empty — initialise once per mount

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
          {/* Content is injected via textContent in useEffect before Reveal.initialize() */}
          <textarea
            data-template
            readOnly
            defaultValue=""
            aria-label="Slide content markdown"
          />
        </section>
      </div>
    </div>
  );
}
