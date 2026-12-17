import { NextResponse } from "next/server";

export const revalidate = 30;

export async function GET() {
  try {
    const webhookUrl =
      process.env.GOOGLE_SHEETS_BATCH_WEBHOOK_URL ||
      process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL;

    if (!webhookUrl) {
      return NextResponse.json({ success: true, batches: [] });
    }

    const res = await fetch(webhookUrl, {
      next: { revalidate: 30 },
    });

    const data = await res.json().catch(() => ({ success: false, batches: [] }));

    if (!res.ok || data?.success === false) {
      return NextResponse.json(
        { success: false, batches: [], error: data?.error || "Failed to fetch batches" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      batches: Array.isArray(data.batches) ? data.batches : [],
    });
  } catch {
    return NextResponse.json(
      { success: false, batches: [], error: "Unable to reach batch sheet." },
      { status: 500 }
    );
  }
}