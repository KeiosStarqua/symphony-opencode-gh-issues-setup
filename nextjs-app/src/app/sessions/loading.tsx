function SessionCardSkeleton() {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
      <div className="flex items-center justify-between">
        <div className="h-3 w-24 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-3 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      </div>
      <div className="h-4 w-3/4 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      <div className="h-3 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      <div className="flex gap-1.5 mt-auto pt-2">
        <div className="h-5 w-20 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-5 w-20 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      </div>
    </div>
  );
}

function FilterBarSkeleton() {
  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="relative">
        <div className="w-full h-10 pl-9 pr-4 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg" />
      </div>
      <div className="flex flex-wrap gap-2">
        <div className="h-7 w-12 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-7 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-7 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-7 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-7 w-12 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse ml-2" />
        <div className="h-7 w-20 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-7 w-20 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      </div>
    </div>
  );
}

function DownloadSectionSkeleton() {
  return (
    <div className="mt-12 p-5 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="h-4 w-40 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-1" />
        <div className="h-3 w-64 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      </div>
      <div className="h-9 w-32 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
    </div>
  );
}

function WeekSectionSkeleton() {
  return (
    <section>
      <div className="h-3 w-32 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-4" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <SessionCardSkeleton key={i} />
        ))}
      </div>
    </section>
  );
}

function FilterBarSkeleton() {
  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="h-10 w-full bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      <div className="flex flex-wrap gap-2">
        <div className="h-7 w-12 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-7 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-7 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <div className="h-7 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      </div>
    </div>
  );
}

function DownloadSectionSkeleton() {
  return (
    <div className="mt-12 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="h-4 w-40 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-1" />
        <div className="h-3 w-72 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
      </div>
      <div className="h-9 w-28 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
    </div>
  );
}

export default function Loading() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black font-mono">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black px-6 py-4 flex items-center justify-between">
        <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        <nav className="flex gap-4">
          <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
          <div className="h-4 w-16 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        </nav>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
        <div className="mb-6">
          <div className="h-9 w-48 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse mb-3" />
          <div className="h-4 w-96 bg-zinc-200 dark:bg-zinc-800 rounded animate-pulse" />
        </div>

        <FilterBarSkeleton />

        <div className="flex flex-col gap-12">
          {[1, 2, 3].map((week) => (
            <WeekSectionSkeleton key={week} />
          ))}
        </div>

        <DownloadSectionSkeleton />
      </main>
    </div>
  );
}