import { notFound } from "next/navigation";
import Link from "next/link";
import { sessions, getSessionBySlug, weekLabels } from "@/lib/course";

export function generateStaticParams() {
  return sessions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = getSessionBySlug(slug);
  if (!session) return {};
  return {
    title: `Session ${session.number}: ${session.title} — Symphony`,
    description: session.summary,
  };
}

export default async function SessionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = getSessionBySlug(slug);
  if (!session) notFound();

  const sessionIndex = sessions.findIndex((s) => s.slug === slug);
  const prev = sessionIndex > 0 ? sessions[sessionIndex - 1] : null;
  const next =
    sessionIndex < sessions.length - 1 ? sessions[sessionIndex + 1] : null;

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

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold uppercase tracking-widest mb-3">
          {weekLabels[session.week]} · Session {session.number} · {session.day}
        </p>

        <h1 className="text-2xl font-bold text-black dark:text-zinc-50 mb-2">
          {session.title}
        </h1>
        <p className="text-sm text-zinc-400 dark:text-zinc-500 mb-6 font-mono">
          {session.duration}
        </p>

        <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed mb-8">
          {session.summary}
        </p>

        {/* Objectives */}
        <section className="mb-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
            Objectives
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {session.objectives}
          </p>
        </section>

        {/* Concepts */}
        <section className="mb-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
            Key Concepts
          </h2>
          <div className="flex flex-wrap gap-2">
            {session.concepts.map((concept) => (
              <Link
                key={concept}
                href={`/concepts#${encodeURIComponent(concept)}`}
                className="inline-block rounded-sm border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-1 text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-400 dark:hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                {concept}
              </Link>
            ))}
          </div>
        </section>

        {/* Deliverable */}
        <section className="mb-8">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
            Deliverable
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {session.deliverable}
          </p>
        </section>

        {/* Actions */}
        <section className="flex flex-wrap gap-3 mb-10">
          <Link
            href={`/sessions/${slug}/slides`}
            className="flex h-9 items-center gap-2 rounded-none bg-emerald-500 px-4 text-xs font-medium text-white hover:bg-emerald-600 transition-colors"
          >
            ▶ View Slides
          </Link>
          <a
            href={`/api/slides/${slug}`}
            download={`${slug}.md`}
            className="flex h-9 items-center gap-2 rounded-none border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            ↓ Download Slides (.md)
          </a>
        </section>

        {/* External Resources */}
        {session.resources.length > 0 && (
          <section className="mb-10">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-3">
              Resources
            </h2>
            <ul className="flex flex-col gap-2">
              {session.resources.map((resource) => (
                <li key={resource.href}>
                  <a
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    {resource.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Prev / Next navigation */}
        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8 flex justify-between gap-4">
          {prev ? (
            <Link
              href={`/sessions/${prev.slug}`}
              className="flex flex-col gap-1 text-left group max-w-xs"
            >
              <span className="text-xs text-zinc-400 dark:text-zinc-500">
                ← Previous
              </span>
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                Session {prev.number}: {prev.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              href={`/sessions/${next.slug}`}
              className="flex flex-col gap-1 text-right group max-w-xs ml-auto"
            >
              <span className="text-xs text-zinc-400 dark:text-zinc-500">
                Next →
              </span>
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                Session {next.number}: {next.title}
              </span>
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
