import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-8 text-center sm:items-start sm:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            Symphony
          </h1>
          <p className="max-w-2xl text-xl leading-8 text-zinc-600 dark:text-zinc-400">
            Symphony turns project work into isolated, autonomous implementation runs,
            allowing teams to manage work instead of supervising coding agents.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-6 w-full max-w-2xl">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50">Features</h2>
          <ul className="grid grid-cols-1 gap-4 text-base text-zinc-600 dark:text-zinc-400 sm:grid-cols-2">
            <li className="flex items-start gap-3">
              <span className="text-emerald-500">&#10003;</span>
              Autonomous Agent Execution
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-500">&#10003;</span>
              GitHub Integration
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-500">&#10003;</span>
              Concurrent Agent Management
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-500">&#10003;</span>
              Workspace Isolation
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-500">&#10003;</span>
              Retry Logic
            </li>
            <li className="flex items-start gap-3">
              <span className="text-emerald-500">&#10003;</span>
              Progress Tracking
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-6 w-full max-w-2xl">
          <h2 className="text-2xl font-semibold text-black dark:text-zinc-50">How It Works</h2>
          <ol className="flex flex-col gap-4 text-base text-zinc-600 dark:text-zinc-400">
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-medium text-white">1</span>
              <span><strong>Poll:</strong> Symphony polls your GitHub Project for issues in active states</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-medium text-white">2</span>
              <span><strong>Claim:</strong> Issues are claimed and assigned isolated workspaces</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-medium text-white">3</span>
              <span><strong>Run:</strong> Coding agents execute the work autonomously</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-medium text-white">4</span>
              <span><strong>Complete:</strong> Agents submit proof of work (PRs, CI status)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-sm font-medium text-white">5</span>
              <span><strong>Manage:</strong> Team leads review and accept completed work</span>
            </li>
          </ol>
        </div>

        <div className="mt-12 flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 text-white transition-colors hover:bg-emerald-600 md:w-[200px]"
            href="/sessions"
          >
            Explore the Course →
          </Link>
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[200px]"
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/globe.svg"
              alt="GitHub"
              width={16}
              height={16}
            />
            View on GitHub
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[200px]"
            href="https://openai.com/index/harness-engineering/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn More
          </a>
        </div>
      </main>
    </div>
  );
}
