export interface LeadPayload {
  formId: string;
  formName: string;
  name?: string;
  email?: string;
  whatsapp?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export async function submitLead(data: LeadPayload) {
  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json().catch(() => ({}));
  if (!res.ok || !result?.success) {
    throw new Error(
      result?.error || "Could not submit your enquiry. Please try again."
    );
  }
  return result;
}