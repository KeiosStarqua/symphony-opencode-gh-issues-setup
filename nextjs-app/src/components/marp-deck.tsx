import { renderMarpMarkdown } from "@/lib/marp";

interface MarpDeckProps {
  markdown: string;
  className?: string;
}

export async function MarpDeck({ markdown, className }: MarpDeckProps) {
  const { html, css } = await renderMarpMarkdown(markdown);

  return (
    <div className={className}>
      <style>{css}</style>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
