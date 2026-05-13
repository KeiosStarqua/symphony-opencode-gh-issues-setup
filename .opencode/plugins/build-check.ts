/**
 * build-check plugin
 *
 * Runs `pnpm build` inside nextjs-app/ after the agent edits any file under
 * nextjs-app/src/.  Debounced to 3 s so rapid multi-file changes only trigger
 * one build.  Build failures are surfaced as a TUI toast so the agent sees
 * them immediately and can self-correct.
 */
import type { Plugin } from "@opencode-ai/plugin";

const WATCHED_PREFIX = "nextjs-app/src/";
const BUILD_DIR = "nextjs-app";
const DEBOUNCE_MS = 3_000;

export const BuildCheckPlugin: Plugin = async ({ directory, $, client }) => {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let pending = false;

  const scheduleBuild = () => {
    if (timer) clearTimeout(timer);
    pending = true;
    timer = setTimeout(async () => {
      pending = false;
      timer = null;
      await runBuild();
    }, DEBOUNCE_MS);
  };

  const runBuild = async () => {
    await client.app.log({
      body: {
        service: "build-check",
        level: "info",
        message: "Running pnpm build after file change…",
      },
    });

    try {
      await $`pnpm --dir ${directory}/${BUILD_DIR} build 2>&1`.quiet();

      await client.app.log({
        body: { service: "build-check", level: "info", message: "pnpm build passed" },
      });
    } catch (err: unknown) {
      const output =
        err instanceof Error ? err.message : String(err);

      await client.app.log({
        body: {
          service: "build-check",
          level: "error",
          message: `pnpm build FAILED:\n${output}`,
        },
      });

      // Surface failure in the TUI so the agent sees it inline.
      // @ts-expect-error — tui.toast.show is available at runtime even if not
      // fully typed in every SDK version.
      await client.event?.emit?.("tui.toast.show", {
        message: `Build failed — check logs for details`,
        level: "error",
      }).catch(() => {});
    }
  };

  return {
    "file.edited": async ({ path }: { path: string }) => {
      // Only react to changes inside nextjs-app/src/
      const rel = path.startsWith("/") ? path.slice(directory.length + 1) : path;
      if (!rel.startsWith(WATCHED_PREFIX)) return;
      scheduleBuild();
    },
  };
};
