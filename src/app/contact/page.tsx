import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone, Instagram, Facebook, Youtube } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { InquiryForm } from "@/components/InquiryForm";
import { WhatsAppBookButton } from "@/components/WhatsAppBookButton";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contact & Trekking Inquiry — Pokhara, Nepal",
  description:
    "Contact Breath Nepal Trekking in Pokhara, Nepal via WhatsApp or our bespoke trekking inquiry form to plan your Himalayan expedition.",
};

export default function ContactPage() {
  return (
    <div className="bg-ivory pt-32 pb-24">
      <div className="editorial-container">
        <SectionHeading
          eyebrow="Pokhara Concierge Desk"
          title="Plan Your Himalayan Journey"
          subtitle="Reach out directly via WhatsApp for immediate conversation, or complete the trekking inquiry form below for a tailored itinerary and seasonal rate estimate."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-sm border border-gold/30 bg-forest p-8 text-white shadow-editorial">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                Direct Contact
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold">
                {siteConfig.name}
              </h2>
              <p className="mt-1 text-sm text-ivory/80">{siteConfig.location}</p>

              <ul className="mt-7 space-y-4 text-sm text-ivory/90">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Office Address
                    </p>
                    <p className="mt-0.5">{siteConfig.contact.officeAddress}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Phone &amp; WhatsApp
                    </p>
                    <p className="mt-0.5">{siteConfig.contact.phoneDisplay}</p>
                    <p className="mt-0.5 text-ivory/75">
                      WhatsApp: {siteConfig.contact.whatsappDisplay}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-gold mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold-light">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="mt-0.5 inline-block underline decoration-gold/50 hover:text-gold-light break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-7 pt-6 border-t border-white/15">
                <WhatsAppBookButton
                  label="Message Us on WhatsApp"
                  variant="gold"
                  className="w-full"
                />
              </div>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-ivory hover:border-gold hover:text-gold transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-ivory hover:border-gold hover:text-gold transition-colors"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-ivory hover:border-gold hover:text-gold transition-colors"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Business Hours Placeholder */}
            <div className="rounded-sm border border-charcoal/15 bg-white p-6">
              <div className="flex items-center gap-2 text-forest">
                <Clock className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-charcoal">
                  Business Hours (Editable)
                </h3>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-charcoal/80">
                {siteConfig.contact.businessHours.map((item) => (
                  <li key={item.days} className="flex justify-between gap-4 border-b border-charcoal/10 pb-2 last:border-none last:pb-0">
                    <span className="font-medium">{item.days}</span>
                    <span className="text-charcoal/65">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="rounded-sm border border-gold/30 bg-white p-6">
              <h3 className="font-serif text-2xl font-semibold text-charcoal">
                Pokhara Location Map (Placeholder)
              </h3>
              <p className="mt-1.5 text-xs text-charcoal/65">
                {siteConfig.contact.mapEmbedNote}
              </p>
              <div className="mt-4 flex aspect-[16/10] flex-col items-center justify-center rounded-sm border border-dashed border-forest/35 bg-ivory p-6 text-center">
                <MapPin className="h-8 w-8 text-forest" aria-hidden="true" />
                <p className="mt-2 font-serif text-xl font-semibold text-charcoal">
                  Lakeside, Pokhara, Nepal
                </p>
                <p className="mt-1 text-xs text-charcoal/65">
                  28.2096° N, 83.9596° E &bull; Insert verified Google Maps &lt;iframe&gt; embed here
                </p>
              </div>
            </div>
          </aside>

          {/* Inquiry Form */}
          <div id="inquiry" className="lg:col-span-7 scroll-mt-28">
            <InquiryForm />
          </div>
        </div>
      </div>
    </div>
  );
}
