import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { getSessionBySlug, sessions } from "@/lib/course";

export function generateStaticParams() {
  return sessions.map((s) => ({ slug: s.slug }));
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const session = getSessionBySlug(slug);
  if (!session) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const slidePath = path.join(
    process.cwd(),
    "src",
    "content",
    "slides",
    `session-${session.number}.md`
  );

  let content: Buffer;
  try {
    content = await fs.readFile(slidePath);
  } catch {
    return new NextResponse(`Slide file not found for session: ${slug}`, { status: 404 });
  }

  return new NextResponse(new Uint8Array(content), {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.md"`,
    },
  });
}
