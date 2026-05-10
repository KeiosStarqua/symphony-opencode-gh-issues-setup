export type Resource = {
  label: string;
  href: string;
  kind: "link" | "download";
};

export type Session = {
  slug: string;
  week: number;
  number: number;
  day: string;
  title: string;
  summary: string;
  duration: string;
  objectives: string;
  concepts: string[];
  deliverable: string;
  resources: Resource[];
};

export const sessions: Session[] = [
  {
    slug: "session-1-clean-architecture",
    week: 1,
    number: 1,
    day: "Monday",
    title: "Clean Architecture for Multi-Agent Environments",
    summary:
      "Experience why unstructured code breaks agent collaboration and explore a repo structure that lets agents work in parallel without stepping on each other.",
    duration: "120 mins",
    objectives:
      "Experience why unstructured code breaks agent collaboration; explore a repo structure that lets agents work in parallel without stepping on each other",
    concepts: [
      "Dependency Rule",
      "Module Isolation",
      "6-Layer Stack (Types → Config → Repo → Service → Runtime → UI)",
      "Agent-Friendly Boundaries",
    ],
    deliverable:
      "A CA-compliant project skeleton with Biome boundary rules and one structural test.",
    resources: [
      {
        label: "Clean Architecture by Robert C. Martin",
        href: "https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html",
        kind: "link",
      },
      {
        label: "Biome — Toolchain for the Web",
        href: "https://biomejs.dev",
        kind: "link",
      },
    ],
  },
  {
    slug: "session-2-harness-engineering",
    week: 1,
    number: 2,
    day: "Wednesday",
    title: "Harness Engineering — Designing the Environment for Agents",
    summary:
      "Shift your mental model from 'code writer' to 'environment designer'. Build an agent-legible repository with structured knowledge so agents can onboard in under 5 minutes.",
    duration: "120 mins",
    objectives:
      "Shift mental model from 'code writer' to 'environment designer'; build an agent-legible repo",
    concepts: [
      "Agent Legibility",
      "Progressive Disclosure",
      "Repository as System of Record",
      "Harness Engineering",
      "AGENTS.md as Table of Contents",
    ],
    deliverable: "AGENTS.md (~100 lines) + docs/ structure with indexed knowledge base.",
    resources: [
      {
        label: "OpenAI Harness Engineering",
        href: "https://openai.com/index/harness-engineering/",
        kind: "link",
      },
      {
        label: "Martin Fowler — Harness Engineering",
        href: "https://martinfowler.com/articles/exploring-gen-ai/harness-engineering.html",
        kind: "link",
      },
    ],
  },
  {
    slug: "session-3-opencode",
    week: 1,
    number: 3,
    day: "Friday",
    title: "OpenCode CLI & Web — Maximizing Speed",
    summary:
      "Master the OpenCode CLI and web UI for fast, context-aware agent sessions. Run parallel agent sessions and see output quality jump when the harness is active.",
    duration: "120 mins",
    objectives:
      "Master OpenCode CLI and web UI for fast, context-aware agent sessions",
    concepts: [
      "OpenCode CLI",
      "Context Injection",
      "App-Server Protocol (JSON-RPC over stdio)",
      "Parallel Sessions",
      "@mention Strategy",
    ],
    deliverable:
      "CA project scaffolded by OpenCode with harness active; parallel session logs documented.",
    resources: [
      {
        label: "OpenCode GitHub",
        href: "https://github.com/sst/opencode",
        kind: "link",
      },
    ],
  },
  {
    slug: "session-4-taste-invariants",
    week: 2,
    number: 4,
    day: "Monday",
    title: "Taste Invariants — Quality Gates Agents Cannot Bypass",
    summary:
      "Build deterministic quality gates that encode team standards and teach agents to self-correct using linter error messages as positive prompt injection.",
    duration: "120 mins",
    objectives:
      "Build deterministic quality gates that encode team standards — and teach agents to self-correct",
    concepts: [
      "Taste Invariants",
      "Positive Prompt Injection",
      "Custom Linters",
      "Parse-Don't-Validate",
      "Vitest Coverage Thresholds",
    ],
    deliverable:
      "Custom Biome rules + Vitest structural tests + CI pipeline with taste invariant enforcement.",
    resources: [
      {
        label: "Biome Custom Rules",
        href: "https://biomejs.dev/linter/",
        kind: "link",
      },
      {
        label: "Parse, Don't Validate",
        href: "https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/",
        kind: "link",
      },
    ],
  },
  {
    slug: "session-5-observability",
    week: 2,
    number: 5,
    day: "Wednesday",
    title: "Application Legibility — Observability as Agent Context",
    summary:
      "Give agents 'eyes' into the running app so they can self-validate and self-fix. Structured logs, metrics, and MCP tools let agents run for hours while humans sleep.",
    duration: "120 mins",
    objectives:
      "Give agents 'eyes' into the running app so they can self-validate and self-fix",
    concepts: [
      "Application Legibility",
      "Git Worktree Isolation",
      "MCP Skills",
      "Observability as Agent Context",
      "Structured Logging with OpenTelemetry",
    ],
    deliverable:
      "App with per-worktree isolation, structured observability, and MCP tool for agent self-validation.",
    resources: [
      {
        label: "OpenTelemetry",
        href: "https://opentelemetry.io/",
        kind: "link",
      },
      {
        label: "Git Worktrees",
        href: "https://git-scm.com/docs/git-worktree",
        kind: "link",
      },
    ],
  },
  {
    slug: "session-6-garbage-collection",
    week: 2,
    number: 6,
    day: "Friday",
    title: "Garbage Collection & Drift Prevention",
    summary:
      "Implement automated systems to fight AI slop and prevent architectural drift from compounding. Treat technical debt like a high-interest loan — pay it down continuously.",
    duration: "120 mins",
    objectives:
      "Implement automated systems to fight AI slop and prevent architectural drift from compounding",
    concepts: [
      "Golden Principles",
      "Doc-Gardening Agent",
      "Quality Grades",
      "Automated Drift Detection",
      "Auto-remediation PRs",
    ],
    deliverable:
      "Automated garbage collection — scheduled scans + auto-remediation PRs + quality grade tracking.",
    resources: [
      {
        label: "GitHub Actions Cron Jobs",
        href: "https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule",
        kind: "link",
      },
    ],
  },
  {
    slug: "session-7-symphony",
    week: 3,
    number: 7,
    day: "Monday",
    title: "Symphony — Multi-Agent Orchestration at Scale",
    summary:
      "Implement Symphony-style orchestration: issue tracker as control plane, objectives-based agents, self-healing pipelines. Achieve +500% landed PRs.",
    duration: "120 mins",
    objectives:
      "Implement Symphony-style orchestration: issue tracker as control plane, objectives-based agents, self-healing pipelines",
    concepts: [
      "Issue Tracker as Control Plane",
      "WORKFLOW.md Contract",
      "Objectives-Based Agents",
      "Proof of Work",
      "DAG Task Dependencies",
    ],
    deliverable:
      "Working Symphony orchestrator — GitHub Issues + WORKFLOW.md + parallel agents + self-healing CI.",
    resources: [
      {
        label: "Symphony GitHub Repository",
        href: "https://github.com/openai/symphony",
        kind: "link",
      },
      {
        label: "OpenAI Symphony Announcement",
        href: "https://openai.com/index/open-source-codex-orchestration-symphony/",
        kind: "link",
      },
    ],
  },
  {
    slug: "session-8-shadcnui",
    week: 3,
    number: 8,
    day: "Wednesday",
    title: "shadcn/ui — Beautiful Web Without the 'AI Feeling'",
    summary:
      "Build consistent, polished UIs using shadcn/ui theming — and keep the UI layer CA-compliant. Design tokens and CSS variables become taste invariants for the UI layer.",
    duration: "120 mins",
    objectives:
      "Build consistent, polished UIs using shadcn/ui theming — and keep the UI layer CA-compliant",
    concepts: [
      "shadcn/ui Theming",
      "Design Tokens",
      "CSS Variables",
      "Interface Layer in Clean Architecture",
      "Copy-Paste Components",
    ],
    deliverable:
      "shadcn/ui themed orchestration dashboard — CA-compliant, custom design tokens, agent-generated components.",
    resources: [
      {
        label: "shadcn/ui Documentation",
        href: "https://ui.shadcn.com",
        kind: "link",
      },
    ],
  },
  {
    slug: "session-9-capstone",
    week: 3,
    number: 9,
    day: "Friday",
    title: "Capstone — From Issue to Deployed Product",
    summary:
      "Apply everything end-to-end: engineer writes 0 lines of code — only steers. File issues, review proof of work, approve merges, and measure throughput per engineer.",
    duration: "120 mins",
    objectives:
      "Apply everything end-to-end: engineer writes 0 lines of code — only steers",
    concepts: [
      "End-to-End Integration",
      "Production Harness",
      "Proof of Work",
      "Engineer as Environment Designer",
      "Throughput Measurement",
    ],
    deliverable:
      "Deployed MVP — CA + Harness + Symphony + shadcn/ui — 0 lines of code written by the engineer.",
    resources: [
      {
        label: "Harness Engineering Checklist",
        href: "https://openai.com/index/harness-engineering/",
        kind: "link",
      },
    ],
  },
];

export const weekLabels: Record<number, string> = {
  1: "Week 1 — Foundations",
  2: "Week 2 — Harness Engineering Deep Dive",
  3: "Week 3 — Symphony, UI & Capstone",
};

export function getSessionBySlug(slug: string): Session | undefined {
  return sessions.find((s) => s.slug === slug);
}

export function getAllConcepts(): { concept: string; sessions: Session[] }[] {
  const map = new Map<string, Session[]>();
  for (const session of sessions) {
    for (const concept of session.concepts) {
      if (!map.has(concept)) map.set(concept, []);
      map.get(concept)!.push(session);
    }
  }
  return Array.from(map.entries())
    .map(([concept, sessions]) => ({ concept, sessions }))
    .sort((a, b) => a.concept.localeCompare(b.concept));
}
