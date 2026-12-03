"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send, MessageCircle } from "lucide-react";
import { treks } from "@/data/treks";
import { inquirySchema } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface InquiryFormProps {
  defaultPackage?: string;
}

interface FormState {
  fullName: string;
  email: string;
  whatsappNumber: string;
  country: string;
  selectedPackage: string;
  preferredDate: string;
  numberOfTravellers: string;
  trekkingExperience: string;
  additionalMessage: string;
}

export function InquiryForm({ defaultPackage }: InquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    whatsappNumber: "",
    country: "",
    selectedPackage: defaultPackage || treks[0].title,
    preferredDate: "",
    numberOfTravellers: "2",
    trekkingExperience: "Moderate Hiker",
    additionalMessage: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [externalConfigured, setExternalConfigured] = useState<boolean>(true);

  const handleChange = (name: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setServerMessage("");

    const parsed = inquirySchema.safeParse({
      ...form,
      numberOfTravellers: Number(form.numberOfTravellers),
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      setServerMessage("Please correct the highlighted fields below before submitting.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus("error");
        setServerMessage(
          data.error || "Unable to submit your inquiry right now. Please try WhatsApp below."
        );
        return;
      }

      setStatus("success");
      setReferenceId(data.referenceId || "");
      setExternalConfigured(Boolean(data.configuredExternalDelivery));
      setServerMessage(data.message);
      setForm((prev) => ({
        ...prev,
        fullName: "",
        email: "",
        whatsappNumber: "",
        country: "",
        preferredDate: "",
        additionalMessage: "",
      }));
    } catch {
      setStatus("error");
      setServerMessage(
        "A network error prevented submission. Please try again or reach our Pokhara desk directly on WhatsApp."
      );
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-sm border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-gold/30 bg-white p-6 sm:p-8 lg:p-10 shadow-card"
    >
      <div className="mb-7 border-b border-charcoal/10 pb-5">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
          Bespoke Trip Inquiry
        </span>
        <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
          Request a Tailored Itinerary &amp; Availability
        </h3>
        <p className="mt-2 text-sm text-charcoal/70">
          Submitting this form sends a trip planning request—not an instant confirmed booking. Our Pokhara team reviews availability, permits, and lodge options personally.
        </p>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mb-6 rounded-sm border border-forest/30 bg-forest/5 p-5 text-sm text-charcoal"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-forest mt-0.5" aria-hidden="true" />
            <div className="space-y-2">
              <p className="font-semibold text-forest">
                Inquiry Request Received {referenceId ? `(Ref: ${referenceId})` : ""}
              </p>
              <p className="leading-relaxed text-charcoal/85">{serverMessage}</p>
              {!externalConfigured && (
                <p className="rounded-sm bg-gold/15 px-3 py-2 text-xs text-charcoal/80">
                  <strong>Developer / Owner Setup Note:</strong> Configure{" "}
                  <code>RESEND_API_KEY</code> + <code>INQUIRY_TO_EMAIL</code> or{" "}
                  <code>INQUIRY_WEBHOOK_URL</code> in <code>.env.local</code> for live inbox notifications.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {status === "error" && serverMessage && (
        <div
          role="alert"
          className="mb-6 rounded-sm border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Full Name <span className="text-red-700">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="e.g., Elena Rostova"
            value={form.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={`${inputBase} ${fieldErrors.fullName ? "border-red-500" : "border-charcoal/20"}`}
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Email Address <span className="text-red-700">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={`${inputBase} ${fieldErrors.email ? "border-red-500" : "border-charcoal/20"}`}
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="whatsappNumber" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            WhatsApp Number <span className="text-red-700">*</span>
          </label>
          <input
            id="whatsappNumber"
            name="whatsappNumber"
            type="tel"
            required
            placeholder="+41 79 000 00 00"
            value={form.whatsappNumber}
            onChange={(e) => handleChange("whatsappNumber", e.target.value)}
            aria-invalid={Boolean(fieldErrors.whatsappNumber)}
            className={`${inputBase} ${fieldErrors.whatsappNumber ? "border-red-500" : "border-charcoal/20"}`}
          />
          {fieldErrors.whatsappNumber && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.whatsappNumber}</p>
          )}
        </div>

        <div>
          <label htmlFor="country" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Country <span className="text-red-700">*</span>
          </label>
          <input
            id="country"
            name="country"
            type="text"
            required
            placeholder="e.g., Switzerland, Australia, USA"
            value={form.country}
            onChange={(e) => handleChange("country", e.target.value)}
            aria-invalid={Boolean(fieldErrors.country)}
            className={`${inputBase} ${fieldErrors.country ? "border-red-500" : "border-charcoal/20"}`}
          />
          {fieldErrors.country && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.country}</p>
          )}
        </div>

        <div>
          <label htmlFor="selectedPackage" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Selected Trekking Package <span className="text-red-700">*</span>
          </label>
          <select
            id="selectedPackage"
            name="selectedPackage"
            required
            value={form.selectedPackage}
            onChange={(e) => handleChange("selectedPackage", e.target.value)}
            className={`${inputBase} border-charcoal/20`}
          >
            {treks.map((trek) => (
              <option key={trek.slug} value={trek.title}>
                {trek.title} ({trek.durationLabel})
              </option>
            ))}
            <option value="Custom Nepal Journey / Multi-Region">
              Custom Nepal Journey / Multi-Region
            </option>
            <option value="Dolpo Region Expedition Inquiry">
              Dolpo Region Expedition Inquiry
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="preferredDate" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Preferred Travel Date <span className="text-red-700">*</span>
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            required
            value={form.preferredDate}
            onChange={(e) => handleChange("preferredDate", e.target.value)}
            aria-invalid={Boolean(fieldErrors.preferredDate)}
            className={`${inputBase} ${fieldErrors.preferredDate ? "border-red-500" : "border-charcoal/20"}`}
          />
          {fieldErrors.preferredDate && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.preferredDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="numberOfTravellers" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Number of Travellers <span className="text-red-700">*</span>
          </label>
          <input
            id="numberOfTravellers"
            name="numberOfTravellers"
            type="number"
            min={1}
            max={40}
            required
            value={form.numberOfTravellers}
            onChange={(e) => handleChange("numberOfTravellers", e.target.value)}
            aria-invalid={Boolean(fieldErrors.numberOfTravellers)}
            className={`${inputBase} ${fieldErrors.numberOfTravellers ? "border-red-500" : "border-charcoal/20"}`}
          />
          {fieldErrors.numberOfTravellers && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.numberOfTravellers}</p>
          )}
        </div>

        <div>
          <label htmlFor="trekkingExperience" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Trekking Experience <span className="text-red-700">*</span>
          </label>
          <select
            id="trekkingExperience"
            name="trekkingExperience"
            required
            value={form.trekkingExperience}
            onChange={(e) => handleChange("trekkingExperience", e.target.value)}
            className={`${inputBase} border-charcoal/20`}
          >
            <option value="First-Time Trekker">First-Time Trekker</option>
            <option value="Moderate Hiker">Moderate Hiker</option>
            <option value="Experienced Alpine Trekker">Experienced Alpine Trekker</option>
            <option value="Family / Leisure">Family / Leisure</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="additionalMessage" className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
            Additional Message <span className="text-red-700">*</span>
          </label>
          <textarea
            id="additionalMessage"
            name="additionalMessage"
            rows={4}
            required
            placeholder="Tell us about your preferred pace, accommodation style, Pokhara extension wishes, or dietary preferences..."
            value={form.additionalMessage}
            onChange={(e) => handleChange("additionalMessage", e.target.value)}
            aria-invalid={Boolean(fieldErrors.additionalMessage)}
            className={`${inputBase} ${fieldErrors.additionalMessage ? "border-red-500" : "border-charcoal/20"}`}
          />
          {fieldErrors.additionalMessage && (
            <p className="mt-1 text-xs text-red-700">{fieldErrors.additionalMessage}</p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Inquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Trekking Inquiry
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(form.selectedPackage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-dark"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Book via WhatsApp
        </a>
      </div>
    </form>
  );
}
