import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const studentName = String(body?.studentName || body?.fullName || body?.name || "").trim();
    const phone = String(body?.phone || "").trim();
    const batchId = String(body?.batchId || body?.batchCode || "").trim();

    if (!studentName || !phone || !batchId) {
      return NextResponse.json(
        { error: "Student name, phone number, and batch selection are required." },
        { status: 400 }
      );
    }

    const istDateTime = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date());

    const webhookUrl =
      process.env.GOOGLE_SHEETS_BATCH_WEBHOOK_URL ||
      process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL;
    const secret =
      process.env.BATCH_WEBHOOK_SECRET || process.env.LEADS_WEBHOOK_SECRET || "";

    if (!webhookUrl) {
      return NextResponse.json(
        { error: "Batch webhook URL is not configured." },
        { status: 500 }
      );
    }

    const payload = {
      action: "batch_booking",
      secret,
      submittedAt: istDateTime,
      batchId,
      courseName: String(body?.courseName || body?.courseTitle || "").trim(),
      school: String(body?.school || "").trim(),
      studentName,
      phone,
      whatsapp: String(body?.whatsapp || phone).trim(),
      email: String(body?.email || "").trim(),
      highestEducation: String(body?.highestEducation || body?.education || "").trim(),
      notes: String(body?.notes || "").trim(),
      status: "Pending",
    };

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json().catch(() => ({ success: res.ok }));

    if (!res.ok || result?.success === false) {
      return NextResponse.json(
        { error: result?.error || "Failed to record seat reservation." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid seat reservation request." },
      { status: 400 }
    );
  }
}