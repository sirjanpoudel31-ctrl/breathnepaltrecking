"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Compass } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Trekking Packages", href: "/treks" },
  { label: "Destinations", href: "/destinations" },
  { label: "Experiences", href: "/experiences" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const transparentMode = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        transparentMode
          ? "bg-gradient-to-b from-charcoal/80 via-charcoal/40 to-transparent py-5"
          : "border-b border-gold/25 bg-ivory/95 py-3.5 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="editorial-container flex items-center justify-between gap-4">
        <BrandLogo variant={transparentMode ? "light" : "dark"} size="sm" />

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-7">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-200 py-1 ${
                  transparentMode
                    ? active
                      ? "text-gold-light"
                      : "text-white/90 hover:text-gold-light"
                    : active
                    ? "text-forest font-semibold"
                    : "text-charcoal/80 hover:text-forest"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gold" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:flex items-center gap-3">
          <Link
            href="/contact#inquiry"
            className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-xs font-semibold tracking-widest uppercase transition-all duration-300 ${
              transparentMode
                ? "border border-gold/70 bg-gold/90 text-charcoal hover:bg-gold-light"
                : "bg-forest text-white hover:bg-forest-dark"
            }`}
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Plan Journey
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`xl:hidden inline-flex items-center justify-center rounded-sm p-2.5 transition-colors ${
            transparentMode
              ? "text-white hover:bg-white/10"
              : "text-charcoal hover:bg-forest/10"
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden border-t border-gold/20 bg-ivory px-6 pb-8 pt-4 shadow-editorial animate-fade-in"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-charcoal/10">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-3.5 text-sm font-medium tracking-wider uppercase transition-colors ${
                    active ? "text-forest font-semibold" : "text-charcoal/85 hover:text-forest"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-6">
            <Link
              href="/contact#inquiry"
              className="btn-primary w-full justify-center"
            >
              <Compass className="h-4 w-4" aria-hidden="true" />
              Plan Your Journey
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
