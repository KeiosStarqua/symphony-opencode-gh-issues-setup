import { Marp } from "@marp-team/marp-core";
import { decode } from "html-entities";

const marp = new Marp({
  html: true,
});

const markdown = `
<!-- theme: uncover -->
<!-- headingDivider: 1 -->

# Symphony
## Agent Orchestration

---

## What is Symphony?

Symphony turns project work into isolated, autonomous implementation runs

- Teams manage work instead of supervising coding agents
- GitHub Integration for seamless workflow
- Concurrent Agent Management

---

## Features

- **Autonomous Agent Execution**
- **GitHub Integration**
- **Workspace Isolation**
- **Retry Logic**
- **Progress Tracking**

---

## How It Works

1. **Poll** - Symphony polls your GitHub Project for issues
2. **Claim** - Issues are claimed and assigned isolated workspaces
3. **Run** - Coding agents execute the work autonomously
4. **Complete** - Agents submit proof of work (PRs, CI status)
5. **Manage** - Team leads review and accept completed work

---

## Architecture

- **Next.js** - Modern React framework
- **Python Backend** - Agent orchestration
- **GitHub API** - Issue and PR management
- **Workspace Isolation** - Secure execution environment

---

## Get Started

1. Connect your GitHub repository
2. Define your project issues
3. Let Symphony handle the rest

---

# Thank You

Questions?
`;

const { html, css } = marp.render(markdown);

export default function Presentation() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <style>{css}</style>
      <header className="p-4 border-b border-zinc-800">
        <h1 className="text-zinc-50 text-lg font-mono">Symphony Presentation</h1>
      </header>
      <main
        className="flex-1 flex items-center justify-center p-8"
        dangerouslySetInnerHTML={{ __html: decode(html) }}
      />
    </div>
  );
}