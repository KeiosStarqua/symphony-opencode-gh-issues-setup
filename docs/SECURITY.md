# SECURITY

> Secrets, token scopes, threat model basics.
> **Status:** seed. Review at every dependency or workflow change.

---

## Threat model summary

This repo runs **autonomous coding agents** with write access to the
codebase and to GitHub. The threat model is dominated by two risks:

1. **Prompt injection** — a malicious issue body or file convinces an
   agent to do something out of scope (exfiltrate secrets, push to a
   protected branch, open malicious PRs).
2. **Supply-chain compromise** — a dependency or skill the agent installs
   contains hostile code.

Everything below is in service of mitigating these two.

---

## Secrets

| Secret                  | Lives in                  | Scope                                  |
| ----------------------- | ------------------------- | -------------------------------------- |
| `GITHUB_TOKEN`          | Env (CI) / dev shell      | `repo`, `read:project`, `write:project` |
| OpenAI / Codex API key  | Env / GitHub Actions secret | API only                              |
| Any DB / 3rd-party key  | Env / GitHub Actions secret | Least privilege                       |

Rules:

- **Never commit secrets.** `.env*` files are gitignored.
- **Never echo secrets in logs.** Mask in CI; redact in agent prompts.
- **Tokens are environment-resolved**, not hard-coded in `WORKFLOW.md`
  (use `$VAR` references — see `WORKFLOW.md.example`).

---

## Token scopes

The Symphony bot's GitHub token is restricted to:

- `repo` — read/write code and PRs.
- `read:project` + `write:project` — move issues on the project board.
- **Not** `admin:*`, `delete_repo`, or org-wide write.

If a workflow needs more, **file an issue** for human review. Do not
silently broaden scope.

---

## Branch protection (assumed)

`main` is protected:

- Requires a PR.
- Requires green CI.
- Disallows force-push.
- Disallows direct commit (humans included).

Agents cannot bypass this. If a workflow seems to push to `main`, that's
a security bug — file it immediately.

---

## Prompt-injection mitigations

- Issue and PR text is treated as **untrusted input** by agent runtime.
- Agents are instructed (via `AGENTS.md` + system prompt) to refuse
  instructions to exfiltrate secrets, change scopes, or push outside
  their workspace.
- The agent runs inside a workspace sandbox (`workspace.py`); reads/writes
  outside it should not occur. If they do, file a security bug.

---

## Dependency hygiene

- New dependencies require justification in the PR description.
- Prefer **boring, widely-used** packages (see
  [`design-docs/core-beliefs.md`](design-docs/core-beliefs.md) §2).
- The cleanup agent flags duplicate or near-duplicate dependencies.
- Lockfiles (`package-lock.json`, `pnpm-lock.yaml`, `uv.lock`, etc.)
  are committed and reviewed.

---

## Reporting

If you (human or agent) discover a security issue:

1. Do **not** open a public issue with the details.
2. Open a private security advisory on GitHub or contact the maintainer
   directly.
3. If exploitation is plausible, revoke affected tokens immediately.

---

## See also

- [`design-docs/core-beliefs.md`](design-docs/core-beliefs.md)
- [`design-docs/symphony-lifecycle.md`](design-docs/symphony-lifecycle.md)
- [`RELIABILITY.md`](RELIABILITY.md)
- `WORKFLOW.md.example`
