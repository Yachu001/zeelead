import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const applicantName = String(body?.applicantName || body?.name || "").trim();
    const phone = String(body?.phone || "").trim();
    const jobTitle = String(body?.jobTitle || "").trim();

    if (!applicantName || !phone || !jobTitle) {
      return NextResponse.json(
        { error: "Applicant name, phone number, and selected role are required." },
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
      process.env.GOOGLE_SHEETS_CAREERS_WEBHOOK_URL ||
      process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL;
    const secret =
      process.env.CAREERS_WEBHOOK_SECRET || process.env.LEADS_WEBHOOK_SECRET || "";

    if (!webhookUrl) {
      return NextResponse.json(
        { error: "Careers webhook URL is not configured." },
        { status: 500 }
      );
    }

    const payload = {
      action: "career_apply",
      secret,
      submittedAt: istDateTime,
      jobId: String(body?.jobId || "").trim(),
      jobTitle,
      department: String(body?.department || "").trim(),
      applicantName,
      phone,
      whatsapp: String(body?.whatsapp || phone).trim(),
      email: String(body?.email || "").trim(),
      qualification: String(body?.qualification || "").trim(),
      experience: String(body?.experience || "").trim(),
      location: String(body?.location || "").trim(),
      resumeUrl: String(body?.resumeUrl || body?.portfolioUrl || "").trim(),
      coverNote: String(body?.coverNote || body?.message || "").trim(),
      hrStatus: "New",
    };

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await res.json().catch(() => ({ success: res.ok }));

    if (!res.ok || result?.success === false) {
      return NextResponse.json(
        { error: result?.error || "Failed to submit application." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      applicationId: result.applicationId || null,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid job application payload." },
      { status: 400 }
    );
  }
}