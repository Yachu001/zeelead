import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(request: Request) {
  try {
    const secretEnv = process.env.SANITY_WEBHOOK_SECRET;
    const headerSecret = request.headers.get("x-sanity-webhook-secret") || "";
    const urlSecret = new URL(request.url).searchParams.get("secret") || "";

    if (secretEnv && headerSecret !== secretEnv && urlSecret !== secretEnv) {
      return NextResponse.json({ error: "Unauthorized webhook" }, { status: 401 });
    }

    const body = await request.json();
    const doc = body?.document || body;

    const batchId = String(doc?.batchId || "").trim();
    if (!batchId) {
      return NextResponse.json(
        { error: "Missing batchId on courseBatch document" },
        { status: 400 }
      );
    }

    const webhookUrl =
      process.env.GOOGLE_SHEETS_BATCH_WEBHOOK_URL ||
      process.env.GOOGLE_SHEETS_LEADS_WEBHOOK_URL;
    const sheetsSecret =
      process.env.BATCH_WEBHOOK_SECRET || process.env.LEADS_WEBHOOK_SECRET || "";

    if (!webhookUrl) {
      return NextResponse.json(
        { error: "Batch webhook URL is not configured." },
        { status: 500 }
      );
    }

    const daysAndTiming = [
      String(doc?.weeklyDays || "").trim(),
      String(doc?.timing || "").trim(),
    ]
      .filter(Boolean)
      .join(" • ");

    const syncPayload = {
      action: "sync_batch",
      secret: sheetsSecret,
      batchId,
      school: String(doc?.school || "").trim(),
      courseName: String(doc?.courseName || "").trim(),
      startDate: String(doc?.startDate || "").trim(),
      duration: String(doc?.duration || doc?.durationMonths || "").trim(),
      daysAndTiming,
      deliveryType: String(doc?.deliveryType || "Offline").trim(),
      location: String(doc?.location || "").trim(),
      totalCapacity: Number(doc?.totalCapacity || 0),
      isActive: doc?.isActive !== false,
    };

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(syncPayload),
    });

    const result = await res.json().catch(() => ({ success: res.ok }));

    if (!res.ok || result?.success === false) {
      return NextResponse.json(
        { error: result?.error || "Failed to sync batch to Google Sheets." },
        { status: 502 }
      );
    }

    revalidatePath("/", "layout");

    return NextResponse.json({
      success: true,
      batchId,
      row: result.row || null,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid webhook payload." },
      { status: 400 }
    );
  }
}