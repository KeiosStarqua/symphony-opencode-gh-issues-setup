"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Slides error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 p-8">
      <div className="text-center">
        <p className="text-sm font-medium text-destructive">Something went wrong</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-md">
          {error.digest ? (
            <>Error ID: {error.digest}</>
          ) : (
            error.message || "Unknown error occurred"
          )}
        </p>
      </div>
      <button
        onClick={reset}
        className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors font-mono border border-zinc-700 px-3 py-1.5 rounded hover:bg-zinc-800"
      >
        Try Again
      </button>
    </div>
  );
}