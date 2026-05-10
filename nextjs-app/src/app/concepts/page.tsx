import Link from "next/link";
import { getAllConcepts } from "@/lib/course";

export const metadata = {
  title: "Concepts — Symphony",
  description:
    "Browse all key concepts covered in the CA-Augmented Vibe Coding course, from Clean Architecture and Harness Engineering to Multi-Agent Orchestration.",
};

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const truncated = text.slice(0, max);
  const lastSpace = truncated.lastIndexOf(" ");
  return (lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated) + "…";
}

export default function ConceptsPage() {
  const concepts = getAllConcepts();

  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black font-mono">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
        >
          ← Symphony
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
            className="text-zinc-900 dark:text-zinc-50 font-medium"
          >
            Concepts
          </Link>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-black dark:text-zinc-50 mb-3">
            Key Concepts
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-base">
            {concepts.length} concepts across all 9 sessions — click any concept to see which sessions cover it.
          </p>
        </div>

        <ul className="flex flex-col divide-y divide-zinc-100 dark:divide-zinc-800">
          {concepts.map(({ concept, sessions: coveringSessions }) => (
            <li
              key={concept}
              id={encodeURIComponent(concept)}
              className="py-4 flex flex-col sm:flex-row sm:items-start gap-3"
            >
              <div className="sm:w-64 shrink-0">
                <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                  {concept}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {coveringSessions.map((session) => (
                  <Link
                    key={session.slug}
                    href={`/sessions/${session.slug}`}
                    className="inline-flex items-center gap-1 rounded-sm border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 text-xs text-zinc-600 dark:text-zinc-300 hover:border-emerald-400 dark:hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                  >
                    <span className="text-zinc-400 dark:text-zinc-500">
                      S{session.number}
                    </span>{" "}
                    {truncate(session.title, 30)}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
