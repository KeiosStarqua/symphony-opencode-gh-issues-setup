function SessionDetailSkeleton() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black font-mono">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black px-6 py-4 flex items-center justify-between">
        <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <nav className="flex gap-4">
          <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        </nav>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12">
        <div className="h-3 w-48 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="h-8 w-96 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="h-4 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-8" />

        <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="h-4 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-8" />

        <div className="h-3 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-8" />

        <div className="h-3 w-28 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="flex gap-2 mb-8">
          <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          <div className="h-6 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        </div>

        <div className="h-3 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3" />
        <div className="h-4 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-10" />

        <div className="flex gap-3 mb-10">
          <div className="h-9 w-32 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          <div className="h-9 w-36 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        </div>

        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8 flex justify-between">
          <div className="h-12 w-40 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          <div className="h-12 w-40 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        </div>
      </main>
    </div>
  );
}

export default function Loading() {
  return <SessionDetailSkeleton />;
}