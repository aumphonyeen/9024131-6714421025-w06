import { NextResponse } from "next/server";
import { readRequest } from "@/lib/store";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({
      success: false,
      error: { code: "INVALID_ID", message: "id must be a positive integer." },
    }, { status: 400 });
  }

  const request = await readRequest(id);
  if (!request) {
    return NextResponse.json({
      success: false,
      error: { code: "NOT_FOUND", message: "Service request not found." },
    }, { status: 404 });
  }

  return NextResponse.json({ success: true, data: request });
}
