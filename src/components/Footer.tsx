import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { destinations } from "@/data/destinations";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory/85 border-t border-gold/25">
      <div className="editorial-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Introduction */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" size="md" />
            <p className="text-sm leading-relaxed text-ivory/75 max-w-sm">
              {siteConfig.tagline} Crafted from Pokhara, Nepal, we curate
              authentic, safety-conscious Himalayan trekking and cultural
              journeys infused with genuine Nepalese hospitality.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Breath Nepal Trekking on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Breath Nepal Trekking on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Breath Nepal Trekking on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory/80 transition-colors hover:border-gold hover:text-gold"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Trekking Packages", href: "/treks" },
                { label: "Experiences", href: "/experiences" },
                { label: "Photo Gallery", href: "/gallery" },
                { label: "Contact & Inquiry", href: "/contact" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory/75 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide">
              Trekking Regions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {destinations.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="text-ivory/75 transition-colors hover:text-gold-light"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide">
              Pokhara Concierge
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-gold mt-1" aria-hidden="true" />
                <span>{siteConfig.contact.officeAddress}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold mt-1" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold mt-1" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-gold-light break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-forest px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-gold hover:text-charcoal"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved. Pokhara, Nepal.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-gold-light transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold-light transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
