import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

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

    const payload = {
      secret: process.env.LEADS_WEBHOOK_SECRET || "",
      submittedAt: istDateTime,
      formId: String(body?.formId || "website-contact").trim(),
      formName: String(body?.formName || "Website Contact Form").trim(),
      name: String(body?.name || "").trim(),
      email: String(body?.email || "").trim(),
      whatsapp: String(body?.whatsapp || "").trim(),
      phone: String(body?.phone || "").trim(),
      subject: String(body?.subject || "").trim(),
      message: String(body?.message || "").trim(),
    };

    const webhookUrl = process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        { error: "GOOGLE_SHEETS_LEADS_WEBHOOK_URL is not configured." },
        { status: 500 }
      );
    }

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json().catch(() => ({ success: res.ok }));
    if (!res.ok || result?.success === false) {
      return NextResponse.json(
        { error: result?.error || "Failed to save lead to Google Sheets." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      leadId: result.leadId || null,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}