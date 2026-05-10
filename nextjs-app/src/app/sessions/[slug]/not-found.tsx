import Link from "next/link";

export default function SessionNotFound() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black font-mono">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black px-6 py-4 flex items-center justify-between">
        <Link
          href="/sessions"
          className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
        >
          ← All Sessions
        </Link>
        <nav className="flex gap-4 text-sm">
          <Link
            href="/sessions"
            className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
          >
            Sessions
          </Link>
          <Link
            href="/concepts"
            className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
          >
            Concepts
          </Link>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12 flex flex-col items-center justify-center text-center">
        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-widest mb-3">
          404 · Not Found
        </p>

        <h1 className="text-2xl font-bold text-black dark:text-zinc-50 mb-2">
          Session not found
        </h1>
        <p className="text-sm text-zinc-400 dark:text-zinc-500 mb-8 font-mono">
          The session you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>

        <Link
          href="/sessions"
          className="flex h-9 items-center gap-2 rounded-none bg-emerald-500 px-4 text-xs font-medium text-white hover:bg-emerald-600 transition-colors"
        >
          ← Back to Sessions
        </Link>
      </main>
    </div>
  );
}