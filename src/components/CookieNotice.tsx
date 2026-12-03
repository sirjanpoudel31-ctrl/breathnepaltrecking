"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

const STORAGE_KEY = "bnt_privacy_notice_ack_v1";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const ack = window.localStorage.getItem(STORAGE_KEY);
      if (!ack) setVisible(true);
    } catch {
      // Ignore storage access errors in restricted browsers
    }
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage write errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy and cookie notice"
      className="fixed bottom-5 left-5 right-5 sm:right-auto sm:max-w-md z-40 rounded-sm border border-gold/40 bg-charcoal/95 p-4 text-xs text-ivory/90 shadow-editorial backdrop-blur-md animate-fade-up"
    >
      <div className="flex items-start gap-3">
        <p className="leading-relaxed">
          We use essential browser storage to enhance navigation and save your
          consent preference. Read our{" "}
          <Link
            href="/privacy-policy"
            className="underline decoration-gold text-gold-light hover:text-white"
          >
            Privacy Policy
          </Link>
          .
        </p>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss privacy notice"
          className="shrink-0 rounded-sm p-1 text-ivory/70 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={dismiss}
          className="rounded-sm bg-gold px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal hover:bg-gold-light transition-colors"
        >
          Accept &amp; Continue
        </button>
      </div>
    </aside>
  );
}
