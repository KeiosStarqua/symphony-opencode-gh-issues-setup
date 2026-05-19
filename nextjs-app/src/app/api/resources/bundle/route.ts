import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import JSZip from "jszip";
import { sessions } from "@/lib/course";

export const dynamic = "force-dynamic";

// Resolve the course-book directory once at module load and validate it
const REPO_ROOT = path.resolve(process.cwd(), "..");
const COURSE_BOOK_DIR = path.resolve(REPO_ROOT, "course-book");
const SLIDES_DIR = path.resolve(process.cwd(), "src", "content", "slides");

function realPathOrNull(p: string): string | null {
  try {
    return fs.realpathSync(p);
  } catch {
    return null;
  }
}

function isSafePath(targetPath: string, allowedRoot: string): boolean {
  const resolved = realPathOrNull(targetPath);
  if (!resolved) return false;
  const rootResolved = realPathOrNull(allowedRoot) ?? allowedRoot;
  return resolved.startsWith(rootResolved + path.sep) || resolved === rootResolved;
}

// Reject entry names that contain traversal sequences before resolving
function isSafeEntryName(name: string): boolean {
  return (
    name !== ".." &&
    !name.startsWith(".") &&
    !name.includes("/") &&
    !name.includes("\\")
  );
}

function addDirectoryToZip(
  zip: JSZip,
  dirPath: string,
  zipPrefix: string,
  allowedRoot: string
): void {
  if (!fs.existsSync(dirPath)) return;
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    if (!isSafeEntryName(entry.name)) continue;
    const fullPath = path.resolve(dirPath, entry.name);
    if (!isSafePath(fullPath, allowedRoot)) continue;
    const zipPath = `${zipPrefix}/${entry.name}`;
    if (entry.isDirectory()) {
      addDirectoryToZip(zip, fullPath, zipPath, allowedRoot);
    } else {
      const content = fs.readFileSync(fullPath);
      zip.file(zipPath, content);
    }
  }
}

export async function GET() {
  // Validate course-book directory exists before building the ZIP
  if (!fs.existsSync(COURSE_BOOK_DIR)) {
    return NextResponse.json(
      {
        error: "Course book directory not found",
        message: "The course-book directory has not been set up. Please contact the administrator to set up the course-book directory.",
      },
      { status: 409 }
    );
  }

  const zip = new JSZip();

  // Add all Marp slide decks
  for (const session of sessions) {
    const slidePath = path.resolve(SLIDES_DIR, `session-${session.number}.md`);
    if (!isSafePath(slidePath, SLIDES_DIR)) continue;
    if (fs.existsSync(slidePath)) {
      const content = fs.readFileSync(slidePath);
      zip.file(`slides/${session.slug}.md`, content);
    }
  }

  addDirectoryToZip(zip, COURSE_BOOK_DIR, "course-book", COURSE_BOOK_DIR);

  let zipBuffer: Buffer;
  try {
    zipBuffer = await zip.generateAsync({
      type: "nodebuffer",
      compression: "DEFLATE",
      compressionOptions: { level: 6 },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error: "Bundle generation failed",
        message:
          err instanceof Error
            ? err.message
            : "An unexpected error occurred while generating the course resources bundle.",
      },
      { status: 500 }
    );
  }

  return new NextResponse(new Uint8Array(zipBuffer), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": 'attachment; filename="symphony-course-resources.zip"',
    },
  });
}
