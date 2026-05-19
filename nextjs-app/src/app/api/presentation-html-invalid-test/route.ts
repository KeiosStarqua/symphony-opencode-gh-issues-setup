import { NextResponse } from "next/server";

export async function GET() {
  try {
    throw new Error("Simulated Marp render failure");
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to render presentation", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}