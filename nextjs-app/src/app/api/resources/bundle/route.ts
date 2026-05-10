import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import JSZip from "jszip";
import { sessions } from "@/lib/course";

export const dynamic = "force-dynamic";

function addDirectoryToZip(
  zip: JSZip,
  dirPath: string,
  zipPrefix: string
): void {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    const zipPath = `${zipPrefix}/${entry.name}`;
    if (entry.isDirectory()) {
      addDirectoryToZip(zip, fullPath, zipPath);
    } else {
      const content = fs.readFileSync(fullPath);
      zip.file(zipPath, content);
    }
  }
}

export async function GET() {
  const zip = new JSZip();

  // Add all Marp slide decks
  const slidesDir = path.join(process.cwd(), "src", "content", "slides");
  for (const session of sessions) {
    const slidePath = path.join(slidesDir, `session-${session.number}.md`);
    if (fs.existsSync(slidePath)) {
      const content = fs.readFileSync(slidePath);
      zip.file(`slides/${session.slug}.md`, content);
    }
  }

  // Add the course-book directory (one level up from nextjs-app)
  const courseBookDir = path.join(process.cwd(), "..", "course-book");
  addDirectoryToZip(zip, courseBookDir, "course-book");

  const zipBuffer = await zip.generateAsync({
    type: "nodebuffer",
    compression: "DEFLATE",
    compressionOptions: { level: 6 },
  });

  return new NextResponse(new Uint8Array(zipBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="symphony-course-resources.zip"',
    },
  });
}
