import { Marp } from "@marp-team/marp-core";
import { NextResponse } from "next/server";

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

export async function GET() {
  try {
    const { html, css } = new Marp({ html: true }).render(markdown);
    const presentationHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Symphony Presentation</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: #09090b; overflow: hidden; }
    ${css}
  </style>
</head>
<body>
${html}
</body>
</html>`;
    return new NextResponse(presentationHtml, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to render presentation", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
