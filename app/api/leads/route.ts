/* ============================================================
   API Route: /api/leads — Mocked Lead Capture Handler
   Validates incoming lead data and returns a mock success
   response simulating a database insert.
   ============================================================ */

import { NextRequest } from "next/server";

/* Simple email validation regex */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, role, message } = body;

    /* ── Field Validation ─────────────────────────────────── */
    const errors: string[] = [];

    if (!name || typeof name !== "string" || !name.trim()) {
      errors.push("Name is required");
    }
    if (!email || typeof email !== "string" || !email.trim()) {
      errors.push("Email is required");
    } else if (!EMAIL_REGEX.test(email)) {
      errors.push("Invalid email address");
    }
    if (!company || typeof company !== "string" || !company.trim()) {
      errors.push("Company is required");
    }
    if (!role || typeof role !== "string" || !role.trim()) {
      errors.push("Role is required");
    }

    if (errors.length > 0) {
      return Response.json(
        {
          success: false,
          message: errors.join(". "),
          data: null,
        },
        { status: 400 }
      );
    }

    /* ── Mock Database Insert ─────────────────────────────── */
    /* In production, this would:
     * 1. Sanitize inputs
     * 2. Insert into PostgreSQL / Supabase / etc.
     * 3. Trigger an email notification to the sales team
     * 4. Log the lead source for attribution
     */
    const mockLeadId = `LEAD-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

    console.log("[API] Lead captured:", {
      id: mockLeadId,
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      role: role.trim(),
      message: message?.trim() || "",
      timestamp: new Date().toISOString(),
    });

    /* Simulate ~300ms network latency */
    await new Promise((resolve) => setTimeout(resolve, 300));

    /* ── Success Response ─────────────────────────────────── */
    return Response.json(
      {
        success: true,
        message:
          "Thank you! Our enterprise team will reach out within 24 hours.",
        data: {
          leadId: mockLeadId,
          receivedAt: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch {
    return Response.json(
      {
        success: false,
        message: "Invalid request body. Please send valid JSON.",
        data: null,
      },
      { status: 400 }
    );
  }
}

/* ── GET handler for health check ─────────────────────────── */
export async function GET() {
  return Response.json({
    status: "ok",
    endpoint: "/api/leads",
    method: "POST",
    fields: ["name", "email", "company", "role", "message (optional)"],
  });
}
