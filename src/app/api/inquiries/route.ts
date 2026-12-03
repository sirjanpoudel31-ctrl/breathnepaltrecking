import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { inquirySchema } from "@/lib/validation";

interface StoredInquiry {
  id: string;
  submittedAt: string;
  fullName: string;
  email: string;
  whatsappNumber: string;
  country: string;
  selectedPackage: string;
  preferredDate: string;
  numberOfTravellers: number;
  trekkingExperience: string;
  additionalMessage: string;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] || "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const record: StoredInquiry = {
    id: `BNT-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
    submittedAt: new Date().toISOString(),
    ...parsed.data,
  };

  let emailDelivered = false;
  let webhookDelivered = false;
  let filePersisted = false;
  const externalErrors: string[] = [];

  // 1. Optional Resend email delivery
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const inquiryToEmail = process.env.INQUIRY_TO_EMAIL?.trim();
  const inquiryFromEmail =
    process.env.INQUIRY_FROM_EMAIL?.trim() ||
    "Breath Nepal Trekking <onboarding@resend.dev>";

  if (resendKey && inquiryToEmail) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: inquiryFromEmail,
          to: [inquiryToEmail],
          reply_to: record.email,
          subject: `New Trekking Inquiry (${record.id}): ${record.selectedPackage}`,
          text: [
            `Inquiry Reference: ${record.id}`,
            `Submitted At: ${record.submittedAt}`,
            `Full Name: ${record.fullName}`,
            `Email: ${record.email}`,
            `WhatsApp: ${record.whatsappNumber}`,
            `Country: ${record.country}`,
            `Package: ${record.selectedPackage}`,
            `Preferred Travel Date: ${record.preferredDate}`,
            `Travellers: ${record.numberOfTravellers}`,
            `Experience Level: ${record.trekkingExperience}`,
            "",
            "Message:",
            record.additionalMessage,
          ].join("\n"),
        }),
      });

      if (res.ok) {
        emailDelivered = true;
      } else {
        externalErrors.push(`Resend HTTP ${res.status}`);
      }
    } catch {
      externalErrors.push("Resend network error");
    }
  }

  // 2. Optional generic webhook forwarding (Formspree / CRM / Zapier)
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (res.ok) {
        webhookDelivered = true;
      } else {
        externalErrors.push(`Webhook HTTP ${res.status}`);
      }
    } catch {
      externalErrors.push("Webhook network error");
    }
  }

  // 3. Persist locally on writable Node server (data/inquiries.json)
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: StoredInquiry[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsedJson = JSON.parse(raw);
      if (Array.isArray(parsedJson)) existing = parsedJson;
    } catch {
      // File may not exist yet
    }

    existing.unshift(record);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
    filePersisted = true;
  } catch {
    // Read-only filesystem (e.g. serverless edge)
  }

  if (!emailDelivered && !webhookDelivered && !filePersisted) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Inquiry backend delivery is not yet configured on this hosting environment. Please configure RESEND_API_KEY + INQUIRY_TO_EMAIL or INQUIRY_WEBHOOK_URL in .env.local (see .env.example), or contact us directly via WhatsApp.",
        externalErrors,
      },
      { status: 503 }
    );
  }

  const deliveryChannels: string[] = [];
  if (emailDelivered) deliveryChannels.push("email");
  if (webhookDelivered) deliveryChannels.push("webhook");
  if (filePersisted) deliveryChannels.push("server-log");

  return NextResponse.json(
    {
      ok: true,
      referenceId: record.id,
      deliveryChannels,
      configuredExternalDelivery: emailDelivered || webhookDelivered,
      message:
        emailDelivered || webhookDelivered
          ? `Your trekking inquiry (${record.id}) has been submitted to our Pokhara team. Please note this is an inquiry request and not a confirmed booking—we will reply with availability and a tailored itinerary quote.`
          : `Your trekking inquiry (${record.id}) was validated and saved to the local server ledger (data/inquiries.json). Email forwarding is not yet configured—to enable automatic inbox delivery in production, set RESEND_API_KEY & INQUIRY_TO_EMAIL or INQUIRY_WEBHOOK_URL in .env.local. Please note this is an inquiry request, not a confirmed booking.`,
    },
    { status: 201 }
  );
}
