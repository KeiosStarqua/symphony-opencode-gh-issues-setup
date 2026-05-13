"use client";

import { useState, useEffect, useCallback } from "react";
import { renderMarpMarkdown } from "@/lib/marp";
import { Button } from "@/components/ui/button";

interface MarpDeckProps {
  markdown: string;
  className?: string;
}

function MarpDeckError({
  error,
  onRetry,
}: {
  error: string;
  onRetry: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 p-8">
      <div className="text-center">
        <p className="text-sm font-medium text-destructive">Failed to render slides</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-md">{error}</p>
      </div>
      <Button onClick={onRetry} variant="outline" size="sm">
        Try Again
      </Button>
    </div>
  );
}

function MarpDeckSkeleton() {
  return (
    <div className="flex flex-col h-full" data-testid="marp-loading">
      <div className="flex-1 flex items-center justify-center">
        <div className="space-y-4 w-full max-w-lg px-4">
          <div className="h-64 bg-muted animate-pulse rounded" />
          <div className="flex gap-2 justify-center">
            <div className="h-8 w-8 bg-muted animate-pulse rounded" />
            <div className="h-8 w-8 bg-muted animate-pulse rounded" />
            <div className="h-8 w-8 bg-muted animate-pulse rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function MarpDeck({ markdown, className }: MarpDeckProps) {
  const [state, setState] = useState<{
    status: "loading" | "success" | "error";
    html?: string;
    css?: string;
    error?: string;
  }>({ status: "loading" });

  useEffect(() => {
    const doRender = async () => {
      setState({ status: "loading" });
      try {
        const result = await renderMarpMarkdown(markdown);
        setState({ status: "success", html: result.html, css: result.css });
      } catch (err) {
        setState({
          status: "error",
          error: err instanceof Error ? err.message : "Unknown error occurred",
        });
      }
    };
    doRender();
  }, [markdown]);

  const handleRetry = useCallback(() => {
    const doRender = async () => {
      setState({ status: "loading" });
      try {
        const result = await renderMarpMarkdown(markdown);
        setState({ status: "success", html: result.html, css: result.css });
      } catch (err) {
        setState({
          status: "error",
          error: err instanceof Error ? err.message : "Unknown error occurred",
        });
      }
    };
    doRender();
  }, [markdown]);

  if (state.status === "loading") {
    return <MarpDeckSkeleton />;
  }

  if (state.status === "error") {
    return <MarpDeckError error={state.error!} onRetry={handleRetry} />;
  }

  return (
    <div className={className}>
      <style>{state.css}</style>
      <div dangerouslySetInnerHTML={{ __html: state.html ?? "" }} />
    </div>
  );
}