"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { sessions, weekLabels, type Session } from "@/lib/course";
import { truncate } from "@/lib/utils";

const weekNumbers = [1, 2, 3] as const;
const allConcepts = Array.from(
  new Set(sessions.flatMap((s) => s.concepts))
).sort();

type FilterState = {
  search: string;
  week: number | null;
  concept: string | null;
};

function FilterBar({
  filters,
  onChange,
  isDebouncing,
}: {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  isDebouncing?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 mb-8">
      <div className="relative">
        <input
          type="search"
          aria-label="Search sessions by title"
          placeholder={isDebouncing ? "Filtering…" : "Search sessions…"}
          value={filters.search}
          disabled={isDebouncing}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="w-full h-10 pl-9 pr-4 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 dark:text-zinc-500 pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
          />
        </svg>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="text-xs text-zinc-400 dark:text-zinc-500 self-center mr-1">
          Week:
        </span>
        <button
          aria-pressed={filters.week === null}
          onClick={() => onChange({ ...filters, week: null })}
          className="h-7 px-3 text-xs rounded-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 dark:focus:ring-offset-black aria-pressed:bg-emerald-100 dark:aria-pressed:bg-emerald-900/40 aria-pressed:text-emerald-700 dark:aria-pressed:text-emerald-300 aria-pressed:border-emerald-300 dark:aria-pressed:border-emerald-700 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-emerald-400 dark:hover:border-emerald-600 hover:text-zinc-900 dark:hover:text-zinc-50"
        >
          All
        </button>
        {weekNumbers.map((w) => (
          <button
            key={w}
            aria-pressed={filters.week === w}
            onClick={() => onChange({ ...filters, week: w })}
            className="h-7 px-3 text-xs rounded-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 dark:focus:ring-offset-black aria-pressed:bg-emerald-100 dark:aria-pressed:bg-emerald-900/40 aria-pressed:text-emerald-700 dark:aria-pressed:text-emerald-300 aria-pressed:border-emerald-300 dark:aria-pressed:border-emerald-700 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-emerald-400 dark:hover:border-emerald-600 hover:text-zinc-900 dark:hover:text-zinc-50"
          >
            Week {w}
          </button>
        ))}

        <span className="text-xs text-zinc-400 dark:text-zinc-500 self-center mx-2">
          Topic:
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            aria-pressed={filters.concept === null}
            onClick={() => onChange({ ...filters, concept: null })}
            className="h-7 px-3 text-xs rounded-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 dark:focus:ring-offset-black aria-pressed:bg-emerald-100 dark:aria-pressed:bg-emerald-900/40 aria-pressed:text-emerald-700 dark:aria-pressed:text-emerald-300 aria-pressed:border-emerald-300 dark:aria-pressed:border-emerald-700 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-emerald-400 dark:hover:border-emerald-600 hover:text-zinc-900 dark:hover:text-zinc-50"
          >
            All
          </button>
          {allConcepts.map((concept) => (
            <button
              key={concept}
              aria-pressed={filters.concept === concept}
              onClick={() =>
                onChange({
                  ...filters,
                  concept: filters.concept === concept ? null : concept,
                })
              }
              className="h-7 px-3 text-xs rounded-sm border transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1 dark:focus:ring-offset-black aria-pressed:bg-emerald-100 dark:aria-pressed:bg-emerald-900/40 aria-pressed:text-emerald-700 dark:aria-pressed:text-emerald-300 aria-pressed:border-emerald-300 dark:aria-pressed:border-emerald-700 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400 hover:border-emerald-400 dark:hover:border-emerald-600 hover:text-zinc-900 dark:hover:text-zinc-50"
            >
              {concept}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function SessionCard({ session }: { session: Session }) {
  return (
    <Link
      href={`/sessions/${session.slug}`}
      className="group flex flex-col gap-3 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-emerald-400 dark:hover:border-emerald-500 hover:shadow-sm transition-all"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">
          Session {session.number} · {session.day}
        </span>
        <span className="text-xs text-zinc-400 dark:text-zinc-500 font-mono">
          {session.duration}
        </span>
      </div>
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
        {session.title}
      </h3>
      <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
        {truncate(session.summary, 100)}
      </p>
      <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
        {session.concepts.slice(0, 2).map((concept) => (
          <span
            key={concept}
            className="inline-block rounded-sm bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs text-zinc-600 dark:text-zinc-300"
          >
            {concept}
          </span>
        ))}
        {session.concepts.length > 2 && (
          <span className="inline-block rounded-sm bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 text-xs text-zinc-500 dark:text-zinc-400">
            +{session.concepts.length - 2} more
          </span>
        )}
      </div>
    </Link>
  );
}

function EmptyState({ search, week, concept }: FilterState) {
  const parts = [];
  if (search) parts.push(`"${search}"`);
  if (week) parts.push(`Week ${week}`);
  if (concept) parts.push(concept);
  const description =
    parts.length > 0
      ? `No sessions match ${parts.join(", ")}`
      : "No sessions found";

  return (
    <div className="py-16 text-center">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
      <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
        Try adjusting your search or filters
      </p>
    </div>
  );
}

export default function SessionsPage() {
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    week: null,
    concept: null,
  });
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [isDebouncing, setIsDebouncing] = useState(false);

  useEffect(() => {
    if (filters.search === debouncedSearch) return;
    setIsDebouncing(true);
    const timer = setTimeout(() => {
      setDebouncedSearch(filters.search);
      setIsDebouncing(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [filters.search, debouncedSearch]);

  const filtered = useMemo(() => {
    return sessions.filter((s) => {
      if (filters.week !== null && s.week !== filters.week) return false;
      if (
        filters.concept !== null &&
        !s.concepts.includes(filters.concept)
      )
        return false;
      if (
        debouncedSearch &&
        !s.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
        return false;
      return true;
    });
  }, [filters.week, filters.concept, debouncedSearch]);

  const hasFilters = filters.search || filters.week !== null || filters.concept !== null;

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black font-mono">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
          ← Symphony
        </Link>
        <nav className="flex gap-4 text-sm">
          <Link href="/sessions" className="text-zinc-900 dark:text-zinc-50 font-medium">
            Sessions
          </Link>
          <Link href="/concepts" className="text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors">
            Concepts
          </Link>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-12">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-3">
            Course Sessions
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-base">
            {hasFilters
              ? `${filtered.length} of 9 sessions`
              : "9 sessions · 3 weeks · 120 mins each · Clean Architecture + Harness Engineering + Multi-Agent Orchestration"}
          </p>
        </div>

        <FilterBar filters={filters} onChange={setFilters} isDebouncing={isDebouncing} />

        {filtered.length === 0 ? (
          <EmptyState {...filters} />
        ) : (
          <div className="flex flex-col gap-12">
            {weekNumbers.map((week) => {
              const weekSessions = filtered.filter((s) => s.week === week);
              if (weekSessions.length === 0) return null;
              return (
                <section key={week}>
                  <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-4">
                    {weekLabels[week]}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {weekSessions.map((session) => (
                      <SessionCard key={session.slug} session={session} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        <div className="mt-12 p-5 rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              Download all resources
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Slide decks + course book — everything you need, in one ZIP.
            </p>
          </div>
          <a
            href="/api/resources/bundle"
            className="shrink-0 flex h-9 items-center justify-center gap-2 rounded-none border border-emerald-500 px-4 text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white transition-colors"
          >
            ↓ Download All
          </a>
        </div>
      </main>
    </div>
  );
}