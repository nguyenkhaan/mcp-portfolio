import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    message: "Example API route",
    ok: true,
  });
}
