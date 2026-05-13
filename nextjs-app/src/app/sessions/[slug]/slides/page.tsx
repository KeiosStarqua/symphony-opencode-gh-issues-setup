import { notFound } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import fs from "fs";
import path from "path";
import { sessions, getSessionBySlug } from "@/lib/course";
import { MarpDeck } from "@/components/marp-deck";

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
    title: `Slides: ${session.title} — Symphony`,
  };
}

export default async function SlidesPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = getSessionBySlug(slug);
  if (!session) notFound();

  const sessionNumber = session.number;
  const slidePath = path.join(
    process.cwd(),
    "src",
    "content",
    "slides",
    `session-${sessionNumber}.md`
  );

  let markdown = "";
  try {
    markdown = fs.readFileSync(slidePath, "utf-8");
  } catch {
    notFound();
  }

  return (
    <div className="h-screen bg-zinc-950 flex flex-col overflow-hidden">
      <header className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between shrink-0">
        <Link
          href={`/sessions/${slug}`}
          className="text-xs text-zinc-400 hover:text-zinc-50 transition-colors font-mono"
        >
          ← Back to Session {session.number}
        </Link>
        <span className="text-xs text-zinc-500 font-mono">
          Session {session.number}: {session.title}
        </span>
        <a
          href={`/api/slides/${slug}`}
          download={`${slug}.md`}
          className="text-xs text-zinc-400 hover:text-emerald-400 transition-colors font-mono"
        >
          ↓ Download .md
        </a>
      </header>
      <main className="flex-1 overflow-hidden">
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-full">
              <div className="text-xs text-zinc-500 font-mono animate-pulse">
                Loading slides...
              </div>
            </div>
          }
        >
          <MarpDeck markdown={markdown} />
        </Suspense>
      </main>
    </div>
  );
}
