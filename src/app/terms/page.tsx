import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for trekking inquiries and bookings with ${siteConfig.name}.`,
};

export default function TermsPage() {
  return (
    <div className="bg-ivory pt-32 pb-24">
      <div className="editorial-container max-w-3xl space-y-6">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
          Legal Information
        </span>
        <h1 className="font-serif text-4xl font-semibold text-charcoal sm:text-5xl">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-charcoal/65">
          Standard placeholder terms for {siteConfig.name}. Customize payment, cancellation, and permit policies with verified business terms prior to launch.
        </p>

        <div className="space-y-6 rounded-sm border border-charcoal/15 bg-white p-7 sm:p-9 text-sm leading-relaxed text-charcoal/80">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              1. Inquiries vs. Confirmed Bookings
            </h2>
            <p>
              Submitting an inquiry form or sending a WhatsApp message constitutes a request for trip information and pricing. A trekking departure is only confirmed once written itinerary acceptance and agreed deposit terms are completed directly with {siteConfig.name}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              2. Sample Pricing &amp; Itineraries
            </h2>
            <p>
              All rates displayed on this website are clearly marked as sample estimates. Final trip quotations depend on group size, travel season, domestic flight availability, restricted-area permit fees, and accommodation selections.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              3. Travel &amp; High-Altitude Insurance
            </h2>
            <p>
              All international trekkers participating in Himalayan journeys above 3,000 meters are required to hold valid personal travel insurance covering medical treatment and emergency helicopter evacuation up to their trek&apos;s maximum altitude.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              4. Mountain Weather &amp; Safety Adjustments
            </h2>
            <p>
              Mountain weather in Nepal can affect flight schedules (such as Lukla or Jomsom) and pass crossings. Guides retain authority to adjust daily routes or timing in the interest of guest safety.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
