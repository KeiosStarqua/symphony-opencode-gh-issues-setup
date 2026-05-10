import Link from "next/link";
import { sessions, weekLabels } from "@/lib/course";

export const metadata = {
  title: "Course Sessions — Symphony",
  description:
    "Explore all 9 sessions of the CA-Augmented Vibe Coding course: Clean Architecture, Harness Engineering, OpenCode, Taste Invariants, Observability, Garbage Collection, Symphony, shadcn/ui, and Capstone.",
};

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const truncated = text.slice(0, max);
  const lastSpace = truncated.lastIndexOf(" ");
  return (lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated) + "…";
}

const weekNumbers = [1, 2, 3] as const;

export default function SessionsPage() {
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
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-3">
            Course Sessions
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-base">
            9 sessions · 3 weeks · 120 mins each · Clean Architecture + Harness Engineering + Multi-Agent Orchestration
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {weekNumbers.map((week) => {
            const weekSessions = sessions.filter((s) => s.week === week);
            return (
              <section key={week}>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-4">
                  {weekLabels[week]}
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {weekSessions.map((session) => (
                    <Link
                      key={session.slug}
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
                  ))}
                </div>
              </section>
            );
          })}
        </div>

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
