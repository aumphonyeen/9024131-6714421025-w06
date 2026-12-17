import { NextRequest, NextResponse } from "next/server";
import { createRequest, readRequests } from "@/lib/store";
import { ServiceRequestInput } from "@/lib/types";

const requiredTextFields = [
  "requesterName",
  "requesterId",
  "requesterType",
  "faculty",
  "serviceType",
  "subject",
  "description",
  "email",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validateInput(value: unknown): { ok: true; data: ServiceRequestInput } | { ok: false; message: string } {
  if (!isRecord(value)) return { ok: false, message: "JSON body must be an object." };

  for (const field of requiredTextFields) {
    if (typeof value[field] !== "string" || value[field].trim() === "") {
      return { ok: false, message: `Field '${field}' is required.` };
    }
  }

  const requesterTypes = ["student", "staff", "lecturer", "external"];
  const serviceTypes = ["document", "facility", "it", "academic", "other"];
  if (!requesterTypes.includes(value.requesterType as string)) {
    return { ok: false, message: "Invalid requesterType." };
  }
  if (!serviceTypes.includes(value.serviceType as string)) {
    return { ok: false, message: "Invalid serviceType." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email as string)) {
    return { ok: false, message: "Invalid email." };
  }

  return {
    ok: true,
    data: {
      requesterName: (value.requesterName as string).trim(),
      requesterId: (value.requesterId as string).trim(),
      requesterType: value.requesterType as ServiceRequestInput["requesterType"],
      faculty: (value.faculty as string).trim(),
      department: typeof value.department === "string" ? value.department.trim() || undefined : undefined,
      serviceType: value.serviceType as ServiceRequestInput["serviceType"],
      subject: (value.subject as string).trim(),
      description: (value.description as string).trim(),
      preferredDate: typeof value.preferredDate === "string" && value.preferredDate ? value.preferredDate : undefined,
      email: (value.email as string).trim(),
      phone: typeof value.phone === "string" ? value.phone.trim() || undefined : undefined,
    },
  };
}

export async function GET() {
  const requests = await readRequests();
  return NextResponse.json({
    success: true,
    data: requests,
  });
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: { code: "INVALID_JSON", message: "Request body must be valid JSON." } }, { status: 400 });
  }

  const result = validateInput(body);
  if (!result.ok) {
    return NextResponse.json({ success: false, error: { code: "VALIDATION_ERROR", message: result.message } }, { status: 400 });
  }

  const created = await createRequest(result.data);

  return NextResponse.json({ success: true, data: created }, { status: 201 });
}
