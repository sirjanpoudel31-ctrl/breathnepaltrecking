import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} in Pokhara, Nepal.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory pt-32 pb-24">
      <div className="editorial-container max-w-3xl space-y-6">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-dark">
          Legal &amp; Privacy
        </span>
        <h1 className="font-serif text-4xl font-semibold text-charcoal sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-charcoal/65">
          Template policy for {siteConfig.name} ({siteConfig.location}). Review and adapt with legal counsel prior to commercial launch.
        </p>

        <div className="space-y-6 rounded-sm border border-charcoal/15 bg-white p-7 sm:p-9 text-sm leading-relaxed text-charcoal/80">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              1. Information We Collect
            </h2>
            <p>
              When you submit a trekking inquiry form, we collect your full name, email address, WhatsApp number, country, preferred travel dates, group size, experience level, and trip notes solely to respond to your inquiry and prepare customized travel proposals.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              2. How We Use Your Data
            </h2>
            <p>
              Your details are used strictly for trip planning, permit preparation upon booking confirmation, and direct communication via email or WhatsApp. We never sell or rent traveller contact details to third-party marketers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              3. Cookies &amp; Local Storage
            </h2>
            <p>
              This website uses essential browser storage solely to remember your privacy notice acknowledgment and ensure smooth navigation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-semibold text-charcoal">
              4. Contact Regarding Privacy
            </h2>
            <p>
              To request deletion or updates to inquiry information you submitted, write to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="underline text-forest"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
