"use server";

import { Marp } from "@marp-team/marp-core";
import { decode } from "html-entities";

const marp = new Marp({ html: true });

export async function renderMarpMarkdown(
  markdown: string
): Promise<{ html: string; css: string }> {
  const { html, css } = marp.render(markdown);
  return { html: decode(html), css };
}
